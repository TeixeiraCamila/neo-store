# Plano de Testes --- Neo Store

## 1. Objetivo

Verificar regras de negócio, estado compartilhado, validação, navegação,
acessibilidade essencial e tratamento do fluxo de pagamento.

## 2. Estratégia

-   **Unitários:** funções de cálculo, normalização e validação.
-   **Store:** ações e getters do carrinho.
-   **Componentes:** interação e feedback.
-   **Integração de UI:** navegação entre páginas e fluxo principal.
-   **Manual responsivo:** viewport mobile, tablet e desktop.
-   **Segurança:** inspeção do bundle e repositório para garantir
    ausência de segredos.

## 3. Testes automatizados

| Arquivo                  | Cobre                                             |
| ------------------------ | ------------------------------------------------- |
| `validation.spec.ts`     | E-mail, CPF, cartão, validade e CVV               |
| `usePaymentFlow.spec.ts` | Estados do mock, cancelamento e reinício          |
| `CheckoutView.spec.ts`   | Jornada do checkout e dados não persistidos       |
| `App.spec.ts`            | Montagem da aplicação                             |

## 4. Lacunas

Carrinho e catálogo não têm testes próprios; são verificados manualmente.

## 5. Fluxos de ponta a ponta manuais

1.  Abrir Home e confirmar seis produtos.
2.  Abrir detalhe de um produto.
3.  Adicionar ao carrinho.
4.  Voltar à Home e adicionar outro.
5.  Abrir checkout.
6.  Alterar quantidade e confirmar total.
7.  Enviar formulário inválido e verificar mensagens.
8.  Preencher dados válidos, escolher o método e iniciar.
9.  Verificar estado de carregamento e bloqueio de duplo envio.
10. Verificar resultado mock ou staging e aviso de simulação.

## 6. Matriz responsiva

  Viewport     Verificações
  ------------ -------------------------------------
  320 × 568    Sem overflow, controles utilizáveis
  375 × 812    Hierarquia e espaçamento
  430 × 932    Layout mobile amplo
  768 × 1024   Grid e navegação tablet
  1024 × 768   Layout desktop inicial
  1440 × 900   Container e densidade visual

## 7. Acessibilidade manual

-   Navegar por Tab e Shift+Tab.
-   Acionar botões por teclado.
-   Verificar foco visível.
-   Conferir labels e mensagens de erro.
-   Verificar ordem de headings.
-   Confirmar que estados são comunicados por texto e não apenas cor.

## 8. Comandos

``` bash
npm run test:unit -- --run
npm run type-check
npm run lint
npm run build
```

## 9. Critério de saída

Não considerar pronto se: - houver erro de build; - cálculo do carrinho
estiver incorreto; - checkout aceitar carrinho vazio; - botão permitir
envio duplicado; - resultado mock for apresentado como pagamento real; -
existir token privado no bundle; - houver overflow horizontal em 320px.
