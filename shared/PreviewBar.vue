<!--
  Client preview only: a small fixed link back to the landing page that lists
  all design options. Delete the tag from each design's App.vue when one design
  is chosen.
-->
<template>
  <a class="preview-tag" href="/">← All design options</a>
</template>

<style scoped>
.preview-tag {
  position: fixed;
  left: 12px;
  bottom: 12px;
  z-index: 60;
  padding: 7px 12px;
  border-radius: 999px;
  background: #1b1b1a;
  color: #fff;
  font: 600 12px/1.3 system-ui, -apple-system, "Segoe UI", Helvetica, Arial, sans-serif;
  letter-spacing: 0;
  text-transform: none;
  text-decoration: none;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.25);
  opacity: 0.92;
}

.preview-tag:hover,
.preview-tag:focus-visible {
  background: #e0716b;
  color: #1b1b1a;
  opacity: 1;
  text-decoration: none;
}
</style>
