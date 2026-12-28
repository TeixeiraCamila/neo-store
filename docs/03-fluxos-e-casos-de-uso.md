# Fluxos e Casos de Uso

## 1. Mapa de navegação

``` text
Home (/)
  ├── selecionar produto
  │     └── Detalhe (/produto/:slug)
  │             └── adicionar ao carrinho
  └── abrir carrinho/checkout
          └── Checkout (/checkout)
                  ├── validar dados
                  ├── iniciar pagamento
                  └── Resultado
                        ├── initiated / pending
                        ├── success / approved
                        ├── cancelled
                        └── failed / declined
```

## 2. Caso de uso: consultar catálogo

**Ator:** visitante.

**Pré-condição:** aplicação carregada.

**Fluxo principal:** 1. Visitante acessa `/`. 2. Sistema apresenta cinco
produtos. 3. Cada card apresenta imagem, nome, preço e ação para abrir
detalhes. 4. Visitante seleciona um produto. 5. Sistema navega para a
rota de detalhe correspondente.

**Exceções:** se os dados de imagem não carregarem, apresentar fallback
visual e texto alternativo adequado.

## 3. Caso de uso: consultar detalhe e adicionar ao carrinho

**Pré-condição:** slug corresponde a produto existente.

**Fluxo principal:** 1. Sistema apresenta imagem, nome, descrição, preço
e categoria. 2. Visitante escolhe quantidade válida. 3. Visitante aciona
"Adicionar ao carrinho". 4. Sistema adiciona o produto ou atualiza sua
quantidade. 5. Sistema atualiza o contador do carrinho. 6. Sistema
apresenta feedback acessível.

**Exceção:** slug inválido apresenta estado 404 da aplicação.

## 4. Caso de uso: editar carrinho

1.  Visitante abre o carrinho ou checkout.
2.  Sistema apresenta itens, quantidades, subtotais e total.
3.  Visitante aumenta/diminui quantidade ou remove item.
4.  Sistema recalcula os valores.
5.  Sistema persiste o carrinho atualizado.

**Regra:** não permitir quantidade zero; remoção deve ser uma ação
explícita.

## 5. Caso de uso: iniciar checkout

**Pré-condições:** carrinho possui pelo menos um item.

1.  Visitante abre `/checkout`.
2.  Sistema apresenta resumo calculado.
3.  Visitante preenche os campos necessários.
4.  Sistema valida os dados.
5.  Se houver erro, apresenta mensagens junto aos campos.
6.  Se válido, habilita o início do pagamento.

## 6. Caso de uso: processar pagamento

1.  Usuário aciona o botão de pagamento.
2.  Interface muda para `loading`.
3.  Sistema impede novo envio.
4.  Adaptador selecionado é executado.
5.  Resultado é normalizado para o contrato interno.
6.  Interface apresenta estado correspondente.
7.  Se `simulated` for verdadeiro, a interface exibe aviso explícito.

**Mapeamento de estados da gateway:**

  Gateway      Interface
  ------------ -------------
  `pending`    `initiated`
  `approved`   `success`
  `declined`   `failed`
  `failed`     `failed`

`cancelled` é reservado para cancelamento efetivo. Erro de rede, timeout
e erro de autenticação devem ser tratados como falhas, não como
cancelamento.

## 7. Estados de tela necessários

-   Loading de catálogo.
-   Catálogo disponível.
-   Catálogo vazio ou erro de carregamento.
-   Produto não encontrado.
-   Carrinho vazio.
-   Carrinho com itens.
-   Formulário inválido.
-   Pagamento em andamento.
-   Pagamento iniciado/pendente.
-   Sucesso de staging ou mock, com identificação de simulação.
-   Cancelamento.
-   Falha de pagamento ou de comunicação.
