<script setup>
const machines = [
  { file: 'DSCF0683', alt: 'Drill press with a timber fence', width: 854, height: 1280 },
  { file: 'DSCF0681', alt: 'Belt and disc sander', width: 1280, height: 854 },
  { file: 'DSCF0679', alt: 'Router table', width: 1280, height: 854 },
  { file: 'DSCF0675', alt: 'Woodfast thicknesser', width: 854, height: 1280 },
  { file: 'DSCF0666', alt: 'Jointer with extractor hose', width: 1280, height: 854 },
  { file: 'DSCF0664', alt: 'Hammer bandsaw', width: 854, height: 1280 },
]
</script>

<template>
  <h2>The workshop</h2>
  <p>
    The front half of the building has a communal lounge and kitchen, 13 lockable studios plus shared
    space for projects. In the back half you’ll find a nice big workshop full of professional wood and
    metal machinery, power tools, hand tools and material storage.
  </p>
  <p>
    Norm employs two workshop managers who maintain the machines in good working order and are
    available for assistance with using the equipment.
  </p>
  <p>The workshop is set up with:</p>
  <ul>
    <li>
      Welding gear (MIG and TIG, plasma cutter, bending and folding tools, angle grinders, bench
      grinder)
    </li>
    <li>
      Wood working equipment (panel saw, bandsaw, drop saw, drill press, wood lathe, thicknesser,
      router table, linisher)
    </li>
    <li>Heaps of hand and power tools</li>
    <li>Bench space for up to 6 people at one time</li>
  </ul>
  <div class="mach">
    <img
      v-for="m in machines"
      :key="m.file"
      :src="`/workshop-images/${m.file}.jpeg`"
      :alt="m.alt"
      :width="m.width"
      :height="m.height"
    />
  </div>
</template>
