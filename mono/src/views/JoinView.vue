<script setup>
import { useReveal } from '../composables/useReveal'

const subject = encodeURIComponent('Norm enquiry')
const body = encodeURIComponent(
  'Tell us a bit about yourself and what you want to do at Norm:\n\n',
)
const mailto = `mailto:info@normwarehouse.com.au?subject=${subject}&body=${body}`

useReveal()
</script>

<template>
  <section class="section wrap" aria-labelledby="join-title">
    <div class="row reveal">
      <div class="row-label">
        <p class="label">Join</p>
        <h1 id="join-title" class="display">Join the community.</h1>
      </div>
      <div class="row-body prose">
        <p class="lead">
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
      </div>
    </div>

    <div class="row reveal">
      <div class="row-label"><p class="label">Studios</p></div>
      <div class="row-body">
        <div class="spaces">
          <figure class="figure">
            <img
              src="/2026-images/P1050734.webp"
              alt="Two members working at the welding and fabrication bench"
              loading="lazy"
            />
          </figure>
          <figure class="figure">
            <img
              src="/workshop-images/DSCF0659.jpeg"
              alt="A timber booth seat and table in the communal lounge"
              loading="lazy"
            />
          </figure>
        </div>
      </div>
    </div>

    <div class="row reveal">
      <div class="row-label">
        <p class="label">Costs</p>
        <p class="fineprint">Prices as of Jan 2027.</p>
      </div>
      <div class="row-body">
        <div class="rates">
          <article class="rate">
            <div>
              <h3>Studio</h3>
              <p>Approximately 6 sqm, shared with either 1 or 2 other people in a lockable space.</p>
            </div>
            <p class="price">$370<small>/ month</small></p>
          </article>
          <article class="rate">
            <div>
              <h3>Workshop membership</h3>
              <p>5 available. All the same amenities, but no studio space.</p>
            </div>
            <p class="price">$220<small>/ month</small></p>
          </article>
        </div>

        <div class="includes-block">
          <p class="mini-head">Rent includes</p>
          <ul class="table">
            <li>Workshop access</li>
            <li>Internet</li>
            <li>Waste disposal</li>
            <li>24/7 access</li>
          </ul>
        </div>
      </div>
    </div>

    <div class="row reveal">
      <div class="row-label"><p class="label">Who it’s for</p></div>
      <div class="row-body">
        <div class="two-col">
          <div>
            <h3>Welcome</h3>
            <p>
              Norm welcomes early career makers, artists and designers of all ages and genders. We
              can accommodate fledging and aspiring businesses.
            </p>
          </div>
          <div>
            <h3>Not a fit</h3>
            <p>We do not cater for established businesses or large volume producers.</p>
          </div>
        </div>
      </div>
    </div>

    <div class="row reveal">
      <div class="row-label">
        <p class="label">Get in touch</p>
        <h2 class="display">Fit looks good?</h2>
        <div class="prose">
          <p>Tell us a bit about yourself and what you want to do at Norm.</p>
        </div>
      </div>
      <div class="row-body">
        <p class="fineprint" style="max-width: 46ch; margin-bottom: 1.5rem">
          Send us an email, or ask for a tour of the workshop. Let us know what kind of work you’re
          looking to do.
        </p>
        <a class="btn" :href="mailto">Email us <span class="arrow" aria-hidden="true"></span></a>
      </div>
    </div>
  </section>
</template>
