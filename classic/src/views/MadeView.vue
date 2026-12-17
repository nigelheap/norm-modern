<script setup>
import ZoomImg from '../components/ZoomImg.vue'
const mailto = `mailto:info@normwarehouse.com.au?subject=${encodeURIComponent('Get something made')}&body=${encodeURIComponent('Tell us what you need made:\n\n')}`
</script>

<template>
  <section id="made" class="section" aria-labelledby="made-title">
    <div class="layout">
      <div class="copy">
        <h2 id="made-title">Get something made</h2>
        <p>Need something made?</p>
        <p>
          Norm is full of talented individuals with expertise in woodwork and metalwork. Tell us
          what you need done and we will put you in touch with one of our members.
        </p>
        <p><a class="btn" :href="mailto">Tell us what you need</a></p>
      </div>
      <div class="photos">
        <figure>
          <ZoomImg
            src="/2026-images/P1050717.webp"
            alt="Hands fitting together a timber compartment tray at a workbench"
            loading="lazy"
          />
        </figure>
      </div>
    </div>
  </section>
</template>
