<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { reduceMotion } from '../composables'

const L1 = "hi, I'm", L2 = 'Kartika Nana Naulita'
const FULL = L1 + ' ' + L2
const n = ref(reduceMotion ? FULL.length : 0)
const cursor = ref(true)
let timers = []
const t = (fn, ms) => timers.push(setTimeout(fn, ms))

function type() {
  if (n.value < FULL.length) { n.value++; t(type, 55 + Math.random() * 60) }
  else { t(() => (cursor.value = false), 2400) }
}
const typed1 = () => FULL.slice(0, Math.min(n.value, L1.length))
const ghost1 = () => L1.slice(Math.min(n.value, L1.length))
const typed2 = () => FULL.slice(L1.length + 1, Math.max(n.value, L1.length + 1))
const ghost2 = () => L2.slice(Math.max(0, n.value - L1.length - 1))
const onLine1 = () => n.value <= L1.length

onMounted(() => { type0() })
function type0() { if (!reduceMotion) t(type, 650) }
onBeforeUnmount(() => timers.forEach(clearTimeout))
</script>

<template>
  <div class="wrap">
    <h1 :aria-label="FULL">
      <span class="line l1" aria-hidden="true"><span>{{ typed1() }}</span><i v-if="onLine1() && cursor" class="cur" /><span class="gh">{{ ghost1() }}</span></span>
      <span class="line l2" aria-hidden="true"><span>{{ typed2() }}</span><i v-if="!onLine1() && cursor" class="cur" /><span class="gh">{{ ghost2() }}</span></span>
    </h1>
  </div>
</template>

<style scoped>
.wrap{position:relative;width:min(94vw,1120px);margin:0 auto;aspect-ratio:1000/250;container-type:inline-size}
h1{position:absolute;inset:0;margin:0;font-family:var(--serif);font-weight:500;color:var(--title);text-align:center;display:flex;flex-direction:column;justify-content:center;font-size:10.4cqw;line-height:.98;letter-spacing:-.01em;text-shadow:0 2px 24px rgba(0,50,60,.18)}
.line{display:block;white-space:nowrap}
:root[data-theme=dark] .l2{background:linear-gradient(95deg,#f29ab8,#f7c1d0 55%,#f4b36a);-webkit-background-clip:text;background-clip:text}
.l2{font-style:italic;background:linear-gradient(95deg,#a8355f,#c9567e 55%,#d9774f);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;text-shadow:none}
.gh{opacity:0}.l2 .gh{-webkit-text-fill-color:transparent}
.cur{display:inline-block;width:.045em;height:.8em;margin-left:.04em;vertical-align:-.08em;background:currentColor;animation:blink .9s steps(1) infinite;-webkit-text-fill-color:initial}
.l2 .cur{background:var(--pink1)}
@keyframes blink{50%{opacity:0}}
</style>
