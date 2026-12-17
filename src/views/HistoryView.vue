<script setup>
import ZoomImg from '../components/ZoomImg.vue'
</script>

<template>
  <section id="history" class="section" aria-labelledby="history-title">
    <div class="layout">
      <div class="copy">
        <h2 id="history-title">From a borrowed drill to a warehouse</h2>

        <article class="moment">
          <p class="when">2012</p>
          <h3>Two friends and a lease</h3>
          <p>
            Norm Warehouse was started in 2012 by Margaux Hayes and Russell Lloyd. The two friends
            were always lending each other tools for projects they had on the go. When they needed
            certain machines, they’d use the machines at work or at a friend’s house. One afternoon
            the two were chatting over a beer and decided they needed a place where tools and
            equipment could be stored and easily shared. Soon a lease was secured for a commercial
            property on Breese st in Brunswick. The building was shared with another local project
            the Brunswick Tool Library. Both organisations were interested in exploring access
            models instead of ownership models to give people access to better tools when they need
            them, instead of buying a shitty drill for one job.
          </p>
        </article>

        <article class="moment">
          <p class="when">Word spreads</p>
          <h3>There was nothing like Norm</h3>
          <p>
            After some creative advertising, the word spread about Norm Warehouse and it became
            clear that there was a need for a community workshop for local makers and artists. In
            particular, there was a need for a workshop that was queer friendly and gender
            inclusive. There were plenty of men’s sheds around, but there was nothing like Norm.
          </p>
        </article>

        <article class="moment">
          <p class="when">2015</p>
          <h3>A new home in Coburg North</h3>
          <p>
            In 2015, the Brunswick lease expired when the building was sold and Norm found a new
            home in Coburg North. A small group of Normies spent several months setting up the new
            location. A lot of time and money was invested to get the new digs off the ground.
            There were plenty of working bees where the Norm community rallied around the project.
          </p>
        </article>

        <article class="moment">
          <p class="when">Today</p>
          <h3>Hundreds of makers later</h3>
          <p>
            In the years since, Norm has helped hundreds of early career makers and artists to find
            their feet, explore ideas and develop their practice. After surviving the pandemic with
            some help from Merri-Bek Council, the interest from the local community has surged
            again and Norm has been able to upgrade and expand our machinery, as well as our
            collection of tools.
          </p>
        </article>
      </div>

      <div class="photos">
        <figure class="tall">
          <ZoomImg
            src="/workshop-images/DSCF0657.jpeg"
            alt="The Norm sign above the warehouse entrance"
            loading="lazy"
          />
        </figure>
        <figure>
          <ZoomImg
            src="/workshop-images/DSCF0658.jpeg"
            alt="Plants and a picnic bench in the courtyard outside Norm"
            loading="lazy"
          />
        </figure>
      </div>
    </div>
  </section>
</template>
