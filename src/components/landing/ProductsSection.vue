<script setup lang="ts">
const { t } = useI18n()
</script>
<template>
  <section
    id="produtos"
    class="products grid-surface"
  >
    <div class="wrap section">
      <p class="eyebrow">{{ t('nav.produtos') }}</p>
      <h2>{{ t('products.title') }}</h2>
      <div class="product-grid">
        <article
          v-for="name in ['buki', 'movi']"
          :key="name"
          :class="['product', name]"
        >
          <div class="product-art">
            <img
              :src="'/brands/' + name + '.svg'"
              :alt="name === 'buki' ? 'Buki' : 'Movi'"
            />
          </div>
          <div class="product-body">
            <h3>{{ t('products.' + name + '.title') }}</h3>
            <p>{{ t('products.' + name + '.body') }}</p>
            <a
              class="text-link"
              :href="'https://' + name + '.ao'"
              >{{ name }}.ao ↗</a
            >
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
