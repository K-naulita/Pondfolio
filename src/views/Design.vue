<script setup>
import { ref, computed, nextTick, onMounted, onBeforeUnmount } from 'vue'
import PageShell from '../components/PageShell.vue'
import FilmRoll from '../components/FilmRoll.vue'
import { designSections } from '../data/content'
import uiux from '../assets/rolls/roll-uiux.svg?raw'
import social from '../assets/rolls/roll-social.svg?raw'

const base = import.meta.env.BASE_URL
const url = p => base + p
const rawSvgs = { uiux, social }
// unique gradient ids per section; the social canister label names the account
const sections = designSections.map(sec => ({
  ...sec,
  rolls: sec.rolls.map(r => ({
    ...r,
    svg: rawSvgs[r.id].replaceAll(`can-${r.id}`, `can-${r.id}-${sec.id}`).replace('SHealth · events', sec.handle),
    frames: r.frames.map(f => ({ ...f, src: f.srcs.length ? url(f.srcs[0]) : null }))
  }))
}))
// every openable item, in page order: each section's profile cover, then its frames
const flat = designSections.flatMap(sec => [
  { key: `${sec.id}:cover`, roll: 'Instagram profile', story: sec.handle, title: sec.title + ' on Instagram', caption: sec.cover.caption, tools: [], srcs: sec.cover.srcs, alt: sec.cover.alt },
  ...sec.rolls.flatMap((r, ri) => r.frames.map((f, fi) => ({ ...f, key: `${sec.id}:${ri}:${fi}`, roll: `${sec.title} · ${r.title}`, alt: f.title })))
])
const idx = ref(null)
const img = ref(0)
const cur = computed(() => (idx.value === null ? null : flat[idx.value]))
const dlg = ref(null)
let opener = null
async function openKey(key) {
  opener = document.activeElement
  idx.value = flat.findIndex(f => f.key === key); img.value = 0
  await nextTick(); dlg.value && dlg.value.focus()
}
const step = d => { idx.value = (idx.value + d + flat.length) % flat.length; img.value = 0 }
function close() { idx.value = null; nextTick(() => opener && opener.focus && opener.focus()) }
function key(e) {
  if (idx.value === null) return
  if (e.key === 'Escape') close()
  else if (e.key === 'ArrowRight') step(1)
  else if (e.key === 'ArrowLeft') step(-1)
}
onMounted(() => window.addEventListener('keydown', key))
onBeforeUnmount(() => window.removeEventListener('keydown', key))
</script>

