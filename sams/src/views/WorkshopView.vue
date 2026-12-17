<script setup>
import ZoomImg from '../components/ZoomImg.vue'

const portrait = { width: 854, height: 1280 }
const landscape = { width: 1280, height: 854 }

// Three columns, each stacked top to bottom (as in the reference).
const columns = [
  [
    { img: 'DSCF0683', alt: 'A drill press with a timber table', ...portrait },
    { img: 'DSCF0681', alt: 'A blue belt and disc sander', ...landscape },
  ],
  [
    { img: 'DSCF0679', alt: 'A router table mounted in a bench', ...landscape },
    { img: 'DSCF0675', alt: 'A thicknesser planer with dust extraction', ...portrait },
  ],
  [
    { img: 'DSCF0666', alt: 'A jointer with a long infeed table', ...landscape },
    { img: 'DSCF0664', alt: 'A floor-standing bandsaw', ...portrait },
  ],
]
</script>

<template>
  <section class="section workshop" aria-labelledby="workshop-title">
    <div class="copy">
      <h2 id="workshop-title">The workshop</h2>
      <p>
        The front half of the building has a communal lounge and kitchen, 13 lockable studios
        plus shared space for projects. In the back half you’ll find a nice big workshop full of
        professional wood and metal machinery, power tools, hand tools and material storage.
      </p>
      <p>
        Norm employs two workshop managers who maintain the machines in good working order and
        are available for assistance with using the equipment. As a registered Not-For-Profit, we
        also elect board members who oversee operations and decision-making.
      </p>
    </div>

    <div class="tool-grid">
      <div v-for="(stack, i) in columns" :key="i" class="stack">
        <figure v-for="photo in stack" :key="photo.img">
          <ZoomImg
            :src="`/workshop-images/${photo.img}.jpeg`"
            :alt="photo.alt"
            :width="photo.width"
            :height="photo.height"
            loading="lazy"
          />
        </figure>
      </div>
    </div>
  </section>
</template>
