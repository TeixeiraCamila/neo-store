# Modelo de Dados e Contratos TypeScript

## 1. Produto

``` ts
export interface Product {
  id: number;
  slug: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  available: boolean;
}
```

O catálogo deve conter seis registros. Preços são números em BRL e
devem ser formatados na apresentação com
`Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })`.

## 2. Item do carrinho

``` ts
export interface CartItem {
  productSlug: string;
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
  | 'pending'
  | 'success'
  | 'cancelled'
  | 'failed'

export type PaymentMethod = 'pix' | 'card' | 'boleto'

export interface CardDetails {
  number: string
  holder: string
  expiry: string
  cvv: string
}

export interface PaymentRequest {
  amount: number
  currency: 'BRL'
  method: PaymentMethod
  reference: string
  name: string
  email: string
  cpf: string
  card?: CardDetails
}

export interface PaymentResult {
  status: PaymentStatus
  transactionId?: string
  message?: string
  simulated: boolean
}

export interface PaymentAdapter {
  createPayment(request: PaymentRequest): Promise<PaymentResult>
  confirmPayment(transactionId: string): Promise<PaymentResult>
}
```

`simulated` é obrigatório. `pending` não é `success`.

## 5. Contrato do serviço

A UI usa `getPaymentService()`, que devolve um `PaymentAdapter`.

## 6. Persistência

Chave: `neo-store-cart`

``` json
[{ "productSlug": "camera-instantanea-retro-pop", "quantity": 2 }]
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

Nome, e-mail e CPF; no cartão, número, nome, validade e CVV. Ficam só
em memória: não são persistidos nem enviados a nenhum servidor.
