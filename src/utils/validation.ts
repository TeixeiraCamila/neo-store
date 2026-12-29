// Regras de validação dos dados de identificação e de pagamento.
// Nenhuma dessas funções envia dados para fora do navegador.

export function onlyDigits(value: string): string {
  return value.replace(/\D/g, '')
}

export function isValidEmail(value: string): boolean {
  return /^\S+@\S+\.\S+$/.test(value.trim())
}

export function formatCpf(value: string): string {
  const digits = onlyDigits(value).slice(0, 11)

  let formatted = digits.slice(0, 3)
  if (digits.length > 3) formatted += `.${digits.slice(3, 6)}`
  if (digits.length > 6) formatted += `.${digits.slice(6, 9)}`
  if (digits.length > 9) formatted += `-${digits.slice(9, 11)}`
  return formatted
}

// CPF com dígitos verificadores (Receita Federal).
export function isValidCpf(value: string): boolean {
  const cpf = onlyDigits(value)

  if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) return false

  let sum = 0
  for (let i = 0; i < 9; i++) sum += Number(cpf[i]) * (10 - i)
  const firstDigit = (sum * 10) % 11
  if ((firstDigit === 10 ? 0 : firstDigit) !== Number(cpf[9])) return false

  sum = 0
  for (let i = 0; i < 10; i++) sum += Number(cpf[i]) * (11 - i)
  const secondDigit = (sum * 10) % 11
  return (secondDigit === 10 ? 0 : secondDigit) === Number(cpf[10])
}

export function formatCardNumber(value: string): string {
  return onlyDigits(value)
    .slice(0, 16)
    .replace(/(\d{4})(?=\d)/g, '$1 ')
}

// Algoritmo de Luhn.
export function isValidCardNumber(value: string): boolean {
  const digits = onlyDigits(value)
  if (digits.length !== 16) return false

  let sum = 0
  for (let i = 0; i < 16; i++) {
    let digit = Number(digits[15 - i])
    if (i % 2 === 1) {
      digit *= 2
      if (digit > 9) digit -= 9
    }
    sum += digit
  }
  return sum % 10 === 0
}

// Validade no formato MM/AA, sem considerar cartão vencido.
export function isValidExpiry(value: string): boolean {
  const match = /^(\d{2})\/(\d{2})$/.exec(value.trim())
  if (!match) return false

  const month = Number(match[1])
  if (month < 1 || month > 12) return false

  const year = 2000 + Number(match[2])
  const now = new Date()
  const endOfMonth = new Date(year, month, 0, 23, 59, 59)
  return endOfMonth >= now
}

export function isValidCvv(value: string): boolean {
  return /^\d{3,4}$/.test(onlyDigits(value))
}
