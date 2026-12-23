<script setup lang="ts">
const { t } = useI18n()
const { public: config } = useRuntimeConfig()
const name = ref('')
const email = ref('')
const project = ref('')
function draft() {
  const body = [name.value, email.value, '', project.value].join('\n')
  window.location.href =
    'mailto:' +
    config.contactEmail +
    '?subject=' +
    encodeURIComponent(t('quote') + ' — ' + name.value) +
    '&body=' +
    encodeURIComponent(body)
}
</script>
<template>
  <section
    id="contactos"
    class="wrap section contact"
  >
    <div>
      <p class="eyebrow">{{ t('nav.contactos') }}</p>
      <h2>{{ t('contact.title') }}</h2>
      <a
        class="text-link"
        :href="'mailto:' + config.contactEmail"
        >{{ config.contactEmail }} ↗</a
      >
    </div>
    <form
      id="orcamento"
      @submit.prevent="draft"
    >
      <h3>{{ t('quote') }}</h3>
      <label
        >{{ t('contact.name')
        }}<input
          v-model="name"
          required
          autocomplete="name" /></label
      ><label
        >E-mail<input
          v-model="email"
          type="email"
          required
          autocomplete="email" /></label
      ><label
        >{{ t('contact.project')
        }}<textarea
          v-model="project"
          required
          rows="3"
        /></label
      ><button
        class="pill"
        type="submit"
      >
        {{ t('contact.draft') }} ↗
      </button>
      <p class="note">{{ t('contact.note') }}</p>
    </form>
  </section>
</template>
