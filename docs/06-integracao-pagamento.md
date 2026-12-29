# Integração de Pagamento --- Juntos Se Faz

## 1. Objetivo

Demonstrar o fluxo de pagamento sem expor credenciais e sem back-end.

## 2. O que a gateway oferece

-   API REST em staging: `https://www.juntosefaz.com.br/gateway/api/v1`
-   Autenticação: `Authorization: Bearer SEU_TOKEN`
-   Não foi encontrada chave pública, SDK ou checkout para navegador.
-   Verificação de CORS registrada no `README.md`.

## 3. Decisão: mock

A seção 3 do desafio manda usar um mock identificado quando a gateway
exige operação server-side. Por isso:

-   o projeto **não envia requisições** à Juntos Se Faz;
-   não há token, função serverless ou proxy;
-   a interface avisa que o pagamento é simulado.

Pagsmile não foi usada porque a abertura de conta exige requisitos
empresariais que não puderam ser atendidos.

## 4. Funcionamento

`createPayment` devolve `initiated`; `confirmPayment` devolve `success`,
`pending` ou `failed`. O cenário é escolhido por `?pagamento=`. O
cancelamento é uma ação do usuário.

## 5. Estados

| Evento                | Estado      |
| --------------------- | ----------- |
| Antes de enviar       | `idle`      |
| Aguardando o mock     | `loading`   |
| Pagamento criado      | `initiated` |
| Em análise            | `pending`   |
| Aprovação simulada    | `success`   |
| Recusa ou erro        | `failed`    |
| Cancelamento          | `cancelled` |

## 6. Integração real (fora do escopo)

Exigiria um servidor para guardar o token e recalcular os valores.
