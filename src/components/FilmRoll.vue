<script setup>
import { ref, onMounted, watch } from 'vue'
// Renders one of the builder-made film-roll SVGs and makes its `.frame` groups buttons.
// If a frame has `src`, the design is placed inside and clipped to the frame shape.
const props = defineProps({ svg: String, frames: Array, label: String })
const emit = defineEmits(['open'])
const host = ref(null)
const NS = 'http://www.w3.org/2000/svg'

function wire() {
  const root = host.value && host.value.querySelector('svg')
  if (!root) return
  root.setAttribute('role', 'group')
  root.setAttribute('aria-label', props.label)
  root.removeAttribute('width'); root.removeAttribute('height')
  root.querySelectorAll('g.frame').forEach(g => {
    const i = Number(g.dataset.i), f = props.frames[i]
    if (!f) { g.style.display = 'none'; return } // no work for this frame: leave blank film
    if (g.dataset.wired) return
    g.dataset.wired = '1'
    g.setAttribute('role', 'button'); g.setAttribute('tabindex', '0')
    g.setAttribute('aria-label', `${f.title}: open large view`)
    g.style.cursor = 'pointer'
    g.addEventListener('click', () => emit('open', i))
    g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); emit('open', i) } })
    if (!f.src) { const t = g.querySelector('text'); if (t) t.textContent = f.title }
    if (f.src) {
      const path = g.querySelector('path'), bb = path.getBBox()
      const cp = document.createElementNS(NS, 'clipPath'); cp.id = `clip-${props.label}-${i}`.replace(/\W/g, '')
      cp.appendChild(path.cloneNode())
      const img = document.createElementNS(NS, 'image')
      img.setAttribute('href', f.src); img.setAttribute('x', bb.x); img.setAttribute('y', bb.y); img.setAttribute('width', bb.width); img.setAttribute('height', bb.height)
      img.setAttribute('preserveAspectRatio', 'xMidYMid slice'); img.setAttribute('clip-path', `url(#${cp.id})`)
      g.appendChild(cp); g.appendChild(img)
      g.querySelectorAll('text').forEach(t => t.remove())
    }
  })
}
onMounted(wire)
watch(() => props.svg, () => requestAnimationFrame(wire))
</script>

<template>
  <div ref="host" class="roll" v-html="svg" />
</template>

<style scoped>
.roll :deep(svg){display:block;width:100%;height:auto;overflow:visible;filter:drop-shadow(0 14px 18px rgba(0,0,0,.35))}
.roll :deep(g.frame){transition:transform .25s,filter .25s;transform-box:fill-box;transform-origin:center}
.roll :deep(g.frame:hover),.roll :deep(g.frame:focus-visible){filter:brightness(1.07);transform:scale(1.03)}
.roll :deep(g.frame:focus-visible){outline:3px solid #fff;outline-offset:6px}
</style>
