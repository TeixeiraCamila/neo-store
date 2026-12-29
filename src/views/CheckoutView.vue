<script setup lang="ts">
import { computed, reactive, watch } from 'vue'
import { useRoute } from 'vue-router'

import PixQrCode from '@/components/checkout/PixQrCode.vue'
import { usePaymentFlow } from '@/composables/usePaymentFlow'
import type { MockScenario } from '@/services/payment-mock.adapter'
import { useCartStore } from '@/stores/cart'
import type { PaymentMethod } from '@/types/payment'
import {
  formatCardNumber,
  formatCpf,
  isValidCardNumber,
  isValidCpf,
  isValidCvv,
  isValidEmail,
  isValidExpiry,
  onlyDigits,
} from '@/utils/validation'

const cart = useCartStore()
const route = useRoute()
const { result, pay, confirm, cancel, reset } = usePaymentFlow()

const METHODS: { value: PaymentMethod; label: string; hint: string }[] = [
  { value: 'pix', label: 'Pix', hint: 'QR Code na tela' },
  { value: 'card', label: 'Cartão de crédito', hint: 'Dados simulados' },
  { value: 'boleto', label: 'Boleto', hint: 'Linha digitável simulada' },
]

const form = reactive({
  name: '',
  email: '',
  cpf: '',
  password: '',
  method: 'pix' as PaymentMethod,
  card: { number: '', holder: '', expiry: '', cvv: '' },
})

// Erros da identificação aparecem só depois que o campo recebe blur.
const touched = reactive({
  name: false,
  email: false,
  cpf: false,
  password: false,
})

const identificationErrors = computed(() => ({
  name: form.name.trim().length >= 3 ? '' : 'Informe seu nome.',
  email: isValidEmail(form.email) ? '' : 'Informe um e-mail válido.',
  cpf: isValidCpf(form.cpf) ? '' : 'CPF inválido. Confira os números.',
  password: form.password.length >= 6 ? '' : 'A senha precisa ter ao menos 6 caracteres.',
}))

// As opções de pagamento só aparecem com a identificação completa.
const isIdentificationComplete = computed(() =>
  Object.values(identificationErrors.value).every((error) => error === ''),
)

// Erros aparecem só depois que o campo recebe blur, evitando o vermelho imediato.
function identificationError(field: keyof typeof touched): string {
  return touched[field] ? identificationErrors.value[field] : ''
}

const cardErrors = reactive({
  number: '',
  holder: '',
  expiry: '',
  cvv: '',
})

const status = computed(() => result.value.status)
const hasTransaction = computed(() => !!result.value.transactionId)
const isFinal = computed(() => ['success', 'pending', 'failed', 'cancelled'].includes(status.value))
// painel de simulação aparece depois que a "gateway" aceita a criação
const isSimulation = computed(() => hasTransaction.value && !isFinal.value)
const isCreating = computed(() => status.value === 'loading' && !hasTransaction.value)
const isConfirming = computed(() => status.value === 'loading' && hasTransaction.value)

const money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

// ?pagamento=pending | declined | error para testar os resultados do mock
const scenario = computed<MockScenario>(() => {
  const value = route.query.pagamento
  return value === 'pending' || value === 'declined' || value === 'error' ? value : 'approved'
})

const resultTitle = computed(() => {
  switch (status.value) {
    case 'success':
      return 'Pagamento aprovado'
    case 'pending':
      return 'Pagamento em análise'
    case 'cancelled':
      return 'Pagamento cancelado'
    default:
      return 'Pagamento não concluído'
  }
})

watch(
  () => result.value.status,
  (newStatus) => {
    if (newStatus === 'success') cart.clearCart()
  },
)

