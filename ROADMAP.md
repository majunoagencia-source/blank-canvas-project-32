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
- Planos configuráveis e Clube. Endpoint de pagamentos bloqueado durante substituição
  por Mercado Pago. Fluxos de teste agora implementados; credenciais/E2E pendentes.
- 23 tabelas com RLS, sete migrations alinhadas ao histórico remoto; duas buckets.
- Testes unitários e HTTP do gateway e testes SQL de isolamento/premium/idempotência passaram.

## Dependências externas atuais

- Gateway: Mercado Pago escolhido; implementar conforme BILLING.md, sem pedir chaves no chat.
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
2. Configurar secrets de TESTE Mercado Pago conforme BILLING.md via painel seguro.
3. Configurar ambiente de TESTE Mercado Pago e planos correspondentes, sem inventar
   valores comerciais. Testar checkout, eventos, duplicidade, renovação, falha/cancelamento.
4. Se ainda faltarem credenciais, continuar os módulos editoriais restantes sem
   declarar pagamentos ativos. Não ligar produção ou IA automaticamente.
5. Rodar lint/tipos/testes/build, SQL de segurança quando houver schema novo.
6. Commit/push e comparar latest_commit_sha do Lovable. Atualizar changelog/pendências.

Não reescrever commits publicados nem resetar banco. As tabelas estão vazias de
conteúdo de produção: fixtures SQL foram revertidas. Nenhuma conta falsa foi mantida.

## Integração Mercado Pago — atualização 0.5

Checkout pendente, validação de webhook, histórico de tentativas e cancelamento
implementados para teste restrito. Sem credenciais: checkout/webhook continuam 503;
/status informa configured=false. Não declarar integração fim a fim validada.
Tabelas privadas billing_intents e billing_payments (23 tabelas públicas com RLS),
migration 20261201132337; RPC apply_mp_event apenas service_role. Assinatura autorizada
sem pagamento aprovado não concede premium. Ver BILLING.md para configuração e limites.
Desenvolvimento por commits/push no GitHub; NÃO acionar send_message/IA da Lovable.

Checkpoint 0.5: 50 testes em 8 arquivos passaram; tipos, lint, build e Deno check
passaram. SQL Mercado Pago com rollback e advisor de segurança verificados.
Próxima dependência do gateway: credenciais de TESTE, conta BASE autorizada e origem HTTPS.
Sem isso, continuar o CMS de receitas/dicionário; não pedir aprovação técnica rotineira.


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

Próximas correções funcionais: CMS de receitas e dicionário; upload editorial de imagens
com licença; busca paginada além das 100 publicações; administração de papéis e primeira
conta real autorizada. Não tratar autenticação/e-mail nem pagamentos como E2E validados.
O outro chat gravou em majunoagencia-source/base (f708ccd); preservar esse histórico
como fonte de comparação, sem substituir este repositório ou importar código cegamente.

Checkpoint 0.6: 61 testes em 11 arquivos passaram; tsc, lint e build passaram.
RPC pública verificada via HTTP (slug inexistente retorna null). Sem teste Safari/iPhone
ou jornada real de assinatura: essas pendências continuam abertas.


## Homepage editorial 0.7 — referência visual do usuário

Direção de arte baseada no vídeo Gravar_2026_12_01_22_14_30_775.mp4: fundo creme,
marca maior, capa fotográfica/verde-escuro e tipografia editorial. Imagem nova local
de alta resolução. Carrossel manual sem autoplay, filtros de matérias, pesquisa
e expansão de verbetes, âncoras reais e recursos com status explícito.
Dados reais/destaques do CMS preservados; sem preencher artigos reais com demonstrações.
Redução de movimento respeitada; fotos aparecem sem depender de scripts.
Procedência das imagens em ASSETS.md. Nenhuma alteração no banco ou pagamentos.

QA visual: navegador desktop e larguras 390/320 px; carrossel, filtro Ciência,
pesquisa Brunoise e expansão do verbete testados. Sem imagem quebrada, erro de console
ou overflow horizontal observado. Isso não equivale a teste no Safari físico do iPhone.
Ainda faltam conteúdo real e CMS de receitas/dicionário; catálogos vazios seguem identificados.

A homepage consulta as contagens públicas reais de cursos e materiais: catálogo vazio,
conteúdo publicado e consulta indisponível não são tratados como o mesmo estado.
Checkpoint: 65 testes automatizados e QA visual/interações; tipos, lint e build requeridos.
