<script setup>
import PreviewBar from '@shared/PreviewBar.vue'
import LightboxModal from './components/LightboxModal.vue'


const links = [
  { to: '/', label: 'Home' },
  { to: '/workshop', label: 'The workshop' },
  { to: '/history', label: 'History' },
  { to: '/members', label: 'Our members' },
  { to: '/get-something-made', label: 'Get something made' },
  { to: '/photo-wall', label: 'Photo wall' },
]
</script>

<template>
  <div class="site-shell">
    <a class="skip-link" href="#main">Skip to content</a>

    <div class="wrap">
      <figure class="banner">
        <img
          src="/home-hero.webp"
          alt="Members working at benches in the Norm Warehouse workshop"
          fetchpriority="high"
          decoding="async"
        />
      </figure>

      <header class="masthead">
        <h1>
          <RouterLink to="/">Norm Warehouse</RouterLink>
        </h1>
        <p class="tagline">Creative studios and communal workshop</p>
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

    <PreviewBar />
  </div>
</template>
