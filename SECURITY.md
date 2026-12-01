# Segurança e privacidade

Em desenvolvimento: Auth e dados privados conectados; pagamentos reais desativados.
Sem métricas inventadas. Conteúdo local confiável renderizado como texto React;
não usar HTML arbitrário de CMS. Apenas chave publicável no cliente, nunca
senhas, secret ou service_role. Cliente de navegador não pode executar no SSR.

Antes da produção: revisar RLS/GRANTs/RBAC/entitlements; autenticação e autorização
server-side. user_metadata não autoriza privilégios. Retorno frontend de checkout
não concede premium. Webhooks autenticados, idempotentes e com evento único.
Uploads: tipo/tamanho, nome aleatório, inspeção, autoria/licença; biblioteca privada.
CMS: blocos/URLs permitidos, sanitização de embeds, sem javascript: ou SQL interpolado.
Rate limiting em autenticação/newsletter/APIs, logs sem segredos, retenção, backups,
monitoramento, restauração, verificação de e-mail, recuperação e revogação de sessões.

LGPD: mapear dados/finalidades/bases legais, consentimento aplicável, exclusão e
descarte. Redigir políticas reais antes da coleta. Não instalar analytics/cookies
não essenciais sem a configuração apropriada. Não afirmar conformidade auditada.
Reportar vulnerabilidades em canal privado ao dono do repositório; sem segredos
ou dados pessoais em issues públicas.

## Estado verificado 0.2

Agora há Supabase Auth e dados de membros. Nove tabelas com RLS e grants mínimos;
testes SQL de isolamento executados com rollback. Notas privadas separadas do artigo
público e RPC SECURITY INVOKER. Helpers SECURITY DEFINER ficam em base_private com
search_path e execute restritos. Papéis independentes de assinatura e perfil.

Nenhum administrador inicial foi criado. getUser valida a sessão no cliente; o banco
valida autorização em toda chamada. Dados privados não são serializados em loaders.
HTML do editor não é interpretado; apenas blocos permitidos renderizados como texto.
O navegador guarda tokens via Supabase; CSP/XSS continuam pontos de auditoria.

Site URL, redirects autorizados, SMTP e confirmação/recuperação por e-mail precisam
configuração e teste operacional. Login inválido foi testado contra a API real;
não declarar fluxo completo de e-mail validado. Pagamentos continuam desativados.

## Ensino e billing 0.4

21 tabelas com RLS. Não há escrita de assinaturas por authenticated/anon. Funções
de evento/throttle restritas a service_role. Conteúdo premium e storage são
autorizados no banco com assinatura ativa dentro do período. Handler Mercado Pago
bloqueia operações sem configuração de teste. HMAC/JWT, vendedor de teste e snapshot
privado protegem os fluxos implementados. Falta validação com provedor; ver BILLING.md.
PDF privado com TTL curto; controle de download no leitor não é DRM. Upload exige
licença/autoria, MIME, tamanho e cabeçalho PDF; inspeção antivírus ainda futura.
Sem secrets de gateway: endpoint 503, sem concessão de premium. Segurança advisors
não apontaram avisos na etapa; isso não equivale a auditoria de produção completa.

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