function validateCard(): boolean {
  if (form.method !== 'card') {
    cardErrors.number = ''
    cardErrors.holder = ''
    cardErrors.expiry = ''
    cardErrors.cvv = ''
    return true
  }

  cardErrors.number = isValidCardNumber(form.card.number) ? '' : 'Número de cartão inválido.'
  cardErrors.holder =
    form.card.holder.trim().length >= 3 ? '' : 'Informe o nome impresso no cartão.'
  cardErrors.expiry = isValidExpiry(form.card.expiry) ? '' : 'Validade inválida (MM/AA).'
  cardErrors.cvv = isValidCvv(form.card.cvv) ? '' : 'CVV inválido (3 ou 4 dígitos).'

  return !Object.values(cardErrors).some(Boolean)
}

function onCpfInput(event: Event) {
  form.cpf = formatCpf((event.target as HTMLInputElement).value)
}

function onCardNumberInput(event: Event) {
  form.card.number = formatCardNumber((event.target as HTMLInputElement).value)
}

function onExpiryInput(event: Event) {
  const digits = onlyDigits((event.target as HTMLInputElement).value).slice(0, 4)
  form.card.expiry = digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits
}

function onCvvInput(event: Event) {
  form.card.cvv = onlyDigits((event.target as HTMLInputElement).value).slice(0, 4)
}

function handleSubmit() {
  if (!cart.totalItems) return

  // Identificação incompleta: revela todos os erros de uma vez.
  if (!isIdentificationComplete.value) {
    touched.name = true
    touched.email = true
    touched.cpf = true
    touched.password = true
    return
  }

  if (!validateCard()) return

  const email = form.email.trim()

  pay(
    {
      amount: Math.round(cart.subtotal * 100) / 100,
      currency: 'BRL',
      method: form.method,
      reference: `neo-${Date.now()}`,
      name: form.name.trim(),
      email,
      cpf: form.cpf,
      ...(form.method === 'card'
        ? {
            card: {
              number: onlyDigits(form.card.number),
              holder: form.card.holder.trim(),
              expiry: form.card.expiry,
              cvv: onlyDigits(form.card.cvv),
            },
          }
        : {}),
    },
    scenario.value,
  )
}
</script>

