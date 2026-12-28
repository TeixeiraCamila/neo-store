# Arquitetura e Organização

## 1. Visão arquitetural

Aplicação front-end estática, organizada por responsabilidades e
funcionalidades.

``` text
Vue Views
   |
   +--> Feature Components
   |       |
   |       +--> Pinia Cart Store
   |       +--> Catalog Data
   |       +--> Checkout Composable
   |
   +--> Payment Service
             |
             +--> Juntos Se Faz Adapter (somente se autorizado)
             |
             +--> Mock Adapter (fallback documentado)
```

Não existe servidor próprio, banco de dados ou API de catálogo.

## 2. Stack

-   Vue 3 + Composition API.
-   TypeScript em modo strict.
-   Vite.
-   Vue Router.
-   Pinia para carrinho compartilhado.
-   CSS puro com custom properties.
-   Vitest + Vue Test Utils.
-   Zod para validação, se a validação declarativa justificar a
    dependência.
-   Lucide Vue Next para ícones, se necessário.

## 3. Estrutura sugerida

``` text
src/
├── assets/
│   ├── images/
│   └── fonts/
├── components/
│   ├── layout/
│   │   ├── AppHeader.vue
│   │   ├── AppFooter.vue
│   │   └── AppContainer.vue
│   └── ui/
│       ├── BaseButton.vue
│       ├── BaseInput.vue
│       ├── BaseCard.vue
│       └── BaseAlert.vue
├── features/
│   ├── catalog/
│   │   ├── components/
│   │   │   └── ProductCard.vue
│   │   ├── data/
│   │   │   └── products.ts
│   │   └── types/
│   │       └── product.types.ts
│   ├── cart/
│   │   ├── components/
│   │   │   ├── CartItem.vue
│   │   │   └── CartSummary.vue
│   │   └── stores/
│   │       └── cart.store.ts
│   └── checkout/
│       ├── components/
│       │   ├── CheckoutForm.vue
│       │   ├── OrderSummary.vue
│       │   └── PaymentStatus.vue
│       ├── composables/
│       │   └── usePaymentFlow.ts
│       ├── services/
│       │   ├── payment.service.ts
│       │   ├── juntosefaz.adapter.ts
│       │   └── payment-mock.adapter.ts
│       ├── schemas/
│       │   └── checkout.schema.ts
│       └── types/
│           └── payment.types.ts
├── router/
│   └── index.ts
├── styles/
│   ├── design-tokens.css
│   ├── reset.css
│   └── global.css
├── views/
│   ├── HomeView.vue
│   ├── ProductDetailView.vue
│   ├── CheckoutView.vue
│   └── NotFoundView.vue
├── App.vue
└── main.ts
```

## 4. Responsabilidades

### Views

Compor a página e coordenar componentes. Evitar concentrar regras
complexas nas views.

### Catalog

Manter o modelo e os cinco produtos estáticos. Não criar camada HTTP
para dados locais.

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

Traduzir o contrato interno para o contrato externo da gateway ou
produzir resposta mock. O adaptador Juntos Se Faz só deve ser
implementado se a empresa autorizar credencial pública e uso direto do
browser.

## 5. Decisões arquiteturais (ADR)

### ADR-001 --- Catálogo estático

**Status:** aceito.

**Contexto:** somente cinco produtos e sem back-end.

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

**Decisão:** não simular endpoints para um catálogo fixo de cinco
produtos.

**Consequência:** dados locais simples; mock fica limitado ao pagamento
se integração segura não for possível.

## 6. Rotas

  Path                 Nome               View
  -------------------- ------------------ ---------------------
  `/`                  `home`             `HomeView`
  `/produto/:slug`     `product-detail`   `ProductDetailView`
  `/checkout`          `checkout`         `CheckoutView`
  `/:pathMatch(.*)*`   `not-found`        `NotFoundView`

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
