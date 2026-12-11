<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import { reelWindows, pages } from '../data/content'
import { REEL_WINDOWS, REEL_CENTER as RC, STEP } from '../data/reelWindows'
import { reduceMotion } from '../composables'

const router = useRouter()
const base = import.meta.env.BASE_URL
const rot = ref(0)
const reelBox = ref(null)
// goldfish that cross in front of the view-master (all cut-outs face right)
const fish = [
  { n: 1, img: 2, w: 26, y: 62, dir: 1, dur: 17, delay: -3 },
  { n: 2, img: 5, w: 21, y: 82, dir: -1, dur: 21, delay: -11 },
  { n: 3, img: 1, w: 17, y: 44, dir: -1, dur: 25, delay: -18 },
  { n: 4, img: 7, w: 19, y: 94, dir: 1, dur: 28, delay: -7 }
]
const tilt = ref({ x: 0, y: 0 })
const mod = (a, n) => ((a % n) + n) % n
const selected = computed(() => mod(Math.round(-rot.value / STEP), 14))
const current = computed(() => reelWindows[selected.value])
// '**3.88**' in a blurb marks a number to highlight (odd items after the split)
const blurbParts = computed(() => current.value.page.blurb.split(/\*\*(.+?)\*\*/))

const pos = REEL_WINDOWS.map(w => {
  const r = w.angle * Math.PI / 180
  return {
    left: ((RC.x + w.radius * Math.sin(r)) / RC.w * 100).toFixed(2) + '%',
    top: ((RC.y - w.radius * Math.cos(r)) / RC.h * 100).toFixed(2) + '%',
    size: (w.size / RC.w * 100).toFixed(2) + '%',
    angle: w.angle
  }
})

// ---- animation helpers
let raf = 0
let tweening = false
const cancel = () => { cancelAnimationFrame(raf); tweening = false }
function tweenTo(target, ms = 450, done) {
  cancel()
  if (reduceMotion) { rot.value = target; done && done(); return }
  tweening = true
  const from = rot.value, t0 = performance.now()
  const step = now => {
    const p = Math.min(1, (now - t0) / ms), e = 1 - Math.pow(1 - p, 3)
    rot.value = from + (target - from) * e
    if (p < 1) raf = requestAnimationFrame(step); else { tweening = false; done && done() }
  }
  raf = requestAnimationFrame(step)
}
const snapTarget = r => Math.round(r / STEP) * STEP
function rotateBy(steps) { tweenTo(snapTarget(rot.value) + steps * STEP, 380) }
function bringToTop(i, done) {
  // rot such that mod(round(-rot/STEP),14) === i, nearest turn
  const cur = Math.round(-rot.value / STEP)
  let d = mod(i - cur, 14); if (d > 7) d -= 14
  tweenTo(rot.value - d * STEP, 380, done)
}
function open(i) {
  const page = reelWindows[i].page
  bringToTop(i, () => router.push(page.route))
}

// ---- slow auto-spin: keeps turning, eases to a stop while the pointer is near the reel
const AUTO = -0.0085 // deg per ms (counter-clockwise, like the reference)
const hovering = ref(false)
const spinning = ref(!reduceMotion)
let autoRaf = 0, last = 0, speed = 0, touchHold = 0
function auto(now) {
  const dt = Math.min(64, now - (last || now)); last = now
  const paused = hovering.value || tweening || drag || focusIn
  speed += ((paused ? 0 : AUTO) - speed) * Math.min(1, dt / 260)
  if (Math.abs(speed) > 0.0003) rot.value += speed * dt
  spinning.value = Math.abs(speed) > 0.002
  autoRaf = requestAnimationFrame(auto)
}
let focusIn = false
const onEnter = e => { if (e.pointerType === 'touch') return; hovering.value = true }
const onLeave = e => { if (e.pointerType === 'touch') return; hovering.value = false }
function touchPause() { hovering.value = true; clearTimeout(touchHold); touchHold = setTimeout(() => (hovering.value = false), 2600) }
onMounted(() => { if (!reduceMotion) autoRaf = requestAnimationFrame(auto) })
onBeforeUnmount(() => { cancelAnimationFrame(autoRaf); clearTimeout(touchHold) })

