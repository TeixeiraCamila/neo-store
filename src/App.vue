<script setup lang="ts">
import { ref } from 'vue'
import Header from '@/components/layout/Header.vue'
import Footer from '@/components/layout/Footer.vue'
import CartDrawer from '@/components/cart/CartDrawer.vue'

const isCartOpen = ref(false)
</script>

<template>
  <Header @open-cart="isCartOpen = true" />

  <main>
    <RouterView />
  </main>

  <Footer />

  <CartDrawer :open="isCartOpen" @close="isCartOpen = false" />
</template>

<style>
.app {
  display: flex;
  min-height: 100vh;
  flex-direction: column;
}

.app__main {
  flex: 1;
}
</style>
