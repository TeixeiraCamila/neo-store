# Modelo de Dados e Contratos TypeScript

## 1. Produto

``` ts
export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}
```

O catálogo deve conter cinco registros. Preços são números em BRL e
devem ser formatados na apresentação com
`Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })`.

## 2. Item do carrinho

``` ts
export interface CartItem {
  productId: Product['id'];
  quantity: number;
}
```

O carrinho armazena referência ao produto e quantidade. Dados de nome,
imagem e preço são obtidos do catálogo para evitar duplicação de
informações desatualizadas.

## 3. Estrutura de estado

``` ts
export interface CartState {
  items: CartItem[];
}
```

Valores derivados: - `itemCount`: soma das quantidades. - `subtotal`:
soma de preço × quantidade. - `isEmpty`: indica ausência de itens.

## 4. Pagamento

``` ts
export type PaymentStatus =
  | 'idle'
  | 'loading'
  | 'initiated'
  | 'success'
  | 'cancelled'
  | 'failed';

export type GatewayPaymentStatus =
  | 'pending'
  | 'approved'
  | 'declined'
  | 'failed';

export interface PaymentRequest {
  amount: number;
  currency: 'BRL';
  method: string;
  reference: string;
  description?: string;
  name?: string;
  email?: string;
}

export interface PaymentResult {
  status: PaymentStatus;
  gatewayStatus?: GatewayPaymentStatus;
  transactionId?: string;
  message?: string;
  environment?: 'staging';
  simulated: boolean;
}
```

O campo `simulated` é obrigatório para evitar ambiguidade na interface.
Não interpretar `pending` como `success`.

## 5. Contrato do serviço

``` ts
export interface PaymentAdapter {
  createPayment(request: PaymentRequest): Promise<PaymentResult>;
}
```

A implementação escolhida deve cumprir esse contrato. A UI chama o
serviço e não deve importar diretamente o adaptador concreto.

## 6. Persistência

Chave sugerida:

``` text
neo-store:cart:v1
```

Exemplo de valor persistido:

``` json
{
  "items": [
    {
      "productId": "product-001",
      "quantity": 2
    }
  ]
}
```

Regras: - Validar estrutura ao ler. - Descartar produtos inexistentes. -
Descartar quantidades não inteiras ou menores que 1. - Tratar JSON
inválido sem quebrar a aplicação. - Não guardar dados do formulário de
checkout.

## 7. Dinheiro

Para o escopo atual, usar valores em BRL e cálculos centralizados.
Evitar cálculos duplicados em componentes. Para maior robustez, valores
monetários podem ser representados em centavos inteiros no domínio e
convertidos para reais apenas na integração/apresentação. Se optar por
`number` em reais, testar arredondamento e formatação.

## 8. Dados de checkout

Coletar somente campos exigidos pelo fluxo confirmado da gateway. Não
definir CPF, telefone ou endereço como obrigatórios sem necessidade
documentada.

O contrato do formulário deve ser criado depois da decisão de
integração, para não coletar dados sem finalidade.
