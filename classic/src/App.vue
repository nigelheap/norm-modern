<script setup>
import PreviewBar from '@shared/PreviewBar.vue'
import LightboxModal from './components/LightboxModal.vue'

const EMAIL = 'info@normwarehouse.com.au'
const INSTAGRAM = 'https://www.instagram.com/normworkshop'
const FACEBOOK = 'https://www.facebook.com/meetnorm'

const links = [
  { to: '/', label: 'Home' },
  { to: '/workshop', label: 'The workshop' },
  { to: '/history', label: 'History' },
  { to: '/members', label: 'Our members' },
  { to: '/get-something-made', label: 'Get something made' },
]
</script>

<template>
  <div class="site-shell">
    <a class="skip-link" href="#main">Skip to content</a>

    <div class="wrap">
      <figure class="banner">
        <img
          src="/2026-images/P1050715.webp"
          alt="A member drilling a hole in a timber piece on the drill press"
          fetchpriority="high"
          decoding="async"
        />
      </figure>

      <header class="masthead">
        <h1>
          <RouterLink to="/">Norm Warehouse</RouterLink>
        </h1>
        <p class="tagline">Creative studios and communal workshop</p>
        <p class="facts">13 studios · 24/7 access · Since 2012</p>
      </header>
    </div>

    <nav class="primary-nav" aria-label="Primary navigation">
      <ul class="wrap">
        <li v-for="link in links" :key="link.to">
          <RouterLink :to="link.to">{{ link.label }}</RouterLink>
        </li>
      </ul>
    </nav>

    <main id="main" class="wrap">
      <RouterView />
    </main>

    <LightboxModal />

    <footer id="contact" class="site-footer wrap">
      <div class="footer-grid">
        <div>
          <h2>Email</h2>
          <a :href="`mailto:${EMAIL}`">{{ EMAIL }}</a>
        </div>
        <div>
          <h2>Find us</h2>
          <address>
            <a
              href="https://www.google.com/maps/search/?api=1&query=14+Lewis+Street+Coburg+North+VIC+3058"
              target="_blank"
              rel="noopener"
            >14 Lewis Street<br />Coburg North, VIC 3058</a>
          </address>
        </div>
        <div>
          <h2>Follow</h2>
          <a :href="INSTAGRAM" target="_blank" rel="noopener">Instagram</a><br />
          <a :href="FACEBOOK" target="_blank" rel="noopener">Facebook</a>
        </div>
      </div>
      <p class="footer-ack">
        Norm Warehouse operates on the unceded lands of the Wurundjeri Woi-wurrung people of the Kulin Nation. We pay respect to their Elders, past and present, and acknowledge the deep connection of First Nations people to the land and waters where our workshop is located.
        <br /><br />
        Norm Warehouse also stands with First Nations people of Victoria in defending Treaty.
      </p>
      <p class="footer-base">Non-profit · Volunteer run · Melbourne made</p>
    </footer>
    <PreviewBar />
  </div>
</template>
