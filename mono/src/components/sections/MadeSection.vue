<script setup>
const mailto = `mailto:info@normwarehouse.com.au?subject=${encodeURIComponent('Get something made')}&body=${encodeURIComponent('Tell us what you need made:\n\n')}`
</script>

<template>
  <section id="made" class="section wrap" aria-labelledby="made-title">
    <div class="row reveal">
      <div class="row-label">
        <p class="label">05 / Commissions</p>
        <h2 id="made-title" class="display">Get something made.</h2>
        <div class="prose">
          <p class="lead">Need something made?</p>
          <p>
            Norm is full of talented individuals with expertise in woodwork and metalwork. Tell us
            what you need done and we will put you in touch with one of our members.
          </p>
        </div>
        <a class="btn" style="margin-top: 2rem" :href="mailto">
          Tell us what you need <span class="arrow" aria-hidden="true"></span>
        </a>
      </div>
      <div class="row-body">
        <figure class="figure">
          <img
            src="/2026-images/P1050717.webp"
            alt="Hands fitting together a timber compartment tray at a workbench"
            loading="lazy"
          />
        </figure>
      </div>
    </div>
  </section>
</template>
