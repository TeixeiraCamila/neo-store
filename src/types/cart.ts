import type { Product } from '@/types/product'

export interface CartItem {
  productSlug: string
  quantity: number
}

export interface CartProduct extends Product {
  productSlug: string
  quantity: number
  subtotal: number
}
