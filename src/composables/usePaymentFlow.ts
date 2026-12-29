import { ref } from 'vue'

import { getPaymentService } from '@/services/payment.service'
import type { MockScenario } from '@/services/payment-mock.adapter'
import type { PaymentRequest, PaymentResult } from '@/types/payment'

export function usePaymentFlow() {
  const result = ref<PaymentResult>({ status: 'idle', simulated: true })
  let attempt = 0

  async function run(request: () => Promise<PaymentResult>) {
    if (result.value.status === 'loading') return

    const current = ++attempt
    result.value = { ...result.value, status: 'loading', message: undefined }

    try {
      const response = await request()
      if (current === attempt) result.value = response
    } catch {
      if (current !== attempt) return
      result.value = {
        status: 'failed',
        message: 'Falha de comunicação simulada. Tente novamente.',
        simulated: true,
      }
    }
  }

  function pay(request: PaymentRequest, scenario?: MockScenario) {
    result.value = { ...result.value, transactionId: undefined }
    return run(() => getPaymentService(scenario).createPayment(request))
  }

  function confirm(scenario?: MockScenario) {
    const id = result.value.transactionId
    if (id) return run(() => getPaymentService(scenario).confirmPayment(id))
  }

  function cancel() {
    attempt++
    result.value = { status: 'cancelled', message: 'Pagamento cancelado.', simulated: true }
  }

  // Volta ao formulário depois de um resultado final (falha ou cancelamento).
  function reset() {
    attempt++
    result.value = { status: 'idle', simulated: true }
  }

  return { result, pay, confirm, cancel, reset }
}
