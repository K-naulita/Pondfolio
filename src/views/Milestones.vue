<script setup>
import PageShell from '../components/PageShell.vue'
import { milestones } from '../data/content'
import lotus2 from '../assets/lotus-2.svg'
</script>
<template>
  <PageShell title="Milestones" :n="5" intro="Grades, competitions and first steps. Only things that happened.">
    <template #deco><img :src="lotus2" alt="" /></template>
    <ul class="list">
      <li v-for="m in milestones" :key="m.label"><strong>{{ m.big }}</strong><h2>{{ m.label }}</h2><p>{{ m.text }}</p></li>
    </ul>
  </PageShell>
</template>
<style scoped>
.list{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:16px}
li{background:var(--pill);border:1px solid var(--line);border-radius:26px;padding:20px 22px}
strong{display:block;font:600 3.6rem/1 var(--serif);font-style:italic;background:linear-gradient(95deg,var(--pink1),var(--pink2));-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
h2{font-size:1.5rem;margin:8px 0 4px}p{margin:0}
</style>
