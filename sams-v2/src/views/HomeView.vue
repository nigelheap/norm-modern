<script setup>
import PhotoGallery from '../components/PhotoGallery.vue'

const slides = [
  { src: '/hero-contact.webp', alt: 'Two members at work along the benches', position: '50% 45%' },
  { src: '/2026-images/P1050715.webp', alt: 'Member drilling on the drill press', position: '40% 50%' },
  { src: '/bold-images/community.webp', alt: 'The Norm community gathered outside the building', position: '50% 55%' },
]
</script>

<template>
  <h1 class="tag">Creative studios and shared workshop</h1>

  <p>
    Norm Warehouse makes access to industrial machinery and equipment possible for emerging and entry
    level makers, designers and artists.
  </p>
  <p>
    Our workshop is a gender inclusive and queer friendly learning environment that fosters safe use
    of woodwork and metalwork tools and equipment. We are a non-profit, volunteer run organisation
    that is independently funded through studios and memberships.
  </p>
  <p>
    Founded in 2012, Norm has helped hundreds of early makers and artists to find their feet, explore
    ideas and develop their practice. Our members are furniture makers, instrument makers, visual
    artists, designers and metal fabricators. Members share skills and ideas while working alongside
    one another in a communal workshop.
  </p>

  <PhotoGallery :slides="slides" />

  <section class="ack" aria-labelledby="ack-title">
    <h2 id="ack-title">Acknowledgement of Country</h2>
    <p>
      Norm Warehouse operates on the unceded lands of the Wurundjeri Woi-wurrung people of the Kulin
      Nation. We pay respect to their Elders, past and present, and acknowledge the deep connection of
      First Nations people to the land and waters where our workshop is located.
    </p>
    <p>Norm Warehouse also stands with First Nations people of Victoria in defending Treaty.</p>
  </section>
</template>
