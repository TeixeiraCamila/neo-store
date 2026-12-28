<script setup lang="ts">
import { computed } from 'vue'

import ProductQuantity from '@/components/product/ProductQuantity.vue'
import type { CartProduct } from '@/types/cart'

interface Props {
  item: CartProduct
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'update-quantity': [quantity: number]
  remove: []
}>()

const quantity = computed({
  get: () => props.item.quantity,
  set: (value: number) => emit('update-quantity', value),
})

const formattedSubtotal = computed(() => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(props.item.subtotal)
})
</script>

<template>
  <article class="cart-item">
    <img class="cart-item__image" :src="item.image" :alt="item.name" />

    <div class="cart-item__content">
      <span class="cart-item__category">
        {{ item.category }}
      </span>

      <h2 class="cart-item__name">
        {{ item.name }}
      </h2>

      <span class="cart-item__price">
        {{ formattedSubtotal }}
      </span>

      <ProductQuantity v-model="quantity" />
    </div>

    <button
      type="button"
      class="cart-item__remove"
      :aria-label="`Remover ${item.name} do carrinho`"
      @click="emit('remove')"
    >
      Remover
    </button>
  </article>
</template>

<style scoped>
.cart-item {
  display: grid;
  grid-template-columns: 120px minmax(0, 1fr) auto;
  align-items: center;
  gap: 20px;
  padding: 20px;
  border: 2px solid #202020;
  background-color: #fffdf8;
  box-shadow: 4px 4px 0 #202020;
}

.cart-item__image {
  width: 120px;
  aspect-ratio: 1;
  border: 2px solid #202020;
  background-color: #f0d8ec;
  object-fit: cover;
}

.cart-item__content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
}

.cart-item__category {
  color: #d66c4e;
  font-size: 0.7rem;
  font-weight: 800;
  text-transform: uppercase;
}

.cart-item__name {
  margin: 0;
  color: #202020;
  font-size: 1rem;
  font-weight: 900;
}

.cart-item__price {
  color: #202020;
  font-weight: 800;
}

.cart-item__remove {
  align-self: start;
  padding: 8px 10px;
  border: 2px solid #202020;
  background-color: #fffdf8;
  color: #202020;
  cursor: pointer;
  font-size: 0.75rem;
  font-weight: 800;
}

.cart-item__remove:hover {
  background-color: #f5c84c;
}

.cart-item__remove:focus-visible {
  outline: 3px solid #d66c4e;
  outline-offset: 3px;
}

@media (max-width: 560px) {
  .cart-item {
    grid-template-columns: 88px minmax(0, 1fr);
    gap: 12px;
    padding: 12px;
  }

  .cart-item__image {
    width: 88px;
  }

  .cart-item__remove {
    grid-column: 2;
    justify-self: start;
  }
}
</style>
