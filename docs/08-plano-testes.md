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

## 3. Cenários unitários

### Catálogo

-   Retorna cinco produtos.
-   Busca por slug válido retorna produto correto.
-   Slug inválido retorna `undefined`/resultado ausente.

### Carrinho

-   Adicionar novo produto cria item com quantidade 1.
-   Adicionar produto existente incrementa quantidade.
-   Incrementar altera quantidade corretamente.
-   Decrementar não permite valor menor que 1.
-   Remover elimina o item.
-   Subtotal multiplica preço por quantidade.
-   Total soma os subtotais.
-   Restaurar storage inválido não quebra a aplicação.
-   Produtos removidos do catálogo são descartados ao restaurar.

### Pagamento

-   `pending` mapeia para `initiated`.
-   `approved` mapeia para `success`.
-   `declined` e `failed` mapeiam para `failed`.
-   Erro de rede não vira `cancelled`.
-   Resultado simulado mantém `simulated: true`.

## 4. Cenários de componentes

-   ProductCard mostra nome, preço e imagem.
-   CTA de adicionar fornece feedback.
-   CartItem apresenta controles com nomes acessíveis.
-   Checkout mostra erro junto ao campo inválido.
-   Botão fica desabilitado durante `loading`.
-   PaymentStatus apresenta texto de simulação quando aplicável.

## 5. Fluxos de ponta a ponta manuais

1.  Abrir Home e confirmar cinco produtos.
2.  Abrir detalhe de um produto.
3.  Adicionar ao carrinho.
4.  Voltar à Home e adicionar outro.
5.  Abrir checkout.
6.  Alterar quantidade e confirmar total.
7.  Enviar formulário inválido e verificar mensagens.
8.  Enviar formulário válido.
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

Ajustar aos scripts reais do `package.json`:

``` bash
npm run test:unit
npm run lint
npm run build
```

## 9. Critério de saída

Não considerar pronto se: - houver erro de build; - cálculo do carrinho
estiver incorreto; - checkout aceitar carrinho vazio; - botão permitir
envio duplicado; - resultado mock for apresentado como pagamento real; -
existir token privado no bundle; - houver overflow horizontal em 320px.
