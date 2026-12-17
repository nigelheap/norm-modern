<script setup>
import ZoomImg from '../components/ZoomImg.vue'

const subject = encodeURIComponent('Norm enquiry')
const body = encodeURIComponent(
  'Tell us a bit about yourself and what you want to do at Norm:\n\n',
)
const mailto = `mailto:info@normwarehouse.com.au?subject=${subject}&body=${body}`
</script>

<template>
  <section class="section" aria-label="Introduction">
    <div class="layout">
      <div class="copy">
        <p class="intro">
          Norm Warehouse makes access to industrial machinery and equipment possible for emerging
          and entry level makers, designers and artists.
        </p>
        <p class="intro">
          Our workshop is a gender inclusive and queer friendly learning environment that fosters
          safe use of woodwork and metalwork tools and equipment. We are a non-profit, volunteer
          run organisation that is independently funded through studios and memberships.
        </p>
      </div>

      <div class="photos">
        <figure>
          <ZoomImg
            src="/workshop-images/DSCF0702.jpeg"
            alt="The communal lounge and kitchen with a sofa, tables and a Norm sign"
            loading="lazy"
          />
        </figure>
        <figure>
          <ZoomImg
            src="/workshop-images/DSCF0691.jpeg"
            alt="The workshop floor with a panel saw, dust extraction and workbenches"
            loading="lazy"
          />
        </figure>
      </div>
    </div>
  </section>

  <section id="join" class="section" aria-labelledby="join-title">
    <div class="layout">
      <div class="copy">
        <h2 id="join-title">Join the community</h2>
        <p>
          Norm is a co-operative run organisation where current tenants and members have an active
          say in how the place is run.
        </p>
        <p>
          We aim to keep the cost of membership as low as possible, and all funds raised are
          re-invested into our shared facilities and assets. Consequently, our studios are in high
          demand and are usually fully occupied. However spaces do become available when someone
          vacates. Expressions of interest are always welcome, and we are also happy to give tours
          of the workshop for prospective members.
        </p>

        <div class="rates">
          <article class="rate">
            <h3>Studio</h3>
            <p>Approximately 6 sqm, shared with either 1 or 2 other people in a lockable space.</p>
            <p class="price">$370<small>/ month</small></p>
          </article>
          <article class="rate">
            <h3>Workshop membership</h3>
            <p>5 available. All the same amenities, but no studio space.</p>
            <p class="price">$220<small>/ month</small></p>
          </article>
        </div>
        <p class="note">Prices as of Jan 2027.</p>

        <p>Rent includes:</p>
        <ul class="bullets">
          <li>Workshop access</li>
          <li>Internet</li>
          <li>Waste disposal</li>
          <li>24/7 access</li>
        </ul>

        <h3>Who it’s for</h3>
        <p>
          Norm welcomes early career makers, artists and designers of all ages and genders. We can
          accommodate fledging and aspiring businesses, however we do not cater for established
          businesses or large volume producers.
        </p>

        <h3>Fit looks good?</h3>
        <p>
          Send us an email, or ask for a tour of the workshop. Tell us a bit about yourself and
          what you want to do at Norm, and let us know what kind of work you’re looking to do.
        </p>
        <p><a class="btn" :href="mailto">Email us</a></p>
      </div>

      <div class="photos">
        <figure>
          <ZoomImg
            src="/2026-images/P1050734.webp"
            alt="Two members working at the welding and fabrication bench"
            loading="lazy"
          />
        </figure>
        <figure>
          <ZoomImg
            src="/workshop-images/DSCF0659.jpeg"
            alt="A timber booth seat and table in the communal lounge"
            loading="lazy"
          />
        </figure>
      </div>
    </div>
  </section>
</template>
