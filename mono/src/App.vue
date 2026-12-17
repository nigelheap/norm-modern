<script setup>
import PreviewBar from '@shared/PreviewBar.vue'
import { onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const EMAIL = 'info@normwarehouse.com.au'
const INSTAGRAM = 'https://www.instagram.com/normworkshop'
const FACEBOOK = 'https://www.facebook.com/meetnorm'

const links = [
  { id: 'about', label: 'About' },
  { id: 'join', label: 'Join' },
  { id: 'history', label: 'History' },
  { id: 'members', label: 'Members' },
  { id: 'made', label: 'Get something made' },
]

const menuOpen = ref(false)
const active = ref('')
const route = useRoute()

const closeMenu = () => {
  menuOpen.value = false
}

const handleEscape = (event) => {
  if (event.key === 'Escape') closeMenu()
}

watch(menuOpen, (isOpen) => {
  document.body.classList.toggle('menu-is-open', isOpen)
})

watch(() => route.fullPath, closeMenu)

let frame = 0
const updateActive = () => {
  frame = 0
  let current = ''
  for (const { id } of links) {
    const el = document.getElementById(id)
    if (el && el.getBoundingClientRect().top <= 140) current = id
  }
  active.value = current
}
const onScroll = () => {
  if (!frame) frame = requestAnimationFrame(updateActive)
}

onMounted(() => {
  window.addEventListener('keydown', handleEscape)
  window.addEventListener('scroll', onScroll, { passive: true })
  updateActive()
})
onUnmounted(() => {
  window.removeEventListener('keydown', handleEscape)
  window.removeEventListener('scroll', onScroll)
  document.body.classList.remove('menu-is-open')
})
</script>

<template>
  <div class="site-shell">
    <a class="skip-link" href="#main">Skip to content</a>

    <header class="site-header" :class="{ 'menu-active': menuOpen }">
      <div class="wrap header-inner">
        <RouterLink class="brand" :to="{ path: '/', hash: '' }" aria-label="NORM home" @click="closeMenu">
          <img class="keep-color" src="/norm-logo.png" alt="NORM" width="1200" height="685" />
        </RouterLink>

        <nav class="desktop-nav" aria-label="Primary navigation">
          <RouterLink
            v-for="link in links"
            :key="link.id"
            :to="{ path: '/', hash: '#' + link.id }"
            :class="{ 'is-active': active === link.id }"
          >{{ link.label }}</RouterLink>
          <a class="btn btn-sm" :href="`mailto:${EMAIL}`">Enquire <span class="arrow" aria-hidden="true"></span></a>
        </nav>

        <button
          class="menu-toggle"
          type="button"
          :aria-expanded="menuOpen"
          aria-controls="mobile-menu"
          :aria-label="menuOpen ? 'Close menu' : 'Open menu'"
          @click="menuOpen = !menuOpen"
        >
          <span></span>
          <span></span>
        </button>
      </div>
    </header>

    <Transition name="menu">
      <nav v-if="menuOpen" id="mobile-menu" class="mobile-nav" aria-label="Mobile navigation">
        <RouterLink
          v-for="link in links"
          :key="link.id"
          :to="{ path: '/', hash: '#' + link.id }"
          @click="closeMenu"
        >{{ link.label }}</RouterLink>
        <a class="btn" :href="`mailto:${EMAIL}`">Enquire <span class="arrow" aria-hidden="true"></span></a>
        <a class="mobile-email" :href="`mailto:${EMAIL}`">{{ EMAIL }}</a>
        <div class="mobile-social-row">
          <a :href="INSTAGRAM" target="_blank" rel="noopener">Instagram</a>
          <a :href="FACEBOOK" target="_blank" rel="noopener">Facebook</a>
        </div>
      </nav>
    </Transition>

    <main id="main">
      <RouterView />
    </main>

    <footer id="contact" class="site-footer">
      <div class="wrap">
        <div class="row">
          <RouterLink class="footer-logo row-label" :to="{ path: '/', hash: '' }" aria-label="NORM home">
            <img class="keep-color" src="/norm-logo.png" alt="NORM" width="1200" height="685" loading="lazy" />
          </RouterLink>
          <div class="footer-contact row-body">
            <div>
              <p class="mini-head">Email</p>
              <a :href="`mailto:${EMAIL}`">{{ EMAIL }}</a>
            </div>
            <div>
              <p class="mini-head">Find us</p>
              <a
                href="https://www.google.com/maps/search/?api=1&query=14+Lewis+Street+Coburg+North+VIC+3058"
                target="_blank"
                rel="noopener"
              >
                <address>14 Lewis Street<br />Coburg North, VIC 3058</address>
              </a>
            </div>
            <div>
              <p class="mini-head">Follow</p>
              <a :href="INSTAGRAM" target="_blank" rel="noopener">Instagram</a>
              <a :href="FACEBOOK" target="_blank" rel="noopener">Facebook</a>
            </div>
          </div>
        </div>
        <p class="footer-ack">
          Norm Warehouse operates on the unceded lands of the Wurundjeri Woi-wurrung people of the Kulin Nation. We pay respect to their Elders, past and present, and acknowledge the deep connection of First Nations people to the land and waters where our workshop is located.
          <br /><br />
          Norm Warehouse also stands with First Nations people of Victoria in defending Treaty.
        </p>
        <div class="footer-base">
          <p>© 2026 Norm Warehouse · Coburg North, VIC</p>
          <p>Non-profit · Volunteer run · Melbourne made</p>
        </div>
      </div>
    </footer>
    <PreviewBar />
  </div>
</template>
