# Design System --- Neo Store

## 1. Direção visual

Neo-Brutalism básico: superfícies claras, cores de destaque, bordas
pretas marcadas e sombras duras. O resultado deve ser legível e
funcional, sem excesso de decoração.

## 2. Tokens de cor

``` css
:root {
  --color-bg: #FFFDF7;
  --color-surface: #FFFFFF;
  --color-ink: #000000;

  --color-primary: #FFDE59;
  --color-secondary: #FF5757;
  --color-accent: #5CE1E6;
  --color-success: #7ED957;
  --color-purple: #CB6CE6;

  --color-text-muted: #555555;
  --color-disabled: #E5E5E5;
}
```

Contraste de texto deve ser verificado, especialmente em labels e botões
coloridos. Não usar cor como único meio de comunicar estado.

## 3. Tipografia

  Token       Tamanho desktop       Peso Uso
  --------- ----------------- ---------- -----------------------
  Display                56px   800--900 Hero/título principal
  H1                     36px        800 Título da página
  H2                     24px   700--800 Seções
  H3                     20px        700 Card/produto
  Body                   16px   400--500 Texto
  Small                  14px   400--500 Texto auxiliar
  Label                  12px        700 Metadados

Em telas pequenas, reduzir display/H1 com `clamp()` para evitar quebra
excessiva. Fontes sugeridas: Space Grotesk para títulos e Inter para
corpo. JetBrains Mono pode ser usada em metadados.

## 4. Espaçamento

Escala base de 4px:

  Token          Valor
  ------------ -------
  `space-1`        4px
  `space-2`        8px
  `space-3`       12px
  `space-4`       16px
  `space-6`       24px
  `space-8`       32px
  `space-12`      48px
  `space-16`      64px

Aplicações: - Padding de card: 16px mobile; 20--24px desktop. - Gap
entre cards: 16px mobile; 24px desktop. - Botão: 12px 20px. - Input:
12px 14px. - Seções: 32px mobile; 48--64px desktop.

## 5. Bordas, raios e sombras

``` css
:root {
  --border-sm: 2px solid var(--color-ink);
  --border-md: 3px solid var(--color-ink);
  --border-lg: 4px solid var(--color-ink);

  --radius-sm: 4px;
  --radius-md: 8px;

  --shadow-sm: 3px 3px 0 var(--color-ink);
  --shadow-md: 5px 5px 0 var(--color-ink);
  --shadow-lg: 8px 8px 0 var(--color-ink);
}
```

## 6. Componentes

### ProductCard

-   Imagem com proporção consistente.
-   Nome, preço e ação clara.
-   Card inteiro não precisa ser clicável se já houver botão/link
    acessível.
-   Alt descritivo para imagem.

### BaseButton

Variantes: primary, secondary, outline, danger. Estados: default, hover,
focus-visible, active, disabled, loading. Alvo de toque recomendado:
pelo menos 44 × 44px.

### BaseInput

-   Label visível.
-   Texto de ajuda/erro associado.
-   Borda forte e foco evidente.
-   Erro não deve depender apenas da cor.

### CartItem

-   Nome, preço unitário, quantidade, subtotal e remover.
-   Controles acessíveis e com rótulos claros.

### PaymentStatus

-   Ícone e texto, não apenas cor.
-   Mensagem específica para pendente, aprovado, cancelado e falha.
-   Aviso explícito quando simulado.

## 7. Layout mobile first

Breakpoints de referência: - Base: 320--767px. - Tablet:
768px--1023px. - Desktop: 1024px ou mais.

### Home

-   Mobile: uma coluna de cards ou grid de duas colunas apenas quando
    houver espaço suficiente.
-   Tablet: duas colunas.
-   Desktop: três colunas.
-   Container centralizado e com largura máxima.

### Detalhe

-   Mobile: imagem primeiro, informações depois, CTA de largura ampla.
-   Desktop: imagem e informações em duas colunas.

### Checkout

-   Mobile: uma coluna, resumo antes do formulário ou em seção
    recolhível acessível.
-   Desktop: formulário e resumo em duas colunas.

## 8. Acessibilidade

-   Usar landmarks semânticos (`header`, `main`, `nav`, `footer`).
-   Hierarquia correta de headings.
-   Inputs com label.
-   Foco visível.
-   Contraste adequado.
-   Botões com texto ou nome acessível.
-   Mensagens de estado com `aria-live="polite"` quando apropriado.
-   Não usar placeholder como substituto de label.
-   Respeitar `prefers-reduced-motion`.

## 9. Movimento

Microinterações curtas: - Botão desloca levemente ao pressionar. -
Sombra muda de forma coerente. - Feedback de adicionar ao carrinho. -
Transições discretas entre estados.

Evitar animações que atrasem ações ou prejudiquem acessibilidade.
