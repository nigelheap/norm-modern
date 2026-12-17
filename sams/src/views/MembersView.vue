<script setup>
import ZoomImg from '../components/ZoomImg.vue'

const photos = [
  { img: 'P1050686', alt: 'A smiling member standing in front of a roller door beside a bench' },
  { img: 'P1050689', alt: 'A member resting a hand on carved timber blocks with metal handles' },
  { img: 'P1050702', alt: 'A member in ear protection sanding a timber frame' },
]
</script>

<template>
  <section class="section workshop members" aria-labelledby="members-title">
    <div class="copy">
      <h2 id="members-title">Our members (not sure if we do this)</h2>
      <p>(Do we ask who wants to be on the website?)</p>
    </div>

    <div class="member-grid">
      <figure v-for="photo in photos" :key="photo.img">
        <ZoomImg
          :src="`/2026-images/${photo.img}.webp`"
          :alt="photo.alt"
          width="1500"
          height="2000"
          loading="lazy"
        />
      </figure>
    </div>
  </section>
</template>
