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
| `src/stores`      | Carrinho e estado de UI        |
| `src/types`       | Tipos e contratos              |
| `src/utils`       | Regras de validação            |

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

**Juntos Se Faz** (ambiente Staging). [Documentação](https://www.juntosefaz.com.br/gateway/docs). O mock simula os métodos que a gateway ofereceria: Pix, cartão de crédito e boleto.

A Pagsmile não foi usada porque abrir conta exige contrato empresarial e verificação KYC/AML — não é um cadastro que um candidato individual consiga concluir dentro do prazo do desafio.

### Limitação: por que o pagamento é um mock

O enunciado prevê esta situação quando a gateway exige operação exclusivamente server-side: _"explique essa limitação no README e demonstre a experiência do fluxo com um mock claramente identificado, sem simular uma aprovação real"_. É exatamente o caso da Juntos Se Faz — verificado empiricamente:

| Verificação                        | Resultado                                                                                                      |
| ---------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Autenticação                       | As 282 operações exigem `Authorization: Bearer`; não há chave pública, SDK ou checkout de navegador publicados |
| `OPTIONS` (preflight do navegador) | `HTTP 401` e nenhum cabeçalho `Access-Control-Allow-Origin`                                                    |
| `POST /payments` (resposta real)   | Sem `Access-Control-Allow-Origin`; `Cross-Origin-Resource-Policy: same-origin`                                 |
| Conclusão                          | O navegador bloqueia qualquer requisição direta da página à gateway                                            |

Portanto o projeto **não envia requisições à gateway**: sem back-end próprio (proibido pelo enunciado) e sem token no navegador (também proibido), não há como autenticar. O mock é identificado em toda a interface — aviso "Pagamento simulado com o mock autorizado pelo desafio. Nenhuma cobrança é feita." e mensagens sempre marcadas como "(mock)" ou "(simulação)" — e nenhuma aprovação real é simulada como real.

### Jornada do comprador

1. **Produto** — descrição, preço e disponibilidade. Produto esgotado mostra o aviso e o botão fica desativado.
2. **Carrinho** — itens, quantidade e valor total no drawer lateral.
3. **Identificação** — nome, e-mail e CPF, validados no momento do envio (e-mail, CPF com dígitos verificadores). Nenhum dado dessa etapa fica guardado no navegador.
4. **Pagamento** — aparece somente depois que a identificação está completa e válida; até lá a interface pede para concluir a etapa 3. Escolha do método simulado: Pix, cartão de crédito ou boleto. No cartão aparecem número (validação Luhn), nome, validade e CVV, com máscara enquanto digitado.
5. **Processamento** — a interface mostra carregamento e aguarda a resposta simulada da gateway; é possível cancelar.
6. **Resultado** — sucesso, pendência, cancelamento ou falha, sempre identificado como simulação.

O carrinho só é limpo no sucesso simulado; em pendência ele permanece para acompanhamento.

| URL                            | Resultado                        |
| ------------------------------ | -------------------------------- |
| `/checkout`                    | Sucesso simulado                 |
| `/checkout?pagamento=pending`  | Pendência (pagamento em análise) |
| `/checkout?pagamento=declined` | Falha (recusa simulada)          |
| `/checkout?pagamento=error`    | Falha ao iniciar o pagamento     |

O cancelamento é acionado pelo próprio botão "Cancelar pagamento" em qualquer etapa.

Além do carrinho (`neo-store-cart`), nenhum dado pessoal é persistido no navegador: o formulário de identificação vive só na memória da página e desaparece ao recarregar.

Uma integração real exigiria um servidor para guardar o token, o que está fora do escopo.

## Testes e qualidade

21 testes de unidade cobrindo as regras de validação (CPF, cartão, validade), os quatro resultados do mock (sucesso, pendência, falha, cancelamento) e a jornada do checkout do início ao fim — incluindo que o pagamento só é liberado após a identificação completa e que nada do comprador é persistido no navegador.

```sh
npm run test:unit
npm run type-check
npm run lint
npm run build
```

## API e Swagger

Não se aplica: o projeto não tem API própria.

## Uso de inteligência artificial

| Etapa        | Como foi usado                                                         |
| ------------ | ---------------------------------------------------------------------- |
| Planejamento | Análise do repositório e das regras do desafio                         |
| Código       | Telas, fluxo de checkout com mock, validações e QR Code                |
| CSS          | Ajustes mobile first                                                   |
| Testes       | Criação e correção dos testes automatizados                            |
| Documentação | README e arquivos de `docs/`                                           |
| Código morto | Busca por CSS e JavaScript sem uso, com Knip e conferência das classes |

A finalidade foi acelerar a implementação e a revisão dentro do prazo.

**Como revisei e testei:** executei os testes automatizados (21 passando), corrigi as falhas encontradas e revisei o código antes de aceitá-lo. Também rodei `type-check`, `lint` e `build`.

**Resultado da verificação de código morto:** encontrei e removi CSS sem uso `App.vue`, `CartSummary.vue` e `CheckoutView.vue`. Não encontrei funções JavaScript sem uso.

**Funcionalidades e trechos desenvolvidos com auxílio de IA, e a finalidade:** estrutura das telas e dos componentes; o fluxo completo de checkout (identificação, escolha de método, processamento e os quatro resultados); as regras de validação (CPF com dígitos verificadores, cartão com Luhn, validade e e-mail); os 21 testes automatizados; os ajustes de SEO e do favicon; e a redação deste README. A finalidade foi acelerar a implementação e a revisão de código, com o objetivo de entregar a experiência completa dentro do prazo.

**Como revisei e testei:** todo o código gerado foi lido e revisado antes de ser aceito e validado com as ferramentas do projeto: `npm run test:unit`, `npm run type-check`, `npm run lint` e `npm run build`, todos executados sem erros. Os testes cobrem a validação de CPF e cartão, os resultados do mock (incluindo pendência), a montagem do `App` e a jornada completa do checkout — identificação, escolha de método, processamento e resultado. A documentação da Juntos Se Faz foi consultada diretamente para confirmar a ausência de SDK de navegador, e o bloqueio de CORS foi verificado empiricamente antes de adotar o mock documentado.

## Deploy

Aplicação publicada na Vercel: https://neo-store-zeta.vercel.app/
