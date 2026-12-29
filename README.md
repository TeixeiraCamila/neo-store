# Neo Store

Loja virtual demonstrativa com estética neo-brutalista, desenvolvida para o desafio técnico de Desenvolvedor Front-end Júnior.

**Objetivo:** apresentar uma experiência de compra completa no front-end: catálogo, detalhe do produto, carrinho e resumo do pedido.

## Tecnologias

Vue 3, TypeScript, Vite, Vue Router, Pinia, CSS com design tokens, Vitest, ESLint, Oxlint e Prettier.

## Arquitetura

```text
View → componente → store (estado do carrinho)
```

| Pasta            | Responsabilidade         |
| ---------------- | ------------------------ |
| `src/views`      | Páginas                  |
| `src/components` | Componentes de interface |
| `src/stores`     | Carrinho                 |
| `src/types`      | Tipos e contratos        |
| `src/data`       | Catálogo de produtos     |

## Como executar

Requer Node.js `^22.18.0` ou `>=24.12.0`.

```sh
npm install
npm run dev
```

Não há banco de dados. O carrinho fica no navegador.

## Variáveis de ambiente

Nenhuma é necessária. O `.env.example` existe apenas para registrar isso: não há tokens nem segredos no projeto.

## Testes e qualidade

```sh
npm run test:unit
npm run type-check
npm run lint
npm run build
```

## API e Swagger

Não se aplica: o projeto não tem API própria.

## Uso de inteligência artificial

| Ferramenta | Onde foi usada                                                                                          |
| ---------- | ------------------------------------------------------------------------------------------------------- |
| Claude     | Análise do repositório e da proposta, sugestão de componentes e CSS mobile first, e redação deste README |

**Como revisei e testei:** o código foi revisado de forma estática (leitura dos componentes, do estado do carrinho e do roteamento) e verificado com as ferramentas do projeto: `npm run test:unit`, `npm run type-check`, `npm run lint` e `npm run build`, todos executados sem erros. O teste de montagem do `App` foi ajustado para instalar o Pinia e resolver as rotas.

## Deploy

Não publicado. O repositório inclui um `vercel.json` pronto para deploy estático em qualquer hospedagem (Vercel, Netlify, GitHub Pages com fallback de rota).
