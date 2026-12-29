<!-- eslint-disable vue/multi-word-component-names -->
<script setup lang="ts">
import { useCartStore } from '@/stores/cart'
import { useUiStore } from '@/stores/ui'

const cartStore = useCartStore()
const ui = useUiStore()
</script>

<template>
  <header class="header">
    <div class="header__container">
      <RouterLink to="/" class="header__brand" aria-label="Neo Store - Página inicial">
        <span class="header__brand-icon" aria-hidden="true">N.</span>

        <span class="header__brand-name"> NEO<span>STORE</span> </span>
      </RouterLink>

      <nav class="header__navigation" aria-label="Navegação principal">
        <RouterLink to="/" class="header__link"> Início </RouterLink>

        <RouterLink to="/#produtos" class="header__link"> Produtos </RouterLink>

        <button
          type="button"
          class="header__cart"
          :aria-label="`Abrir carrinho. ${cartStore.totalItems} itens`"
          @click="ui.openCart()"
        >
          <span aria-hidden="true">↗</span>
          Carrinho

          <span class="header__cart-count">
            {{ cartStore.totalItems }}
          </span>
        </button>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: relative;
  z-index: 10;
  border-bottom: 2px solid #202020;
  background-color: var(--nb-bg);
}

.header__container {
  display: flex;
  width: min(100% - 32px, 1200px);
  min-height: 76px;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin: 0 auto;
}

.header__brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: #202020;
  text-decoration: none;
}

.header__brand-icon {
  display: grid;
  width: 40px;
  height: 40px;
  place-items: center;
  border: 2px solid #202020;
  background-color: var(--nb-primary);
  box-shadow: 3px 3px 0 #202020;
  font-size: 1.2rem;
  font-weight: 900;
}

.header__brand-name {
  font-size: 1.1rem;
  font-weight: 900;
  letter-spacing: -0.04em;
}

.header__brand-name span {
  color: var(--nb-secondary);
}

.header__navigation {
  display: flex;
  align-items: center;
  gap: 24px;
}

.header__link {
  color: #202020;
  font-size: 0.875rem;
  font-weight: 700;
  text-decoration: none;
}

.header__link:hover,
.header__link.router-link-active {
  color: var(--nb-secondary);
}

.header__cart {
  display: inline-flex;
  min-height: 40px;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 0 14px;
  border: 2px solid #202020;
  background-color: var(--nb-accent);
  box-shadow: 3px 3px 0 #202020;
  color: #202020;
  font-size: 0.875rem;
  font-weight: 800;
  text-decoration: none;
  transition:
    transform 180ms ease,
    box-shadow 180ms ease;
}

.header__cart:hover {
  transform: translate(-2px, -2px);
  box-shadow: 5px 5px 0 #202020;
}

.header__cart-count {
  --size: 22px;
  background-color: var(--nb-secondary);
  border-radius: 50%;
  width: var(--size);
  height: var(--size);
  display: grid;
  place-items: center;
  padding: 0 5px;
  border: 1px solid #202020;
  border-radius: 50%;
  font-size: 0.7rem;
}
.header__brand:focus-visible,
.header__link:focus-visible,
.header__cart:focus-visible {
  outline: 3px solid var(--nb-secondary);
  outline-offset: 4px;
}

@media (max-width: 480px) {
  .header__container {
    min-height: 68px;
  }

  .header__navigation {
    gap: 12px;
  }

  .header__link {
    display: none;
  }

  .header__cart {
    min-height: 36px;
    padding: 0 10px;
    font-size: 0.75rem;
  }

  .header__brand-name {
    font-size: 0.95rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .header__cart {
    transition: none;
  }
}
</style>
