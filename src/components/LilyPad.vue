<script setup>
import { computed } from 'vue'
const props = defineProps({ notch: { type: Number, default: 200 }, lotus: Boolean, scale: { type: Number, default: 1 } })
const id = Math.random().toString(36).slice(2, 6)
const R = 92, C = 100, gap = 15
const pt = a => { const r = (a - 90) * Math.PI / 180; return [C + R * Math.cos(r), C + R * Math.sin(r)] }
const pad = computed(() => {
  const [x1, y1] = pt(props.notch + gap), [x2, y2] = pt(props.notch - gap + 360)
  return `M${C} ${C}L${x1.toFixed(1)} ${y1.toFixed(1)}A${R} ${R} 0 1 1 ${x2.toFixed(1)} ${y2.toFixed(1)}Z`
})
const veins = computed(() => Array.from({ length: 16 }, (_, i) => {
  const a = props.notch + gap + 6 + i * ((360 - 2 * gap - 12) / 15)
  const [x, y] = pt(a); return `M${C} ${C}L${(C + (x - C) * .93).toFixed(1)} ${(C + (y - C) * .93).toFixed(1)}`
}).join(''))
const ring = (n, off) => Array.from({ length: n }, (_, i) => off + (360 / n) * i)
</script>
<template>
  <svg class="pad" viewBox="0 0 200 200" aria-hidden="true">
    <defs>
      <radialGradient :id="'pg' + id" cx=".45" cy=".4" r=".7"><stop offset="0" class="s0" /><stop offset="1" class="s1" /></radialGradient>
      <linearGradient :id="'pt' + id" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fdeaee" /><stop offset=".6" stop-color="#f4b9c9" /><stop offset="1" stop-color="#df6b90" /></linearGradient>
      <linearGradient :id="'pi' + id" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff2f4" /><stop offset="1" stop-color="#ec8ba9" /></linearGradient>
    </defs>
    <ellipse cx="104" cy="108" rx="92" ry="90" fill="#06303a" opacity=".22" />
    <path :d="pad" :fill="`url(#pg${id})`" class="edge" />
    <path :d="veins" class="veins" />
    <g v-if="lotus" :transform="`translate(100 98) scale(${scale})`">
      <g v-for="a in ring(9, 0)" :key="'o' + a" :transform="`rotate(${a})`"><path d="M0 0C-17 -14 -19 -44 0 -70C19 -44 17 -14 0 0Z" :fill="`url(#pt${id})`" stroke="#e48aa6" stroke-width=".6" /><path d="M0 -8V-56" stroke="#e48aa6" stroke-width=".5" opacity=".6" /></g>
      <g v-for="a in ring(8, 20)" :key="'m' + a" :transform="`rotate(${a})`"><path d="M0 0C-14 -11 -15 -36 0 -56C15 -36 14 -11 0 0Z" :fill="`url(#pt${id})`" stroke="#e48aa6" stroke-width=".6" /></g>
      <g v-for="a in ring(6, 8)" :key="'i' + a" :transform="`rotate(${a})`"><path d="M0 0C-10 -8 -11 -26 0 -40C11 -26 10 -8 0 0Z" :fill="`url(#pi${id})`" stroke="#e48aa6" stroke-width=".5" /></g>
      <circle r="12" fill="#f2b43a" /><circle r="12" fill="none" stroke="#d98a1f" stroke-width="1" />
      <g fill="#c97a16"><circle v-for="a in ring(10, 0)" :key="'d' + a" :cx="7 * Math.cos(a * Math.PI / 180)" :cy="7 * Math.sin(a * Math.PI / 180)" r="1.3" /></g>
    </g>
  </svg>
</template>
<style scoped>
.pad{display:block;width:100%;height:auto;overflow:visible}
.s0{stop-color:#7ea05a}.s1{stop-color:#456f3f}
:global(:root[data-theme=dark]) .s0{stop-color:#3f6d4d}
:global(:root[data-theme=dark]) .s1{stop-color:#1f4a3a}
.edge{stroke:rgba(30,70,40,.55);stroke-width:1.4}
.veins{stroke:rgba(25,60,35,.35);stroke-width:1.1;fill:none}
</style>
