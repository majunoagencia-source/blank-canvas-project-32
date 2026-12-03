# Continuidade da BASE

Atualizado em 01/12/2026, etapa 0.8. Repositório principal:
majunoagencia-source/blank-canvas-project-32, main.
Supabase ftrooxptrpdrqkrbzels. Lovable 867407c1-ba8d-4f30-a050-e71310970264.
Desenvolver/testar/commit/push diretamente; NÃO acionar IA/send_message Lovable.
O repo majunoagencia-source/base contém trabalho do outro chat em f708ccd;
preservar como referência, sem substituir o principal ou importar código cegamente.

## Implementado

- Homepage editorial do vídeo do usuário: capa verde/creme, fotos locais, carrossel
  manual, filtros, dicionário pesquisável e layout verificado desktop/390/320 px.
- CMS de artigos com revisão/publicação/agendamento e destaques ordenáveis.
- Artigos premium com prévia pública sem corpo e leitura autenticada por RLS.
- Auth, perfil, favoritos, coleções e listas privadas ligados ao Supabase.
- /editor-culinario: CMS de receitas e verbetes, rascunho/revisão/publicação/agendamento,
  retirar do ar por status, identidade fixa e revisão otimista contra sobrescrita.
- Ingredientes: unidades/grupos, quantidades fixas ou a gosto, escalonamento e notas.
  Etapas ordenáveis, tempos, rendimento, autor, origem, equipamentos, alergênicos,
  referências, tags e SEO. Verbete com definição, etimologia, relações e fontes.
- Catálogo publicado em SSR, homepage, busca, dicionário A–Z, cozinha e compras.
  Exemplos por domínio quando ainda não há publicações; falhas indicadas explicitamente.
- Modo Cozinha com progresso local, timers simultâneos e Wake Lock quando suportado.
- Compras agregadas e oito calculadoras com resultados privados.
- Academia: cursos/módulos/aulas de texto e progresso; /gestao para professores/editores.
- Biblioteca: upload PDF autorizado, storage privado, URL curta e marcador manual.
- Planos e gateway Mercado Pago somente para tester designado; sem secrets, checkout
  e webhook respondem 503. Não houve cobrança real nem validação fim a fim no provedor.
- 24 tabelas públicas com RLS; dez migrations em database/migrations alinhadas ao remoto.
  Migrations culinárias: 20261202020519 e 20261202021154. Não usar supabase/migrations.

## Validação da etapa 0.8

72 testes em 14 arquivos: contratos, cálculos/compras com receita real controlada,
formulário do CMS, artigos premium, gateway e navegação. SQL executado com rollback:
isolamento de rascunhos, membro sem escrita, autor sem autopublicação, editor,
agendamento, identidade, revisão concorrente e JSON inválido. Advisor sem avisos.
Navegador: bloqueio do painel sem conta e pesquisa/leitura pública de verbete.
Isso não substitui jornada de usuário real nem teste de Safari físico.
Nenhum usuário de teste, receita falsa ou verbete fictício foi mantido no banco.

## Próximas etapas

1. Conta administrativa real: cadastro em /conta, confirmação de e-mail e atribuição
   do UUID correto por operador autorizado. Não promover primeiro cadastro público.
2. Validar fluxo real de edição/publicação no endereço público, com conteúdo do dono.
3. Upload editorial de fotos com autoria/licença, galerias, vídeos, conservação e
   informações nutricionais estruturadas. Hoje há seletor das seis capas locais.
4. Redirecionamentos para mudança de slug (atualmente fixo), histórico restaurável,
   comentários moderados/avaliações e gerenciamento de categorias/menus/páginas.
5. Administração de papéis e exclusão de conta; validar Site URL/redirects/SMTP/Auth.
6. Configurar credenciais TESTE Mercado Pago conforme BILLING.md via painel seguro;
   validar checkout, renovação, estorno/cancelamento e reconciliação. Não ligar produção.
7. Player especializado, avaliações, certificados e catálogo real de cursos/PDFs.
8. Perfis de chefs, entrevistas reais, ingredientes/atlas/laboratório, afiliados,
   newsletter, ferramentas avançadas, comunidade e IA (continuam futuros).
9. Domínio/canonical/sitemap, políticas/LGPD, acessibilidade, Safari/iPhone, backups,
   observabilidade, segurança de uploads e performance para lançamento.

## Retomada

Ler AGENTS/README/ARCHITECTURE/DATABASE/SECURITY/BILLING/ASSETS, git pull --ff-only.
Sem credenciais ou conteúdo do dono, continuar implementação independente; não
inventar preços, pessoas, cursos ou métricas. Não reescrever histórico publicado.
Rodar tipos/lint/testes/build e SQL apropriado, commit/push, comparar SHA Lovable.
Sincronização GitHub não comprova publicação da nova versão no domínio público.

## Prioridade de lançamento — 03/12/2026

O usuário adiou a produção e aplicação de novas fotografias. As duas imagens
experimentais estão fora do checkout, em outputs/fotografias-base; não foram
integradas à aplicação nem publicadas.

Ordem acordada para a próxima implementação:
1. Auditar os fluxos existentes, corrigir falhas e distinguir demonstração de função real.
2. Configurar a conta administrativa real e validar cadastro, e-mail e recuperação.
3. Configurar Mercado Pago em testes e validar pagamento, acesso e cancelamento.
4. Preparar domínio, HTTPS, redirects de autenticação, canonical e sitemap.
5. Validar segurança, acessibilidade, navegação móvel e critérios de lançamento.

Domínio, identidade da conta administrativa e credenciais ainda precisam ser
fornecidos/configurados pelo titular nos canais apropriados. Não armazenar secrets
no GitHub nem solicitá-los pelo chat. Produção financeira depende de validação e
autorização explícita. Este registro altera prioridades, não implementa esses itens.

## Autenticação 0.9 — 03/12/2026

Recuperação capturada no AuthProvider, independentemente da rota de entrada, com
aviso para /conta e confirmação da nova senha. Evento de logout/troca de usuário
invalida imediatamente consultas antigas; eventos do mesmo usuário preservam a UI.
Quatro testes controlados cobrem recuperação antes de abrir conta, confirmação,
conclusão, logout concorrente e troca de identidade. Sem teste operacional de e-mail.
Consulta real confirmou zero usuários e zero atribuições administrativas nesta data.
Domínio pretendido: www.basegastronomia.com.br, compra em andamento; configuração
não verificada. LAUNCH.md detalha sequência e dependências reais de lançamento.

Validação 0.9: 76 testes em 15 arquivos passaram; TypeScript, lint e build de produção
concluídos sem erros. Banco consultado somente para contagens, sem escrita. Jornada
real de e-mail, publicação no domínio e Mercado Pago continuam não validados.
