# BASE — Portal Gastronômico

Para quem quer entender a cozinha, não apenas cozinhar.

Primeira versão editorial: homepage responsiva, seis artigos, uma receita com
porções ajustáveis e checklist, treze termos A–Z e busca global sem distinção de
acentos. Conteúdo de demonstração identificado; não existe CMS/login nesta entrega.

## Ambiente e comandos

- Repositório: majunoagencia-source/blank-canvas-project-32, branch main.
- Lovable: https://lovable.dev/projects/867407c1-ba8d-4f30-a050-e71310970264
- Supabase externo: ftrooxptrpdrqkrbzels, São Paulo.
- React 19, TypeScript, TanStack Start/SSR, Tailwind 4 e Nitro/Cloudflare.

```sh
bun install --frozen-lockfile
bun run dev
bun run lint
bunx tsc --noEmit
bun run test
bun run build
```

Use Bun e o bun.lock existente. Não adicionar lockfiles concorrentes.
Cliente Supabase em src/lib/supabase/client.ts: URL e chave publicável apenas.
VITE_SUPABASE_URL e VITE_SUPABASE_PUBLISHABLE_KEY permitem override por ambiente.
Não acessa tabelas nesta versão. Não colocar service_role nem segredos no frontend.

## Estado real

Leia ROADMAP, ARCHITECTURE, DATABASE e SECURITY para continuidade. Banco público
sem tabelas na inspeção de 01/12/2026; migrations/CMS/Auth ainda pendentes.
Cursos, biblioteca, pagamentos, newsletter e IA são futuros e não simulam sucesso.
Homepage tem ordem definida no código até o CMS implementar slots ordenáveis.
Textos demonstrativos precisam revisão técnica/bibliográfica antes de produção.
Seis imagens locais geradas para este projeto; fontes Google com fallbacks locais.
Domínio, canonicals, sitemap e Search Console pendentes antes do lançamento.

Commits na main são consumidos pelo Lovable; verificar latest_commit_sha antes de
afirmar sincronização. Push não significa publicação pública. O agente Lovable
atingiu seu limite de créditos, e a conclusão foi feita localmente pelo Codex.
