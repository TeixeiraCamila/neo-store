import { defineStore } from 'pinia'

import { products } from '@/data/products'
import type { CartItem, CartProduct } from '@/types/cart'

const STORAGE_KEY = 'neo-store-cart'

function loadCart(): CartItem[] {
  try {
    const storedCart = localStorage.getItem(STORAGE_KEY)

    if (!storedCart) return []

    const parsedCart: unknown = JSON.parse(storedCart)

    if (!Array.isArray(parsedCart)) return []

    return parsedCart.filter((item): item is CartItem => {
      return (
        typeof item?.productSlug === 'string' &&
        products.some((product) => product.slug === item.productSlug) &&
        Number.isSafeInteger(item.quantity) &&
        item.quantity > 0
      )
    })
  } catch {
    return []
  }
}

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: loadCart(),
  }),

  getters: {
    cartProducts: (state): CartProduct[] => {
      return state.items.flatMap((item) => {
        const product = products.find((product) => product.slug === item.productSlug)

        if (!product) return []

        return [
          {
            ...product,
            productSlug: product.slug,
            quantity: item.quantity,
            subtotal: product.price * item.quantity,
          },
        ]
      })
    },

    totalItems: (state): number => {
      return state.items.reduce((total, item) => {
        return total + item.quantity
      }, 0)
    },

    subtotal(): number {
      return this.cartProducts.reduce((total, item) => {
        return total + item.subtotal
      }, 0)
    },
  },

  actions: {
    persist() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.items))
      } catch {
        console.error('Não foi possível salvar o carrinho.')
      }
    },

    addItem(productSlug: string, quantity = 1) {
      const productExists = products.some((product) => product.slug === productSlug)

      if (!productExists || !Number.isSafeInteger(quantity) || quantity < 1) {
        return
      }

      const existingItem = this.items.find((item) => item.productSlug === productSlug)

      if (existingItem) {
        existingItem.quantity += quantity
      } else {
        this.items.push({
          productSlug,
          quantity,
        })
      }

      this.persist()
    },

    updateQuantity(productSlug: string, quantity: number) {
      const item = this.items.find((item) => item.productSlug === productSlug)

      if (!item || !Number.isSafeInteger(quantity)) return

      if (quantity < 1) {
        this.removeItem(productSlug)
        return
      }

      item.quantity = quantity
      this.persist()
    },

    removeItem(productSlug: string) {
      this.items = this.items.filter((item) => item.productSlug !== productSlug)

      this.persist()
    },

    clearCart() {
      this.items = []
      this.persist()
    },
  },
})
