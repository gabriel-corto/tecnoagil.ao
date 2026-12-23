<script setup lang="ts">
import mark from '~/assets/images/tecnoagil.png'
</script>
<template>
  <footer class="wrap foot">
    <a
      class="wordmark"
      href="#inicio"
      ><img
        :src="mark"
        alt=""
      />Tecnoágil</a
    >
    <p>© {{ new Date().getFullYear() }} Tecnoágil Soluções Digitais, Lda.</p>
  </footer>
</template>
