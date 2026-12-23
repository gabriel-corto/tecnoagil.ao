<script setup lang="ts">
const { t } = useI18n()
const services = [
  ['software', 'i-hugeicons-source-code'],
  ['qa', 'i-hugeicons-checkmark-circle-02'],
  ['consultqa', 'i-hugeicons-task-01'],
  ['automation', 'i-hugeicons-workflow-square-01'],
  ['advice', 'i-hugeicons-bulb']
] as const
</script>
<template>
  <section
    id="servicos"
    class="wrap section"
  >
    <p class="eyebrow">{{ t('nav.servicos') }}</p>
    <h2>{{ t('services.title') }}</h2>
    <div class="service-list">
      <article
        v-for="[key, icon] in services"
        :key="key"
      >
        <UIcon :name="icon" />
        <h3>{{ t('services.' + key + '.title') }}</h3>
        <p>{{ t('services.' + key + '.body') }}</p>
      </article>
    </div>
  </section>
</template>