// ---- drag to spin
let drag = null, moved = false, suppress = false, vel = 0
const angleAt = e => {
  const r = reelBox.value.getBoundingClientRect()
  return Math.atan2(e.clientY - (r.top + r.height * RC.y / RC.h), e.clientX - (r.left + r.width * RC.x / RC.w)) * 180 / Math.PI
}
function down(e) {
  if (e.button > 0) return
  if (e.pointerType === 'touch') touchPause()
  cancel()
  drag = { id: e.pointerId, a: angleAt(e), x: e.clientX, y: e.clientY, t: performance.now(), captured: false }
  moved = false; vel = 0
}
function move(e) {
  if (!drag || e.pointerId !== drag.id) return
  if (!drag.captured) {
    if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 7) return
    drag.captured = true; moved = true
    try { reelBox.value.setPointerCapture(e.pointerId) } catch (_) {}
    drag.a = angleAt(e)
  }
  const a = angleAt(e)
  let d = a - drag.a; if (d > 180) d -= 360; if (d < -180) d += 360
  rot.value += d; drag.a = a
  const now = performance.now(); vel = d / Math.max(1, now - drag.t); drag.t = now
}
function up(e) {
  if (!drag || e.pointerId !== drag.id) return
  const was = drag.captured; drag = null
  if (was) {
    suppress = true; setTimeout(() => (suppress = false), 60)
    const projected = rot.value + vel * 220
    tweenTo(snapTarget(projected), 620)
  }
}
function winClick(i, e) {
  if (suppress) { e.preventDefault(); return }
  open(i)
}
function key(e) {
  if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); rotateBy(1) }
  else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); rotateBy(-1) }
}
function focusWin(i) { if (selected.value !== i && !drag) bringToTop(i) }

// ---- tilt toward cursor
const stage = ref(null)
function tiltMove(e) {
  if (reduceMotion || e.pointerType !== 'mouse') return
  const r = stage.value.getBoundingClientRect()
  tilt.value = { x: ((e.clientX - r.left) / r.width - .5) * 2, y: ((e.clientY - r.top) / r.height - .5) * 2 }
}
const tiltLeave = () => (tilt.value = { x: 0, y: 0 })
onBeforeUnmount(cancel)
</script>

<template>
  <section id="hub" class="hub" aria-labelledby="hubtitle">
    <h2 id="hubtitle" class="script">
      <span class="s1">What</span><span class="s2">Can I Do</span>
      <i class="pill p1" aria-hidden="true" /><i class="pill p2" aria-hidden="true" />
    </h2>
    <p class="hint">(spin the reel, pick a window)</p>
    <i v-for="s in 9" :key="s" class="spark" :style="{ '--i': s }" aria-hidden="true">✦</i>

    <div class="stage" ref="stage" @pointermove="tiltMove" @pointerleave="tiltLeave">
      <div class="tilt" :style="{ '--tx': tilt.x, '--ty': tilt.y, transform: `perspective(1200px) rotateY(${tilt.x * 7}deg) rotateX(${tilt.y * -5}deg)` }">
        <i class="ground" aria-hidden="true" />
        <div class="reelbox" ref="reelBox" role="group" aria-label="Reel of pages. Use left and right arrow keys to spin." @keydown="key"
          @pointerenter="onEnter" @pointerleave="onLeave" @focusin="focusIn = true" @focusout="focusIn = false"
          @pointerdown="down" @pointermove="move" @pointerup="up" @pointercancel="up">
          <div class="reel" :style="{ transform: `rotate(${rot}deg)` }">
            <img :src="`${base}img/reel.png`" alt="" draggable="false" />
            <button v-for="(w, i) in reelWindows" :key="i" type="button" class="win" :class="{ sel: selected === i && !spinning }"
              :style="{ left: pos[i].left, top: pos[i].top, width: pos[i].size, '--a': pos[i].angle + 'deg', '--rot': rot + 'deg', '--h': i % 7 }"
              :aria-label="`Window ${i + 1}: ${w.page.title}`" @click="winClick(i, $event)" @focus="focusWin(i)">
              <span class="tile"><span class="lab"><small>{{ w.page.n }}</small><em>{{ w.page.title }}</em></span></span>
            </button>
          </div>
          <button type="button" class="play" :aria-label="`Open ${current.page.title}`" @click="open(selected)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" /></svg></button>
        </div>
        <img class="vmao" :src="`${base}img/viewmaster.png`" alt="" aria-hidden="true" draggable="false" />
        <div class="vmw" aria-hidden="true">
          <img class="vm" :src="`${base}img/viewmaster.png`" alt="" draggable="false" />
          <i class="shade" :style="{ WebkitMaskImage: `url(${base}img/viewmaster.png)`, maskImage: `url(${base}img/viewmaster.png)` }" />
        </div>
        <span v-for="f in fish" :key="f.n" class="vf" :class="f.dir > 0 ? 'rt' : 'lt'"
          :style="{ '--w': f.w + 'cqw', '--y': f.y + 'cqw', '--dur': f.dur + 's', '--delay': f.delay + 's' }" aria-hidden="true">
          <span class="bob"><img :src="`${base}img/swim-${f.img}.png`" alt="" draggable="false" /></span>
        </span>
      </div>
    </div>

    <p class="now" aria-live="polite"><strong>{{ current.page.title }}</strong> — <span v-for="(t, i) in blurbParts" :key="i" :class="{ n: i % 2 }">{{ t }}</span></p>

    <nav class="cards" aria-label="All pages">
      <router-link v-for="p in pages" :key="p.n" :to="p.route" class="card" :class="'c' + p.n">
        <svg class="bm" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h10v16l-5-4-5 4z" /></svg>
        <span class="cl"><em>The</em><strong>{{ p.title }}</strong></span>
        <span class="num">{{ p.n }}</span>
      </router-link>
    </nav>
  </section>