<template>
  <section class="checkout">
    <h1>Checkout</h1>
    <p class="checkout__notice">
      Pagamento simulado com o mock autorizado pelo desafio. Nenhuma cobrança é feita.
    </p>

    <!-- Etapa 6: resultado -->
    <div
      v-if="isFinal"
      class="checkout__box checkout__result"
      :class="`checkout__result--${status}`"
      role="status"
    >
      <h2>6. Resultado — {{ resultTitle }}</h2>
      <p>{{ result.message }}</p>
      <p v-if="result.transactionId" class="checkout__reference">
        Referência {{ result.transactionId }}
      </p>

      <div class="checkout__result-actions">
        <RouterLink to="/">Voltar à loja</RouterLink>
        <button v-if="status === 'failed' || status === 'cancelled'" type="button" @click="reset">
          Tentar novamente
        </button>
      </div>
    </div>

    <div v-else-if="!cart.totalItems" class="checkout__box">
      <p>Seu carrinho está vazio.</p>
      <RouterLink to="/">Ver produtos</RouterLink>
    </div>

    <template v-else>
      <div class="checkout__box--wrapper">
        <!-- Itens do pedido -->
        <ul class="checkout__box checkout__items">
          <li class="checkout__items-title">Seu pedido</li>
          <li v-for="item in cart.cartProducts" :key="item.productSlug" class="checkout__row">
            <img
              class="checkout__image"
              :src="item.image"
              :alt="item.name"
              width="1376"
              height="768"
            />
            <div class="checkout__info">
              <span>{{ item.quantity }} × {{ item.name }}</span>
              <strong>{{ money.format(item.subtotal) }}</strong>
            </div>
          </li>
          <li class="checkout__total">
            <span>Total</span>
            <span>{{ money.format(cart.subtotal) }}</span>
          </li>
        </ul>

        <form v-if="!isSimulation" class="checkout__box" novalidate @submit.prevent="handleSubmit">
          <fieldset class="checkout__fieldset">
            <legend>3. Identificação</legend>

            <label for="name">Nome completo</label>
            <input
              id="name"
              v-model="form.name"
              type="text"
              name="name"
              autocomplete="name"
              placeholder="Maria da Silva"
              :disabled="isCreating"
              :aria-invalid="!!identificationError('name')"
              aria-describedby="name-error"
              @blur="touched.name = true"
            />
            <span id="name-error" class="checkout__error">{{ identificationError('name') }}</span>

            <label for="email">E-mail</label>
            <input
              id="email"
              v-model="form.email"
              type="email"
              autocomplete="email"
              placeholder="voce@exemplo.com"
              :disabled="isCreating"
              :aria-invalid="!!identificationError('email')"
              aria-describedby="email-error"
              @blur="touched.email = true"
            />
            <span id="email-error" class="checkout__error">
              {{ identificationError('email') }}
            </span>

            <label for="cpf">CPF</label>
            <input
              id="cpf"
              :value="form.cpf"
              type="text"
              inputmode="numeric"
              autocomplete="off"
              placeholder="000.000.000-00"
              :disabled="isCreating"
              :aria-invalid="!!identificationError('cpf')"
              aria-describedby="cpf-error"
              @input="onCpfInput"
              @blur="touched.cpf = true"
            />
            <span id="cpf-error" class="checkout__error">{{ identificationError('cpf') }}</span>

            <label for="password">Senha</label>
            <input
              id="password"
              v-model="form.password"
              type="password"
              autocomplete="current-password"
              :disabled="isCreating"
              :aria-invalid="!!identificationError('password')"
              aria-describedby="password-error password-hint"
              @blur="touched.password = true"
            />
            <span id="password-hint" class="checkout__hint">
              Usada só para identificar você neste navegador: não é guardada nem enviada.
            </span>
            <span id="password-error" class="checkout__error">
              {{ identificationError('password') }}
            </span>
          </fieldset>

          <p v-if="!isIdentificationComplete" class="checkout__hint" role="status">
            Complete a identificação para liberar o método de pagamento.
          </p>

          <fieldset v-if="isIdentificationComplete" class="checkout__fieldset">
            <legend>4. Pagamento</legend>
            <p class="checkout__hint">Escolha o método disponível na gateway (simulada):</p>

            <div class="checkout__methods">
              <label
                v-for="method in METHODS"
                :key="method.value"
                class="checkout__method"
                :class="{ 'checkout__method--active': form.method === method.value }"
              >
                <input v-model="form.method" type="radio" name="method" :value="method.value" />
                <span class="checkout__method-label">
                  {{ method.label }}
                  <small>{{ method.hint }}</small>
                </span>
              </label>
            </div>

            <template v-if="form.method === 'card'">
              <label for="card-number">Número do cartão</label>
              <input
                id="card-number"
                :value="form.card.number"
                type="text"
                inputmode="numeric"
                autocomplete="cc-number"
                placeholder="0000 0000 0000 0000"
                :disabled="isCreating"
                :aria-invalid="!!cardErrors.number"
                aria-describedby="card-number-error"
                @input="onCardNumberInput"
              />
              <span id="card-number-error" class="checkout__error">
                {{ cardErrors.number }}
              </span>

              <label for="card-holder">Nome no cartão</label>
              <input
                id="card-holder"
                v-model="form.card.holder"
                type="text"
                autocomplete="cc-name"
                placeholder="MARIA DA SILVA"
                :disabled="isCreating"
                :aria-invalid="!!cardErrors.holder"
                aria-describedby="card-holder-error"
              />
              <span id="card-holder-error" class="checkout__error">{{ cardErrors.holder }}</span>

              <div class="checkout__card-row">
                <div>
                  <label for="card-expiry">Validade</label>
                  <input
                    id="card-expiry"
                    :value="form.card.expiry"
                    type="text"
                    inputmode="numeric"
                    autocomplete="cc-exp"
                    placeholder="MM/AA"
                    :disabled="isCreating"
                    :aria-invalid="!!cardErrors.expiry"
                    aria-describedby="card-expiry-error"
                    @input="onExpiryInput"
                  />
                  <span id="card-expiry-error" class="checkout__error">
                    {{ cardErrors.expiry }}
                  </span>
                </div>

                <div>
                  <label for="card-cvv">CVV</label>
                  <input
                    id="card-cvv"
                    :value="form.card.cvv"
                    type="text"
                    inputmode="numeric"
                    autocomplete="cc-csc"
                    placeholder="123"
                    :disabled="isCreating"
                    :aria-invalid="!!cardErrors.cvv"
                    aria-describedby="card-cvv-error"
                    @input="onCvvInput"
                  />
                  <span id="card-cvv-error" class="checkout__error">
                    {{ cardErrors.cvv }}
                  </span>
                </div>
              </div>
            </template>
          </fieldset>

          <button type="submit" :disabled="isCreating">
            {{ isCreating ? 'Processando…' : 'Iniciar pagamento' }}
          </button>
          <button v-if="isCreating" type="button" @click="cancel">Cancelar pagamento</button>
        </form>

        <!-- Etapa 5: processamento -->
        <div v-else class="checkout__box checkout__simulation" role="status">
          <h2>5. Processamento</h2>
          <p>{{ result.message }}</p>

          <PixQrCode
            v-if="form.method === 'pix'"
            :value="`MOCK-NEO-STORE:${result.transactionId}`"
          />
          <p v-else-if="form.method === 'card'" class="checkout__simulation-detail">
            Cartão final {{ onlyDigits(form.card.number).slice(-4) }} ·
            {{ money.format(cart.subtotal) }} — resposta simulada da gateway.
          </p>
          <p v-else class="checkout__simulation-detail">
            Boleto de demonstração no valor de {{ money.format(cart.subtotal) }}. Não é um boleto
            válido.
          </p>

          <button
            type="button"
            class="checkout__simulation-confirm"
            :disabled="isConfirming"
            @click="confirm(scenario)"
          >
            {{ isConfirming ? 'Aguardando resposta…' : 'Simular resposta da gateway' }}
          </button>
          <button
            type="button"
            class="checkout__simulation-cancel"
            :disabled="isConfirming"
            @click="cancel"
          >
            Cancelar pagamento
          </button>
        </div>
      </div>
    </template>
  </section>
