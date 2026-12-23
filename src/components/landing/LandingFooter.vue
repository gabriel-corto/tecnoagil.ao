<script setup lang="ts">
import mark from '~/assets/images/tecnoagil.png'
const { t } = useI18n()
const { public: config } = useRuntimeConfig()
const products = useProductLinks()
const number = [config.whatsappNumber, config.contactPhone]
  .map(value => value.replace(/\D/g, ''))
  .find(Boolean)
const whatsapp = number
  ? 'https://wa.me/' + (number.length === 9 ? '244' + number : number)
  : ''
const socials = [
  {
    label: 'Instagram',
    href: config.instagramUrl,
    icon: 'i-hugeicons-instagram'
  },
  {
    label: 'Facebook',
    href: config.facebookUrl,
    icon: 'i-hugeicons-facebook-02'
  },
  {
    label: 'LinkedIn',
    href: config.linkedinUrl,
    icon: 'i-hugeicons-linkedin-02'
  }
].filter(link => link.href.trim())
</script>
<template>
  <footer class="wrap footer">
    <div class="footer-columns">
      <div>
        <a
          class="wordmark"
          href="#inicio"
          ><img
            :src="mark"
            alt=""
          />Tecnoágil</a
        >
        <p class="footer-intro">{{ t('footer.description') }}</p>
      </div>
      <div>
        <h2>{{ t('nav.produtos') }}</h2>
        <ul>
          <li
            v-for="product in products"
            :key="product.name"
          >
            <a :href="product.url">{{ product.label }}</a>
          </li>
        </ul>
      </div>
      <div>
        <h2>{{ t('nav.contactos') }}</h2>
        <ul>
          <li v-if="config.contactEmail">
            <a :href="'mailto:' + config.contactEmail">{{
              config.contactEmail
            }}</a>
          </li>
          <li v-if="config.contactPhone">
            <a :href="'tel:' + config.contactPhone.replace(/[^+\d]/g, '')">{{
              config.contactPhone
            }}</a>
          </li>
          <li v-if="whatsapp">
            <a
              :href="whatsapp"
              target="_blank"
              rel="noreferrer"
              ><UIcon
                name="i-hugeicons-whatsapp"
                aria-hidden="true"
              />
              WhatsApp</a
            >
          </li>
        </ul>
      </div>
      <div v-if="socials.length">
        <h2>{{ t('footer.social') }}</h2>
        <ul>
          <li
            v-for="link in socials"
            :key="link.label"
          >
            <a
              :href="link.href"
              target="_blank"
              rel="noreferrer"
              ><UIcon
                :name="link.icon"
                aria-hidden="true"
              />
              {{ link.label }}</a
            >
          </li>
        </ul>
      </div>
    </div>
    <p class="footer-credit">
      © {{ new Date().getFullYear() }} Tecnoágil Soluções Digitais, Lda.
    </p>
  </footer>
</template>
