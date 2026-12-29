<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import type { Product } from '@/types/product'

interface Props {
  product: Product
}

const props = defineProps<Props>()

const formattedPrice = computed(() => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(props.product.price)
})
</script>

<template>
  <article class="product-card">
    <RouterLink
      :to="`/produto/${product.slug}`"
      class="product-card__link"
      :aria-label="`Ver detalhes de ${product.name}`"
    >
      <div class="product-card__image-wrapper">
        <img
          class="product-card__image"
          :src="product.image"
          :alt="product.name"
          width="1376"
          height="768"
          loading="lazy"
        />

        <span class="product-card__category">
          {{ product.category }}
        </span>

        <span v-if="!product.available" class="product-card__soldout"> Esgotado </span>
      </div>

      <div class="product-card__content">
        <h2 class="product-card__title">
          {{ product.name }}
        </h2>

        <p class="product-card__description">
          {{ product.description }}
        </p>

        <div class="product-card__footer">
          <span class="product-card__price">
            {{ formattedPrice }}
          </span>

          <span class="product-card__action" aria-hidden="true"> → </span>
        </div>
      </div>
    </RouterLink>
  </article>
</template>

<style scoped>
.product-card {
  height: 100%;
  overflow: hidden;
  border: 2px solid #202020;
  background-color: var(--nb-bg);
  box-shadow: 5px 5px 0 #202020;
  transition:
    transform 180ms ease,
    box-shadow 180ms ease;
}

.product-card:hover {
  transform: translate(-2px, -2px);
  box-shadow: 7px 7px 0 #202020;
}

.product-card__link {
  display: flex;
  height: 100%;
  flex-direction: column;
  color: inherit;
  text-decoration: none;
}

.product-card__link:focus-visible {
  outline: 3px solid var(--nb-secondary);
  outline-offset: 4px;
}

.product-card__image-wrapper {
  position: relative;
  overflow: hidden;
  aspect-ratio: 4 / 3;
  border-bottom: 2px solid #202020;
  background-color: var(--nb-purple);
}

.product-card__image {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 250ms ease;
}

.product-card:hover .product-card__image {
  transform: scale(1.04);
}

.product-card__category {
  position: absolute;
  top: 12px;
  left: 12px;
  padding: 5px 9px;
  border: 2px solid #202020;
  background-color: var(--nb-bg);
  color: #202020;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
}

.product-card__soldout {
  position: absolute;
  top: 12px;
  right: 12px;
  padding: 5px 9px;
  border: 2px solid #202020;
  background-color: var(--nb-secondary);
  color: #202020;
  font-size: 0.75rem;
  font-weight: 900;
  text-transform: uppercase;
}

.product-card__content {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 12px;
  padding: 16px;
}

.product-card__title {
  margin: 0;
  color: #202020;
  font-size: 1.125rem;
  font-weight: 800;
  line-height: 1.3;
}

.product-card__description {
  display: -webkit-box;
  overflow: hidden;
  margin: 0;
  color: #626262;
  font-size: 0.875rem;
  line-height: 1.5;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

.product-card__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: auto;
  padding-top: 8px;
}

.product-card__price {
  color: #202020;
  font-size: 1.125rem;
  font-weight: 800;
}

.product-card__action {
  display: grid;
  width: 36px;
  height: 36px;
  place-items: center;
  border: 2px solid #202020;
  background-color: var(--nb-primary);
  color: #202020;
  font-size: 1.25rem;
  font-weight: 800;
}

@media (prefers-reduced-motion: reduce) {
  .product-card,
  .product-card__image {
    transition: none;
  }
}
</style>
