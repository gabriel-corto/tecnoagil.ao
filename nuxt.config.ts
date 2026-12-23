// https://nuxt.com/docs/api/configuration/nuxt-config
const isProduction = process.env.NUXT_PUBLIC_ENVIRONMENT === 'PROD'
const siteUrl = process.env.NUXT_SITE_URL || 'https://tecnoagil.ao'

export default defineNuxtConfig({
  modules: ['@nuxt/eslint', '@nuxt/ui', '@nuxtjs/i18n', '@nuxtjs/sitemap'],

  srcDir: 'src',

  components: {
    dirs: [
      {
        path: '~/components',
        pathPrefix: false,
        prefix: 'T'
      }
    ]
  },

  devtools: {
    enabled: false
  },

  app: {
    head: {
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        {
          rel: 'preconnect',
          href: 'https://fonts.gstatic.com',
          crossorigin: 'anonymous'
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Outfit:wght@100..900&display=swap'
        }
      ],
      meta: isProduction
        ? [
            {
              name: 'robots',
              content: 'index, follow, max-image-preview:large'
            }
          ]
        : [{ name: 'robots', content: 'noindex, nofollow' }]
    }
  },

  css: ['~/assets/css/main.css'],

  site: {
    url: siteUrl,
    name: 'Tecnoágil'
  },

  runtimeConfig: {
    public: {
      siteUrl,
      contactEmail:
        process.env.NUXT_PUBLIC_CONTACT_EMAIL || 'geral@tecnoagil.ao',
      contactPhone: process.env.NUXT_PUBLIC_CONTACT_PHONE || '',
      whatsappNumber: process.env.NUXT_PUBLIC_WHATSAPP_NUMBER || '',
      instagramUrl: process.env.NUXT_PUBLIC_INSTAGRAM_URL || '',
      facebookUrl: process.env.NUXT_PUBLIC_FACEBOOK_URL || '',
      linkedinUrl: process.env.NUXT_PUBLIC_LINKEDIN_URL || '',
      bukiUrl: process.env.NUXT_PUBLIC_BUKI_URL || 'https://buki.ao',
      moviUrl: process.env.NUXT_PUBLIC_MOVI_URL || 'https://movi.ao'
    }
  },

  ui: {
    colorMode: false,
    eslint: {
      rules: {
        'no-unknown-classes': 'off',
        'no-conflicting-classes': 'error',
        'no-palette-colors': 'error'
      }
    }
  },

  routeRules: {
    '/': { prerender: true },
    '/en': { prerender: true },
    '/robots.txt': { prerender: true }
  },

  i18n: {
    baseUrl: siteUrl,
    strategy: 'prefix_except_default',
    langDir: 'locales/',
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
      redirectOn: 'root'
    },
    defaultLocale: 'pt',
    locales: [
      {
        code: 'pt',
        language: 'pt-AO',
        dir: 'ltr',
        name: 'Português',
        file: 'pt-AO.json'
      },
      {
        code: 'en',
        language: 'en-US',
        dir: 'ltr',
        name: 'English',
        file: 'en-US.json'
      }
    ]
  },

  sitemap: {
    zeroRuntime: true
  },

  compatibilityDate: '2026-06-30'
})
