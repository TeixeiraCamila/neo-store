<script setup lang="ts">
import Header from '@/components/layout/Header.vue'
import Footer from '@/components/layout/Footer.vue'
import CartDrawer from '@/components/cart/CartDrawer.vue'
import { useUiStore } from '@/stores/ui'

const ui = useUiStore()
</script>

<template>
  <Header />

  <main>
    <RouterView />
  </main>

  <Footer />

  <CartDrawer :open="ui.cartOpen" @close="ui.closeCart()" />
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