<template>
  <div class="stage">
    <PageShell title="Design" :n="4" intro="UI/UX and social media design for Pulih.kan, Chaturbumi and ETC, shown on film. Open a frame to see it large.">
      <section v-for="sec in sections" :key="sec.id" class="ojk" :class="{ single: sec.rolls.length === 1 }" :aria-label="sec.title">
        <div class="grid" aria-hidden="true" />
        <div class="left">
          <div class="head"><h2 class="logo"><span>{{ sec.title }}</span></h2>
            <span class="burst b1" aria-hidden="true"><b>{{ String(sec.n).padStart(2, '0') }}</b></span></div>
          <p class="mono">{{ sec.blurb }}</p>
          <p class="tags"><template v-for="(t, i) in sec.tags" :key="t"><i v-if="i">✦</i><span>{{ t }}</span></template></p>
          <button type="button" class="cover" :aria-label="`${sec.title} Instagram profile: open large view`" @click="openKey(sec.id + ':cover')">
            <img :src="url(sec.cover.srcs[0])" :alt="sec.cover.alt" loading="lazy" />
            <span class="burst b2" aria-hidden="true" />
            <svg class="ring" viewBox="0 0 120 120" aria-hidden="true"><defs><path :id="'rp-' + sec.id" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" /></defs><text><textPath :href="'#rp-' + sec.id">{{ sec.ring }} {{ sec.ring }}</textPath></text></svg>
            <span class="stamp" aria-hidden="true">{{ sec.title }}</span>
          </button>
          <i class="sp s1" aria-hidden="true">✦</i><i class="sp s2" aria-hidden="true">✦</i><i class="sp s3" aria-hidden="true">✦</i>
        </div>
        <div class="rolls">
          <div v-for="(r, ri) in sec.rolls" :key="r.id" class="r" :class="'r' + ri">
            <FilmRoll :svg="r.svg" :frames="r.frames" :label="`${sec.title} ${r.title} film roll`" @open="fi => openKey(`${sec.id}:${ri}:${fi}`)" />
          </div>
        </div>
      </section>
    </PageShell>

    <teleport to="body">
      <transition name="fade">
        <div v-if="cur" class="veil" @click.self="close">
          <div ref="dlg" class="dlg" role="dialog" aria-modal="true" :aria-label="cur.title" tabindex="-1">
            <button type="button" class="x" aria-label="Close" @click="close">×</button>
            <div class="bigwrap">
              <figure class="big">
                <img v-if="cur.srcs.length" :src="url(cur.srcs[img])" :alt="cur.srcs.length > 1 ? `${cur.alt} (${img + 1} of ${cur.srcs.length})` : cur.alt" />
                <div v-else class="slot"><b>{{ cur.title }}</b><span>labeled slot · design not added yet</span></div>
              </figure>
              <div v-if="cur.srcs.length > 1" class="thumbs" role="group" aria-label="Images in this frame">
                <button v-for="(s, i) in cur.srcs" :key="s" type="button" :aria-pressed="i === img" :aria-label="`Image ${i + 1} of ${cur.srcs.length}`" @click="img = i"><img :src="url(s)" alt="" /></button>
              </div>
            </div>
            <div class="cap">
              <small>{{ cur.roll }} · {{ cur.story }}</small>
              <h2>{{ cur.title }}</h2>
              <p>{{ cur.caption }}</p>
              <p v-if="cur.tools.length" class="mw"><span class="lbl">Made with</span><span v-for="t in cur.tools" :key="t" class="chip">{{ t }}</span></p>
              <div class="nav"><button type="button" @click="step(-1)">← Previous</button><span>{{ idx + 1 }} / {{ flat.length }}</span><button type="button" @click="step(1)">Next →</button></div>
            </div>
          </div>
        </div>
      </transition>
    </teleport>
  </div>
</template>

