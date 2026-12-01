import { createClient } from "npm:@supabase/supabase-js@2.119.2";
import { z } from "npm:zod@4.6.7";
import { verifyStripeSignature, limitedBody } from "./signature.ts";
const apiVersion = "2026-11-18.endive";
const uuid = z.uuid();
const json = (value: unknown, status = 200, headers: Record<string, string> = {}) =>
  new Response(JSON.stringify(value), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store", ...headers },
  });
Deno.serve(async (request: Request) => {
  const route = new URL(request.url).pathname.split("/").at(-1);
  const secret = Deno.env.get("STRIPE_SECRET_KEY") ?? "";
  const signing = Deno.env.get("STRIPE_WEBHOOK_SECRET") ?? "";
  const site = Deno.env.get("BASE_SITE_URL") ?? "";
  const origin = request.headers.get("origin");
  const cors: Record<string, string> =
    origin === site
      ? {
          "Access-Control-Allow-Origin": site,
          "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
          "Access-Control-Allow-Methods": "POST, OPTIONS",
          Vary: "Origin",
        }
      : {};
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
  if (request.method !== "POST") return json({ error: "Method not allowed" }, 405, cors);
  // Fail closed. This build deliberately rejects all live Stripe keys and events.
  if (!secret.startsWith("sk_test_") || !signing || !site.startsWith("https://"))
    return json(
      { error: "BILLING_NOT_CONFIGURED", message: "Pagamentos de teste ainda não configurados." },
      503,
      cors,
    );
  const service = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  const url = Deno.env.get("SUPABASE_URL");
  if (!url || !service) return json({ error: "SERVER_NOT_CONFIGURED" }, 503, cors);
  const admin = createClient(url, service, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  try {
    if (route === "webhook") {
      const raw = await limitedBody(request);
      if (
        !(await verifyStripeSignature(raw, request.headers.get("stripe-signature") ?? "", signing))
      )
        return json({ error: "Invalid signature" }, 400);
      const event = z
        .object({
          id: z.string().startsWith("evt_"),
          type: z.string(),
          created: z.number().int(),
          livemode: z.literal(false),
          data: z.object({ object: z.object({ id: z.string() }) }),
        })
        .parse(JSON.parse(raw));
      if (
        ![
          "customer.subscription.created",
          "customer.subscription.updated",
          "customer.subscription.deleted",
        ].includes(event.type)
      )
        return json({ received: true, ignored: true });
      const response = await fetch(
        "https://api.stripe.com/v1/subscriptions/" + encodeURIComponent(event.data.object.id),
        {
          headers: { Authorization: "Bearer " + secret, "Stripe-Version": apiVersion },
          signal: AbortSignal.timeout(10000),
        },
      );
      if (!response.ok) return json({ error: "Provider lookup failed" }, 502);
      const subscription = z
        .object({
          id: z.string(),
          customer: z.string(),
          status: z.enum([
            "incomplete",
            "incomplete_expired",
            "trialing",
            "active",
            "past_due",
            "canceled",
            "unpaid",
            "paused",
          ]),
          livemode: z.literal(false),
          metadata: z.object({ base_user_id: uuid, base_plan_id: uuid }),
          items: z.object({
            data: z
              .array(
                z.object({ current_period_end: z.number(), price: z.object({ id: z.string() }) }),
              )
              .length(1),
          }),
        })
        .parse(await response.json());
      const item = subscription.items.data[0]!;
      const plan = await admin
        .from("plans")
        .select("id,stripe_price_id")
        .eq("stripe_price_id", item.price.id)
        .single();
      if (plan.error || plan.data.stripe_price_id !== item.price.id)
        return json({ error: "Plan mismatch" }, 400);
      const applied = await admin.rpc("apply_subscription_event", {
        p_event_id: event.id,
        p_type: event.type,
        p_created: event.created,
        p_user: subscription.metadata.base_user_id,
        p_plan: plan.data.id,
        p_subscription: subscription.id,
        p_customer: subscription.customer,
        p_status: subscription.status,
        p_period_end: new Date(item.current_period_end * 1000).toISOString(),
      });
      if (applied.error) return json({ error: "Persistence failed" }, 500);
      return json({ received: true, applied: applied.data });
    }
    if (route !== "checkout" && route !== "portal") return json({ error: "Not found" }, 404, cors);
    if (origin !== site) return json({ error: "Origin not allowed" }, 403, cors);
    const token = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
    if (!token) return json({ error: "Authentication required" }, 401, cors);
    const auth = await admin.auth.getUser(token);
    if (auth.error || !auth.data.user) return json({ error: "Authentication required" }, 401, cors);
    const user = auth.data.user;
    const reserved = await admin.rpc("reserve_checkout", { p_user: user.id });
    if (reserved.error) return json({ error: "Rate limit unavailable" }, 503, cors);
    if (!reserved.data)
      return json({ error: "Aguarde 30 segundos antes de tentar novamente." }, 429, cors);
    let endpoint = "https://api.stripe.com/v1/checkout/sessions";
    const body = new URLSearchParams();
    if (route === "portal") {
      const record = await admin
        .from("subscriptions")
        .select("provider_customer_id")
        .eq("user_id", user.id)
        .order("updated_at", { ascending: false })
        .limit(1)
        .maybeSingle();
      if (record.error || !record.data)
        return json({ error: "Nenhuma assinatura encontrada." }, 404, cors);
      body.set("customer", record.data.provider_customer_id);
      body.set("return_url", site + "/clube");
      endpoint = "https://api.stripe.com/v1/billing_portal/sessions";
    } else {
      const payload = z
        .object({ plan_id: uuid })
        .parse(JSON.parse(await limitedBody(request, 8192)));
      const plan = await admin
        .from("plans")
        .select("id,stripe_price_id,active,price_cents,currency,interval")
        .eq("id", payload.plan_id)
        .eq("active", true)
        .single();
      if (plan.error || !plan.data.stripe_price_id)
        return json({ error: "Plano não configurado." }, 400, cors);
      const priceResponse = await fetch(
        "https://api.stripe.com/v1/prices/" + encodeURIComponent(plan.data.stripe_price_id),
        {
          headers: { Authorization: "Bearer " + secret, "Stripe-Version": apiVersion },
          signal: AbortSignal.timeout(10000),
        },
      );
      if (!priceResponse.ok) return json({ error: "Preço indisponível no provedor." }, 502, cors);
      const price = z
        .object({
          active: z.literal(true),
          livemode: z.literal(false),
          currency: z.string(),
          unit_amount: z.number(),
          recurring: z.object({ interval: z.string() }),
        })
        .parse(await priceResponse.json());
      if (
        price.currency !== plan.data.currency ||
        price.unit_amount !== plan.data.price_cents ||
        price.recurring.interval !== plan.data.interval
      )
        return json(
          { error: "Preço, moeda ou periodicidade não correspondem ao plano exibido." },
          409,
          cors,
        );
      const existing = await admin
        .from("subscriptions")
        .select("id")
        .eq("user_id", user.id)
        .in("status", ["active", "trialing"])
        .gt("current_period_end", new Date().toISOString())
        .limit(1);
      if (existing.error) return json({ error: "Subscription lookup failed" }, 503, cors);
      if (existing.data.length)
        return json({ error: "Você já possui assinatura. Use Gerenciar assinatura." }, 409, cors);
      body.set("mode", "subscription");
      body.set("line_items[0][price]", plan.data.stripe_price_id);
      body.set("line_items[0][quantity]", "1");
      body.set("allow_promotion_codes", "true");
      body.set("client_reference_id", user.id);
      body.set("subscription_data[metadata][base_user_id]", user.id);
      body.set("subscription_data[metadata][base_plan_id]", plan.data.id);
      body.set("success_url", site + "/clube?resultado=recebido");
      body.set("cancel_url", site + "/clube?resultado=cancelado");
    }
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        Authorization: "Bearer " + secret,
        "Content-Type": "application/x-www-form-urlencoded",
        "Stripe-Version": apiVersion,
        "Idempotency-Key": route + "-" + user.id + "-" + Math.floor(Date.now() / 30000),
      },
      body,
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok)
      return json({ error: "Não foi possível abrir o ambiente de teste do provedor." }, 502, cors);
    const result = z.object({ url: z.url() }).parse(await response.json());
    const target = new URL(result.url);
    if (!["checkout.stripe.com", "billing.stripe.com"].includes(target.hostname))
      return json({ error: "Invalid provider URL" }, 502, cors);
    return json({ url: result.url, test_mode: true }, 200, cors);
  } catch {
    return json({ error: "Não foi possível processar a solicitação." }, 400, cors);
  }
});
