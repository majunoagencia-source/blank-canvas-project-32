import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { publicEditorialClient } from "@/lib/editorial";
import { getSupabase } from "@/lib/supabase/client";
import { useAuth } from "@/lib/auth-context";
const planSchema = z.object({
  id: z.uuid(),
  name: z.string(),
  interval: z.enum(["month", "year"]),
  price_cents: z.number().nullable(),
  benefits: z.array(z.string()),
  stripe_price_id: z.string().nullable(),
});
export const Route = createFileRoute("/clube")({
  loader: async () => {
    const { data, error } = await publicEditorialClient()
      .from("plans")
      .select("*")
      .eq("active", true)
      .order("price_cents");
    if (error) throw new Error("Planos indisponíveis.");
    return z.array(planSchema).parse(data);
  },
  head: () => ({
    meta: [
      { title: "Clube BASE — Conhecimento que reúne" },
      {
        name: "description",
        content:
          "Conheça os planos de acesso ao universo BASE. Pagamentos somente após configuração e validação.",
      },
    ],
  }),
  errorComponent: () => (
    <main className="editorial-wrap section-space">
      <h1 className="text-4xl">Clube BASE</h1>
      <p className="mt-5">Não foi possível consultar os planos.</p>
    </main>
  ),
  component: ClubPage,
});
function ClubPage() {
  const plans = Route.useLoaderData();
  const { user } = useAuth();
  const [subscriptions, setSubscriptions] = useState<
    { status: string; current_period_end: string }[]
  >([]);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    let active = true;
    setSubscriptions([]);
    if (user) {
      void getSupabase()
        .from("subscriptions")
        .select("status,current_period_end")
        .eq("user_id", user.id)
        .order("updated_at", { ascending: false })
        .then(({ data, error }) => {
          if (active) {
            if (error) setMessage("Não foi possível consultar sua assinatura.");
            else
              setSubscriptions(
                z
                  .array(z.object({ status: z.string(), current_period_end: z.string() }))
                  .parse(data),
              );
          }
        });
    }
    return () => {
      active = false;
    };
  }, [user]);
  async function billing(path: string, body: Record<string, string>) {
    setBusy(true);
    setMessage("");
    try {
      const { data, error } = await getSupabase().functions.invoke(`base-billing/${path}`, {
        body,
      });
      if (error)
        throw new Error(
          "O gateway de testes ainda não foi configurado ou não está disponível. Nenhuma assinatura foi concedida.",
        );
      const result = z.object({ url: z.url(), test_mode: z.literal(true) }).parse(data);
      const target = new URL(result.url);
      if (!["checkout.stripe.com", "billing.stripe.com"].includes(target.hostname))
        throw new Error("Endereço de pagamento inválido.");
      window.location.assign(result.url);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Não foi possível continuar.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <main className="editorial-wrap section-space">
      <p className="eyebrow text-terracotta-strong">Clube BASE</p>
      <h1 className="mt-3 text-5xl text-forest">Curiosidade é o que nos reúne.</h1>
      <p className="mt-5 max-w-2xl leading-relaxed">
        Uma assinatura para ampliar o acesso ao conhecimento. A integração está em ambiente de
        testes; cobranças reais estão bloqueadas.
      </p>
      <p className="mt-5 border-l-2 border-terracotta pl-4 text-sm">
        Credenciais de teste e configuração do gateway ainda pendentes. A confirmação de checkout no
        navegador nunca concede acesso premium.
      </p>
      <p role="status" className="mt-5">
        {message}
      </p>
      {plans.length ? (
        <div className="mt-9 grid gap-7 md:grid-cols-2">
          {plans.map((plan) => (
            <section key={plan.id} className="border border-border p-7">
              <h2 className="text-3xl">{plan.name}</h2>
              <p className="mt-4 font-serif text-4xl">
                {plan.price_cents === null
                  ? "Preço em configuração"
                  : (plan.price_cents / 100).toLocaleString("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                    })}
                <span className="font-sans text-sm">
                  {" "}
                  / {plan.interval === "month" ? "mês" : "ano"}
                </span>
              </p>
              <ul className="my-6 space-y-3">
                {plan.benefits.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              {user ? (
                <button
                  type="button"
                  disabled={busy || !plan.stripe_price_id}
                  className="editorial-button"
                  onClick={() => void billing("checkout", { plan_id: plan.id })}
                >
                  Abrir checkout de teste
                </button>
              ) : (
                <Link to="/conta" className="editorial-button">
                  Entrar na conta
                </Link>
              )}
            </section>
          ))}
        </div>
      ) : (
        <p className="mt-9 bg-cream p-8">
          Os planos e preços ainda estão em configuração. Nenhum checkout está aberto.
        </p>
      )}
      {user && (
        <section className="mt-12 border-t border-border pt-7">
          <h2 className="text-3xl">Minha assinatura</h2>
          {subscriptions.length ? (
            <>
              <ul className="mt-5">
                {subscriptions.map((s, i) => (
                  <li key={i}>
                    {s.status} · período até{" "}
                    {new Date(s.current_period_end).toLocaleDateString("pt-BR")}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className="editorial-button mt-5"
                disabled={busy}
                onClick={() => void billing("portal", {})}
              >
                Gerenciar assinatura de teste
              </button>
              <p className="mt-4 text-sm">
                Cancelamento e histórico ficam no portal seguro do provedor, após configuração.
              </p>
            </>
          ) : (
            <p className="mt-5">Você não possui assinatura registrada.</p>
          )}
        </section>
      )}
    </main>
  );
}