</template>

<style scoped>
.hub{position:relative;width:min(1040px,calc(100% - 24px));margin:0 auto;padding:9vh clamp(12px,4vw,44px) 8vh;text-align:center;overflow:hidden;border-radius:clamp(32px,6vw,56px);background:linear-gradient(155deg,rgba(255,255,255,.3),rgba(255,255,255,.1) 42%,rgba(255,255,255,.16));border:1px solid rgba(255,255,255,.6);box-shadow:inset 0 1.5px 0 rgba(255,255,255,.75),inset 0 -1px 0 rgba(255,255,255,.25),0 28px 70px rgba(0,50,60,.25);-webkit-backdrop-filter:blur(14px) saturate(1.3);backdrop-filter:blur(14px) saturate(1.3);scroll-margin-top:12px}
:global(:root[data-theme=dark]) .hub{background:linear-gradient(155deg,rgba(255,255,255,.12),rgba(255,255,255,.03) 45%,rgba(255,255,255,.06));border-color:rgba(255,255,255,.22);box-shadow:inset 0 1.5px 0 rgba(255,255,255,.3),0 28px 70px rgba(0,0,0,.4)}
.script{font-family:'Playfair Display',Georgia,serif;font-weight:600;color:#fff;position:relative;z-index:2;width:min(92vw,700px);margin:0 auto;text-align:left;font-size:clamp(66px,17vw,170px);line-height:.8;-webkit-text-stroke:.02em #fff;filter:drop-shadow(0 .02em .06em rgba(8,70,82,.55)) drop-shadow(0 .05em .2em rgba(8,70,82,.35))}
.s1{display:block;font-family:'Instrument Serif','Playfair Display',serif;font-size:.38em;font-weight:400;-webkit-text-stroke:.02em #fff;line-height:1;letter-spacing:-.035em;margin:0 0 -.1em .1em}
.s2{display:block;font-style:italic;letter-spacing:-.05em;line-height:.95;margin-left:-.02em}
.pill{position:absolute;right:2%;height:.13em;width:.5em;border-radius:99px;background:linear-gradient(90deg,rgba(255,255,255,.95),rgba(190,240,236,.45));box-shadow:inset 0 0 .03em rgba(255,255,255,.9)}
.p1{top:.04em;right:0;width:.42em}.p2{top:.22em;right:.1em;width:.52em;opacity:.85}
.hint{margin:.1em 0 0;font-family:var(--serif);font-style:italic;font-size:1.25rem;color:#fffaf0;text-shadow:0 1px 8px rgba(0,50,60,.6);position:relative;z-index:2}
.spark{position:absolute;color:#fff6c8;font-style:normal;font-size:calc(10px + (var(--i) % 3) * 8px);left:calc(6% + var(--i) * 10%);top:calc(14% + (var(--i) * 17%) % 70%);opacity:.7;animation:tw 3s ease-in-out infinite alternate;animation-delay:calc(var(--i) * -.6s);pointer-events:none;z-index:1}
@keyframes tw{from{opacity:.2;transform:scale(.7) rotate(0)}to{opacity:.95;transform:scale(1.15) rotate(25deg)}}
.stage{container-type:inline-size;width:min(94vw,600px);aspect-ratio:1/1.254;margin:2.5vh auto 0;position:relative;z-index:2}
.tilt{position:absolute;inset:0;transition:transform .25s ease-out;transform-style:flat}
.reelbox{position:absolute;left:8cqw;top:2cqw;width:84cqw;aspect-ratio:736/734;touch-action:pan-y;cursor:grab;translate:calc(var(--tx,0) * -7px) calc(var(--ty,0) * -5px);transition:translate .25s ease-out;filter:drop-shadow(0 1px 0 #d8ccb2) drop-shadow(0 2px 0 #bfb398) drop-shadow(0 3px 0 #a59a80) drop-shadow(0 20px 22px rgba(0,50,60,.35))}
.reelbox:active{cursor:grabbing}
.reel{position:absolute;inset:0;transform-origin:49.46% 49.6%;will-change:transform}
.reel>img{width:100%;height:100%;display:block;user-select:none;-webkit-user-drag:none;pointer-events:none}
.win{position:absolute;aspect-ratio:1;padding:0;border:0;background:none;transform:translate(-50%,-50%) rotate(var(--a));border-radius:18%;transition:filter .3s}
.tile{position:absolute;inset:0;border-radius:18%;overflow:hidden;display:grid;place-items:center;background:linear-gradient(150deg,hsl(calc(160 + var(--h) * 22) 42% 58%),hsl(calc(190 + var(--h) * 22) 40% 34%));box-shadow:inset 0 0 0 2px rgba(255,255,255,.35),inset 0 6px 14px rgba(0,0,0,.25);transition:transform .35s cubic-bezier(.3,1.4,.5,1),box-shadow .3s}
.lab{display:flex;flex-direction:column;align-items:center;gap:1px;color:#fff;transform:rotate(calc(-1 * (var(--a) + var(--rot))));line-height:1;text-shadow:0 1px 2px rgba(0,30,40,.8),0 0 8px rgba(0,30,40,.55)}
.lab small{font:500 clamp(14px,3.6cqw,26px)/1 var(--serif);opacity:.9}
.lab em{font:600 italic clamp(9px,2.3cqw,18px)/1.05 var(--serif);max-width:7.5em;text-align:center}
.win:hover .tile,.win:focus-visible .tile{transform:scale(1.07)}
.win.sel .tile{transform:scale(1.14);box-shadow:0 0 0 3px #fff6c8,0 0 22px 6px rgba(255,246,200,.75),inset 0 6px 14px rgba(0,0,0,.2)}
.win:focus-visible{outline:none}.win:focus-visible .tile{box-shadow:0 0 0 4px var(--pink1),0 0 0 7px #fff}
.play{position:absolute;left:49.5%;top:49.6%;width:17%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;border:0;background:rgba(255,255,255,.78);box-shadow:0 4px 14px rgba(0,50,60,.25);display:grid;place-items:center;color:#c9456e;transition:transform .2s}
.play:hover{transform:translate(-50%,-50%) scale(1.08)}
.play svg{width:42%;fill:currentColor;margin-left:6%}
.ground{position:absolute;left:5cqw;width:90cqw;bottom:-3.5cqw;height:9cqw;border-radius:50%;background:radial-gradient(closest-side,rgba(0,30,40,.6),rgba(0,30,40,.28) 55%,rgba(0,30,40,0));filter:blur(4px);translate:calc(var(--tx,0) * -10px) 0;pointer-events:none}
.vmao,.vmw{position:absolute;left:2cqw;bottom:0;width:96cqw;aspect-ratio:736/563;pointer-events:none;user-select:none}
.vmao{height:auto;filter:brightness(0) blur(.6cqw);opacity:.32;scale:1.012;transform-origin:50% 100%;translate:calc(var(--tx,0) * 6px) -.5cqw}
.vmw{translate:calc(var(--tx,0) * 6px) calc(var(--ty,0) * 3px);transition:translate .25s ease-out;filter:drop-shadow(0 .4cqw 0 #6e0712) drop-shadow(0 1.2cqw .6cqw rgba(60,0,10,.4)) drop-shadow(0 3cqw 3cqw rgba(40,0,10,.35))}
.vm{display:block;width:100%;height:auto}
.shade{position:absolute;inset:0;-webkit-mask-size:100% 100%;mask-size:100% 100%;background:
  radial-gradient(ellipse 34% 20% at calc(26% + var(--tx,0) * 8%) 13%,rgba(255,255,255,.5),rgba(255,255,255,0)),
  linear-gradient(180deg,rgba(255,255,255,.18) 0%,rgba(255,255,255,0) 28%,rgba(70,0,12,0) 62%,rgba(70,0,12,.38) 100%),
  linear-gradient(90deg,rgba(255,255,255,.14),rgba(255,255,255,0) 22%,rgba(70,0,12,0) 78%,rgba(70,0,12,.3))}
.vf{position:absolute;left:0;top:var(--y);width:var(--w);pointer-events:none;z-index:3;translate:calc(var(--tx,0) * 16px) calc(var(--ty,0) * 8px);animation-duration:var(--dur);animation-delay:var(--delay);animation-timing-function:linear;animation-iteration-count:infinite}
.vf.rt{animation-name:crossr}.vf.lt{animation-name:crossl}
.vf.lt .bob{transform:scaleX(-1);display:block}
.bob{display:block;animation:vbob 3.6s ease-in-out infinite alternate}
.vf img{display:block;width:100%;height:auto;filter:drop-shadow(0 8px 6px rgba(80,0,0,.35));user-select:none}
@keyframes crossr{0%{transform:translate(-34cqw,0);opacity:0}6%{opacity:1}94%{opacity:1}100%{transform:translate(134cqw,-3cqw);opacity:0}}
@keyframes crossl{0%{transform:translate(134cqw,0);opacity:0}6%{opacity:1}94%{opacity:1}100%{transform:translate(-34cqw,3cqw);opacity:0}}
@keyframes vbob{from{rotate:-5deg;translate:0 -1.2cqw}to{rotate:5deg;translate:0 1.2cqw}}
.now{width:min(92vw,700px);min-height:3.4em;margin:1.2em auto 0;text-align:center;font-size:clamp(.98rem,2.4vw,1.2rem);line-height:1.5;color:#fffaf0;position:relative;z-index:2;text-shadow:0 1px 8px rgba(0,50,60,.55)}
.n{display:inline-block;margin:0 .05em;padding:0 .45em;border-radius:99px;background:#c9456e;color:#fff;font-weight:600;line-height:1.35;text-shadow:none;box-shadow:0 2px 8px rgba(120,20,50,.35)}
.now strong{font-family:var(--serif);font-size:1.35em;font-weight:600}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(168px,1fr));gap:14px;max-width:760px;margin:9vh auto 0;position:relative;z-index:2;padding:14px;border-radius:30px;background:rgba(40,70,70,.26)}
.card{position:relative;display:block;min-height:150px;border-radius:26px 26px 34px 26px;padding:14px 16px;text-align:left;text-decoration:none;color:#fff;overflow:hidden;background:var(--cc);box-shadow:0 6px 16px rgba(0,40,50,.18);transition:transform .25s}
.card:hover,.card:focus-visible{transform:translateY(-4px) rotate(-.6deg)}
.cl{position:absolute;left:16px;bottom:12px;display:flex;flex-direction:column;line-height:1.05;font-family:var(--serif)}
.cl em{font-size:1.1rem;opacity:.9}.cl strong{font-size:1.45rem;font-weight:600}
.num{position:absolute;right:0;bottom:0;width:54px;height:54px;border-radius:50%;background:#e9e0d0;color:#394a43;display:grid;place-items:center;font:500 1.5rem var(--serif);box-shadow:-5px -5px 0 5px var(--notch,rgba(40,70,70,.0))}
.bm{position:absolute;right:12px;top:12px;width:22px;height:22px;padding:3px;border-radius:50%;background:rgba(0,0,0,.65);fill:#fff}
.c1{--cc:linear-gradient(150deg,#b8a98a,#8c7e62)}.c2{--cc:linear-gradient(150deg,#e59ab4,#b8607f)}.c3{--cc:linear-gradient(150deg,#a9bd78,#6f8f4c)}
.c4{--cc:linear-gradient(150deg,#b3a2b8,#7d6a86)}.c5{--cc:linear-gradient(150deg,#e7b27c,#c47c40)}.c6{--cc:linear-gradient(150deg,#7fb8c4,#477f8e)}.c7{--cc:linear-gradient(150deg,#8fb6a0,#52806a)}
@media (max-width:560px){.hub{padding-top:7vh;width:calc(100% - 16px)}.now{min-height:4.6em}}
@media (prefers-reduced-motion:reduce){.vf{animation:none;transform:translate(30cqw,0)}.bob{animation:none}.tilt{transition:none}}
</style>
