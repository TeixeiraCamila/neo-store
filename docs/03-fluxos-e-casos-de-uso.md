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

**Fluxo principal:** 1. Visitante acessa `/`. 2. Sistema apresenta seis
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

**Exceção:** slug inválido apresenta produto não encontrado.
Produto esgotado não pode ser adicionado.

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

1.  Visitante abre `/checkout` e vê o resumo do pedido.
2.  Preenche nome, e-mail e CPF.
3.  Erros aparecem junto aos campos.
4.  Com os dados válidos, o sistema libera Pix, cartão ou boleto.
5.  No cartão, preenche número, nome, validade e CVV.

## 6. Caso de uso: processar pagamento

1.  Usuário aciona "Iniciar pagamento"; a interface entra em `loading`.
2.  O mock responde `initiated` e a tela mostra o QR Code (Pix), o resumo
    do cartão ou o boleto de demonstração.
3.  Usuário aciona "Simular resposta da gateway" ou cancela.
4.  Sistema mostra o resultado, identificado como simulação.
5.  Em falha ou cancelamento, permite tentar novamente.

| URL                            | Resultado   |
| ------------------------------ | ----------- |
| `/checkout`                    | `success`   |
| `/checkout?pagamento=pending`  | `pending`   |
| `/checkout?pagamento=declined` | `failed`    |
| `/checkout?pagamento=error`    | `failed`    |

O carrinho só é limpo em `success`.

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
