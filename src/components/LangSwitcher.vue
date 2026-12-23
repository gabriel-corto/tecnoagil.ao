<script setup lang="ts">
const { locale, locales, setLocale, setLocaleCookie, t } = useI18n()

const langItems = computed(() =>
  locales.value.map(item => ({
    label: item.name ?? item.code,
    value: item.code
  }))
)

async function handleLanguageChange(value: unknown) {
  if (value !== 'pt' && value !== 'en') {
    return
  }

  await setLocale(value)
  await setLocaleCookie(value)
}
</script>

<template>
  <USelect
    :items="langItems"
    :model-value="locale"
    :aria-label="t('header.language')"
    variant="soft"
    :ui="{
      base: 'h-10 w-14 cursor-pointer rounded-full border border-default bg-white/55 ps-2.5 pe-6 text-xs font-semibold text-toned shadow-none ring-0 backdrop-blur-xl sm:h-11 sm:w-36 sm:ps-3',
      trailing: 'pe-2',
      trailingIcon: 'size-3.5',
      content: 'min-w-32 rounded-2xl border border-default bg-white p-1.5',
      item: 'cursor-pointer rounded-xl px-2.5 py-1.5 text-xs font-medium text-toned hover:bg-muted hover:text-highlighted'
    }"
    @update:model-value="handleLanguageChange"
  >
    <template #default="{ item }">
      <span class="sm:hidden">{{ locale.toUpperCase() }}</span>
      <span class="hidden items-center gap-2 sm:flex">
        <UIcon
          name="i-hugeicons-language-skill"
          aria-hidden="true"
          class="size-4"
        />
        {{ item?.label }}
      </span>
    </template>
  </USelect>
</template>