</template>

<style scoped>
.checkout {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-4);
  width: min(100%, 1200px);
  margin: 0 auto;
  padding: var(--space-6) var(--space-4);
}

.checkout__notice {
  padding: var(--space-3);
  border: var(--nb-border-sm);
  background: var(--nb-primary);
}

.checkout__box--wrapper {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-items: start;
  gap: var(--space-6);
}

.checkout__box {
  display: grid;
  gap: var(--space-2);
  margin: 0;
  padding: var(--space-4);
  border: var(--nb-border-md);
  background: var(--nb-surface);
  box-shadow: var(--nb-shadow-md);
  list-style: none;
}

.checkout__items {
  gap: var(--space-3);
}

.checkout__items-title {
  font-weight: 900;
}

.checkout__fieldset {
  display: grid;
  gap: var(--space-2);
  margin: 0;
  padding: var(--space-3);
  border: var(--nb-border-sm);
}

.checkout__fieldset legend {
  padding: 4px 10px;
  border: var(--nb-border-sm);
  background: var(--nb-primary);
  font-size: 0.8rem;
  font-weight: 900;
  text-transform: uppercase;
}

.checkout__hint {
  color: #626262;
  font-size: 0.75rem;
}

.checkout__identity {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  padding: var(--space-3);
  border: var(--nb-border-sm);
  background: var(--nb-accent);
  font-size: 0.875rem;
}

