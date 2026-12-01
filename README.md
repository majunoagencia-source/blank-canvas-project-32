# BASE — Portal Gastronômico

Para quem quer entender a cozinha, não apenas cozinhar.

Portal gastronômico editorial em desenvolvimento progressivo. A homepage, revista,
receita e dicionário têm conteúdo de apresentação identificado; conteúdo editorial
real pode ser publicado pelo CMS e renderizado no servidor.

## Ambiente

- GitHub: majunoagencia-source/blank-canvas-project-32, main.
- Lovable: https://lovable.dev/projects/867407c1-ba8d-4f30-a050-e71310970264
- Supabase externo: ftrooxptrpdrqkrbzels, São Paulo.
- React 19, TypeScript, TanStack Start/SSR, Tailwind 4, Nitro/Cloudflare.
- Bun/bun.lock; não adicionar lockfiles concorrentes.

## Execução

    bun install --frozen-lockfile
    bun run dev
    bun run lint
    bunx tsc --noEmit
    bun run test
    bun run build

## Módulos atuais

- /: homepage; /busca; /artigos/$slug; /dicionario; /receitas/$slug.
- /conta: Auth, perfil, favoritos e coleções. /admin: CMS de artigos por função.
- /cozinha/$slug: preparo guiado e timers locais; /compras: lista agregada/privada.
- /ferramentas: hidratação, padeiro, CMV, preço-meta, rendimento, fatores e densidade.
- /academia; /cursos/$slug; /aulas/$id: cursos/módulos/aulas e progresso.
- /biblioteca: acervo autorizado, storage privado e URLs temporárias.
- /clube: planos/assinatura em teste. /gestao: cursos, aulas, PDFs e planos por papel.

21 tabelas com RLS e seis migrations em database/migrations. Testes SQL transacionais
em database/tests usam fixtures com rollback. Não existem usuários/admins falsos.
Papéis editoriais são independentes de assinatura; primeiro admin exige atribuição
por operador autorizado após cadastro real. Nenhuma service role está no frontend.

## Integrações e limites reais

O endpoint base-billing foi implantado no Supabase, mas está bloqueado sem secrets.
O provedor escolhido é Mercado Pago; integração em preparação, sem cobranças. Ver BILLING.md.
Site URL/redirects/e-mail Auth ainda precisam validação operacional. Player de vídeo,
quizzes/certificados, CMS de receitas e módulos de expansão continuam pendentes.
Leitor PDF usa o navegador; página atual é informada manualmente. Não há DRM.
Nenhum curso, PDF ou plano de produção foi inventado; catálogos vazios são explícitos.

Fotos ilustrativas geradas e locais. Textos demonstrativos precisam revisão técnica
bibliográfica. Google Fonts tem fallback. Domínio/canonical/sitemap final pendentes.
A prévia hospedada do Lovable estava indisponível e o agente sem créditos. Commits
podem seguir pelo Codex e GitHub; verificar SHA remoto não significa publicação.

Leia ROADMAP.md para a sequência de retomada e SECURITY.md antes de expor dados.


## Mercado Pago — decisão vigente (01/12/2026)

O usuário escolheu Mercado Pago. As referências anteriores a Stripe descrevem a
implementação histórica substituída. Checkout e portal antigos foram retirados;
base-billing responde 503 e não concede acesso. Integração Mercado Pago ainda em
preparação, com etapas e credenciais pendentes descritas em BILLING.md.
Não pedir conta Stripe nem configurar seus preços. Preservar dados/migrations legados.
