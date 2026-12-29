import type { PaymentAdapter, PaymentMethod, PaymentResult } from '@/types/payment'

export type MockScenario = 'approved' | 'pending' | 'declined' | 'error'

const wait = (delay: number) => new Promise((resolve) => setTimeout(resolve, delay))

// Mensagem de retorno varia com o método escolhido, como faria a gateway.
const START_MESSAGE: Record<PaymentMethod, string> = {
  pix: 'QR Code Pix gerado (mock). Aguardando a confirmação.',
  card: 'Dados enviados (mock). Aguardando a resposta da gateway.',
  boleto: 'Boleto gerado (mock). Aguardando o pagamento.',
}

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
        message: START_MESSAGE[request.method],
      })
    },

    async confirmPayment(transactionId) {
      await wait(delay)

      if (scenario === 'declined') {
        return result({
          status: 'failed',
          transactionId,
          message: 'Pagamento recusado pela gateway (mock).',
        })
      }

      if (scenario === 'pending') {
        return result({
          status: 'pending',
          transactionId,
          message: 'Pagamento em análise (mock). Aguardaremos a confirmação.',
        })
      }

      return result({
        status: 'success',
        transactionId,
        message: 'Pagamento aprovado (simulação). Nada foi cobrado.',
      })
    },
  }
}
