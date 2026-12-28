<script setup lang="ts">
const quantity = defineModel<number>({ required: true })

function decrease() {
  if (quantity.value > 1) {
    quantity.value--
  }
}

function increase() {
  quantity.value++
}
</script>

<template>
  <div class="product-quantity">
    <span class="product-quantity__label">Quantidade</span>

    <div class="product-quantity__controls">
      <button
        type="button"
        class="product-quantity__button"
        :disabled="quantity <= 1"
        aria-label="Diminuir quantidade"
        @click="decrease"
      >
        −
      </button>

      <output class="product-quantity__value" aria-live="polite">
        {{ quantity }}
      </output>

      <button
        type="button"
        class="product-quantity__button"
        aria-label="Aumentar quantidade"
        @click="increase"
      >
        +
      </button>
    </div>
  </div>
</template>

<style scoped>
.product-quantity {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.product-quantity__label {
  color: #202020;
  font-size: 0.875rem;
  font-weight: 800;
}

.product-quantity__controls {
  display: inline-flex;
  width: fit-content;
  align-items: center;
  border: 2px solid #202020;
  background-color: var(--nb-bg);
}

.product-quantity__button {
  display: grid;
  width: 42px;
  height: 42px;
  place-items: center;
  border: 0;
  background-color: var(--nb-primary);
  color: #202020;
  cursor: pointer;
  font-size: 1.25rem;
  font-weight: 800;
}

.product-quantity__button:disabled {
  cursor: not-allowed;
  opacity: 0.4;
}

.product-quantity__button:focus-visible {
  outline: 3px solid var(--nb-secondary);
  outline-offset: -4px;
}

.product-quantity__value {
  display: grid;
  width: 48px;
  height: 42px;
  place-items: center;
  border-right: 2px solid #202020;
  border-left: 2px solid #202020;
  color: #202020;
  font-weight: 800;
}

@media (prefers-reduced-motion: reduce) {
  .product-quantity__button {
    transition: none;
  }
}
</style>
