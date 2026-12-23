<script setup lang="ts">
import mark from '~/assets/images/tecnoagil.png'
const { t } = useI18n()
const links = computed(() =>
  ['sobre', 'servicos', 'produtos', 'contactos'].map(id => ({
    label: t('nav.' + id),
    href: '#' + id
  }))
)
</script>
<template>
  <header class="mast">
    <a
      class="wordmark"
      href="#inicio"
      ><img
        :src="mark"
        alt=""
      />Tecnoágil</a
    >
    <nav
      class="wide-nav"
      :aria-label="t('nav.menu')"
    >
      <a
        v-for="link in links"
        :key="link.href"
        :href="link.href"
        >{{ link.label }}</a
      >
    </nav>
    <div class="actions">
      <TLangSwitcher /><a
        class="pill small"
        href="#orcamento"
        >{{ t('quote') }}</a
      >
      <UDropdownMenu
        :items="links"
        :modal="false"
        :content="{ align: 'end' }"
        ><button
          class="mobile-menu"
          :aria-label="t('nav.menu')"
        >
          <UIcon name="i-hugeicons-menu-01" /></button
      ></UDropdownMenu>
    </div>
  </header>
</template>
