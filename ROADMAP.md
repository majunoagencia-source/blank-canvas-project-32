# Continuidade da BASE

Atualizado: 01/12/2026. Repositório blank-canvas-project-32, branch main.
Lovable: 867407c1-ba8d-4f30-a050-e71310970264. Supabase: ftrooxptrpdrqkrbzels.

## Fase 1 — Fundação

- [x] Auditoria de arquitetura e acesso GitHub/Lovable.
- [x] Identidade editorial, design system verde/creme e fotografias locais geradas.
- [x] Homepage responsiva e navegação compartilhada, foco visível e reduced motion.
- [x] Módulos locais tipados e modelo relacional documentado.
- [x] Cliente Supabase externo sem uso de service role ou sessão compartilhada SSR.
- [ ] Aplicar migrations revisadas: banco público ainda sem tabelas.
- [ ] Testar Safari de iPhone físico; não alegar validação sem execução.

## Fase 2 — Portal editorial

- [x] Artigos SSR, busca normalizada, dicionário A–Z e páginas demonstrativas.
- [x] Receita: porções 1–24, quantidades a gosto preservadas, checklist de etapas.
- [x] Testes de busca e escalonamento.
- [ ] CMS/admin, editor sanitizado, revisão/agendamento e homepage ordenável.
- [ ] Receita completa: grupos, equipamentos, conservação, avaliações, Modo Cozinha.
- [ ] Revisão técnica/bibliográfica e textos de produção.

## Fase 3 — Usuários e profissionais

- [ ] Supabase Auth, verificação, recuperação e sessões SSR por requisição.
- [ ] RBAC independente de assinatura, RLS testada por identidade.
- [ ] Favoritos, coleções, listas, chefs/colunistas e fluxo editorial.

## Fase 4 — Monetização e educação

- [ ] Cursos/módulos/aulas, progresso, certificados verificáveis.
- [ ] Biblioteca privada, URLs assinadas, autoria/licenças e leitor.
- [ ] Planos e pagamentos em TESTE, webhooks autenticados/idempotentes.
- [ ] Pagamentos reais somente com configuração, testes e autorização.
- [ ] Produtos afiliados com identificação e cliques reais.

## Fase 5 — Expansão

- [ ] Ingredientes, atlas, laboratório, ferramentas com fórmulas verificadas.
- [ ] Newsletter com consentimento, confirmação, rate limiting e descadastro.
- [ ] Revista digital e gestão de direitos.

## Fase 6 — Inteligência e comunidade

- [ ] BASE AI desativada até gateway servidor, RAG com fontes, cotas e custos.
- [ ] Comunidade moderada, desafios, vagas, eventos, fornecedores e notificações.

## Fase 7 — Validação de produção

- [ ] Segurança Auth/RLS/storage, LGPD, backups, monitoramento.
- [ ] Domínio, canonical, sitemap XML, redirects e Search Console.
- [ ] WCAG 2.2 AA, Web Vitals e Safari/iPhone físico.

## Ordem exata de retomada

1. git pull --ff-only; ler AGENTS/ARCHITECTURE/DATABASE/SECURITY/CHANGELOG.
2. O Lovable tem acesso, mas o agente ficou sem créditos; código pode continuar local.
   Commit 34619bc foi sincronizado, mas a prévia hospedada retornou temporariamente
   indisponível. Conferir a prévia no editor antes de declarar publicação.
3. Gerar migrations pelo fluxo autorizado e aplicar no Supabase externo, sem Cloud novo.
4. Testar permissões anon/usuário A/usuário B/editor/admin antes de qualquer escrita pública.
5. Implementar Auth e CMS, depois repositórios de dados/slots de homepage.
6. Lint/tipos/testes/build, commit/push e confirmar SHA no Lovable.

Não marcar uma fase como concluída por ter apenas uma interface de anúncio.

## Retomada após etapa 0.2

Concluídos: migrations da fundação, RLS/isolamento, Auth no navegador, perfil,
favoritos/coleções, CMS de artigos em blocos, fluxo editorial e homepage ordenável.
Os itens iniciais acima são histórico: a etapa de banco deixou de ser apenas proposta.

Ainda validar: e-mail/redirects, primeiro administrador por operador autorizado,
fluxos privados completos com conta real, Safari/iPhone. Não usar contas de teste
como membros reais nem elevar automaticamente o primeiro cadastro.
Próximo: Modo Cozinha, compras e ferramentas; depois ensino/acervo/planos em teste.
