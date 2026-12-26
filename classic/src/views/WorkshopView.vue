<script setup>
import ZoomImg from '../components/ZoomImg.vue'

const tools = [
  { img: 'DSCF0664', name: 'Bandsaw', alt: 'A floor-standing bandsaw' },
  { img: 'DSCF0666', name: 'Jointer', alt: 'A jointer with a long infeed table' },
  { img: 'DSCF0675', name: 'Thicknesser', alt: 'A thicknesser planer with dust extraction' },
  { img: 'DSCF0679', name: 'Router table', alt: 'A router table mounted in a bench' },
  { img: 'DSCF0681', name: 'Belt and disc sander', alt: 'A blue belt and disc sander' },
  { img: 'DSCF0683', name: 'Drill press', alt: 'A drill press with a timber table' },
  { img: 'DSCF0688', name: 'Welding bay', alt: 'A welder, gas bottles and a steel bench' },
  { img: 'DSCF0686', name: 'Hand tools', alt: 'A wall of saws, planes, squares and hammers' },
]
</script>

<template>
  <section class="section" aria-labelledby="workshop-title">
    <div class="layout">
      <div class="copy">
        <h2 id="workshop-title">The workshop</h2>

        <h3>The building</h3>
        <p>
          The front half of the building has a communal lounge and kitchen, 13 lockable studios
          plus shared space for projects. In the back half you’ll find a nice big workshop full of
          professional wood and metal machinery, power tools, hand tools and material storage.
        </p>

        <h3>Looked after</h3>
        <p>
          Norm employs two workshop managers who maintain the machines in good working order and
          are available for assistance with using the equipment. As a registered Not-For-Profit, we
          also elect board members who oversee operations and decision-making.
        </p>

        <figure class="floorplan">
          <ZoomImg
            src="/norm-floorplan.webp"
            alt="Floor plan of Norm Warehouse showing the workshop, 13 studios, kitchen and communal space"
            loading="lazy"
          />
        </figure>
      </div>

      <div class="photos">
        <figure>
          <ZoomImg
            src="/workshop-images/DSCF0702.jpeg"
            alt="The communal lounge and kitchen with a sofa, tables and a Norm sign"
            loading="lazy"
          />
          <figcaption>Front half: lounge, kitchen and 13 lockable studios.</figcaption>
        </figure>
        <figure>
          <ZoomImg
            src="/workshop-images/DSCF0691.jpeg"
            alt="The workshop floor with a panel saw, dust extraction and workbenches"
            loading="lazy"
          />
          <figcaption>Back half: wood and metal machinery, power tools and hand tools.</figcaption>
        </figure>
        <figure>
          <ZoomImg
            src="/workshop-images/DSCF0662.jpeg"
            alt="Ear protection and a hard hat hanging under a ‘You are entering a workshop’ sign"
            loading="lazy"
          />
        </figure>
      </div>
    </div>
  </section>

  <section class="gallery" aria-labelledby="tools-title">
    <h2 id="tools-title">In the workshop</h2>
    <ul class="gallery-grid">
      <li v-for="tool in tools" :key="tool.img">
        <figure>
          <ZoomImg :src="`/workshop-images/${tool.img}.jpeg`" :alt="tool.alt" loading="lazy" />
          <figcaption>{{ tool.name }}</figcaption>
        </figure>
      </li>
    </ul>
  </section>
</template>
