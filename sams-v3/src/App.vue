<script setup>
import { onBeforeUnmount, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import PreviewBar from '@shared/PreviewBar.vue'

const links = [
  { to: '/studios', label: 'Studios / Memberships' },
  { to: '/about', label: 'About' },
  { to: '/', label: 'Home' },
]

// Below 768px the links move into a full screen menu.
const menuOpen = ref(false)
const toggle = ref(null)
const route = useRoute()
const wide = window.matchMedia('(min-width: 768px)')
const close = () => (menuOpen.value = false)

watch(() => route.fullPath, close)
watch(menuOpen, (open) => document.body.classList.toggle('menu-open', open))
wide.addEventListener('change', close)

onBeforeUnmount(() => {
  wide.removeEventListener('change', close)
  document.body.classList.remove('menu-open')
})

function onEscape() {
  if (!menuOpen.value) return
  close()
  toggle.value.focus()
}
</script>

<template>
  <a class="skip-link" href="#main">Skip to content</a>

  <header class="site-header" :class="{ open: menuOpen }" @keydown.esc="onEscape">
    <RouterLink class="site-title" to="/" @click="close">norm warehouse</RouterLink>
    <button
      ref="toggle"
      type="button"
      class="burger"
      :aria-expanded="menuOpen"
      aria-controls="site-nav"
      :aria-label="menuOpen ? 'Close menu' : 'Open menu'"
      @click="menuOpen = !menuOpen"
    >
      <span></span><span></span>
    </button>
    <nav id="site-nav" class="site-nav" aria-label="Primary navigation">
      <RouterLink v-for="link in links" :key="link.to" :to="link.to" @click="close">
        {{ link.label }}
      </RouterLink>
    </nav>
  </header>

  <main id="main" :inert="menuOpen">
    <RouterView />
  </main>

  <footer class="site-footer" :inert="menuOpen">
    <div class="fe">
      <div class="foot-address">
        <h2>Norm Warehouse</h2>
        <p>14 Lewis St</p>
        <p>Coburg North 3058</p>
      </div>
      <p class="foot-social">
        instagram
        <a href="https://www.instagram.com/normworkshop/" target="_blank" rel="noopener">@normworkshop</a>
      </p>
    </div>
  </footer>

  <PreviewBar />
</template>
