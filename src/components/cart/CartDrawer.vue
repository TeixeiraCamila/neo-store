<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import CartItem from './CartItem.vue'
import CartSummary from './CartSummary.vue'
import { useCartStore } from '@/stores/cart'

const props = defineProps<{
  open: boolean
}>()

const emit = defineEmits<{
  close: []
}>()

const cartStore = useCartStore()

const drawerRef = ref<HTMLElement | null>(null)
const closeButtonRef = ref<HTMLButtonElement | null>(null)

let previousActiveElement: HTMLElement | null = null
let previousBodyOverflow = ''

function closeDrawer() {
  emit('close')
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    closeDrawer()
    return
  }

  if (event.key !== 'Tab' || !drawerRef.value) return

  const focusableElements = drawerRef.value.querySelectorAll<HTMLElement>(
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
  )

  const firstElement = focusableElements[0]
  const lastElement = focusableElements[focusableElements.length - 1]

  if (!firstElement || !lastElement) {
    event.preventDefault()
    drawerRef.value.focus()
    return
  }

  if (event.shiftKey && document.activeElement === firstElement) {
    event.preventDefault()
    lastElement.focus()
  } else if (!event.shiftKey && document.activeElement === lastElement) {
    event.preventDefault()
    firstElement.focus()
  }
}

watch(
  () => props.open,
  async (isOpen) => {
    if (isOpen) {
      previousActiveElement = document.activeElement as HTMLElement
      previousBodyOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden'

      await nextTick()
      closeButtonRef.value?.focus()
      return
    }

    document.body.style.overflow = previousBodyOverflow

    await nextTick()
    previousActiveElement?.focus()
  },
)

onMounted(() => {
  document.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown)
  document.body.style.overflow = previousBodyOverflow
})
</script>

<template>
  <Teleport to="body">
    <Transition name="cart">
      <div v-if="open" class="cart-drawer" @click.self="closeDrawer">
        <aside
          ref="drawerRef"
          class="cart-drawer__panel"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cart-drawer-title"
          tabindex="-1"
        >
          <header class="cart-drawer__header">
            <h2 id="cart-drawer-title" class="cart-drawer__title">Meu carrinho</h2>

            <button
              ref="closeButtonRef"
              type="button"
              class="cart-drawer__close"
              aria-label="Fechar carrinho"
              @click="closeDrawer"
            >
              &times;
            </button>
          </header>

          <div v-if="cartStore.cartProducts.length" class="cart-drawer__content">
            <CartItem
              v-for="item in cartStore.cartProducts"
              :key="item.productSlug"
              :item="item"
              @update-quantity="cartStore.updateQuantity(item.productSlug, $event)"
              @remove="cartStore.removeItem(item.productSlug)"
            />
          </div>

          <div v-else class="cart-drawer__empty">
            <p>Seu carrinho está vazio.</p>
          </div>

          <footer v-if="cartStore.cartProducts.length" class="cart-drawer__footer">
            <CartSummary
              :subtotal="cartStore.subtotal"
              :total-items="cartStore.totalItems"
              @continue-shopping="closeDrawer"
            />
          </footer>
        </aside>
      </div>
    </Transition>
  </Teleport>
</template>

<style lang="css">
.cart-drawer {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  justify-content: flex-end;
  background: rgb(0 0 0 / 50%);
}

.cart-drawer__panel {
  display: flex;
  flex-direction: column;
  width: min(100%, 480px);
  height: 100%;
  overflow: hidden;
  border-left: 2px solid #202020;
  background-color: #fffdf8;
  box-shadow: -5px 0 0 #202020;
}

.cart-drawer__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 20px;
  border-bottom: 2px solid #202020;
}

.cart-drawer__title {
  margin: 0;
  color: #202020;
  font-size: 1.5rem;
  font-weight: 900;
}

.cart-drawer__close {
  display: grid;
  width: 40px;
  height: 40px;
  place-items: center;
  border: 2px solid #202020;
  background-color: #f5c84c;
  color: #202020;
  cursor: pointer;
  font-size: 1.5rem;
}

.cart-drawer__content {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 16px;
  overflow-y: auto;
  padding: 20px;
}

.cart-drawer__empty {
  display: grid;
  flex: 1;
  place-items: center;
  padding: 24px;
  color: #626262;
  text-align: center;
}

.cart-drawer__footer {
  flex-shrink: 0;
  padding: 20px;
  border-top: 2px solid #202020;
  background-color: #fffdf8;
}

/* Animação do overlay */
.cart-enter-active,
.cart-leave-active {
  transition: opacity 0.25s ease;
}

.cart-enter-from,
.cart-leave-to {
  opacity: 0;
}

/* Animação do painel lateral */
.cart-enter-active .cart-drawer__panel,
.cart-leave-active .cart-drawer__panel {
  transition: transform 0.25s ease;
}

.cart-enter-from .cart-drawer__panel,
.cart-leave-to .cart-drawer__panel {
  transform: translateX(100%);
}

.cart-enter-to .cart-drawer__panel,
.cart-leave-from .cart-drawer__panel {
  transform: translateX(0);
}

@media (max-width: 560px) {
  .cart-drawer__panel {
    width: 100%;
    border-left: 0;
  }

  .cart-drawer__footer {
    padding: 14px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cart-enter-active,
  .cart-leave-active,
  .cart-enter-active .cart-drawer__panel,
  .cart-leave-active .cart-drawer__panel {
    transition: none;
  }
}
</style>
