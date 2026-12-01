<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.

<!-- LOVABLE:END -->

## BASE — continuidade

Leia ROADMAP/ARCHITECTURE/DATABASE/SECURITY antes de alterar. Repositório correto:
majunoagencia-source/blank-canvas-project-32, main. Não usar o repo base anterior.
Supabase ftrooxptrpdrqkrbzels; Lovable 867407c1-ba8d-4f30-a050-e71310970264.
Não criar outro app/banco. Use Bun e lockfile, preserve SSR/rotas geradas.
Visual editorial verde/creme; fotos locais; recursos futuros claramente rotulados.
Não simular newsletter, entrevistas, métricas, usuários ou pagamentos reais.
Cada entrega: lint, tipos, testes, build, commit/push; verificar latest_commit_sha
no Lovable. Publicação e sincronização são estados distintos. Atualizar docs.

O usuário autorizou continuidade local autônoma após o limite de créditos Lovable.
Banco Supabase externo: migrations em database/migrations, aplicadas pelo MCP e
alinhadas às versões reais. Não alterar supabase/migrations gerenciado pelo Lovable.
Não autoatribuir primeiro administrador. Testes SQL com fixtures e rollback.


## Mercado Pago — decisão vigente (01/12/2026)

O usuário escolheu Mercado Pago. As referências anteriores a Stripe descrevem a
implementação histórica substituída. Checkout e portal antigos foram retirados;
base-billing responde 503 e não concede acesso. Integração Mercado Pago ainda em
preparação, com etapas e credenciais pendentes descritas em BILLING.md.
Não pedir conta Stripe nem configurar seus preços. Preservar dados/migrations legados.
