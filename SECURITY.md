# Segurança e privacidade

Versão demonstrativa pública, sem coleta, login, pagamentos ou uploads.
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
atual responde 503 em todas as rotas e não processa notificações nem concede premium.
Autenticação, reconciliação e checkout Mercado Pago ainda pendentes; ver BILLING.md.
PDF privado com TTL curto; controle de download no leitor não é DRM. Upload exige
licença/autoria, MIME, tamanho e cabeçalho PDF; inspeção antivírus ainda futura.
Sem secrets de gateway: endpoint 503, sem concessão de premium. Segurança advisors
não apontaram avisos na etapa; isso não equivale a auditoria de produção completa.


## Mercado Pago — decisão vigente (01/12/2026)

O usuário escolheu Mercado Pago. As referências anteriores a Stripe descrevem a
implementação histórica substituída. Checkout e portal antigos foram retirados;
base-billing responde 503 e não concede acesso. Integração Mercado Pago ainda em
preparação, com etapas e credenciais pendentes descritas em BILLING.md.
Não pedir conta Stripe nem configurar seus preços. Preservar dados/migrations legados.
