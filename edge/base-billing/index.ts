// Mercado Pago selected. Fail closed while the replacement is implemented and tested.
// No legacy Stripe route, credentials or event can grant membership through this handler.
Deno.serve((request: Request) => {
  const site = Deno.env.get("BASE_SITE_URL") ?? "";
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    "Cache-Control": "no-store",
  };
  if (site.startsWith("https://") && request.headers.get("origin") === site) {
    headers["Access-Control-Allow-Origin"] = site;
    headers["Access-Control-Allow-Headers"] = "authorization, x-client-info, apikey, content-type";
    headers["Access-Control-Allow-Methods"] = "POST, OPTIONS";
    headers.Vary = "Origin";
  }
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers });
  return new Response(
    JSON.stringify({
      error: "MERCADO_PAGO_NOT_READY",
      provider: "mercado_pago",
      message: "Integração Mercado Pago em preparação. Nenhuma cobrança foi iniciada.",
    }),
    { status: 503, headers },
  );
});
