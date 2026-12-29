# Neo Store

Loja virtual demonstrativa com estética neo-brutalista, desenvolvida para o desafio técnico de Desenvolvedor Front-end Júnior.

**Objetivo:** apresentar um fluxo de compra completo no front-end: catálogo, produto, carrinho, checkout e retorno do pagamento.

## Tecnologias

Vue 3, TypeScript, Vite, Vue Router, Pinia, CSS com design tokens, Vitest, ESLint, Oxlint e Prettier.

## Arquitetura

```text
View → composable → serviço de pagamento → adapter mock
```

| Pasta             | Responsabilidade               |
| ----------------- | ------------------------------ |
| `src/views`       | Páginas                        |
| `src/components`  | Componentes de interface       |
| `src/composables` | Estado do fluxo de pagamento   |
| `src/services`    | Serviço e adapter de pagamento |
| `src/stores`      | Carrinho                       |
| `src/types`       | Tipos e contratos              |

## Como executar

Requer Node.js `^22.18.0` ou `>=24.12.0`.

```sh
npm install
npm run dev
```

Não há banco de dados. O carrinho fica no navegador.

## Variáveis de ambiente

Nenhuma é necessária. O `.env.example` existe apenas para registrar isso: não há tokens nem segredos no projeto.

## Pagamento

### Integração escolhida

**Juntos Se Faz** (ambiente Staging), Pix. [Documentação](https://www.juntosefaz.com.br/gateway/docs).

A Pagsmile não foi usada porque o cadastro exige empresa com mais de um ano, requisito que não atendo.

### Limitação: o pagamento é um mock

A API documentada da Juntos Se Faz exige autenticação com Bearer token. Não encontrei na documentação consultada chave pública, SDK ou checkout destinado ao navegador.

O desafio proíbe back-end próprio e tokens privados no front-end. Por isso, seguindo a seção 3 da proposta, o projeto **não envia requisições à gateway**: o pagamento é um mock identificado na interface, e nenhuma cobrança ou aprovação real acontece.

### Fluxo

1. A pessoa revisa o carrinho e informa nome e e-mail.
2. Os campos são validados.
3. O mock gera um QR Code de demonstração, que não é um Pix válido.
4. A pessoa clica em "Simular confirmação" ou cancela.
5. A tela mostra o resultado, sempre identificado como simulação.

Estados: carregando, iniciado, sucesso, cancelado e falha. O carrinho só é limpo no sucesso simulado.

| URL                            | Cenário                  |
| ------------------------------ | ------------------------ |
| `/checkout`                    | Sucesso simulado         |
| `/checkout?pagamento=declined` | Recusa na confirmação    |
| `/checkout?pagamento=error`    | Falha ao gerar o QR Code |

Uma integração real exigiria um servidor para guardar o token, o que está fora do escopo.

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

| Ferramenta | Onde foi usada                                                                                                |
| ---------- | ------------------------------------------------------------------------------------------------------------- |
| Claude     | Análise do repositório e da proposta, sugestão de código do checkout, CSS mobile first e redação deste README |

**Como revisei e testei:** o código foi revisado de forma estática (leitura dos contratos de tipos, do fluxo de checkout e do uso da gateway) e verificado com as ferramentas do projeto: `npm run test:unit`, `npm run type-check`, `npm run lint` e `npm run build`, todos executados sem erros. Os testes do fluxo de pagamento foram ajustados para o fluxo real em duas etapas (geração do Pix e confirmação), o teste de montagem do `App` passou a instalar o Pinia e a documentação da Juntos Se Faz foi consultada diretamente para confirmar a ausência de SDK de navegador.

## Deploy

Não publicado. O repositório inclui um `vercel.json` pronto para deploy estático em qualquer hospedagem (Vercel, Netlify, GitHub Pages com fallback de rota).
