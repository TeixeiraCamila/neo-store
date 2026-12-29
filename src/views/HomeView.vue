<script setup lang="ts">
import ProductGrid from '@/components/product/ProductGrid.vue'
import { products } from '@/data/products'
</script>

<template>
  <main class="home">
    <ProductGrid :products="products" />
  </main>
</template>

<style lang="css">
.home {
  width: min(100% - 32px, 1200px);
  display: block;
  margin: 2rem auto;
}
</style>
