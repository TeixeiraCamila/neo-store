import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '@/views/HomeView.vue'
import CheckoutView from '@/views/CheckoutView.vue'
import ProductView from '@/views/ProductView.vue'
import { products } from '@/data/products'

declare module 'vue-router' {
  interface RouteMeta {
    title?: string
    description?: string
  }
}

const DEFAULT_TITLE = 'Neo Store — Loja Virtual'
const DEFAULT_DESCRIPTION =
  'Loja virtual demonstrativa em Vue 3: catálogo de produtos, detalhes, carrinho e checkout com pagamento simulado. Estética neo-brutalista, compra simples e intuitiva.'

const money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: {
      title: 'Início',
      description: DEFAULT_DESCRIPTION,
    },
  },
  {
    path: '/produto/:slug',
    name: 'product',
    component: ProductView,
    meta: {
      title: 'Produto',
      description: 'Detalhes do produto, preço e opção de adicionar ao carrinho.',
    },
  },
  {
    path: '/checkout',
    name: 'checkout',
    component: CheckoutView,
    meta: {
      title: 'Checkout',
      description:
        'Revise os itens, informe nome, e-mail e CPF, escolha o método de pagamento e acompanhe o resultado da simulação.',
    },
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to) {
    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth',
      }
    }

    return { top: 0 }
  },
})

// SEO em SPA: título e meta description acompanham a rota atual.
router.afterEach((to) => {
  const product =
    to.name === 'product' && typeof to.params.slug === 'string'
      ? products.find((item) => item.slug === to.params.slug)
      : undefined

  document.title = product
    ? `${product.name} | Neo Store`
    : to.meta.title
      ? `${to.meta.title} | Neo Store`
      : DEFAULT_TITLE

  const description = product
    ? `${product.description} Disponível por ${money.format(product.price)} na Neo Store.`
    : (to.meta.description ?? DEFAULT_DESCRIPTION)

  document
    .querySelector('meta[name="description"]')
    ?.setAttribute('content', description.slice(0, 160))
})

export default router
