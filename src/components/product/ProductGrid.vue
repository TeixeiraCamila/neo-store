<script setup lang="ts">
import ProductCard from '@/components/product/ProductCard.vue'
import type { Product } from '@/types/product'

interface Props {
  products: Product[]
}

defineProps<Props>()
</script>

<template>
  <section id="produtos" class="product-grid" aria-labelledby="product-grid-title">
    <div class="product-grid__header">
      <div>
        <span class="product-grid__eyebrow">Nossa coleção</span>

        <h1 id="product-grid-title" class="product-grid__title">Encontre seu próximo clássico.</h1>
      </div>

      <span class="product-grid__count"> {{ products.length }} produtos </span>
    </div>

    <div v-if="products.length" class="product-grid__list">
      <ProductCard v-for="product in products" :key="product.id" :product="product" />
    </div>

    <p v-else class="product-grid__empty">Nenhum produto disponível no momento.</p>
  </section>
</template>

<style scoped>
.product-grid {
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.product-grid__header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
}

.product-grid__eyebrow {
  display: inline-block;
  margin-bottom: 8px;
  color: var(--nb-secondary);
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.product-grid__title {
  max-width: 560px;
  margin: 0;
  color: #202020;
  font-size: clamp(1.5rem, 4vw, 2.5rem);
  font-weight: 900;
  line-height: 1.1;
}

.product-grid__count {
  flex-shrink: 0;
  padding: 7px 10px;
  border: 2px solid #202020;
  background-color: var(--nb-primary);
  color: #202020;
  font-size: 0.75rem;
  font-weight: 800;
  text-transform: uppercase;
}

.product-grid__list {
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  gap: 24px;
}

.product-grid__empty {
  margin: 0;
  padding: 32px 16px;
  border: 2px dashed #202020;
  color: #626262;
  text-align: center;
}

@media (min-width: 640px) {
  .product-grid__list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 1024px) {
  .product-grid__list {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>
