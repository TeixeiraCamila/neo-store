<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

function goToCheckout() {
  emit('continue-shopping')
  router.push('/checkout')
}

interface Props {
  subtotal: number
  totalItems: number
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'continue-shopping': []
}>()

const formattedSubtotal = computed(() => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(props.subtotal)
})
</script>

<template>
  <aside class="cart-summary" aria-labelledby="cart-summary-title">
    <h2 id="cart-summary-title" class="cart-summary__title">Resumo do pedido</h2>

    <div class="cart-summary__row">
      <span>Quantidade de itens</span>
      <strong>{{ totalItems }}</strong>
    </div>

    <div class="cart-summary__row">
      <span>Subtotal</span>
      <strong>{{ formattedSubtotal }}</strong>
    </div>

    <div class="cart-summary__total">
      <span>Total</span>
      <strong>{{ formattedSubtotal }}</strong>
    </div>

    <button type="button" class="cart-summary__button" @click="goToCheckout">
      Continuar para checkout
      <span aria-hidden="true">→</span>
    </button>

    <button type="button" class="cart-summary__continue" @click="emit('continue-shopping')">
      Continuar comprando
    </button>
  </aside>
</template>

<style scoped>
.cart-summary {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 24px;
  border: 2px solid #202020;
  background-color: #fffdf8;
  box-shadow: 5px 5px 0 #202020;
}

.cart-summary__title {
  margin: 0;
  color: #202020;
  font-size: 1.25rem;
  font-weight: 900;
}

.cart-summary__row,
.cart-summary__total {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  color: #626262;
  font-size: 0.875rem;
}

.cart-summary__row strong {
  color: #202020;
}

.cart-summary__total {
  padding-top: 20px;
  border-top: 2px solid #202020;
  color: #202020;
  font-size: 1rem;
  font-weight: 800;
}

.cart-summary__total strong {
  font-size: 1.5rem;
  font-weight: 900;
}

.cart-summary__button {
  display: flex;
  min-height: 50px;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 0 14px;
  border: 2px solid #202020;
  background-color: #8edbd5;
  box-shadow: 4px 4px 0 #202020;
  color: #202020;
  font-size: 0.8rem;
  font-weight: 900;
  text-decoration: none;
}

.cart-summary__back {
  color: #202020;
  font-size: 0.8rem;
  font-weight: 700;
  text-align: center;
  text-decoration: underline;
  text-underline-offset: 4px;
}

.cart-summary__button:focus-visible,
.cart-summary__back:focus-visible {
  outline: 3px solid #d66c4e;
  outline-offset: 4px;
}

.cart-summary__continue {
  padding: 8px;
  border: 0;
  background: transparent;
  color: #202020;
  cursor: pointer;
  font-size: 0.8rem;
  font-weight: 700;
  text-align: center;
  text-decoration: underline;
  text-underline-offset: 4px;
}

.cart-summary__continue:hover {
  color: #d66c4e;
}

.cart-summary__button:focus-visible,
.cart-summary__continue:focus-visible {
  outline: 3px solid #d66c4e;
  outline-offset: 4px;
}
</style>
