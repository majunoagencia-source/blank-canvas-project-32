# Pagamentos — Mercado Pago

Provedor escolhido pelo usuário em 01/12/2026. Stripe foi retirado da interface e do
handler ativo. A integração Mercado Pago ainda NÃO está implementada de ponta a ponta.
Checkout, cancelamento, histórico e concessão de acesso por pagamento estão bloqueados.
Planos locais continuam editáveis; nenhum preço comercial foi inventado.

## Próxima implementação

- Criar assinatura pendente por POST /preapproval, preço/periodicidade lidos no servidor.
- Associar external_reference a uma intenção privada de checkout, com snapshot do plano.
- Verificar x-signature com HMAC SHA-256 do manifesto data.id/request-id/ts.
- Consultar assinatura, fatura e pagamento canônicos; autorização da assinatura sozinha
  não comprova pagamento. Liberar premium apenas após pagamento aprovado e reconciliado.
- Idempotência, validação de vendedor, moeda/valor, conta de teste e isolamento por usuário.
- Cancelamento autenticado e histórico próprios; não existe aqui um portal implementado.
- Testar renovação, atraso, duplicidade, replay e cancelamento antes de ativar.

Não identificar ambiente pelo prefixo do Access Token: a documentação de assinaturas
permite APP_USR em credenciais de teste. Validar a conta/ambiente de teste no servidor.

## Credenciais

Quando necessárias, configurar Access Token e segredo de webhook no painel seguro do
Supabase. Nunca colar secrets no chat, frontend ou GitHub. BASE_SITE_URL deve ser a
origem HTTPS do app. Credenciais ainda não foram configuradas ou validadas.

Endpoint reservado: https://ftrooxptrpdrqkrbzels.supabase.co/functions/v1/base-billing/webhook
O handler responde 503 em todas as rotas enquanto esta implementação estiver bloqueada.
Não retorna sucesso para notificações que não foram processadas.

## Referências oficiais

- [Criar assinatura](https://www.mercadopago.com.br/developers/pt/reference/online-payments/subscriptions/create-preapproval/post)
- [Webhooks](https://www.mercadopago.com.br/developers/pt/docs/checkout-pro-orders/resources/notifications/webhooks)
- [Credenciais](https://www.mercadopago.com.br/developers/pt/docs/subscriptions/additional-content/your-integrations/credentials)

O campo legado plans.stripe_price_id e migrations anteriores foram preservados para
não apagar histórico. Não são usados pelo app. Os testes de assinatura Stripe ainda
registram o algoritmo legado; não validam Mercado Pago e serão substituídos na integração.
