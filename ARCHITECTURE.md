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
