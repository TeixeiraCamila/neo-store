# Neo Store

Pequena loja virtual demonstrativa desenvolvida como desafio técnico
para a vaga de Desenvolvedor Front-end Júnior.

> **Aviso:** preencher esta documentação de acordo com o que foi
> realmente implementado. Não afirmar integração real se o projeto
> utilizar mock.

## Tecnologias

-   Vue 3
-   TypeScript
-   Vite
-   Vue Router
-   Pinia
-   CSS
-   Vitest

## Funcionalidades

-   Catálogo com cinco produtos.
-   Página de detalhes.
-   Carrinho com atualização de quantidades.
-   Persistência local do carrinho.
-   Checkout com validação.
-   Fluxo de pagamento em staging autorizado ou mock identificado.

## Requisitos

-   Node.js (versão compatível com a versão do Vite utilizada).
-   npm.

## Instalação

``` bash
git clone <URL_DO_REPOSITORIO>
cd <NOME_DO_PROJETO>
npm install
npm run dev
```

## Comandos

``` bash
npm run dev
npm run build
npm run preview
npm run lint
npm run test:unit
```

Conferir os scripts disponíveis no `package.json`.

## Configuração

Copiar `.env.example` para `.env` se houver variáveis necessárias.

Não adicionar token privado da Juntos Se Faz ao front-end. Variáveis
`VITE_*` são públicas.

## Pagamento

Descrever aqui exatamente uma das opções:

### Opção A --- Integração staging autorizada

-   Identificar a credencial pública/client-side autorizada.
-   Informar endpoint e fluxo utilizados.
-   Explicar que staging é simulado e não movimenta dinheiro real.
-   Não publicar valores secretos.

### Opção B --- Mock demonstrativo

-   Explicar que a documentação da gateway utiliza Bearer Token e que
    não foi confirmada autorização para expor esse token no browser.
-   Informar que o projeto não possui back-end próprio por restrição do
    desafio.
-   Explicar que o adaptador mock demonstra estados e experiência de
    checkout, mas não envia uma transação real à Juntos Se Faz.
-   Identificar visualmente o mock na interface.

## Arquitetura

Resumir as responsabilidades de: - `features/catalog`: catálogo estático
e componentes de produto. - `features/cart`: store, cálculos e
persistência. - `features/checkout`: formulário, estados e serviços de
pagamento. - `router`: rotas da aplicação. - `components`: componentes
compartilhados.

## Testes

Descrever os testes implementados e como executá-los.

## Responsividade e acessibilidade

Informar breakpoints e verificações realizadas. Não declarar
conformidade não testada.

## Uso de IA

Documentar ferramentas de IA utilizadas, em quais etapas auxiliaram e
quais decisões/códigos foram revisados e validados manualmente.

## Deploy

Adicionar URL somente depois de publicar e testar a aplicação.

## Limitações conhecidas

Registrar limitações reais, especialmente relacionadas à autenticação da
gateway e à natureza simulada do ambiente.
