# Arquitetura e Organização

## 1. Visão arquitetural

Aplicação front-end estática, sem servidor, banco de dados ou API.

``` text
CheckoutView → usePaymentFlow → payment.service → payment-mock.adapter
      └─────→ cart store (Pinia) → catálogo estático
```

## 2. Stack

Vue 3 (Composition API), TypeScript, Vite, Vue Router, Pinia, CSS com
custom properties, `qrcode`, Vitest, Vue Test Utils, ESLint e Oxlint.

## 3. Estrutura sugerida

``` text
src/
├── __tests__/
├── components/   (cart, checkout, layout, product)
├── composables/  usePaymentFlow.ts
├── data/         products.ts
├── router/
├── services/     payment.service.ts, payment-mock.adapter.ts
├── stores/       cart.ts, ui.ts
├── styles/       design-tokens.css, reset.css, global.css
├── types/        cart.ts, payment.ts, product.ts
├── utils/        validation.ts
├── views/        HomeView, ProductView, CheckoutView
├── App.vue
└── main.ts
```

## 4. Responsabilidades

### Views

Compor a página e coordenar componentes. Evitar concentrar regras
complexas nas views.

### Catalog

Manter o modelo e os produtos estáticos. Sem camada HTTP.

### Cart Store

Gerenciar itens, quantidades, subtotal, total, remoção e persistência
local.

### Checkout

Coletar e validar os dados necessários, apresentar resumo e controlar
estados.

### Payment Service

Expor uma interface estável para iniciar pagamento. Não deve conhecer
detalhes visuais.

### Adapters

Implementar o contrato `PaymentAdapter`. Hoje existe apenas o mock.

## 5. Decisões arquiteturais (ADR)

### ADR-001 --- Catálogo estático

**Status:** aceito.

**Contexto:** somente seis produtos e sem back-end.

**Decisão:** armazenar os produtos em módulo TypeScript versionado.

**Consequência:** não há latência de API nem necessidade de mock server;
alterações de catálogo exigem alteração do código.

### ADR-002 --- Pinia para carrinho

**Status:** aceito.

**Contexto:** estado do carrinho é utilizado em mais de uma rota e no
cabeçalho.

**Decisão:** centralizar o carrinho em Pinia.

**Consequência:** componentes não precisam compartilhar estado por props
em cadeia; store deve manter regras e cálculos testáveis.

### ADR-003 --- localStorage apenas para carrinho

**Status:** aceito.

**Decisão:** persistir identificadores e quantidades. Não persistir
nome, e-mail ou outros dados pessoais.

**Consequência:** carrinho sobrevive a reload; dados devem ser validados
ao restaurar e itens inválidos descartados.

### ADR-004 --- Pagamento desacoplado

**Status:** aceito.

**Decisão:** usar contrato de serviço e adaptadores intercambiáveis.

**Consequência:** a UI não depende da implementação concreta e o mock
pode ser identificado sem fingir aprovação real.

### ADR-005 --- Sem mock API de catálogo

**Status:** aceito.

**Decisão:** não simular endpoints para um catálogo fixo de seis
produtos.

**Consequência:** dados locais simples; mock fica limitado ao pagamento
se integração segura não for possível.

## 6. Rotas

| Path             | Nome       | View           |
| ---------------- | ---------- | -------------- |
| `/`              | `home`     | `HomeView`     |
| `/produto/:slug` | `product`  | `ProductView`  |
| `/checkout`      | `checkout` | `CheckoutView` |

Na Vercel, `vercel.json` redireciona as rotas para `index.html`.

## 7. Padrões de implementação

-   Composition API e `<script setup lang="ts">`.
-   Tipos explícitos para dados e retornos.
-   Componentes reutilizáveis apenas quando houver repetição ou
    responsabilidade clara.
-   Evitar componentes genéricos excessivamente configuráveis.
-   Classes CSS sem estilos inline.
-   Manter cálculos de preço fora do template.
-   Tratar erros de parsing do `localStorage`.
-   Não usar `localStorage` para segredos ou dados pessoais.
