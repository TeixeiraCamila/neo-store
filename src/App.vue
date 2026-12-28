<script setup lang="ts">
import Header from '@/components/layout/Header.vue'
import Footer from '@/components/layout/Footer.vue'
</script>

<template>
  <div class="app">
    <Header />

    <main class="app__main">
      <RouterView />
    </main>

    <Footer />
  </div>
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
