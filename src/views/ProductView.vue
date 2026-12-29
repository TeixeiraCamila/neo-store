<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

import ProductQuantity from '@/components/product/ProductQuantity.vue'
import { products } from '@/data/products'
import { useCartStore } from '@/stores/cart'
import { useUiStore } from '@/stores/ui'

const cartStore = useCartStore()
const ui = useUiStore()

const route = useRoute()

const quantity = ref(1)
const addedFeedback = ref(false)

const product = computed(() => {
  return products.find((item) => item.slug === route.params.slug)
})

const formattedPrice = computed(() => {
  if (!product.value) return ''

  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(product.value.price)
})

const totalPrice = computed(() => {
  if (!product.value) return ''

  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(product.value.price * quantity.value)
})

function handleAddToCart() {
  if (!product.value || !product.value.available) return

  cartStore.addItem(product.value.slug, quantity.value)
  addedFeedback.value = true
  ui.openCart()
}
</script>

<template>
  <main v-if="product" class="product-view">
    <nav class="product-view__breadcrumb" aria-label="Você está em">
      <RouterLink to="/">Início</RouterLink>
      <span aria-hidden="true">/</span>
      <RouterLink to="/#produtos"> Produtos </RouterLink>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{{ product.name }}</span>
    </nav>

    <section class="product-detail">
      <div class="product-detail__image-wrapper">
        <img
          class="product-detail__image"
          :src="product.image"
          :alt="product.name"
          width="1376"
          height="768"
        />

        <span class="product-detail__category">
          {{ product.category }}
        </span>
      </div>

      <div class="product-detail__content">
        <span class="product-detail__eyebrow"> Neo Store / Coleção retrô </span>

        <h1 class="product-detail__title">
          {{ product.name }}
        </h1>

        <p class="product-detail__description">
          {{ product.description }}
        </p>

        <div class="product-detail__price">
          <span>Preço</span>
          <strong>{{ formattedPrice }}</strong>
        </div>

        <p
          class="product-detail__availability"
          :class="{ 'product-detail__availability--out': !product.available }"
        >
          {{ product.available ? 'Em estoque — pronto para envio' : 'Esgotado no momento' }}
        </p>

        <div class="product-detail__purchase">
          <ProductQuantity v-model="quantity" />

          <div class="product-detail__total">
            <span>Total</span>
            <strong>{{ totalPrice }}</strong>
          </div>
        </div>

        <button
          type="button"
          class="product-detail__button"
          :disabled="!product.available"
          @click="handleAddToCart"
        >
          {{ product.available ? 'Adicionar ao carrinho' : 'Produto esgotado' }}
          <span aria-hidden="true">→</span>
        </button>

        <p v-if="addedFeedback" class="product-detail__feedback" role="status">
          Produto adicionado ao carrinho com sucesso!
        </p>

        <RouterLink to="/" class="product-detail__back"> ← Continuar explorando </RouterLink>
      </div>
    </section>
  </main>

  <main v-else class="product-not-found">
    <span class="product-not-found__code">404</span>

    <h1>Produto não encontrado</h1>

    <p>
      Não encontramos o produto solicitado. Ele pode ter sido removido ou o endereço pode estar
      incorreto.
    </p>

    <RouterLink to="/" class="product-not-found__button"> Voltar para a loja </RouterLink>
  </main>
</template>

<style scoped>
.product-view {
  width: min(100% - 32px, 1200px);
  margin: 0 auto;
  padding: 32px 0 72px;
}

.product-view__breadcrumb {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-bottom: 32px;
  color: #626262;
  font-size: 0.8rem;
}

.product-view__breadcrumb a {
  color: #202020;
  font-weight: 700;
  text-decoration: none;
}

.product-detail {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  align-items: start;
  gap: 48px;
}

.product-detail__image-wrapper {
  position: relative;
  overflow: hidden;
  aspect-ratio: 4 / 3;
  border: 2px solid #202020;
  background-color: #f0d8ec;
  box-shadow: 7px 7px 0 #202020;
}

