import { createMockAdapter, type MockScenario } from './payment-mock.adapter'

export const getPaymentService = (scenario: MockScenario = 'approved') =>
  createMockAdapter(scenario)
