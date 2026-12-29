# Requisitos e Critérios de Aceite

## 1. Requisitos funcionais

| ID    | Requisito              | Critério de aceite                                                                      |
| :---- | :--------------------- | :-------------------------------------------------------------------------------------- |
| RF-01 | Exibir catálogo        | Home apresenta seis produtos com imagem, nome e preço.                      |
| RF-02 | Abrir detalhe          | Selecionar um card abre `/produto/:slug` com os dados do produto correto.               |
| RF-03 | Produto inexistente    | Slug inválido apresenta estado de não encontrado e caminho de retorno à loja.           |
| RF-04 | Adicionar ao carrinho  | Ação adiciona o produto ou incrementa sua quantidade, sem criar duplicatas indevidas.   |
| RF-05 | Atualizar quantidade   | Quantidade pode ser aumentada ou reduzida, nunca abaixo de 1.                           |
| RF-06 | Remover item           | Usuário consegue remover um item do carrinho.                                           |
| RF-07 | Calcular total         | Subtotal e total são calculados a partir de preço e quantidade.                         |
| RF-08 | Persistir carrinho     | Ao recarregar a página, os itens do carrinho são restaurados.                           |
| RF-09 | Checkout               | Checkout apresenta resumo atualizado e formulário necessário ao fluxo escolhido.        |
| RF-10 | Validar formulário     | Nome, e-mail e CPF (e os dados do cartão, quando escolhido) são validados antes do envio. |
| RF-11 | Evitar envio duplicado | Durante `loading`, novo envio é bloqueado.                                              |
| RF-12 | Exibir estados         | Interface distingue `loading`, `initiated`, `pending`, `success`, `cancelled` e `failed`. |
| RF-13 | Sinalizar simulação    | Todo resultado mock ou staging simulado informa que não é pagamento real.               |
| RF-14 | Carrinho vazio         | Checkout impede iniciar pagamento e oferece retorno ao catálogo.                        |
| RF-15 | Escolher método        | Pix, cartão e boleto aparecem após a identificação válida.                              |
| RF-16 | Produto esgotado       | Página do produto mostra o aviso e desativa a compra.                                   |

## 2. Requisitos não funcionais

| ID     | Requisito        | Critério de aceite                                             |
| :----- | :--------------- | :------------------------------------------------------------- |
| RNF-01 | Mobile first     | Layout parte de 320px e adapta-se a telas maiores.             |
| RNF-02 | Responsividade   | Sem overflow horizontal em 320px, 375px, 768px e desktop.      |
| RNF-03 | Acessibilidade   | Inputs têm labels, botões têm nomes acessíveis e foco visível. |
| RNF-04 | Segurança        | Nenhum segredo privado é incluído no bundle ou repositório.    |
| RNF-05 | Tipagem          | TypeScript `strict`; evitar `any` sem justificativa.           |
| RNF-06 | Manutenibilidade | Componentes e serviços têm responsabilidades claras.           |
| RNF-07 | Feedback         | Ações e erros possuem retorno visual e semântico.              |
| RNF-08 | Custo            | Não depender de infraestrutura paga ou back-end próprio.       |
| RNF-09 | Qualidade        | Build, lint e testes executam sem falhas.                      |

## 3. Regras de negócio

- RN-01: apenas produtos existentes no catálogo podem ser adicionados.
- RN-02: quantidade mínima por item é 1.
- RN-03: ao adicionar novamente um produto existente, incrementar a quantidade.
- RN-04: preço unitário é definido pelo catálogo; não pode ser editado no checkout.
- RN-05: subtotal do item = preço unitário × quantidade.
- RN-06: total do pedido = soma dos subtotais; não há frete ou desconto no escopo inicial.
- RN-07: carrinho vazio não permite iniciar checkout.
- RN-08: resultado `pending` não pode ser exibido como aprovado.
- RN-09: `cancelled` só representa cancelamento real no fluxo ou ação explícita; falha de rede não é cancelamento.
- RN-10: qualquer resposta simulada deve ser identificada visualmente.

## 4. Critérios gerais de aceite

A funcionalidade será considerada pronta quando:

- atender ao requisito associado;
- apresentar estados de carregamento, vazio e erro quando aplicáveis;
- funcionar por teclado nas ações essenciais;
- não quebrar em viewport mobile;
- possuir teste para regra crítica;
- não introduzir segredo, dado pessoal desnecessário ou dependência paga.