.checkout__identity strong {
  overflow-wrap: anywhere;
}

.checkout__identity-button {
  width: auto;
  min-height: 0;
  padding: 4px 0;
  border: 0;
  background: transparent;
  box-shadow: none;
  color: #202020;
  cursor: pointer;
  font-size: 0.8rem;
  font-weight: 800;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.checkout__identity-notice {
  margin: 0;
  color: #626262;
  font-size: 0.8rem;
}

.checkout__methods {
  display: grid;
  gap: var(--space-2);
}

.checkout__method {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px;
  border: var(--nb-border-sm);
  background: var(--nb-surface);
  cursor: pointer;
  font-weight: 700;
}

.checkout__method--active {
  border: 2px solid #202020;
  background: var(--nb-accent);
  box-shadow: var(--nb-shadow-sm);
}

.checkout__method input {
  width: auto;
  min-height: 0;
  accent-color: #202020;
}

.checkout__method-label {
  display: grid;
  gap: 2px;
}

.checkout__method-label small {
  color: #626262;
  font-size: 0.75rem;
  font-weight: 400;
}

.checkout__card-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: var(--space-3);
}

.checkout__card-row > div {
  display: grid;
  gap: var(--space-2);
}

.checkout__row {
  display: grid;
  grid-template-columns: 5rem minmax(0, 1fr);
  align-items: center;
  gap: var(--space-4);
}

.checkout__image {
  width: 100%;
  height: auto;
  aspect-ratio: 1;
  object-fit: cover;
  border: var(--nb-border-sm);
}

.checkout__info {
  display: grid;
  gap: var(--space-2);
}

.checkout__total {
  display: flex;
  justify-content: space-between;
  gap: var(--space-4);
  padding-top: var(--space-3);
  border-top: var(--nb-border-sm);
  font-weight: 800;
}

.checkout__simulation {
  justify-items: center;
  text-align: center;
}

.checkout__simulation h2,
.checkout__result h2 {
  margin: 0;
  font-size: 1.1rem;
  font-weight: 900;
}

.checkout__simulation-detail {
  margin: 0;
  padding: var(--space-3);
  border: var(--nb-border-sm);
  background: var(--nb-bg);
  font-size: 0.875rem;
}

.checkout__result {
  border: 2px solid #202020;
}

.checkout__result--success {
  background: var(--nb-accent);
}

.checkout__result--pending {
  background: var(--nb-primary);
}

.checkout__result--failed {
  background: var(--nb-secondary);
}

.checkout__result--cancelled {
  border-style: dashed;
  background: var(--nb-surface);
}

.checkout__reference {
  margin: 0;
  font-size: 0.8rem;
  font-weight: 700;
}

.checkout__result-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-3);
}

.checkout__result-actions a {
  color: #202020;
  font-weight: 800;
}

label {
  margin-top: var(--space-2);
  font-size: 0.85rem;
  font-weight: 800;
}

input,
button {
  width: 100%;
  min-height: 3rem;
  padding: 0 var(--space-3);
  border: var(--nb-border-sm);
  font: inherit;
}

button {
  background: var(--nb-accent);
  box-shadow: var(--nb-shadow-sm);
  cursor: pointer;
  font-weight: 800;
}

button:disabled {
  cursor: wait;
  opacity: 0.6;
}

.checkout__error {
  min-height: 1.25rem;
  color: #b00020;
  font-size: 0.8rem;
}

@media (min-width: 48rem) {
  .checkout {
    gap: var(--space-6);
    padding: var(--space-8);
  }

  .checkout__box {
    padding: var(--space-6);
  }

  .checkout__box--wrapper {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  }

  .checkout__row {
    grid-template-columns: 9.375rem minmax(0, 1fr);
  }

  .checkout__info {
    grid-template-columns: minmax(0, 1fr) auto;
    gap: var(--space-4);
  }

  .checkout__methods {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>
