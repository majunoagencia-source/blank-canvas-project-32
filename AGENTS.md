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

## Integração Mercado Pago — atualização 0.5

Checkout pendente, validação de webhook, histórico de tentativas e cancelamento
implementados para teste restrito. Sem credenciais: checkout/webhook continuam 503;
/status informa configured=false. Não declarar integração fim a fim validada.
Tabelas privadas billing_intents e billing_payments (23 tabelas públicas com RLS),
migration 20261201132337; RPC apply_mp_event apenas service_role. Assinatura autorizada
sem pagamento aprovado não concede premium. Ver BILLING.md para configuração e limites.
Desenvolvimento por commits/push no GitHub; NÃO acionar send_message/IA da Lovable.


## Correções editoriais 0.6 — 01/12/2026

Migration 20261201192839: policy de leitura premium para assinatura vigente;
prévia article_preview retorna apenas metadados publicados e dentro da data.
Helper SECURITY DEFINER isolado em base_private, search_path vazio, execute explícito;
wrapper público SECURITY INVOKER. Anon não ganhou execute nos demais helpers privados.
Texto premium não entra no loader/HTML público. Reader usa sessão e RLS, descarta
respostas antigas após logout/troca de conta. Sem cookie SSR para dados premium.
Homepage/sections/busca não misturam artigos de apresentação com artigos reais.
Capa sem destaque usa a publicação mais recente; autora/autor do CMS é preservado.
Demonstrações mantidas como apresentação quando ainda não há publicações reais.
SQL testou preview sem corpo/notas, draft/agendamento, gratuito negado, premium ativo
autorizado e expirado negado, com rollback. Advisor de segurança sem avisos.


## Homepage editorial 0.7 — referência visual do usuário

Direção de arte baseada no vídeo Gravar_2026_12_01_22_14_30_775.mp4: fundo creme,
marca maior, capa fotográfica/verde-escuro e tipografia editorial. Imagem nova local
de alta resolução. Carrossel manual sem autoplay, filtros de matérias, pesquisa
e expansão de verbetes, âncoras reais e recursos com status explícito.
Dados reais/destaques do CMS preservados; sem preencher artigos reais com demonstrações.
Redução de movimento respeitada; fotos aparecem sem depender de scripts.
Procedência das imagens em ASSETS.md. Nenhuma alteração no banco ou pagamentos.
