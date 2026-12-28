<!-- eslint-disable vue/multi-word-component-names -->
<script setup lang="ts"></script>

<template>
  <footer class="footer">
    <div class="footer__container">
      <div class="footer__main">
        <div class="footer__brand">
          <span class="footer__brand-name">NEO STORE.</span>

          <p class="footer__description">
            Tecnologia com personalidade. Clássicos que nunca saem de moda.
          </p>
        </div>

        <nav class="footer__navigation" aria-label="Navegação do rodapé">
          <span class="footer__navigation-title">Explore</span>

          <RouterLink to="/" class="footer__link"> Início </RouterLink>

          <RouterLink to="/#produtos" class="footer__link"> Produtos </RouterLink>
        </nav>

        <div class="footer__contact">
          <span class="footer__navigation-title">Nossa proposta</span>

          <p>Uma seleção de produtos inspirados na estética tecnológica de outras décadas.</p>
        </div>
      </div>

      <div class="footer__bottom">
        <span>© 2026 Neo Store.</span>
        <span>Projeto desenvolvido para fins demonstrativos.</span>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  border-top: 2px solid #202020;
  background-color: #202020;
  color: var(--nb-bg);
}

.footer__container {
  width: min(100% - 32px, 1200px);
  margin: 0 auto;
  padding: 48px 0 20px;
}

.footer__main {
  display: grid;
  grid-template-columns: 1.5fr 1fr 1.5fr;
  gap: 40px;
  padding-bottom: 40px;
}

.footer__brand-name {
  display: inline-block;
  color: var(--nb-primary);
  font-size: 1.5rem;
  font-weight: 900;
  letter-spacing: -0.04em;
}

.footer__description,
.footer__contact p {
  max-width: 300px;
  margin: 12px 0 0;
  color: #c8c8c8;
  font-size: 0.875rem;
  line-height: 1.6;
}

.footer__navigation {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}

.footer__navigation-title {
  margin-bottom: 4px;
  color: var(--nb-accent);
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.footer__link {
  color: var(--nb-bg);
  font-size: 0.875rem;
  text-decoration: none;
}

.footer__link:hover {
  color: var(--nb-primary);
}

.footer__link:focus-visible {
  outline: 2px solid var(--nb-primary);
  outline-offset: 4px;
}

.footer__bottom {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding-top: 20px;
  border-top: 1px solid #555;
  color: #c8c8c8;
  font-size: 0.75rem;
}

@media (max-width: 640px) {
  .footer__main {
    grid-template-columns: 1fr;
    gap: 28px;
  }

  .footer__bottom {
    flex-direction: column;
  }
}
</style>
