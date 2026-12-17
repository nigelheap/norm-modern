<script setup>
import ZoomImg from '../components/ZoomImg.vue'

const subject = encodeURIComponent('Norm enquiry')
const body = encodeURIComponent(
  'Tell us a bit about yourself and what you want to do at Norm:\n\n',
)
const mailto = `mailto:info@normwarehouse.com.au?subject=${subject}&body=${body}`

const photos = [
  {
    src: '/2026-images/P1050734.webp',
    alt: 'Two members working at the welding and fabrication bench',
  },
  {
    src: '/2026-images/P1050739.webp',
    alt: 'A green wood lathe with a rack of turning chisels on the wall',
    pos: '50% 70%',
  },
  {
    src: '/2026-images/P1050761.webp',
    alt: 'A gloved hand holding a gas torch over the perforated welding table',
    pos: '50% 88%',
  },
  {
    src: '/2026-images/P1050761.webp',
    alt: 'A member in blue overalls brazing at the welding table',
    pos: '50% 55%',
  },
  {
    src: '/2026-images/P1050718.webp',
    alt: 'A member in a canvas apron assembling a timber box with dividers',
    pos: '50% 70%',
  },
]
</script>

<template>
  <section id="top" class="section" aria-label="Welcome">
    <div class="layout">
      <div class="copy">
        <p>
          Norm Warehouse makes access to industrial machinery and equipment possible for emerging
          and entry level makers, designers and artists.
        </p>
        <p>
          Our workshop is a gender inclusive and queer friendly learning environment that fosters
          safe use of woodwork and metalwork tools and equipment. We are a non-profit, volunteer
          run organisation that is independently funded through studios and memberships.
        </p>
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

        <h2 id="join">Join the community</h2>
        <p>
          Norm is a co-operative run organisation where current tenants and members have an active
          say in how the place is run. We aim to keep the cost of membership as low as possible,
          and all funds raised are re-invested into our shared facilities and assets. Consequently,
          our studios are in high demand and are usually fully occupied. However spaces do become
          available when someone vacates. Expressions of interest are always welcome, and we are
          also happy to give tours of the workshop for prospective members.
        </p>
        <p>
          As of Jan 2027 a standard studio costs $370/month for approximately 6 sqm. Our studios
          are shared with either 1 or 2 other people in a lockable space. Studio rent includes:
        </p>
        <ul class="bullets">
          <li>Workshop access</li>
          <li>Internet</li>
          <li>Waste disposal</li>
          <li>24/7 access</li>
        </ul>
        <p>
          We also offer 5 workshop memberships which cost $220/month and include all the same
          amenities but no studio space.
        </p>
        <p>
          If you think Norm looks like a good fit for your needs, send us an email or fill out an
          inquiry below. Be sure to let us know what kind of work you’re looking to do.
        </p>
        <p>
          Norm welcomes early career makers, artists and designers of all ages and genders. We can
          accommodate fledging and aspiring businesses, however we do not cater for established
          businesses or large volume producers.
        </p>
        <p>
          Send an email to <a :href="mailto">info@normwarehouse.com.au</a> and tell us a bit about
          yourself and what you want to do at Norm
        </p>
      </div>

      <div class="photos">
        <figure v-for="(photo, i) in photos" :key="i">
          <ZoomImg
            :src="photo.src"
            :alt="photo.alt"
            :style="photo.pos ? { objectPosition: photo.pos } : null"
            loading="lazy"
          />
        </figure>
      </div>
    </div>
  </section>

  <section class="ack" aria-labelledby="ack-title">
    <h2 id="ack-title">Acknowledgement of Country</h2>
    <p>
      Norm Warehouse operates on the unceded lands of the Wurundjeri Woi-wurrung people of the Kulin Nation. We pay respect to their Elders, past and present, and acknowledge the deep connection of First Nations people to the land and waters where our workshop is located.
    </p>
    <p>
      Norm Warehouse also stands with First Nations people of Victoria in defending Treaty.
    </p>
  </section>
</template>
