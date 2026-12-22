<script setup>
import PreviewBar from '@shared/PreviewBar.vue'
import LightboxModal from './components/LightboxModal.vue'

const links = [
  { to: '/', label: 'Home' },
  { to: '/studios-memberships', label: 'Studios / Memberships' },
  { to: '/the-workshop', label: 'The workshop' },
  { to: '/history', label: 'History' },
  { to: '/our-members', label: 'Our members' },
  { to: '/get-something-made', label: 'Get something made' },
  { to: '/photo-wall', label: 'Photo wall' },
]
</script>

<template>
  <a class="skip-link" href="#main">Skip to content</a>

  <div class="wrap">
    <div class="layout">
      <header class="head">
        <RouterLink to="/">
          <img class="logo" src="/bold-images/logo.png" alt="Norm" width="800" height="177" />
        </RouterLink>
      </header>

      <nav class="primary-nav" aria-label="Primary navigation">
        <RouterLink v-for="link in links" :key="link.to" :to="link.to">{{ link.label }}</RouterLink>
      </nav>

      <main id="main">
        <RouterView />
      </main>
    </div>

    <footer class="foot">
      <div>
        <h2>Norm Warehouse</h2>
        <address>14 Lewis St<br />Coburg North 3058</address>
      </div>
      <div>
        <a class="ig" href="https://www.instagram.com/normworkshop/" target="_blank" rel="noopener">
          Instagram @normworkshop
        </a>
      </div>
    </footer>
  </div>

  <LightboxModal />
  <PreviewBar />
</template>
