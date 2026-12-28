# Neo Store --- Índice da documentação

## Visão geral

Projeto de loja virtual demonstrativa para o desafio técnico da Juntos
Se Faz.

-   **Stack:** Vue 3, TypeScript, Vite.
-   **Navegação:** Vue Router.
-   **Estado compartilhado:** Pinia.
-   **Persistência local:** `localStorage` somente para o carrinho.
-   **Catálogo:** cinco produtos estáticos, versionados no repositório.
-   **Pagamento:** integração Juntos Se Faz em staging, somente se
    houver credencial oficialmente autorizada para uso no navegador;
    caso contrário, mock claramente identificado.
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

-   O tema comercial e os cinco produtos ainda podem ser definidos; os
    documentos não inventam produtos finais.
-   O uso direto do Bearer Token no navegador não está autorizado pela
    documentação consultada. Não expor token privado.
-   Confirmar com a Juntos Se Faz se existe credencial
    pública/client-side e suporte a CORS. Se não existir, utilizar o
    mock previsto no desafio.
-   A integração em staging, mesmo quando disponível, é simulada e não
    representa pagamento real.
