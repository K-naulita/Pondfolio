<script setup>
import { onMounted, onBeforeUnmount, ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import GoldfishSvg from './GoldfishSvg.vue'
import { reduceMotion } from '../composables'

const route = useRoute()
const home = computed(() => route.path === '/')
const base = import.meta.env.BASE_URL
const imgSrc = n => `${base}img/swim-${n}.png`

// Mix of the photo cut-outs and the hand-drawn goldfish. `lvl` rotates a cut-out so its body sits level,
// `deep` pushes a fish further down (smaller, paler, a touch soft).
// v = cruising speed in px/s (a goldfish crosses a 1280px screen in roughly 15 to 30 seconds).
// `extra` fish only show on the home page, where the hero gets a fuller pond.
const fishDefs = [
  { img: 3, lvl: 4, w: 138, v: 62, dir: 1, deep: 0 },
  { svg: 0, w: 118, v: 58, dir: -1, deep: 0 },
  { img: 8, lvl: 6, w: 116, v: 54, dir: -1, deep: 1 },
  { svg: 1, hue: -10, w: 98, v: 52, dir: 1, deep: 1 },
  { img: 4, lvl: 2, w: 104, v: 48, dir: 1, deep: 2 },
  { svg: 2, hue: 8, w: 84, v: 46, dir: -1, deep: 2 },
  { img: 2, lvl: 3, w: 124, v: 60, dir: -1, deep: 0, extra: true },
  { svg: 3, hue: 14, w: 106, v: 56, dir: 1, deep: 0, extra: true },
  { img: 6, lvl: 3, w: 96, v: 54, dir: 1, deep: 1, extra: true },
  { svg: 4, hue: -18, w: 90, v: 50, dir: -1, deep: 1, extra: true },
  { img: 8, lvl: 6, w: 80, v: 47, dir: 1, deep: 2, extra: true },
  { img: 3, lvl: 4, w: 76, v: 45, dir: -1, deep: 2, extra: true }
]
const els = []
const fxEl = ref(null)
const rnd = (a, b) => a + Math.random() * (b - a)
const pick = a => a[Math.floor(Math.random() * a.length)]

// ---------- fish: kick-and-glide along a meandering line, body wave runs head to tail ----------
let fish = []
let raf = 0, tPrev = 0
const mobile = () => innerWidth < 640

function reroll(f, W, H, onScreen) {
  const sc = (mobile() ? 0.62 : 1) * (f.def.deep === 0 ? 1 : f.def.deep === 1 ? 0.88 : 0.76)
  f.w = f.def.w * sc
  f.dir = onScreen ? f.def.dir : (Math.random() < 0.5 ? 1 : -1)
  // speed follows the screen width so a fish takes about the same time to cross a phone as a desktop
  f.v = f.def.v * rnd(0.9, 1.1) * Math.min(1.25, Math.max(0.42, W / 1366))
  f.baseY = rnd(0.14, 0.86) * H
  f.A1 = rnd(0.04, 0.09) * H; f.k1 = rnd(0.0028, 0.0045); f.p1 = rnd(0, 6.28)
  f.A2 = rnd(0.012, 0.03) * H; f.k2 = rnd(0.008, 0.013); f.p2 = rnd(0, 6.28)
  f.T = rnd(2.4, 3.6); f.ph = rnd(0, 6.28)
  f.x = onScreen ? rnd(0.05, 0.95) * W : (f.dir > 0 ? -f.w * 1.4 : W + f.w * 1.4)
  const e = els[f.i]
  if (e) {
    e.el.style.width = f.w + 'px'
    // face the way it swims: the cut-outs all face right, so a leftward fish is mirrored
    if (e.flip) e.flip.style.transform = `scaleX(${f.dir})`
  }
}
function initFish() {
  const W = innerWidth, H = innerHeight
  const slots = fishDefs.map((_, i) => i).sort(() => Math.random() - 0.5)
  fish = fishDefs.map((def, i) => {
    const f = { i, def, t: rnd(0, 20), wag: rnd(0, 6.28), ang: 0, boost: 1, push: 0, x: 0, y: 0 }
    reroll(f, W, H, true)
    f.x = ((slots[i] + rnd(0.15, 0.85)) / fishDefs.length) * W // spread evenly so they never bunch up at load
    return f
  })
}
function frame(now) {
  const dt = Math.min(0.05, (now - (tPrev || now)) / 1000); tPrev = now
  const W = innerWidth, H = innerHeight
  for (const f of fish) {
    f.t += dt
    // kick (burst) then glide: speed swings gently between ~0.7x and ~1.3x, never backwards
    const k = Math.max(0, Math.sin((f.t / f.T) * 6.283 + f.ph))
    const s = (0.7 + 0.6 * k * k) * f.boost
    f.boost += (1 - f.boost) * Math.min(1, dt * 1.2)
    f.x += f.dir * f.v * s * dt
    f.push += (0 - f.push) * Math.min(1, dt * 0.6)
    const y = f.baseY + f.A1 * Math.sin(f.k1 * f.x + f.p1) + f.A2 * Math.sin(f.k2 * f.x + f.p2) + f.push
    const slope = f.A1 * f.k1 * Math.cos(f.k1 * f.x + f.p1) + f.A2 * f.k2 * Math.cos(f.k2 * f.x + f.p2)
    // turn the nose into the direction of travel, eased so it never snaps
    const target = Math.atan(slope) * 57.3
    f.ang += (target - f.ang) * Math.min(1, dt * 3.5)
    // tail beats faster while kicking, slower in the glide
    f.wag += dt * (3.8 + 6 * k * f.boost)
    const w1 = Math.sin(f.wag), w2 = Math.sin(f.wag - 0.9), w3 = Math.sin(f.wag - 1.8)
    const e = els[f.i]
    if (e) {
      e.el.style.transform = `translate3d(${(f.x - f.w / 2).toFixed(1)}px,${(y - f.w * 0.3).toFixed(1)}px,0)`
      e.rot.style.transform = `rotate(${f.ang.toFixed(2)}deg)`
      if (e.body) e.body.style.transform = `rotate(${(w1 * 4).toFixed(2)}deg) skewY(${(w2 * 2.2).toFixed(2)}deg) scaleX(${(1 + w1 * 0.018).toFixed(3)})`
      else { e.el.style.setProperty('--w1', w1.toFixed(3)); e.el.style.setProperty('--w2', w2.toFixed(3)); e.el.style.setProperty('--w3', w3.toFixed(3)) }
    }
    if ((f.dir > 0 && f.x > W + f.w * 1.5) || (f.dir < 0 && f.x < -f.w * 1.5)) reroll(f, W, H, false)
  }
  raf = requestAnimationFrame(frame)
}
function scatter(x, y) {
  // fish near a tap dart away and then settle
  for (const f of fish) {
    const fy = f.baseY
    const d = Math.hypot(f.x - x, fy - y)
    if (d < 280) { f.boost = 1.7; f.push = (fy < y ? -1 : 1) * 70 * (1 - d / 330) }
  }
}

// ---------- water: rings, wake, fish that swims in on a tap, falling petals ----------
const fx = () => fxEl.value
function ring(x, y, { d = 180, a = 0.6, t = 2.2, n = 3, gap = 0.28, cls = '' } = {}) {
  const host = fx(); if (!host) return
  for (let i = 0; i < n; i++) {
    const r = document.createElement('i')
    r.className = 'rg ' + cls
    r.style.cssText = `left:${x}px;top:${y}px;--d:${d * (1 - i * 0.1)}px;--a:${a * (1 - i * 0.28)};--t:${t}s;--dl:${i * gap}s`
    host.appendChild(r)
    setTimeout(() => r.remove(), (t + i * gap) * 1000 + 100)
  }
}
let timers = []
const later = (fn, ms) => { const id = setTimeout(fn, ms); timers.push(id); return id }

function ambient() {
  if (!document.hidden && !reduceMotion) {
    const small = Math.random() < 0.45
    ring(rnd(0.04, 0.96) * innerWidth, rnd(0.06, 0.94) * innerHeight, small ? { d: rnd(70, 120), a: 0.4, t: 2.6, n: 2, cls: 'thin' } : { d: rnd(170, 300), a: 0.34, t: 4.2, n: 3, gap: 0.45, cls: 'thin' })
  }
  later(ambient, rnd(900, 2300))
}

let petalsAlive = 0
function petal() {
  const host = fx()
  if (host && !document.hidden && petalsAlive < (mobile() ? 8 : 16)) {
    petalsAlive++
    const W = innerWidth, H = innerHeight
    const s = rnd(15, 26) * (mobile() ? 0.8 : 1)
    const sx = rnd(0.04, 0.96) * W, landY = rnd(0.22, 0.9) * H
    const dx = () => rnd(-46, 46)
    const r0 = rnd(0, 360)
    const el = document.createElement('i')
    el.className = 'pt t' + Math.floor(rnd(0, 3))
    el.style.cssText = `width:${s}px;height:${s * 1.55}px`
    el.innerHTML = '<svg viewBox="0 0 40 62"><use href="#petalShape"/></svg>'
    host.appendChild(el)
    const dur = rnd(8200, 12500)
    const ex = sx + dx()
    const P = (o, y, x, rz, rx, op, sc = 1, easing = 'ease-in-out') => ({ offset: o, easing, opacity: op, transform: `translate3d(${x}px,${y}px,0) rotate(${r0 + rz}deg) perspective(320px) rotateX(${rx}deg) scale(${sc})` })
    const fall = el.animate([
      P(0, -50, sx, 0, 20, 0, 1),
      P(0.08, -20, sx + dx() * 0.4, 12, 40, 0.95),
      P(0.32, landY * 0.32, sx + dx(), 55, -45, 0.95),
      P(0.58, landY * 0.62, sx + dx(), 100, 55, 0.95),
      P(0.82, landY * 0.88, ex + dx() * 0.5, 150, -35, 0.95),
      P(1, landY, ex, 185, 12, 0.92, 0.92)
    ], { duration: dur, fill: 'forwards' })
    fall.onfinish = () => {
      ring(ex, landY, { d: s * 7, a: 0.55, t: 1.9, n: 2, gap: 0.3 })
      const lie = P(0, landY, ex, 185, 0, 0.92, 0.92)
      const float = el.animate([
        lie,
        { transform: `translate3d(${ex + rnd(-26, 26)}px,${landY + rnd(8, 26)}px,0) rotate(${r0 + 185 + rnd(-30, 30)}deg) scale(.92)`, opacity: 0.9, offset: 0.6 },
        { transform: `translate3d(${ex + rnd(-40, 40)}px,${landY + rnd(14, 36)}px,0) rotate(${r0 + 185 + rnd(-45, 45)}deg) scale(.9)`, opacity: 0 }
      ], { duration: rnd(6500, 9000), easing: 'ease-out', fill: 'forwards' })
      fall.cancel()
      float.onfinish = () => { el.remove(); petalsAlive-- }
    }
  }
  later(petal, rnd(650, 1500) * (mobile() ? 1.5 : 1))
}

function onTap(e) {
  if (e.target.closest && e.target.closest('a,button,input,textarea,select,[role="button"],[data-nofx]')) return
  const x = e.clientX, y = e.clientY
  ring(x, y, { d: 190, a: 0.75, t: 2.1, n: 3 })
  if (reduceMotion) return
  scatter(x, y)
  const host = fx(); if (!host) return
  const fromLeft = x >= innerWidth / 2
  const sx = fromLeft ? -180 : innerWidth + 180, ex = fromLeft ? innerWidth + 180 : -180
  const img = document.createElement('img')
  img.src = imgSrc(pick([2, 3, 4, 6, 8])); img.alt = ''; img.draggable = false; img.className = 'tapfish'
  img.style.setProperty('--fl', fromLeft ? 1 : -1)
  host.appendChild(img)
  const a = img.animate([
    { transform: `translate(${sx}px, ${y - 40}px) scaleX(${fromLeft ? 1 : -1})`, opacity: 0 },
    { transform: `translate(${x}px, ${y - 30}px) scaleX(${fromLeft ? 1 : -1})`, opacity: 1, offset: 0.45 },
    { transform: `translate(${x + (ex - x) * 0.25}px, ${y - 10}px) scaleX(${fromLeft ? 1 : -1})`, opacity: 1, offset: 0.6 },
    { transform: `translate(${ex}px, ${y - 50}px) scaleX(${fromLeft ? 1 : -1})`, opacity: 0 }
  ], { duration: 6600, easing: 'ease-in-out' })
  a.onfinish = () => img.remove()
}
let lx = -999, ly = -999, lt = 0
function onWake(e) {
  if (reduceMotion || e.pointerType === 'touch') return
  const now = performance.now()
  const d = Math.hypot(e.clientX - lx, e.clientY - ly)
  if (d < 46 || now - lt < 70) return
  lx = e.clientX; ly = e.clientY; lt = now
  ring(lx, ly, { d: 100 + Math.min(60, d / 3), a: 0.6, t: 1.7, n: 2, gap: 0.22 })
}

onMounted(() => {
  initFish()
  window.addEventListener('pointerdown', onTap)
  window.addEventListener('pointermove', onWake, { passive: true })
  if (reduceMotion) {
    // still pond: park the fish, no falling petals
    tPrev = 0
    frame(performance.now()); cancelAnimationFrame(raf)
    return
  }
  raf = requestAnimationFrame(frame)
  later(ambient, 700)
  later(petal, 1200)
})
onBeforeUnmount(() => {
  cancelAnimationFrame(raf); timers.forEach(clearTimeout)
  window.removeEventListener('pointerdown', onTap); window.removeEventListener('pointermove', onWake)
})
</script>

<template>
  <div class="pond" aria-hidden="true">
    <svg class="defs" width="0" height="0">
      <defs>
        <linearGradient id="petalGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#fff1f4" /><stop offset=".55" stop-color="#f6b6c8" /><stop offset="1" stop-color="#e0698f" />
        </linearGradient>
        <g id="petalShape">
          <path d="M20 2C34 16 40 38 20 60C0 38 6 16 20 2Z" fill="url(#petalGrad)" />
          <path d="M20 8C21 24 21 40 20 56" stroke="#d65c85" stroke-width=".8" fill="none" opacity=".35" />
        </g>
      </defs>
    </svg>
    <div class="caus a" :style="{ backgroundImage: `url(${base}img/caus-a.webp)` }" />
    <div class="caus b" :style="{ backgroundImage: `url(${base}img/caus-b.webp)` }" />
    <div class="fishlayer">
      <div v-for="(f, i) in fishDefs" :key="i" class="swimmer" :class="['d' + f.deep, { extra: f.extra, off: f.extra && !home }]" :ref="el => { if (el) els[i] = { el, rot: el.querySelector('.rot'), flip: el.querySelector('.flip'), body: el.querySelector('.body') } }">
        <div class="rot"><div class="flip">
          <div v-if="f.img" class="body"><img :src="imgSrc(f.img)" alt="" draggable="false" :style="{ transform: `rotate(${f.lvl}deg)` }" /></div>
          <GoldfishSvg v-else :hue="f.hue || 0" />
        </div></div>
      </div>
    </div>
    <div class="fx" ref="fxEl"></div>
    <i class="vig" />
  </div>
</template>

<style scoped>
.pond{position:fixed;inset:0;z-index:-1;overflow:hidden;pointer-events:none;background:radial-gradient(ellipse at 30% 12%,var(--water),var(--water2) 55%,var(--water3))}
:root[data-theme=dark] .pond{background:radial-gradient(ellipse at 30% 12%,#1f5a5e,#14444b 55%,#0b2b33)}
.defs{position:absolute}
.caus,.glint{position:absolute;inset:-8%;width:116%;height:116%;background:center/100% 100% no-repeat;will-change:transform,opacity}
.caus.a{opacity:calc(var(--caus) * .5);animation:driftA 46s ease-in-out infinite alternate}
.caus.b{opacity:calc(var(--caus) * .45);animation:driftB 34s ease-in-out infinite alternate,shimmer 7s ease-in-out infinite alternate}
@keyframes driftA{to{transform:translate(-5%,4%) scale(1.06)}}
@keyframes driftB{from{transform:translate(4%,-3%) scale(1.04) rotate(.6deg)}to{transform:translate(-4%,3%) scale(1.1) rotate(-.6deg)}}
@keyframes shimmer{from{opacity:calc(var(--caus) * .2)}to{opacity:calc(var(--caus) * .55)}}
.vig{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,rgba(0,0,0,0) 55%,rgba(0,45,55,.2));pointer-events:none}
.fishlayer{position:absolute;inset:0}
.swimmer{position:absolute;left:0;top:0;transition:opacity .9s;will-change:transform;filter:drop-shadow(0 12px 8px rgba(0,40,50,.24))}
.swimmer.extra.off{opacity:0!important}
.swimmer.d1{opacity:.88}
.swimmer.d2{opacity:.74;filter:blur(.7px) drop-shadow(0 10px 8px rgba(0,40,50,.2))}
.rot,.flip{display:block}
.body{transform-origin:75% 50%;display:block}
.swimmer img{display:block;width:100%;height:auto;user-select:none}
@media (max-width:640px){.swimmer.d2{display:none}}
.fx{position:absolute;inset:0;overflow:hidden}
.fx :deep(.rg){position:absolute;width:var(--d);height:var(--d);margin:calc(var(--d) / -2) 0 0 calc(var(--d) / -2);border-radius:50%;border:2px solid rgba(255,255,255,var(--a));box-shadow:0 0 12px rgba(255,255,255,.2),inset 0 0 12px rgba(255,255,255,.14);opacity:0;animation:rg var(--t) cubic-bezier(.2,.6,.3,1) var(--dl) forwards}
.fx :deep(.rg.thin){border-width:1.2px}
@keyframes rg{0%{transform:scale(.06);opacity:var(--a)}100%{transform:scale(1);opacity:0}}
.fx :deep(.pt){position:absolute;left:0;top:0;display:block;will-change:transform,opacity;filter:drop-shadow(0 4px 3px rgba(80,0,30,.22))}
.fx :deep(.pt svg){display:block;width:100%;height:100%;overflow:visible}
.fx :deep(.pt.t1){filter:hue-rotate(-12deg) drop-shadow(0 4px 3px rgba(80,0,30,.22))}
.fx :deep(.pt.t2){filter:hue-rotate(10deg) saturate(.8) drop-shadow(0 4px 3px rgba(80,0,30,.22))}
.fx :deep(.tapfish){position:absolute;left:0;top:0;width:110px;height:auto;filter:drop-shadow(0 10px 8px rgba(0,40,50,.25))}
@media (prefers-reduced-motion:reduce){.caus{animation:none}}
</style>
