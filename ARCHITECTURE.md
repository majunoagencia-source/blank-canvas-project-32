# Arquitetura

React 19, TypeScript, TanStack Start/Router, Tailwind 4 e Nitro/Cloudflare.
SSR público preservado: src/routes usa loaders por slug e notFound para ausentes.
Preservar HeadContent, Scripts, QueryClientProvider e Outlet; não criar src/pages.

src/components/site: layout compartilhado, marca, busca e homepage.
src/content: catálogo demonstrativo tipado de artigos, receitas, termos e imagens.
Não é CMS nem cache de banco. src/lib/search.ts normaliza acentos; scale.ts trata
porções limitadas e ingredientes sem escala. Assets de fotos são locais e compilados.
Fontes usam display=swap com fallbacks; fotos não aguardam scripts para aparecer.

Supabase externo será a fonte de verdade. Adicionar repositórios por domínio e
loaders que filtrem conteúdo publicado/autorizado. Dados premium nunca serão
enviados ao cliente público para apenas escondê-los com CSS. Auth SSR deve usar
cliente por requisição/cookies; o singleton de navegador rejeita execução SSR.

CMS futuro: documento estruturado sanitizado; draft → review → approved → published.
Homepage futura com slots ordenáveis no banco; hoje ordem definida em Home.tsx.
Papéis profissionais independentes dos planos, autorização no servidor e RLS.
Pagamentos futuros: adaptador, teste, webhook autenticado, ID único e transações.
Vídeos futuros: provider/asset_id e reprodução autorizada. IA futura no servidor,
conteúdo publicado como fonte, cotas e orçamento. Nenhum desses recursos está ativo.

## Implementação 0.2

AuthProvider verifica usuário por getUser, escuta sessões e carrega papéis; o
contexto é separado de suas funções. Dados privados não entram em loaders SSR.
Account/MemberSpace persistem perfil, favoritos e coleções; banco valida JWT/RLS
a cada chamada. /admin restringe a UI por papel e o banco protege a escrita.

CMS usa blocos de texto/título/citação e fotos locais autorizadas; editor rico
completo e uploads ainda pendentes. RPC transacional salva artigo e nota de revisão
privada. Autor envia para revisão; editor aprova/publica/agendada por published_at.
Homepage, seções, artigo e busca usam publicações reais via cliente público no SSR,
sem sessão persistente. Premium é excluído. Falha do serviço é indicada explicitamente,
e a edição de apresentação local permanece acessível. SEO individual do CMS é usado.

KitchenMode persiste progresso e timers no navegador; prazo absoluto evita contagem
incorreta após suspensão. kitchen.ts agrupa compras sem converter massa em volume.
Calculadoras puras em calculators.ts, testadas com valores e limites físicos.

## Etapa 0.4

Catálogos públicos de cursos/acervo por SSR; aulas privadas consultadas após sessão
e autorizadas por RLS. /gestao gerencia curso/módulo/aula, upload com licença e plano.
Vídeo é link HTTPS autorizado; player especializado e certificados ainda pendentes.
Biblioteca usa bucket privado, signed URL 120s e registro manual de página/marcador.
Edge billing isolada em edge/base-billing, com imports npm fixos e secrets somente
no runtime. Ver BILLING.md. Handler atual responde 503; HMAC/JWT Mercado Pago pendentes.


## Mercado Pago — decisão vigente (01/12/2026)

O usuário escolheu Mercado Pago. As referências anteriores a Stripe descrevem a
implementação histórica substituída. Checkout e portal antigos foram retirados;
base-billing responde 503 e não concede acesso. Integração Mercado Pago ainda em
preparação, com etapas e credenciais pendentes descritas em BILLING.md.
Não pedir conta Stripe nem configurar seus preços. Preservar dados/migrations legados.
