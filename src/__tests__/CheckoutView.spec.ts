import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mount, type VueWrapper } from '@vue/test-utils'
import { createPinia, setActivePinia, type Pinia } from 'pinia'
import { createMemoryHistory, createRouter, type Router } from 'vue-router'

import { useCartStore } from '@/stores/cart'
import CheckoutView from '@/views/CheckoutView.vue'

const VALID = {
  name: 'Maria da Silva',
  email: 'maria@exemplo.com',
  cpf: '52998224725',
  password: 'senha123',
}

async function mountCheckout(): Promise<VueWrapper> {
  const pinia: Pinia = createPinia()
  setActivePinia(pinia)
  useCartStore().addItem('camera-instantanea-retro-pop', 1)

  const router: Router = createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', component: { template: '<div />' } },
      { path: '/checkout', component: CheckoutView },
    ],
  })
  router.push('/checkout')
  await router.isReady()

  return mount(CheckoutView, {
    global: {
      plugins: [pinia, router],
      stubs: { RouterLink: true, PixQrCode: true },
    },
  })
}

async function fillValidIdentification(wrapper: VueWrapper) {
  await wrapper.find('#name').setValue(VALID.name)
  await wrapper.find('#email').setValue(VALID.email)
  await wrapper.find('#cpf').setValue(VALID.cpf)
  await wrapper.find('#password').setValue(VALID.password)
}

describe('CheckoutView — jornada do comprador', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('apresenta a identificação e o resumo do pedido, com o pagamento ainda bloqueado', async () => {
    const wrapper = await mountCheckout()

    expect(wrapper.text()).toContain('3. Identificação')
    expect(wrapper.text()).toContain('Seu pedido')
    expect(wrapper.text()).toContain('Câmera Instantânea Retrô Pop')
    expect(wrapper.text()).toContain('Complete a identificação para liberar o método de pagamento')
    expect(wrapper.text()).not.toContain('4. Pagamento')
    expect(wrapper.findAll('input[name="method"]')).toHaveLength(0)
  })

  it('libera o método de pagamento só depois da identificação completa', async () => {
    const wrapper = await mountCheckout()

    await wrapper.find('#name').setValue(VALID.name)
    await wrapper.find('#email').setValue(VALID.email)
    await wrapper.find('#cpf').setValue(VALID.cpf)
    await wrapper.find('#password').setValue('123')

    expect(wrapper.text()).not.toContain('4. Pagamento')

    await wrapper.find('#password').setValue(VALID.password)

    expect(wrapper.text()).toContain('4. Pagamento')
    expect(wrapper.findAll('input[name="method"]')).toHaveLength(3)
    expect(wrapper.find('input[name="method"]:checked').exists()).toBe(true)
  })

  it('valida os dados e não inicia o pagamento quando há erro', async () => {
    const wrapper = await mountCheckout()

    await wrapper.find('#name').setValue('Ana')
    await wrapper.find('#email').setValue('email-invalido')
    await wrapper.find('#cpf').setValue('11111111111')
    await wrapper.find('#password').setValue('123')
    await wrapper.find('form').trigger('submit')

    expect(wrapper.text()).toContain('Informe um e-mail válido')
    expect(wrapper.text()).toContain('CPF inválido')
    expect(wrapper.text()).not.toContain('Processando')
  })

  it('não persiste nenhum dado do comprador no navegador', async () => {
    const wrapper = await mountCheckout()
    await fillValidIdentification(wrapper)
    await wrapper.find('form').trigger('submit')
    await vi.runAllTimersAsync()

    await wrapper.get('.checkout__simulation-confirm').trigger('click')
    await vi.runAllTimersAsync()

    // Só o carrinho é persistido; nada de dados do comprador (antes o e-mail era salvo).
    expect(Object.keys(localStorage)).toEqual(['neo-store-cart'])
    // Nada de dados do comprador no navegador: só o carrinho (recurso do app)
    // e o scroll do vue-router, que não guardam identidade.
    expect(Object.keys(localStorage)).toEqual(['neo-store-cart'])
    expect(Object.keys(sessionStorage)).toEqual(['vue-router:scroll'])
  })

  it('exibe os campos extras do cartão apenas para o método cartão', async () => {
    const wrapper = await mountCheckout()
    await fillValidIdentification(wrapper)
    expect(wrapper.find('#card-number').exists()).toBe(false)

    const cardRadio = wrapper.find('input[value="card"]')
    ;(cardRadio.element as HTMLInputElement).checked = true
    await cardRadio.trigger('change')
    expect(wrapper.find('#card-number').exists()).toBe(true)

    const pixRadio = wrapper.find('input[value="pix"]')
    ;(pixRadio.element as HTMLInputElement).checked = true
    await pixRadio.trigger('change')
    expect(wrapper.find('#card-number').exists()).toBe(false)
  })

  it('percorre identificação, processamento e resultado de sucesso', async () => {
    const wrapper = await mountCheckout()
    await fillValidIdentification(wrapper)
    await wrapper.find('form').trigger('submit')

    // etapa 5: aguardando a resposta simulada da gateway
    await vi.runAllTimersAsync()
    expect(wrapper.text()).toContain('5. Processamento')

    await wrapper.get('.checkout__simulation-confirm').trigger('click')
    await vi.runAllTimersAsync()

    // etapa 6: resultado
    expect(wrapper.text()).toContain('6. Resultado — Pagamento aprovado')
    expect(wrapper.text()).toContain('Nada foi cobrado')
    expect(useCartStore().totalItems).toBe(0)
  })

  it('mostra a etapa de resultado cancelado com opção de tentar de novo', async () => {
    const wrapper = await mountCheckout()
    await fillValidIdentification(wrapper)
    await wrapper.find('form').trigger('submit')
    await vi.runAllTimersAsync()

    await wrapper.get('.checkout__simulation-cancel').trigger('click')

    expect(wrapper.text()).toContain('6. Resultado — Pagamento cancelado')

    await wrapper.get('.checkout__result-actions button').trigger('click')
    expect(wrapper.find('form').exists()).toBe(true)
  })
})
