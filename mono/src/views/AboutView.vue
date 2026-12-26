<script setup>
import ToolStrip from '../components/sections/ToolStrip.vue'
import { useReveal } from '../composables/useReveal'

useReveal()
</script>

<template>
  <section class="section wrap" aria-label="About">
    <div class="row reveal">
      <div class="row-label">
        <h1 class="label">About</h1>
      </div>
      <div class="row-body prose">
        <p class="lead">
          Norm Warehouse makes access to industrial machinery and equipment possible for emerging
          and entry level makers, designers and artists.
        </p>
        <p>
          Our workshop is a gender inclusive and queer friendly learning environment that fosters
          safe use of woodwork and metalwork tools and equipment. We are a non-profit, volunteer
          run organisation that is independently funded through studios and memberships.
        </p>
      </div>
    </div>

    <div class="row reveal">
      <div class="row-label">
        <p class="label">The building</p>
        <div class="prose">
          <p>
            The front half of the building has a communal lounge and kitchen, 13 lockable studios
            plus shared space for projects. In the back half you’ll find a nice big workshop full
            of professional wood and metal machinery, power tools, hand tools and material storage.
          </p>
        </div>
      </div>
      <div class="row-body stack">
        <div class="spaces">
          <figure class="figure">
            <img
              src="/workshop-images/DSCF0702.jpeg"
              alt="The communal lounge and kitchen with a sofa, tables and a Norm sign"
              loading="lazy"
            />
            <figcaption>
              <strong>Front half</strong>
              Lounge, kitchen and 13 lockable studios.
            </figcaption>
          </figure>
          <figure class="figure">
            <img
              src="/workshop-images/DSCF0691.jpeg"
              alt="The workshop floor with a panel saw, dust extraction and workbenches"
              loading="lazy"
            />
            <figcaption>
              <strong>Back half</strong>
              Wood and metal machinery, power tools and hand tools.
            </figcaption>
          </figure>
        </div>
        <figure class="figure floorplan">
          <img
            src="/norm-floorplan.webp"
            alt="Floor plan of Norm Warehouse showing the workshop, 13 studios, kitchen and communal space"
            loading="lazy"
          />
        </figure>
      </div>
    </div>

    <div class="row reveal">
      <div class="row-label">
        <p class="label">Looked after</p>
        <div class="prose">
          <p>
            Norm employs two workshop managers who maintain the machines in good working order and
            are available for assistance with using the equipment. As a registered Not-For-Profit,
            we also elect board members who oversee operations and decision-making.
          </p>
        </div>
      </div>
      <div class="row-body">
        <figure class="figure">
          <img
            src="/workshop-images/DSCF0662.jpeg"
            alt="Ear protection and a hard hat hanging under a ‘You are entering a workshop’ sign"
            loading="lazy"
          />
        </figure>
      </div>
    </div>
  </section>

  <ToolStrip />
</template>