.product-detail__image {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.product-detail__category {
  position: absolute;
  top: 16px;
  left: 16px;
  padding: 7px 12px;
  border: 2px solid #202020;
  background-color: #f5c84c;
  color: #202020;
  font-size: 0.75rem;
  font-weight: 800;
  text-transform: uppercase;
}

.product-detail__content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 20px;
}

.product-detail__eyebrow {
  color: #d66c4e;
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.product-detail__title {
  margin: 0;
  color: #202020;
  font-size: clamp(2rem, 4vw, 3.25rem);
  font-weight: 900;
  letter-spacing: -0.06em;
  line-height: 1.05;
}

.product-detail__description {
  margin: 0;
  color: #626262;
  font-size: 1rem;
  line-height: 1.7;
}

.product-detail__price {
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 6px;
  padding: 20px 0;
  border-top: 2px solid #202020;
  border-bottom: 2px solid #202020;
}

.product-detail__price span,
.product-detail__total span {
  color: #626262;
  font-size: 0.8rem;
  font-weight: 700;
}

.product-detail__price strong {
  color: #202020;
  font-size: 1.75rem;
  font-weight: 900;
}

.product-detail__purchase {
  display: flex;
  width: 100%;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
}

.product-detail__total {
  display: flex;
  flex-direction: column;
  gap: 8px;
  text-align: right;
}

.product-detail__total strong {
  color: #202020;
  font-size: 1.25rem;
  font-weight: 900;
}

.product-detail__availability {
  display: inline-flex;
  align-self: flex-start;
  margin: 0;
  padding: 5px 10px;
  border: 2px solid #202020;
  background-color: #8edbd5;
  color: #202020;
  font-size: 0.75rem;
  font-weight: 800;
  text-transform: uppercase;
}

.product-detail__availability--out {
  background-color: var(--nb-secondary);
}

.product-detail__button {
  display: flex;
  width: 100%;
  min-height: 54px;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 0 18px;
  border: 2px solid #202020;
  background-color: #8edbd5;
  box-shadow: 4px 4px 0 #202020;
  color: #202020;
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 900;
  transition:
    transform 180ms ease,
    box-shadow 180ms ease;
}

.product-detail__button:disabled {
  background-color: #e6e6e6;
  box-shadow: none;
  color: #626262;
  cursor: not-allowed;
  transform: none;
}

.product-detail__button:hover:not(:disabled) {
  transform: translate(-2px, -2px);
  box-shadow: 6px 6px 0 #202020;
}

.product-detail__button:focus-visible,
.product-detail__back:focus-visible {
  outline: 3px solid #d66c4e;
  outline-offset: 4px;
}

.product-detail__feedback {
  margin: 0;
  color: #626262;
  font-size: 0.8rem;
  line-height: 1.5;
}

.product-detail__back {
  color: #202020;
  font-size: 0.875rem;
  font-weight: 700;
  text-decoration: underline;
  text-underline-offset: 4px;
}

.product-not-found {
  display: flex;
  min-height: 60vh;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 32px;
  text-align: center;
}

.product-not-found__code {
  color: #d66c4e;
  font-size: 5rem;
  font-weight: 900;
  letter-spacing: -0.08em;
}

.product-not-found h1 {
  margin: 8px 0;
  color: #202020;
}

.product-not-found p {
  max-width: 420px;
  color: #626262;
  line-height: 1.6;
}

.product-not-found__button {
  margin-top: 16px;
  padding: 12px 18px;
  border: 2px solid #202020;
  background-color: #f5c84c;
  box-shadow: 4px 4px 0 #202020;
  color: #202020;
  font-weight: 800;
  text-decoration: none;
}

@media (max-width: 768px) {
  .product-detail {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .product-detail__image-wrapper {
    aspect-ratio: 4 / 3;
  }
}

@media (prefers-reduced-motion: reduce) {
  .product-detail__button {
    transition: none;
  }
}
</style>