<style scoped>
.ojk+.ojk{margin-top:28px}
.ojk{position:relative;display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr);gap:8px;align-items:center;padding:clamp(18px,3vw,30px) clamp(18px,3vw,30px) clamp(26px,3.4vw,40px);border-radius:28px;overflow:hidden;color:#F2E8DA;background:#0f2a30;isolation:isolate}
.grid{position:absolute;inset:0;z-index:-1;background-image:linear-gradient(rgba(242,232,218,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(242,232,218,.07) 1px,transparent 1px);background-size:22px 22px}
.left{position:relative;display:flex;flex-direction:column;gap:14px;padding-top:14px;align-items:flex-start;min-height:0}
.logo{margin:0;display:inline-block;transform:skew(-14deg) rotate(-4deg);background:#E9A9B9;color:#183C42;border:3px solid #F2E8DA;border-radius:999px;padding:.35em 1.4em;font:italic 600 clamp(1.8rem,4vw,2.8rem)/1 var(--serif);box-shadow:5px 5px 0 #b8446c}
.logo span{display:inline-block;transform:skew(14deg)}
.burst{position:absolute;display:grid;place-items:center;background:#F6EBD8;color:#183C42;clip-path:polygon(50% 0,60% 18%,80% 8%,78% 30%,100% 34%,84% 50%,100% 66%,78% 70%,80% 92%,60% 82%,50% 100%,40% 82%,20% 92%,22% 70%,0 66%,16% 50%,0 34%,22% 30%,20% 8%,40% 18%)}
.head{position:relative;display:inline-block;margin-right:34px}.b1{position:absolute;right:-38px;top:-26px;width:68px;height:68px;font:600 1.3rem var(--serif);transform:rotate(8deg)}
.mono{margin:6px 0 0;font:.78rem/1.6 ui-monospace,Menlo,monospace;max-width:30em}
.tags{margin:0;font:.74rem ui-monospace,Menlo,monospace;color:#E9A9B9;display:flex;gap:.6em;flex-wrap:wrap}.tags i{font-style:normal;color:#F6EBD8}
.cover{position:relative;display:block;border:0;padding:0;background:none;margin:14px 0 14px 3%;width:min(92%,430px);transform:rotate(-6deg);transition:transform .25s}
.cover:hover,.cover:focus-visible{transform:rotate(-3deg) scale(1.02)}
.cover>img{display:block;width:100%;height:auto;border-radius:14px;border:3px solid #F2E8DA;box-shadow:12px 14px 0 rgba(0,0,0,.35);background:#0b1013}
.b2{left:-34px;top:-26px;width:84px;height:84px;background:#F2C14E}
.ring{position:absolute;right:-34px;top:-30px;width:96px;height:96px;animation:rot 28s linear infinite}.ring text{font:600 10px var(--sans);fill:#F2E8DA;letter-spacing:.14em}
@keyframes rot{to{transform:rotate(360deg)}}
.stamp{position:absolute;right:6%;bottom:-26px;transform:rotate(-12deg);border:3px solid #E9A9B9;color:#E9A9B9;border-radius:10px;padding:.3em .9em;font:700 1.2rem var(--sans);letter-spacing:.12em;background:rgba(15,42,48,.5);opacity:.9}
.sp{position:absolute;font-style:normal;color:#F6EBD8}.s1{right:8%;top:14%;font-size:30px}.s2{left:6%;bottom:30%;font-size:22px}.s3{right:16%;bottom:6%;font-size:18px}
.rolls{display:flex;flex-direction:column;gap:0;justify-content:center;transform:rotate(-7deg) scale(1.03);transform-origin:center}
.single .rolls{transform:rotate(-7deg) scale(1.1)}
.r1{margin-left:-6%;margin-top:-2%}
.veil{position:fixed;inset:0;z-index:100;background:rgba(5,25,30,.72);backdrop-filter:blur(6px);display:grid;place-items:center;padding:14px}
.dlg{position:relative;width:min(960px,100%);max-height:92vh;overflow:auto;display:grid;grid-template-columns:1.3fr 1fr;gap:22px;padding:24px;background:var(--surface);color:var(--text);border-radius:32px;border:1px solid var(--line);outline:none}
.x{position:absolute;right:14px;top:14px;width:42px;height:42px;border-radius:50%;border:1px solid var(--line);background:var(--pill);font-size:1.6rem;line-height:1;z-index:2}
.bigwrap{min-width:0}.big{margin:0;border-radius:22px;overflow:hidden;background:#0f2a30;min-height:260px;display:grid;place-items:center}.big img{width:100%;max-height:70vh;object-fit:contain;display:block}
.thumbs{display:flex;gap:8px;margin-top:10px;overflow-x:auto;padding-bottom:4px}.thumbs button{flex:none;width:54px;height:68px;padding:0;border-radius:10px;border:2px solid var(--line);background:#0f2a30;overflow:hidden;opacity:.7}.thumbs button[aria-pressed=true]{border-color:var(--pink1);opacity:1}.thumbs img{width:100%;height:100%;object-fit:cover;display:block}
.slot{display:flex;flex-direction:column;align-items:center;gap:6px;padding:30px;text-align:center;color:#F2E8DA;border:2px dashed rgba(242,232,218,.5);border-radius:18px;margin:16px}.slot b{font:italic 600 2rem var(--serif)}.slot span{font-size:.8rem;opacity:.75}
.cap small{letter-spacing:.1em;text-transform:uppercase;opacity:.7;font-size:.72rem}.cap h2{font-size:2.2rem;font-style:italic;margin:4px 0 8px;padding-right:44px}.cap p{margin:0 0 10px}
.mw{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.lbl{font-size:.8rem;opacity:.7}
.nav{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:16px}.nav button{padding:.45em 1em;border-radius:999px;border:1px solid var(--line);background:var(--pill)}.nav span{font-size:.85rem;opacity:.7}
.fade-enter-active,.fade-leave-active{transition:opacity .25s}.fade-enter-from,.fade-leave-to{opacity:0}
@media (max-width:860px){.ojk{grid-template-columns:1fr}.left{min-height:0}.single .rolls{transform:rotate(-5deg) scale(1)}.cover{margin:18px 0 28px 4%;width:min(88%,430px)}.rolls{transform:rotate(-5deg) scale(1);margin:8px 0}.r1{margin-left:0}.dlg{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){.ring{animation:none}}
</style>
