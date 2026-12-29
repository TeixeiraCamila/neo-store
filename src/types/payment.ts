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
