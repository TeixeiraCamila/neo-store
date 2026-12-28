# Plano de Implementação e Git

## 1. Estratégia

Implementar em incrementos pequenos, garantindo que cada fase gere uma
parte executável. Priorizar primeiro a viabilidade da gateway e depois a
experiência principal da loja.

## 2. Fases

### Fase 0 --- Viabilidade da gateway

Entregáveis: - Revisão da documentação oficial. - Confirmação de
credencial pública/client-side, CORS e SDK/checkout hospedado. -
Verificação de custos. - Decisão documentada entre integração
browser-side autorizada e mock.

Critério de saída: estratégia de pagamento definida sem expor segredo.

### Fase 1 --- Fundação

Entregáveis: - Vue 3 + TypeScript + Vite. - Vue Router. - Pinia. -
TypeScript strict. - ESLint e Prettier. - Tokens, reset e estilos
globais. - Layout mobile first inicial.

Critério de saída: aplicação inicia, navegação funciona e build passa.

### Fase 2 --- Catálogo e detalhe

Entregáveis: - Modelo `Product`. - Arquivo com cinco produtos. -
ProductCard. - Home. - Detalhe por slug. - Estado de produto não
encontrado.

Critério de saída: os cinco produtos aparecem e cada detalhe apresenta o
produto correto.

### Fase 3 --- Carrinho

Entregáveis: - Pinia store. - Adicionar, remover e alterar quantidade. -
Cálculos centralizados. - Persistência local do carrinho. - Contador no
cabeçalho.

Critério de saída: estado consistente entre rotas e reload.

### Fase 4 --- Checkout

Entregáveis: - Resumo do pedido. - Formulário com campos necessários. -
Validação. - Carrinho vazio tratado. - Estados de envio.

Critério de saída: dados inválidos não iniciam pagamento.

### Fase 5 --- Pagamento

Entregáveis: - Contrato `PaymentAdapter`. - Serviço de pagamento. -
Adaptador Juntos Se Faz autorizado ou mock. - Normalização de status. -
Tratamento de erros. - Aviso de staging/simulação.

Critério de saída: fluxo completo demonstrável e honesto.

### Fase 6 --- Qualidade e entrega

Entregáveis: - Testes. - Revisão de responsividade e acessibilidade. -
README final. - Verificação de segurança. - Deploy gratuito, se
viável. - Revisão de histórico Git.

Critério de saída: checklist de entrega concluído.

## 3. Sequência sugerida de commits

``` text
chore: scaffold Vue 3 app with TypeScript and Vite
chore: configure router and Pinia
style: add neo-brutalism design tokens
style: add mobile-first global styles
feat: add static product catalog
feat: build responsive home product grid
feat: add product detail route
feat: add cart store and item calculations
feat: persist cart in local storage
feat: build checkout summary and form
feat: add checkout validation
feat: add payment adapter contract
feat: add clearly identified payment mock
test: cover cart calculations and payment states
docs: document architecture and payment limitations
docs: add setup and usage instructions
```

Se integração oficial browser-side for confirmada, substituir o commit
do mock por uma mensagem que descreva a integração efetivamente
implementada.

## 4. Definition of Done

Uma tarefa está concluída quando: - atende ao critério de aceite; -
funciona em viewport mobile; - possui tratamento de erro/estado vazio
pertinente; - não introduz segredo; - passa lint e testes
relacionados; - código está formatado; - commit tem escopo claro; -
documentação é atualizada quando uma decisão muda.

## 5. Riscos e mitigação

  -----------------------------------------------------------------------
  Risco                   Impacto                 Mitigação
  ----------------------- ----------------------- -----------------------
  Token privado exigido   Integração direta       Confirmar credencial
                          inviável                pública; usar mock
                                                  transparente se
                                                  necessário

  CORS bloqueia browser   Chamada não funciona    Confirmar origens e
                                                  suporte antes de
                                                  codificar

  Escopo crescer          Atraso                  Manter cinco produtos e
                                                  fluxo mínimo

  Persistência inválida   Erro ao carregar        Validar JSON e
                                                  descartar dados
                                                  inválidos

  Confusão entre pending  UX enganosa             Normalizar status e
  e success                                       testar

  Dados pessoais          Risco de privacidade    Não persistir
  persistidos                                     formulário
  -----------------------------------------------------------------------

## 6. Prioridade em caso de pouco tempo

1.  Catálogo e navegação.
2.  Detalhe de produto.
3.  Carrinho com cálculos corretos.
4.  Checkout validado.
5.  Pagamento ou mock transparente.
6.  Estados e erros.
7.  Responsividade e acessibilidade.
8.  Testes e README.
