import type { PaymentAdapter, PaymentResult } from '@/types/payment'

export type MockScenario = 'approved' | 'declined' | 'error'

const wait = (delay: number) => new Promise((resolve) => setTimeout(resolve, delay))

export function createMockAdapter(scenario: MockScenario, delay = 1000): PaymentAdapter {
  const result = (data: Omit<PaymentResult, 'simulated'>): PaymentResult => ({
    ...data,
    simulated: true,
  })

  return {
    async createPayment(request) {
      await wait(delay)

      if (scenario === 'error') throw new Error('Falha de rede simulada')

      return result({
        status: 'initiated',
        transactionId: request.reference,
        message: 'QR Code gerado (mock). Aguardando confirmação.',
      })
    },

    async confirmPayment(transactionId) {
      await wait(delay)

      return scenario === 'declined'
        ? result({ status: 'failed', transactionId, message: 'Recusa simulada (mock).' })
        : result({
            status: 'success',
            transactionId,
            message: 'Pagamento concluído (simulação). Nada foi cobrado.',
          })
    },
  }
}
