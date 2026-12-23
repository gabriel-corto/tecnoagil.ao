<script setup lang="ts">
const { t } = useI18n()
</script>
<template>
  <section
    id="sobre"
    class="about"
  >
    <div class="wrap about-inner">
      <p class="eyebrow">{{ t('nav.sobre') }}</p>
      <div>
        <h2>{{ t('about.title') }}</h2>
        <p>{{ t('about.body') }}</p>
      </div>
    </div>
  </section>
</template>
