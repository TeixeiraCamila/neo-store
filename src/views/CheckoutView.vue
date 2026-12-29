<script setup lang="ts">
import { computed, reactive, watch } from 'vue'
import { useRoute } from 'vue-router'

import PixQrCode from '@/components/checkout/PixQrCode.vue'
import { usePaymentFlow } from '@/composables/usePaymentFlow'
import type { MockScenario } from '@/services/payment-mock.adapter'
import { useCartStore } from '@/stores/cart'

const cart = useCartStore()
const route = useRoute()
const { result, pay, confirm, cancel } = usePaymentFlow()

const form = reactive({ name: '', email: '' })
const errors = reactive({ name: '', email: '' })

const isLoading = computed(() => result.value.status === 'loading')
// depois de gerado, o QR Code segue visível durante a confirmação
const hasQrCode = computed(
  () => !!result.value.transactionId && ['initiated', 'loading'].includes(result.value.status),
)

const money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

// ?pagamento=declined | error para testar as falhas
const scenario = computed<MockScenario>(() => {
  const value = route.query.pagamento
  return value === 'declined' || value === 'error' ? value : 'approved'
})

watch(
  () => result.value.status,
  (status) => {
    if (status === 'success') cart.clearCart()
  },
)

function validate() {
  errors.name = form.name.trim().length < 3 ? 'Informe seu nome.' : ''
  errors.email = /^\S+@\S+\.\S+$/.test(form.email.trim()) ? '' : 'Informe um e-mail válido.'
  return !errors.name && !errors.email
}

function handleSubmit() {
  if (!cart.totalItems || !validate()) return

  pay(
    {
      amount: Math.round(cart.subtotal * 100) / 100,
      currency: 'BRL',
      method: 'pix',
      reference: `neo-${Date.now()}`,
      name: form.name.trim(),
      email: form.email.trim(),
    },
    scenario.value,
  )
}
</script>

<template>
  <section class="checkout">
    <h1>Checkout</h1>
    <p class="checkout__notice">Pagamento simulado (mock). Nenhuma cobrança é feita.</p>

    <div v-if="result.status === 'success'" class="checkout__box" role="status">
      <p>{{ result.message }} Referência {{ result.transactionId }}.</p>
      <RouterLink to="/">Voltar à loja</RouterLink>
    </div>

    <div v-else-if="!cart.totalItems" class="checkout__box">
      <p>Seu carrinho está vazio.</p>
      <RouterLink to="/">Ver produtos</RouterLink>
    </div>

    <template v-else>
      <div class="checkout__box--wrapper">
        <ul class="checkout__box">
          <li v-for="item in cart.cartProducts" :key="item.productSlug" class="checkout__row">
            <img class="checkout__image" :src="item.image" :alt="item.name" width="150" height="150" />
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

        <form v-if="!hasQrCode" class="checkout__box" novalidate @submit.prevent="handleSubmit">
          <label for="name">Nome</label>
          <input
            id="name"
            v-model="form.name"
            autocomplete="name"
            :disabled="isLoading"
            :aria-invalid="!!errors.name"
            aria-describedby="name-error"
          />
          <span id="name-error" class="checkout__error">{{ errors.name }}</span>

          <label for="email">E-mail</label>
          <input
            id="email"
            v-model="form.email"
            type="email"
            autocomplete="email"
            :disabled="isLoading"
            :aria-invalid="!!errors.email"
            aria-describedby="email-error"
          />
          <span id="email-error" class="checkout__error">{{ errors.email }}</span>

          <button type="submit" :disabled="isLoading">
            {{ isLoading ? 'Processando…' : 'Gerar QR Code Pix' }}
          </button>
          <button v-if="isLoading" type="button" @click="cancel">Cancelar pagamento</button>
        </form>

        <div v-else class="checkout__box checkout__qr">
          <p>QR Code de demonstração (não é um Pix válido)</p>
          <PixQrCode :value="`MOCK-NEO-STORE:${result.transactionId}`" />
          <button type="button" :disabled="isLoading" @click="confirm(scenario)">
            {{ isLoading ? 'Confirmando…' : 'Simular confirmação' }}
          </button>
          <button type="button" @click="cancel">Cancelar pagamento</button>
        </div>
      </div>

      <p v-if="result.message" role="status">{{ result.message }}</p>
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

.checkout__qr {
  justify-items: center;
}

.checkout__error {
  min-height: 1.25rem;
  color: #b00020;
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
    grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
  }

  .checkout__row {
    grid-template-columns: 9.375rem minmax(0, 1fr);
  }

  .checkout__info {
    grid-template-columns: minmax(0, 1fr) auto;
    gap: var(--space-4);
  }
}
</style>
