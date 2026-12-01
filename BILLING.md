# Gateway de assinaturas — testes

## Estado verificado

Edge Function base-billing ativa no Supabase (v3 nesta entrega). Sem credenciais,
POST /webhook respondeu HTTP 503. Nenhuma cobrança ou assinatura real foi criada.
O código rejeita chaves sk_live e eventos livemode=true. A resposta de sucesso do
checkout no frontend nunca concede premium; apenas eventos autenticados persistidos.

## Configuração segura quando o usuário confirmar Stripe

No projeto Supabase, Edge Functions → Secrets, configurar (não colar no chat/repo):

- STRIPE_SECRET_KEY: chave SECRETA do ambiente de testes, prefixo sk_test_.
- STRIPE_WEBHOOK_SECRET: secret whsec_ do endpoint abaixo, no mesmo ambiente.
- BASE_SITE_URL: origem HTTPS do app usado no teste, sem caminho/barra final.

SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY são lidos somente no runtime da função.
Não copiá-los para variáveis VITE_, código cliente, prompts, logs ou commits.

Endpoint de webhook:
https://ftrooxptrpdrqkrbzels.supabase.co/functions/v1/base-billing/webhook

Eventos: customer.subscription.created, customer.subscription.updated e
customer.subscription.deleted. API usada: 2026-11-18.endive. O endpoint tem
verify_jwt=false porque autentica webhooks por HMAC do corpo original e, nos
caminhos checkout/portal, verifica o JWT do usuário com Supabase Auth. Isso não
abre acesso anônimo ao checkout. Há CORS exato, limite de payload e throttle no banco.

Criar produtos/preços em TESTE e cadastrar os IDs Price em /gestao. Valor BRL e
periodicidade locais são comparados com o preço do Stripe no servidor. Preços e
benefícios são decisões do usuário; não foram inventados. Portal do cliente deve
ser configurado no Stripe para cancelamento, histórico e mudanças de plano.

## Fluxos implementados, ainda sem validação fim a fim com provedor

POST /checkout: usuário verificado, plano ativo lido do banco, preço validado no
Stripe, throttle 30s e idempotency key. Retorna URL apenas do checkout Stripe.
POST /portal: usuário verificado, customer_id obtido de sua assinatura no banco.
POST /webhook: raw body limitado, HMAC SHA-256, timestamp de 5 minutos, eventos
idempotentes/transacionais, consulta canônica da assinatura e reconciliação de plano.

28 testes unitários incluem corpo adulterado, assinatura falsa, replay e payload
grande. SQL validou idempotência, anti-autopromoção, isolamento e acesso premium
com fixtures revertidas. Isso não substitui o teste real de checkout/webhooks.

## Pendências antes de produção

Configurar secrets e site HTTPS acessível, testar cadastro/e-mail, primeira conta
editorial, checkout, renovação, inadimplência, cancelamento, mudança de plano e cupons.
Auditar impostos, LGPD e configuração comercial. Produção permanece bloqueada até
nova implementação/revisão e autorização explícita de ativação de cobranças reais.
