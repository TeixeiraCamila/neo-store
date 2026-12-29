# Neo Store --- Índice da documentação

## Visão geral

Projeto de loja virtual demonstrativa para o desafio técnico da Juntos
Se Faz.

-   **Stack:** Vue 3, TypeScript, Vite.
-   **Navegação:** Vue Router.
-   **Estado compartilhado:** Pinia.
-   **Persistência local:** `localStorage` somente para o carrinho.
-   **Catálogo:** seis produtos estáticos (um esgotado), versionados no repositório.
-   **Pagamento:** mock identificado (Pix, cartão e boleto). A API da
    Juntos Se Faz exige Bearer Token, que não pode ficar no navegador.
-   **Deploy:** Vercel.
-   **Interface:** Neo-Brutalism básico, mobile first.
-   **Restrições:** sem back-end próprio, banco de dados ou serviço
    pago.

## Documentos

  ---------------------------------------------------------------------------
  Arquivo                                 Finalidade
  --------------------------------------- -----------------------------------
  `01-visao-produto-e-escopo.md`          Objetivo, público, escopo e fora de
                                          escopo

  `02-requisitos-e-criterios-aceite.md`   Requisitos funcionais e não
                                          funcionais

  `03-fluxos-e-casos-de-uso.md`           Jornadas e regras de navegação

  `04-arquitetura-e-organizacao.md`       Arquitetura, módulos e estrutura de
                                          pastas

  `05-modelo-dados-e-contratos.md`        Tipos TypeScript e regras de dados

  `06-integracao-pagamento.md`            Estratégia da gateway, segurança e
                                          fallback mock

  `07-design-system.md`                   Tokens, tipografia, espaçamento e
                                          responsividade

  `08-plano-testes.md`                    Estratégia e cenários de teste

  `09-plano-implementacao-e-git.md`       Fases, entregas e commits

  `10-readme-modelo.md`                   Modelo de README para o repositório
  ---------------------------------------------------------------------------

## Ordem recomendada de leitura e execução

1.  Visão de produto e escopo.
2.  Requisitos e critérios de aceite.
3.  Fluxos e casos de uso.
4.  Arquitetura e organização.
5.  Modelo de dados e contratos.
6.  Integração de pagamento.
7.  Design system.
8.  Plano de testes.
9.  Plano de implementação.
10. README final, preenchido após a implementação.

## Premissas e decisões pendentes

-   Decisão tomada: usar o mock previsto na seção 3 do desafio
    (ver `06-integracao-pagamento.md`).
-   Nenhuma requisição é enviada à gateway e nenhum valor é cobrado.
