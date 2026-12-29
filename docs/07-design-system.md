# Design System --- Neo Store

## 1. Direção visual

Neo-Brutalism básico: superfícies claras, cores de destaque, bordas
pretas marcadas e sombras duras. O resultado deve ser legível e
funcional, sem excesso de decoração.

## 2. Tokens de cor

Todos os tokens ficam em `src/styles/design-tokens.css`:

``` css
:root {
  /* Colors */
  --nb-bg: #fffdf7;
  --nb-surface: #ffffff;
  --nb-ink: #000000;

  --nb-primary: #f5c84c;
  --nb-secondary: #ff5757;
  --nb-accent: #5ce1e6;
  --nb-success: #7ed957;
  --nb-purple: #cb6ce6;

  /* Borders */
  --nb-border-sm: 2px solid var(--nb-ink);
  --nb-border-md: 3px solid var(--nb-ink);
  --nb-border-lg: 4px solid var(--nb-ink);

  /* Radius */
  --nb-radius-sm: 4px;
  --nb-radius-pill: 9999px;

  /* Shadows */
  --nb-shadow-sm: 3px 3px 0 var(--nb-ink);
  --nb-shadow-md: 5px 5px 0 var(--nb-ink);
  --nb-shadow-lg: 8px 8px 0 var(--nb-ink);

  /* Typography */
  --font-display: 'Space Grotesk', sans-serif;
  --font-body: 'Inter', sans-serif;
  --font-mono: monospace;

  --text-display: 3.5rem;
  --text-h1: 2.25rem;
  --text-h2: 1.5rem;
  --text-body: 1rem;
  --text-label: 0.75rem;

  /* Spacing */
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-12: 3rem;
  --space-16: 4rem;
}
```

Não usar cor como único meio de comunicar estado.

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

Ver os tokens `--nb-border-*`, `--nb-radius-*` e `--nb-shadow-*` acima.

## 6. Componentes

### ProductCard

-   Imagem com proporção consistente.
-   Nome, preço e ação clara.
-   Card inteiro não precisa ser clicável se já houver botão/link
    acessível.
-   Alt descritivo para imagem.

### Botões e campos

Label visível, erro em texto, foco evidente e alvo de toque confortável.

### CartItem

-   Nome, preço unitário, quantidade, subtotal e remover.
-   Controles acessíveis e com rótulos claros.

### Resultado do pagamento

Título e mensagem em texto, não apenas cor, com aviso de simulação.

## 7. Layout mobile first

O checkout parte do celular e amplia em `48rem`. Outras telas também
usam `max-width` para ajustes.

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
