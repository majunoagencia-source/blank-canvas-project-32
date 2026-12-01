# Continuidade da BASE

Atualizado em 01/12/2026. Repositório majunoagencia-source/blank-canvas-project-32,
main. Supabase ftrooxptrpdrqkrbzels. Lovable 867407c1-ba8d-4f30-a050-e71310970264.

## Implementado e verificado

- Identidade editorial, homepage responsiva, fotos locais e páginas SSR públicas.
- Seis artigos, receita mineira e treze termos de apresentação claramente rotulados.
- CMS de artigos: blocos seguros, revisão, aprovação, publicação/agendamento, SEO.
- Homepage com artigos e slots gerenciáveis pelo editor, busca/seções com dados reais.
- Supabase Auth no navegador, perfil, favoritos e coleções; isolamento por RLS.
- Modo Cozinha: etapas, progresso local, cronômetros simultâneos, checklist e Wake Lock.
- Compras agregadas por unidade e listas privadas; oito calculadoras com resultados privados.
- Academia: catálogo, cursos/módulos/aulas de texto e progresso. Gestão em /gestao.
- Biblioteca: upload PDF autorizado, bucket privado, URL temporária e marcador manual.
- Planos configuráveis e Clube. Endpoint de checkout/portal/webhook implantado,
  somente teste, BLOQUEADO por ausência de secrets. Nenhum pagamento real foi feito.
- 21 tabelas com RLS, seis migrations alinhadas ao histórico remoto; duas buckets.
- 28 testes unitários e testes SQL de isolamento/premium/idempotência passaram.

## Dependências externas atuais

- Gateway: pergunta enviada ao usuário sobre Stripe em testes; não pedir chaves no chat.
  Ver BILLING.md. Sem secrets, endpoint responde 503 e não concede acesso.
- Auth: configurar/validar Site URL, redirects e e-mail/SMTP antes da produção.
- Nenhum administrador foi autoatribuído. Após cadastro real, operador autorizado
  deve atribuir o UUID correto em user_roles. Não elevar o primeiro cadastro público.
- Lovable sincroniza GitHub; agente sem créditos e prévia hospedada estava indisponível.
  Verificar de novo antes de afirmar publicação; desenvolvimento local não depende disso.

## Fases restantes (não confundir tela existente com módulo completo)

1. Fundação: validar Safari/iPhone e completar auditoria WCAG/Web Vitals.
2. Editorial: CMS de receitas/dicionário/categorias/tags/mídias, coautores, referências,
   comentários moderados, galerias, rich editor sanitizado, histórico/revisões completas.
3. Membros/profissionais: perfis públicos de chefs/professores, verificação, entrevistas,
   administração de papéis, notificações, exclusão de conta e validação completa de e-mail.
4. Educação/monetização: gateway fim a fim com secrets de TESTE, player especializado,
   quizzes, certificados verificáveis, leitor PDF com página automática e CRUD completo
   de acervo. Curadoria afiliada e métricas de cliques ainda não implementadas.
5. Expansão: ingredientes, atlas por estado/mapa, laboratório experimental, newsletter
   com consentimento/descadastro, ficha técnica/CMV avançado, cardápios e PDF próprio.
6. IA/comunidade: manter IA desativada até API/gateway configurado, RAG e quotas;
   comunidade moderada, desafios, vagas, agenda e fornecedores ainda futuros.
7. Produção: domínio/canonical/sitemap, LGPD, backups/restauração, observabilidade,
   segurança de uploads, testes reais de conta/editor e auditorias de performance.

## Próxima sessão: ordem exata

1. git pull --ff-only; ler AGENTS, README, DATABASE, SECURITY e BILLING.
2. Conferir resposta do usuário sobre o gateway; configurar secrets via painel seguro.
3. Configurar preços reais de TESTE no Stripe e planos correspondentes, sem inventar
   valores comerciais. Testar checkout, eventos, duplicidade, renovação, falha/cancelamento.
4. Se ainda faltarem credenciais, continuar os módulos editoriais restantes sem
   declarar pagamentos ativos. Não ligar produção ou IA automaticamente.
5. Rodar lint/tipos/testes/build, SQL de segurança quando houver schema novo.
6. Commit/push e comparar latest_commit_sha do Lovable. Atualizar changelog/pendências.

Não reescrever commits publicados nem resetar banco. As tabelas estão vazias de
conteúdo de produção: fixtures SQL foram revertidas. Nenhuma conta falsa foi mantida.
