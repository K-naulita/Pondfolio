<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import CoverArt from './CoverArt.vue'

const props = defineProps({ shelf: Object, books: Array })
const emit = defineEmits(['open'])
const row = ref(null)
const active = ref(null)
const shifts = ref({})
const coarse = ref(false)

// Spine width and cover depth. The cover is 3:4, so its width follows the book height.
const wOf = b => b.w || 58
const dOf = b => Math.round(b.h * 0.75)

function spread(b) {
  // Open one book: nudge neighbours on the same shelf line away so the cover has room.
  const el = row.value
  if (!el) return
  const nodes = [...el.querySelectorAll('.book')]
  const i = props.books.findIndex(x => x.id === b.id)
  const me = nodes[i]
  if (!me) return
  const bottom = n => n.offsetTop + n.offsetHeight
  const line = nodes.filter(n => Math.abs(bottom(n) - bottom(me)) < 4)
  const first = line[0], last = line[line.length - 1]
  const extra = Math.max(0, dOf(b) - wOf(b) + 8)
  const freeL = Math.max(0, first.offsetLeft - 4)
  const freeR = Math.max(0, el.clientWidth - (last.offsetLeft + last.offsetWidth) - 4)
  let sl = Math.min(extra / 2, freeL)
  const sr = Math.min(extra - sl, freeR)
  sl = Math.min(extra - sr, freeL)
  const out = {}
  line.forEach(n => {
    const k = nodes.indexOf(n)
    if (k < i) out[props.books[k].id] = -sl
    else if (k > i) out[props.books[k].id] = sr
  })
  shifts.value = out
}
function show(b) { if (b.facing) return; active.value = b.id; spread(b) }
function hide(b) { if (active.value === b.id) { active.value = null; shifts.value = {} } }

function onEnter(e, b) { if (e.pointerType === 'mouse') show(b) }
function onLeave(e, b) { if (e.pointerType === 'mouse') hide(b) }
function onFocus(e, b) { if (e.target.matches(':focus-visible')) show(b) }

// touch: first tap turns the book to its cover, second tap opens details
function pick(b) {
  if (coarse.value && !b.facing && active.value !== b.id) { show(b); return }
  active.value = null; shifts.value = {}
  emit('open', b)
}
function outside(e) { if (active.value && !e.target.closest('.book')) { active.value = null; shifts.value = {} } }
onMounted(() => {
  coarse.value = !!(window.matchMedia && matchMedia('(hover: none)').matches)
  document.addEventListener('pointerdown', outside)
})
onBeforeUnmount(() => document.removeEventListener('pointerdown', outside))

function sx(b) {
  const s = b.sx || {}
  return { font: s.font, color: s.color, letterSpacing: s.ls, textTransform: s.up ? 'uppercase' : 'none' }
}
</script>

<template>
  <section class="shelf" :class="{ cont: !shelf.title }" :aria-labelledby="shelf.title ? 'sh-' + shelf.id : null" :aria-label="shelf.title ? null : shelf.label">
    <header v-if="shelf.title">
      <h2 :id="'sh-' + shelf.id">{{ shelf.title }}</h2>
      <p>{{ shelf.note }}</p>
    </header>
    <div ref="row" class="row">
      <button v-for="b in books" :id="b.id" :key="b.id" type="button" class="book"
        :class="{ face: b.facing, ph: b.placeholder, on: active === b.id }"
        :style="{ '--sp': b.spine, '--h': b.h + 'px', '--w': wOf(b) + 'px', '--d': dOf(b) + 'px', '--bd': b.sx && b.sx.band, '--sx': (shifts[b.id] || 0) + 'px' }"
        :aria-label="`${b.title}. Open details`"
        @pointerenter="onEnter($event, b)" @pointerleave="onLeave($event, b)" @focus="onFocus($event, b)" @blur="hide(b)" @click="pick(b)">
        <span v-if="b.facing" class="front"><CoverArt :cover="b.cover" /></span>
        <span v-else class="obj" aria-hidden="true">
          <span class="f spine"><span :style="sx(b)">{{ b.short }}</span></span>
          <span class="f cover"><CoverArt :cover="b.cover" /></span>
          <span class="f pages" />
          <span class="f back" />
        </span>
      </button>
    </div>
    <div class="plank" aria-hidden="true" />
  </section>
