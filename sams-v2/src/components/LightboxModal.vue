<script setup>
import { computed, nextTick, ref, watch } from 'vue'
import { lightbox } from '../composables/lightbox.js'

const dialog = ref(null)
const current = computed(() => lightbox.items[lightbox.index])
const many = computed(() => lightbox.items.length > 1)

const close = () => {
  lightbox.open = false
}

const step = (direction) => {
  const count = lightbox.items.length
  lightbox.index = (lightbox.index + direction + count) % count
}

const onKey = (event) => {
  if (!many.value) return
  if (event.key === 'ArrowRight') step(1)
  if (event.key === 'ArrowLeft') step(-1)
}

// Click on the dark area (not the picture or a button) closes the modal.
const onClick = (event) => {
  if (!event.target.closest('img, button, figcaption')) close()
}

watch(
  () => lightbox.open,
  async (isOpen) => {
    await nextTick()
    const el = dialog.value
    if (!el) return
    if (isOpen && !el.open) el.showModal()
    if (!isOpen && el.open) el.close()
    document.body.classList.toggle('lightbox-open', isOpen)
  },
)
</script>

<template>
  <dialog
    ref="dialog"
    class="lightbox"
    aria-label="Image viewer"
    @close="close"
    @keydown="onKey"
    @click="onClick"
  >
    <template v-if="current">
      <p v-if="many" class="lb-count" aria-live="polite">
        {{ lightbox.index + 1 }} / {{ lightbox.items.length }}
      </p>
      <button class="lb-btn lb-close" type="button" @click="close">Close</button>
      <button v-if="many" class="lb-btn lb-prev" type="button" aria-label="Previous image" @click="step(-1)">←</button>
      <button v-if="many" class="lb-btn lb-next" type="button" aria-label="Next image" @click="step(1)">→</button>
      <figure class="lb-figure">
        <img class="lb-img" :src="current.src" :alt="current.alt" />
        <figcaption class="lb-caption">{{ current.caption || current.alt }}</figcaption>
      </figure>
    </template>
  </dialog>
</template>
