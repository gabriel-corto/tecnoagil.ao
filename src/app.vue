<script setup lang="ts">
const { t } = useI18n()
const localeHead = useLocaleHead()
const { public: config } = useRuntimeConfig()
const site = new URL(config.siteUrl)
const logo = new URL('/web-app-manifest-512x512.png', site).href
const organizationId = new URL('/#organization', site).href

useHead(() => ({
  script: [
    {
      key: 'institutional-data',
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Organization',
            '@id': organizationId,
            name: 'Tecnoágil',
            legalName: 'Tecnoágil Soluções Digitais, Lda.',
            url: site.href,
            logo,
            description: t('site.description'),
            email: config.contactEmail,
            areaServed: { '@type': 'Country', name: 'Angola' },
            sameAs: [
              config.instagramUrl,
              config.facebookUrl,
              config.linkedinUrl
            ].filter(Boolean)
          },
          {
            '@type': 'WebSite',
            '@id': new URL('/#website', site).href,
            name: 'Tecnoágil',
            url: site.href,
            inLanguage: ['pt-AO', 'en-US'],
            publisher: { '@id': organizationId }
          }
        ]
      }).replace(/</g, '\\u003c')
    }
  ]
}))

useHead({
  meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }],
  link: [{ rel: 'icon', href: '/favicon.svg' }]
})

useHead(() => localeHead.value)

useSeoMeta({
  title: () => t('site.title'),
  description: () => t('site.description'),
  ogTitle: () => t('site.title'),
  ogDescription: () => t('site.description'),
  ogType: 'website',
  ogSiteName: 'Tecnoágil',
  ogImage: logo,
  ogImageType: 'image/png',
  ogImageWidth: 512,
  ogImageHeight: 512,
  ogImageAlt: () => t('site.logoAlt'),
  twitterCard: 'summary',
  twitterImage: logo,
  twitterImageAlt: () => t('site.logoAlt')
})
</script>

<template>
  <UApp>
    <NuxtPage />
  </UApp>
</template>
