<script setup lang="ts">
import mark from '~/assets/images/tecnoagil.png'
const { t } = useI18n()
</script>
<template>
  <section
    id="inicio"
    class="grid-surface"
  >
    <div class="hero wrap">
      <div>
        <p class="eyebrow"><i />{{ t('hero.category') }}</p>
        <h1>
          {{ t('hero.first') }}<br /><em>{{ t('hero.second') }}</em>
        </h1>
        <p class="lead">{{ t('hero.body') }}</p>
        <div class="hero-links">
          <a
            class="pill"
            href="#orcamento"
            >{{ t('quote') }} <span aria-hidden="true">↗</span></a
          ><a
            class="text-link"
            href="#produtos"
            >{{ t('hero.products') }} ↓</a
          >
        </div>
      </div>
      <div
        class="hero-art"
        aria-hidden="true"
      >
        <div class="orbit o1" />
        <div class="orbit o2" />
        <div class="slab">
          <img
            :src="mark"
            alt=""
          />
        </div>
      </div>
    </div>
  </section>
</template>