</template>

<style scoped>
.shelf{margin:0 0 46px}.shelf.cont{margin-top:-18px}
header{display:flex;align-items:baseline;gap:14px;flex-wrap:wrap;margin:0 4px 10px}
h2{font-size:clamp(1.7rem,4vw,2.3rem);font-style:italic}
header p{margin:0;font-size:.9rem;opacity:.75}
.row{display:flex;align-items:flex-end;gap:10px;padding:34px 12px 0;flex-wrap:wrap;position:relative}
.book{position:relative;padding:0;border:0;background:none;flex:none;cursor:pointer;transform:translateX(var(--sx,0px));transition:transform .45s cubic-bezier(.3,1.2,.4,1)}
.book:not(.face){width:var(--w);height:var(--h);perspective:900px}
.book:nth-child(odd){--tilt:-1.5deg}.book:nth-child(even){--tilt:1deg}
.book.on{z-index:6;transform:translateX(var(--sx,0px)) translateY(-10px)}

/* 3D book: the spine faces you at rest; on hover the book turns so the cover faces you. */
.obj{position:absolute;inset:0;transform-style:preserve-3d;transform:translateZ(calc(var(--d) / -2));transition:transform .6s cubic-bezier(.3,1.15,.4,1)}
.book.on .obj{transform:translateZ(calc(34px - var(--w) / 2)) rotateY(-90deg)}
.f{position:absolute;display:block;backface-visibility:hidden}
.spine{inset:0;transform:translateZ(calc(var(--d) / 2));display:flex;align-items:center;justify-content:center;border-radius:14px 14px 4px 4px;background:var(--sp);box-shadow:inset 3px 0 0 rgba(255,255,255,.25),inset -3px 0 0 rgba(0,0,0,.12),0 6px 10px rgba(0,40,50,.2)}
.spine::before,.spine::after{content:"";position:absolute;left:8%;right:8%;height:3px;border-radius:2px;background:var(--bd,transparent);opacity:.7}
.spine::before{top:12px}.spine::after{bottom:12px}
.spine span{writing-mode:vertical-rl;max-height:calc(var(--h) - 52px);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-shadow:0 1px 2px rgba(0,0,0,.25)}
.cover{top:0;width:var(--d);height:var(--h);left:calc((var(--w) - var(--d)) / 2);transform:rotateY(90deg) translateZ(calc(var(--w) / 2));filter:drop-shadow(0 8px 10px rgba(0,40,50,.25))}
.cover :deep(.cv){height:100%;aspect-ratio:auto;box-shadow:inset 0 0 0 1px rgba(255,255,255,.18)}
.pages{top:0;width:var(--d);height:var(--h);left:calc((var(--w) - var(--d)) / 2);transform:rotateY(-90deg) translateZ(calc(var(--w) / 2));background:linear-gradient(90deg,#efe3cc,#f8f1e2);border-radius:4px}
.back{inset:0;transform:translateZ(calc(var(--d) / -2)) rotateY(180deg);background:var(--sp);border-radius:4px}
.ph .spine{background:rgba(255,255,255,.25);border:2px dashed var(--line);box-shadow:none}.ph .spine::before,.ph .spine::after{display:none}
.ph .back{background:rgba(255,255,255,.25)}

.front{display:block;width:168px;transform:rotate(var(--tilt));transition:transform .3s cubic-bezier(.3,1.3,.5,1)}
.face:hover .front,.face:focus-visible .front{transform:translateY(-8px) rotate(0)}
.book:focus-visible{outline:none}.book:focus-visible .spine,.book:focus-visible .front{outline:3px solid var(--pink1);outline-offset:4px;border-radius:16px}
.plank{height:16px;border-radius:6px;background:linear-gradient(#c79a62,#a97b4f 60%,#8b6139);box-shadow:0 10px 18px rgba(0,40,50,.25),inset 0 2px 0 rgba(255,255,255,.25)}
@media (prefers-reduced-motion:reduce){.book,.obj,.front{transition:none}}
</style>
