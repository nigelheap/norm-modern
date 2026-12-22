<script setup>
import ZoomImg from '../components/ZoomImg.vue'

const build = [
  { file: 'staircase', alt: 'Member measuring a new timber staircase' },
  { file: 'mezzanine', alt: 'Building the mezzanine frame inside the warehouse' },
  { file: 'new-space', alt: 'The empty new space with a mezzanine and stairs' },
  { file: 'resting', alt: 'Two members resting in the half-built studio' },
]

const side = [
  { file: 'flyer', alt: 'Hand-drawn flyer: Lost access to your workshop? Winter workshop deal' },
  { file: 'welding', alt: 'Member smiling with a welding torch at a steel bench' },
  { file: 'loft', alt: 'Member sitting on a timber loft above the workshop' },
]
</script>

<template>
  <div class="two">
    <div>
      <h2>History</h2>
      <p>
        Norm Warehouse was started in 2012 by Margaux Hayes and Russell Lloyd. The two friends were
        always lending each other tools for projects they had on the go. When they needed certain
        machines, they’d use the machines at work or at a friend’s house. One afternoon the two were
        chatting over a beer and decided they needed a place where tools and equipment could be stored
        and easily shared. Soon a lease was secured for a commercial property on Breese st in
        Brunswick. The building was shared with another local project the Brunswick Tool Library. Both
        organisations were interested in exploring access models instead of ownership models to give
        people access to better tools when they need them, instead of buying a shitty drill for one
        job.
      </p>
      <p>
        After some creative advertising (see flyer), the word spread about Norm Warehouse and it
        became clear that there was a need for a community workshop for local makers and artists. In
        particular, there was a need for a workshop that was queer friendly and gender inclusive.
        There were plenty of men’s sheds around, but there was nothing like Norm.
      </p>
      <p>
        In 2015, the Brunswick lease expired when the building was sold and Norm found a new home in
        Coburg North. A small group of Normies spent several months setting up the new location. A lot
        of time and money was invested to get the new digs off the ground. There were plenty of
        working bees where the Norm community rallied around the project.
      </p>
      <p>
        In the years since, Norm has helped hundreds of early career makers and artists to find their
        feet, explore ideas and develop their practice. After surviving the pandemic with some help
        from Merri-Bek Council, the interest from the local community has surged again and Norm has
        been able to upgrade and expand our machinery, as well as our collection of tools.
      </p>
      <div class="hgrid">
        <ZoomImg
          v-for="p in build"
          :key="p.file"
          :src="`/bold-images/history-${p.file}.webp`"
          :alt="p.alt"
          loading="lazy"
        />
      </div>
    </div>
    <div class="side">
      <ZoomImg
        v-for="p in side"
        :key="p.file"
        :src="`/bold-images/history-${p.file}.webp`"
        :alt="p.alt"
        loading="lazy"
      />
    </div>
  </div>
</template>
