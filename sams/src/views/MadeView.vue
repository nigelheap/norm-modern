<script setup>
import ZoomImg from '../components/ZoomImg.vue'

const photos = [
  {
    img: 'P1050718',
    alt: 'A member in a canvas apron with pens in the pocket assembling a timber compartment tray',
    pos: '50% 62%',
  },
  {
    img: 'P1050761',
    alt: 'A member in blue overalls and a welding glove holding a gas torch at the welding table',
    pos: '50% 62%',
  },
]
</script>

<template>
  <section class="section workshop made" aria-labelledby="made-title">
    <div class="copy">
      <h2 id="made-title">Get something made</h2>
      <p>
        Need something made? Norm is full of talented individuals with expertise in woodwork and
        metalwork. Tell us what you need done and we will put you in touch with one of our members.
      </p>
    </div>

    <div class="made-grid">
      <figure v-for="photo in photos" :key="photo.img">
        <ZoomImg
          :src="`/2026-images/${photo.img}.webp`"
          :alt="photo.alt"
          :style="{ objectPosition: photo.pos }"
          width="1500"
          height="2000"
          loading="lazy"
        />
      </figure>
    </div>
  </section>
</template>
