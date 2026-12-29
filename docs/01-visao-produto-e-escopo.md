# Visão de Produto e Escopo --- Neo Store

## 1. Objetivo

Construir uma pequena loja virtual demonstrativa que permita ao
visitante consultar seis produtos, visualizar detalhes, montar um
carrinho e avançar para um checkout com feedback claro do fluxo de
pagamento.

O projeto será avaliado como aplicação front-end. A prioridade é
demonstrar domínio de Vue 3, TypeScript, organização, responsividade,
validação, estados de interface e tratamento seguro da integração de
pagamento.

## 2. Problema e proposta

O usuário precisa conseguir entender rapidamente o catálogo, selecionar
um produto, revisar os itens e concluir o fluxo demonstrativo sem
confusão ou perda do carrinho durante a navegação.

A Neo Store oferece: - Catálogo reduzido com seis produtos. - Página
individual de produto. - Carrinho compartilhado entre páginas. -
Checkout com resumo e validação. - Fluxo de pagamento
mock explicitamente identificado.

## 3. Objetivos

### Objetivos principais

- Demonstrar um fluxo de compra completo no navegador.
- Manter a experiência mobile first.
- Evitar infraestrutura desnecessária.
- Isolar a lógica de pagamento para permitir troca entre gateway e
  mock.
- Não expor credenciais privadas.

### Indicadores de conclusão

- As três rotas principais funcionam.
- Os seis produtos são apresentados corretamente.
- O carrinho atualiza quantidades e totais.
- O checkout valida os dados antes de iniciar o pagamento.
- Todos os estados de pagamento previstos possuem feedback.
- A interface não apresenta overflow horizontal em 320px.
- Build, lint e testes passam.
- README explica claramente a natureza do pagamento.

## 4. Usuários e necessidades

**Visitante/cliente** - Quer conhecer os produtos e seus preços. - Quer
ver informações essenciais antes de adicionar ao carrinho. - Quer
revisar quantidade e total. - Quer saber se o envio está em andamento,
foi concluído, cancelado ou falhou.

**Avaliador técnico** - Precisa entender decisões de arquitetura. -
Precisa verificar o uso da gateway ou a justificativa do mock. - Precisa
localizar requisitos, testes, limitações e instruções de execução.

## 5. Escopo funcional

### Incluído

- Home com seis produtos, com aviso de esgotado.
- Detalhe de produto por slug.
- Adicionar ao carrinho.
- Atualizar quantidade.
- Remover item.
- Exibir subtotal e total.
- Persistir carrinho no `localStorage`.
- Checkout com dados estritamente necessários.
- Validação e feedback.
- Estados `idle`, `loading`, `initiated`, `pending`, `success`,
  `cancelled` e `failed`.
- Pix, cartão e boleto simulados.
- Adaptador de pagamento com contrato comum.
- Layout responsivo e acessível.

### Fora de escopo

- Cadastro/login (a identificação do checkout não cria conta).
- Back-end próprio.
- Banco de dados.
- Painel administrativo.
- Estoque em tempo real.
- Gestão de pedidos.
- Cupons, frete e cálculo tributário.
- Pagamento de produção ou captura de dinheiro real.
- Persistência de dados pessoais do checkout.

## 6. Premissas

- O catálogo é estático e mantido no repositório.
- O preço usado no checkout vem do catálogo e das quantidades do
  carrinho.
- `localStorage` guarda apenas itens e quantidades, não dados
  pessoais.

## 7. Restrições

- Não colocar Bearer Token privado em `VITE_*`.
- Não criar proxy ou função serverless para contornar a ausência de
  back-end.
- Não apresentar resultado mock como transação real.
- Não solicitar dados pessoais que não sejam exigidos pelo fluxo
  adotado.
- Não confiar em valores monetários enviados ou alterados pelo
  cliente.
