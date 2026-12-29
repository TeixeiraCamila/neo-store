<script setup lang="ts">
import ProductCard from '@/components/product/ProductCard.vue'
import { products } from '@/data/products'
</script>

<template>
  <main class="home">
    <section class="home__products">
      <ProductCard v-for="product in products" :key="product.id" :product="product" />
    </section>
  </main>
</template>

<style lang="css">
.home {
  width: min(100% - 32px, 1200px);
  display: block;
  margin: 2rem auto;
}
.home__products {
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  gap: 24px;
}

@media (min-width: 640px) {
  .home__products {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 1024px) {
  .home__products {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>
