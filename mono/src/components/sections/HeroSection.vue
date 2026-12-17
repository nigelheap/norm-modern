<script setup>
const mailto = `mailto:info@normwarehouse.com.au?subject=${encodeURIComponent('Norm enquiry')}`
</script>

<template>
  <section class="wrap hero" aria-labelledby="hero-title">
    <figure class="hero-photo">
      <img
        src="/2026-images/P1050715.webp"
        alt="A member drilling a hole in a timber piece on the drill press"
        fetchpriority="high"
        decoding="async"
      />
    </figure>
    <div class="hero-text">
      <div>
        <p class="label">The workshop / Coburg North, VIC</p>
        <h1 id="hero-title" class="display">Norm Warehouse.</h1>
      </div>
      <div class="hero-side">
        <p class="lead">Creative studios and communal workshop.</p>
        <a class="link" :href="mailto">Make an enquiry <span class="arrow" aria-hidden="true"></span></a>
        <dl class="facts" aria-label="Norm at a glance">
          <div><dt>Studios</dt><dd>13</dd></div>
          <div><dt>Access</dt><dd>24/7</dd></div>
          <div><dt>Since</dt><dd>2012</dd></div>
        </dl>
      </div>
    </div>
  </section>
</template>
