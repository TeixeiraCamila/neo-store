import { describe, expect, it } from 'vitest'

import {
  formatCardNumber,
  formatCpf,
  isValidCardNumber,
  isValidCpf,
  isValidCvv,
  isValidEmail,
  isValidExpiry,
} from '@/utils/validation'

describe('validation', () => {
  it('valida e-mail', () => {
    expect(isValidEmail('voce@exemplo.com')).toBe(true)
    expect(isValidEmail('voce@exemplo')).toBe(false)
    expect(isValidEmail('sem-arroba.com')).toBe(false)
  })

  it('formata o CPF enquanto digitado', () => {
    expect(formatCpf('529')).toBe('529')
    expect(formatCpf('5299822')).toBe('529.982.2')
    expect(formatCpf('52998224725')).toBe('529.982.247-25')
    expect(formatCpf('52998224725999')).toBe('529.982.247-25')
  })

  it('valida CPF pelos dígitos verificadores', () => {
    expect(isValidCpf('529.982.247-25')).toBe(true)
    expect(isValidCpf('52998224725')).toBe(true)
    expect(isValidCpf('529.982.247-24')).toBe(false)
    expect(isValidCpf('111.111.111-11')).toBe(false)
    expect(isValidCpf('123')).toBe(false)
  })

  it('formata e valida número de cartão com Luhn', () => {
    expect(formatCardNumber('4539578763606115')).toBe('4539 5787 6360 6115')
    expect(isValidCardNumber('4539 5787 6360 6115')).toBe(true)
    expect(isValidCardNumber('4539578763606119')).toBe(false)
    expect(isValidCardNumber('1234')).toBe(false)
  })

  it('valida validade do cartão sem aceitar vencido', () => {
    expect(isValidExpiry('12/30')).toBe(true)
    expect(isValidExpiry('13/30')).toBe(false)
    expect(isValidExpiry('00/30')).toBe(false)
    expect(isValidExpiry('01/20')).toBe(false)
    expect(isValidExpiry('1230')).toBe(false)
  })

  it('valida CVV com 3 ou 4 dígitos', () => {
    expect(isValidCvv('123')).toBe(true)
    expect(isValidCvv('1234')).toBe(true)
    expect(isValidCvv('12')).toBe(false)
    expect(isValidCvv('12a')).toBe(false)
  })
})
