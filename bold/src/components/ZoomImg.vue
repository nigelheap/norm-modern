<script setup>
import { openLightbox } from '../composables/lightbox.js'

defineOptions({ inheritAttrs: false })
</script>

<template>
  <button
    class="zoom"
    type="button"
    aria-haspopup="dialog"
    :aria-label="`Enlarge image: ${$attrs.alt}`"
    @click="openLightbox($event.currentTarget.querySelector('img'))"
  >
    <img v-bind="$attrs" />
  </button>
</template>
