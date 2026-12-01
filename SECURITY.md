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
