# Integração de Pagamento --- Juntos Se Faz

## 1. Objetivo

Demonstrar um fluxo de pagamento no contexto do desafio sem expor
credenciais privadas nem criar back-end próprio.

## 2. Informações documentadas

-   Base URL: `https://www.juntosefaz.com.br/gateway/api/v1`
-   Autenticação documentada: `Authorization: Bearer SEU_TOKEN`
-   Endpoint de criação: `POST /payments`
-   Formato: REST/JSON.
-   Staging: operações simuladas, sem persistência e sem movimentação
    financeira.
-   O código PIX retornado no ambiente demonstrativo não pode ser pago.

## 3. Risco de autenticação

A presença de `Authorization: Bearer SEU_TOKEN` indica que a requisição
depende de token. A documentação consultada não confirma que esse token
seja público ou autorizado para uso no browser.

Não colocar token privado em: - `VITE_*`; - arquivos `.ts` ou `.vue`; -
`localStorage` ou `sessionStorage`; - repositório Git; - logs ou
screenshots.

Variáveis `VITE_*` são incorporadas ao bundle e podem ser lidas pelos
visitantes.

## 4. Gate de decisão antes de implementar

Confirmar com a Juntos Se Faz: 1. Existe chave pública ou credencial
client-side? 2. O token de staging fornecido é explicitamente seguro
para exposição pública? 3. A API aceita requisições diretas do
navegador? 4. Quais origens CORS são permitidas? 5. Existe SDK
JavaScript ou checkout hospedado oficialmente suportado? 6. Quais campos
são obrigatórios no request?

Guardar a resposta em `docs/payment-integration-evidence.md` ou
registrar a conclusão neste documento.

## 5. Cenário A --- Integração browser-side oficialmente autorizada

Somente se a empresa confirmar credencial pública e fluxo
browser-side: - utilizar apenas credencial declarada pública; - seguir
endpoint, payload e headers oficiais; - não assumir CORS: validar em
ambiente real; - normalizar respostas para `PaymentResult`; - tratar
400, 401, 413, 429, 500 e 503; - não registrar token ou dados pessoais
em logs; - identificar ambiente staging e simulação na UI.

Não desenvolver com base em suposição de que qualquer Bearer Token pode
ser público.

## 6. Cenário B --- Mock explícito

Se o token for privado ou não houver integração browser-side
suportada: - usar `payment-mock.adapter.ts`; - manter a mesma interface
`PaymentAdapter`; - produzir estados previsíveis para teste; - mostrar
aviso persistente: "Demonstração --- pagamento simulado. Nenhuma
cobrança foi realizada"; - documentar por que a integração direta não
foi feita; - não afirmar que o mock enviou requisição à Juntos Se Faz.

O mock deve ser determinístico ou permitir cenários de teste
controlados, sem confundir demonstração com aprovação real.

## 7. Estados e tratamento

  -----------------------------------------------------------------------
  Evento/retorno          Estado interno          Comportamento
  ----------------------- ----------------------- -----------------------
  Antes de enviar         `idle`                  Botão disponível

  Requisição em curso     `loading`               Bloquear duplo envio

  Gateway `pending`       `initiated`             Informar que aguarda
                                                  conclusão

  Gateway `approved`      `success`               Mostrar aprovado no
                                                  ambiente de staging

  Gateway `declined`      `failed`                Informar recusa

  Gateway `failed`        `failed`                Informar falha

  Cancelamento explícito  `cancelled`             Informar cancelamento

  Timeout/rede            `failed`                Informar falha de
                                                  comunicação
  -----------------------------------------------------------------------

## 8. Configuração

Enquanto a integração pública não estiver confirmada:

``` env
VITE_PAYMENT_MODE=mock
VITE_GATEWAY_BASE_URL=https://www.juntosefaz.com.br/gateway/api/v1
```

Não criar `VITE_GATEWAY_TOKEN` para guardar token privado.

## 9. Critérios de aceite

-   O checkout utiliza o contrato do serviço.
-   A UI não conhece detalhes de autenticação.
-   Token privado não aparece no bundle.
-   Erros de rede e respostas inesperadas são tratados.
-   Estado pendente não é confundido com sucesso.
-   Mock é identificado claramente.
-   README descreve exatamente o que foi integrado e o que foi simulado.
