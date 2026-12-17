<script setup>
import ZoomImg from '../components/ZoomImg.vue'
import { photos } from '../data/photos.js'
</script>

<template>
  <section class="section workshop wall-page" aria-labelledby="wall-title">
    <h2 id="wall-title">Photo wall</h2>
    <ul class="masonry">
      <li v-for="photo in photos" :key="photo.src">
        <ZoomImg
          :src="photo.src"
          :alt="photo.alt"
          :width="photo.width"
          :height="photo.height"
          loading="lazy"
        />
      </li>
    </ul>
  </section>
</template>
