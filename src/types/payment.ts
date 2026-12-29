export type PaymentStatus = 'idle' | 'loading' | 'initiated' | 'success' | 'cancelled' | 'failed'

export interface PaymentRequest {
  amount: number
  currency: 'BRL'
  method: 'pix'
  reference: string
  name: string
  email: string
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
