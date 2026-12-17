<script setup>
import ZoomImg from '../components/ZoomImg.vue'
import { computed, ref } from 'vue'
import { members } from '@shared/members.js'

const filter = ref('All')

const disciplines = computed(() => [
  'All',
  ...new Set(members.flatMap((member) => member.disciplines)),
])

const visible = computed(() =>
  filter.value === 'All'
    ? members
    : members.filter((member) => member.disciplines.includes(filter.value)),
)
</script>

<template>
  <section id="members" class="section" aria-labelledby="members-title">
    <h2 id="members-title">Our members</h2>
    <p class="copy" style="max-width: 46rem; margin-bottom: 1.5rem">
      Makers, artists and designers who share the workshop and the studios.
    </p>

    <div class="filters" role="group" aria-label="Filter members by discipline">
      <button
        v-for="item in disciplines"
        :key="item"
        class="filter"
        type="button"
        :aria-pressed="filter === item"
        @click="filter = item"
      >{{ item }}</button>
    </div>

    <ul class="member-grid" aria-live="polite">
      <li v-for="(member, index) in visible" :key="member.name + index" class="member">
        <div class="still">
          <ZoomImg :src="member.image" :alt="member.alt" loading="lazy" />
          <span v-if="member.placeholder" class="tag">Placeholder</span>
        </div>
        <h3>{{ member.name }}</h3>
        <p class="when">{{ member.disciplines.join(' · ') }}</p>
        <p>{{ member.bio }}</p>
        <a v-if="member.url" :href="member.url" target="_blank" rel="noopener">View their work</a>
      </li>
    </ul>
  </section>
</template>
