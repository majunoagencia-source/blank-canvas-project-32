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

24 tabelas com RLS e dez migrations em database/migrations. Testes SQL transacionais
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

## Integração Mercado Pago — atualização 0.5

Checkout pendente, validação de webhook, histórico de tentativas e cancelamento
implementados para teste restrito. Sem credenciais: checkout/webhook continuam 503;
/status informa configured=false. Não declarar integração fim a fim validada.
Tabelas privadas billing_intents e billing_payments (23 tabelas públicas com RLS),
migration 20261201132337; RPC apply_mp_event apenas service_role. Assinatura autorizada
sem pagamento aprovado não concede premium. Ver BILLING.md para configuração e limites.
Desenvolvimento por commits/push no GitHub; NÃO acionar send_message/IA da Lovable.


## Correções editoriais 0.6

Artigos premium agora têm prévia pública sem texto e leitura autenticada autorizada
por RLS. Homepage usa publicações/destaques reais, sem completar as seções editoriais
com demonstrações quando já há artigos. Autoria exibida é a cadastrada.
Receita e dicionário continuam demonstrativos e identificados; CMS desses módulos pendente.


## Homepage editorial 0.7 — referência visual do usuário

Direção de arte baseada no vídeo Gravar_2026_12_01_22_14_30_775.mp4: fundo creme,
marca maior, capa fotográfica/verde-escuro e tipografia editorial. Imagem nova local
de alta resolução. Carrossel manual sem autoplay, filtros de matérias, pesquisa
e expansão de verbetes, âncoras reais e recursos com status explícito.
Dados reais/destaques do CMS preservados; sem preencher artigos reais com demonstrações.
Redução de movimento respeitada; fotos aparecem sem depender de scripts.
Procedência das imagens em ASSETS.md. Nenhuma alteração no banco ou pagamentos.


## CMS culinário 0.8 — 01/12/2026

/editor-culinario, acessível pelo painel editorial: cadastro, edição, revisão e
publicação/agendamento de receitas e verbetes. RLS: membros não escrevem; autores
editam rascunhos próprios; editores publicam e retiram do ar. Sem exclusão definitiva
pela interface. URL, tipo e proprietário ficam fixos; revision evita sobrescrita de
uma versão antiga na interface. Triggers registram autoria/operação em audit_logs.

Receitas: contexto, autor, origem, dificuldade, tempos (incluindo descanso), rendimento,
ingredientes com unidades/grupos, quantidade a gosto ou fixa, etapas ordenáveis,
equipamentos, alergênicos informados, notas, fontes, tags e SEO. Verbete: definição
resumida/aprofundada, categoria, etimologia, relações com publicados, fontes e SEO.
Não inferir ausência de alergênicos quando o autor não os informou.

Páginas SSR, Modo Cozinha, lista de compras, homepage, dicionário A–Z e busca usam
o catálogo publicado do Supabase. Exemplos continuam apenas quando um domínio não
tem publicações ou na indisponibilidade explicitamente indicada. Publicar um domínio
substitui seus exemplos no catálogo; não houve migração silenciosa de demos para reais.
Catálogo paginado em lotes de 200, limite de segurança 10 mil registros por consulta.

culinary_entries mantém cabeçalhos relacionais (autor/status/data/revisão) e documento
JSONB validado no banco para ingredientes/etapas e definições. Normalização adicional
para enciclopédia de ingredientes e relações avançadas é uma etapa futura. Migrations
20261202020519 e 20261202021154 aplicadas. 24 tabelas públicas com RLS.

Limites desta entrega: imagens escolhidas entre seis capas locais autorizadas, sem
upload editorial novo; receitas/termos públicos, sem assinatura premium nesses módulos;
sem galerias, vídeos por etapa, nutrição calculada, comentários/avaliações ou histórico
completo restaurável. SQL executado com fixtures e rollback, sem contas falsas mantidas.
A jornada operacional de cadastro/e-mail e a primeira conta administrativa continuam
pendentes. Testes de formulário usam contexto controlado; isso não valida uma sessão real.

## Preparação de lançamento 0.9

Leia LAUNCH.md para a sequência de domínio, autenticação real, administrador e
Mercado Pago em testes. Domínio pretendido: www.basegastronomia.com.br, ainda sem
registro/DNS/HTTPS verificados. A recuperação agora é reconhecida em qualquer rota;
a confirmação de nova senha é obrigatória. E-mail e checkout reais ainda pendentes.
