import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { usePaymentFlow } from '@/composables/usePaymentFlow'
import type { PaymentRequest } from '@/types/payment'

const request: PaymentRequest = {
  amount: 10,
  currency: 'BRL',
  method: 'pix',
  reference: 'neo-1',
  name: 'Teste',
  email: 'teste@exemplo.com',
}

describe('usePaymentFlow', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('inicia em loading e depois em initiated', async () => {
    const { result, pay } = usePaymentFlow()

    pay(request)
    expect(result.value.status).toBe('loading')

    await vi.runAllTimersAsync()
    expect(result.value.status).toBe('initiated')
    expect(result.value.transactionId).toBe(request.reference)
  })

  it.each([
    ['approved', 'success'],
    ['declined', 'failed'],
  ] as const)('cenário %s resulta em %s após confirmação', async (scenario, status) => {
    const { result, pay, confirm } = usePaymentFlow()

    pay(request, scenario)
    await vi.runAllTimersAsync()
    expect(result.value.status).toBe('initiated')

    confirm(scenario)
    expect(result.value.status).toBe('loading')
    await vi.runAllTimersAsync()
    expect(result.value.status).toBe(status)
  })

  it('cenário error resulta em failed', async () => {
    const { result, pay } = usePaymentFlow()

    pay(request, 'error')
    await vi.runAllTimersAsync()

    expect(result.value.status).toBe('failed')
  })

  it('mantém cancelado após a resposta do mock', async () => {
    const { result, pay, cancel } = usePaymentFlow()

    pay(request)
    cancel()
    await vi.runAllTimersAsync()

    expect(result.value.status).toBe('cancelled')
  })
})
