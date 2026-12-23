<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

const props = defineProps({ slides: { type: Array, required: true } })

const index = ref(0)
let timer

const show = (n) => {
  index.value = (n + props.slides.length) % props.slides.length
}

const stop = () => clearInterval(timer)

// Advances every five seconds, unless the visitor prefers reduced motion.
const start = () => {
  stop()
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  timer = setInterval(() => show(index.value + 1), 5000)
}

const go = (n) => {
  show(n)
  start()
}

onMounted(start)
onBeforeUnmount(stop)
</script>

<template>
  <div
    class="gallery"
    role="region"
    aria-roledescription="carousel"
    aria-label="Photos of Norm members"
    @mouseenter="stop"
    @mouseleave="start"
    @focusin="stop"
    @focusout="start"
  >
    <figure
      v-for="(slide, i) in slides"
      :key="slide.src"
      class="slide"
      :class="{ on: i === index }"
      :aria-hidden="i !== index"
    >
      <img :src="slide.src" :alt="slide.alt" :style="{ objectPosition: slide.position }" />
    </figure>

    <button type="button" class="nav-btn prev" aria-label="Previous photo" @click="go(index - 1)">‹</button>
    <button type="button" class="nav-btn next" aria-label="Next photo" @click="go(index + 1)">›</button>

    <div class="dots">
      <button
        v-for="(slide, i) in slides"
        :key="slide.src"
        type="button"
        class="dot"
        :class="{ on: i === index }"
        :aria-label="`Show photo ${i + 1}`"
        @click="go(i)"
      ></button>
    </div>
  </div>
</template>
