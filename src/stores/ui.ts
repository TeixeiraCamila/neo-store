import { defineStore } from 'pinia'

// Estado de interface compartilhado entre header, views e o drawer do carrinho.
export const useUiStore = defineStore('ui', {
  state: () => ({
    cartOpen: false,
  }),
  actions: {
    openCart() {
      this.cartOpen = true
    },
    closeCart() {
      this.cartOpen = false
    },
  },
})
