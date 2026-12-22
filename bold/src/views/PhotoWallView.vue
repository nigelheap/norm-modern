<script setup>
import ZoomImg from '../components/ZoomImg.vue'
import { photos } from '../data/photos.js'
</script>

<template>
  <h2>Photo wall</h2>
  <div class="wall">
    <ZoomImg v-for="p in photos" :key="p.src" v-bind="p" loading="lazy" />
  </div>
</template>
