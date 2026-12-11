<script setup>
import { ref, computed, nextTick, onMounted, onBeforeUnmount } from 'vue'
import PageShell from '../components/PageShell.vue'
import { roles, roleGroups } from '../data/content'
import lotus from '../assets/lotus-3.svg'

const base = import.meta.env.BASE_URL
const url = p => (p ? base + p : null)

const sorted = ids => ids.map(id => roles.find(r => r.n === id)).sort((a, b) => b.start.localeCompare(a.start) || a.n - b.n)
const meta = {
  1: { a: '#c9c79a', b: '#8f9560', em: 'Event', lb: 'committees', obj: 'bubbles', bubbles: [['Materials!'], ['1,000+ students'], ['20-person team', 'r']] },
  2: { a: '#eab3c4', b: '#b9708c', em: 'Organizations', lb: 'and departments', obj: 'lotus' },
  3: { a: '#c3d79a', b: '#82a068', em: 'Communities', lb: 'and ventures', obj: 'bubbles', bubbles: [['SHealth'], ['Pulih.kan'], ['Chaturbumi'], ['co-founder and CMO', 'r']] },
  4: { a: '#d3bccb', b: '#8f7288', em: 'Teaching', lb: 'and mentoring', obj: 'books' }
}
const books = [['Math', 140, '#c24a73'], ['OSN', 118, '#4d8580'], ['UTBK', 152, '#d9772f'], ['Logic', 128, '#6f7f4a']]
const groups = roleGroups.map(g => ({ ...g, ...meta[g.n], roles: sorted(g.ids) }))
const view = ref('cards')
const open = ref(null)
const dlg = ref(null)
let opener = null
const current = computed(() => groups.find(g => g.n === open.value))

async function openGroup(n, e) {
  opener = e && e.currentTarget
  open.value = n
  await nextTick()
  dlg.value && dlg.value.focus()
}
function close() {
  open.value = null
  nextTick(() => opener && opener.focus && opener.focus())
}
function onKey(e) { if (e.key === 'Escape' && open.value) close() }
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <PageShell title="Leadership" :n="3" intro="Four groups, fourteen roles, newest first inside each card.">
    <div class="tabs" role="group" aria-label="Choose a view">
      <button type="button" :aria-pressed="view === 'cards'" @click="view = 'cards'">Cards</button>
      <button type="button" :aria-pressed="view === 'list'" @click="view = 'list'">Plain list</button>
    </div>

    <div v-if="view === 'cards'" class="panel">
      <button v-for="g in groups" :key="g.n" type="button" class="card" :style="{ '--a': g.a, '--b': g.b }"
        :aria-label="`${g.em} ${g.lb}: ${g.roles.length} roles. Open details`" @click="openGroup(g.n, $event)">
        <svg class="bg" viewBox="0 0 340 340" aria-hidden="true">
          <defs><linearGradient :id="'lg' + g.n" x1="0" y1="0" x2="1" y2="1"><stop offset="0" :stop-color="g.a" /><stop offset="1" :stop-color="g.b" /></linearGradient></defs>
          <path d="M28 0H312Q340 0 340 28V230Q340 254 314 254C276 254 254 276 254 314Q254 340 228 340H28Q0 340 0 312V28Q0 0 28 0Z" :fill="`url(#lg${g.n})`" />
        </svg>
        <svg class="bm" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="17" fill="#2d3a33" opacity=".75" /><path d="M13 10h10v17l-5-4-5 4Z" fill="none" stroke="#fff" stroke-width="2" /></svg>
        <div class="obj" aria-hidden="true">
          <div v-if="g.obj === 'bubbles'" class="bubs"><i v-for="b in g.bubbles" :key="b[0]" :class="b[1]">{{ b[0] }}</i></div>
          <img v-else-if="g.obj === 'lotus'" class="lot" :src="lotus" alt="" />
          <div v-else class="bk"><b v-for="b in books" :key="b[0]" :style="{ height: (b[1] / 3.4).toFixed(1) + 'cqw', background: b[2] }">{{ b[0] }}</b></div>
        </div>
        <span class="lb"><em>{{ g.em }}</em>{{ g.lb }}</span>
        <span class="no">{{ g.n }}</span>
      </button>
    </div>

    <div v-else class="list">
      <section v-for="g in groups" :key="g.n" class="g">
        <h2><span class="gn">{{ g.n }}</span>{{ g.em }} {{ g.lb }}</h2>
        <article v-for="r in g.roles" :key="r.n">
          <h3>{{ r.title }}</h3>
          <p class="meta">{{ r.org }} · {{ r.dates }}</p>
          <p v-if="r.big" class="big"><strong>{{ r.big }}</strong> {{ r.bigLabel }}</p>
          <ul><li v-for="b in r.bullets" :key="b">{{ b }}</li></ul>
          <p v-if="r.tools && r.tools.length" class="chips"><span v-for="t in r.tools" :key="t" class="chip">{{ t }}</span></p>
        </article>
      </section>
    </div>

    <teleport to="body">
      <transition name="fade">
        <div v-if="current" class="veil" @click.self="close">
          <div ref="dlg" class="dlg" role="dialog" aria-modal="true" :aria-label="`${current.em} ${current.lb}`" tabindex="-1">
            <header>
              <span class="no2">{{ current.n }}</span>
              <h2><em>{{ current.em }}</em> {{ current.lb }}</h2>
              <button type="button" class="x" aria-label="Close" @click="close">×</button>
            </header>
            <div class="scroll">
              <article v-for="r in current.roles" :key="r.n" class="role" :class="{ wide: r.photo && r.photo.ratio }">
                <div v-if="r.photo" class="photo has" :style="r.photo.ratio ? { aspectRatio: r.photo.ratio } : null"><img :src="url(r.photo.src)" :alt="r.photo.alt" :style="{ objectPosition: r.photo.pos }" loading="lazy" /></div>
                <div v-else class="photo" role="img" :aria-label="`Photo placeholder for ${r.title}`"><span>Photo<br /><small>placeholder</small></span></div>
                <div class="txt">
                  <h3>{{ r.title }}</h3>
                  <p class="meta">{{ r.org }} · {{ r.dates }}</p>
                  <p v-if="r.big" class="big"><strong>{{ r.big }}</strong> {{ r.bigLabel }}</p>
                  <ul><li v-for="b in r.bullets" :key="b">{{ b }}</li></ul>
                  <p v-if="r.tools && r.tools.length" class="chips"><span v-for="t in r.tools" :key="t" class="chip">{{ t }}</span></p>
                  <figure v-if="r.instagram" class="ig">
                    <figcaption><b>Instagram</b> {{ r.instagram.handle }} · {{ r.instagram.note }}</figcaption>
                    <div class="igs"><img v-for="sh in r.instagram.shots" :key="sh.src" :src="url(sh.src)" :alt="sh.alt" loading="lazy" /></div>
                  </figure>
                  <router-link v-if="r.book" class="more" :to="{ path: '/code', hash: '#' + r.book }" @click="close">See it on the Code Lab shelf →</router-link>
                </div>
              </article>
            </div>
          </div>
        </div>
      </transition>
    </teleport>
  </PageShell>
</template>

<style scoped>
.tabs{display:inline-flex;padding:4px;border-radius:999px;background:var(--pill);border:1px solid var(--line);margin:0 0 20px}
.tabs button{border:0;background:none;padding:.4em 1.1em;border-radius:999px;font-size:.9rem}
.tabs button[aria-pressed=true]{background:var(--pink1);color:#fff}
:root[data-theme=dark] .tabs button[aria-pressed=true]{color:#183C42}
.panel{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(10px,2.4vw,18px);padding:clamp(10px,2.4vw,18px);border-radius:36px;background:rgba(45,70,70,.28);max-width:724px;margin:0 auto}
.card{position:relative;aspect-ratio:1;border:0;background:none;padding:0;text-align:left;color:#fff;container-type:inline-size;transition:transform .25s}
.card:hover,.card:focus-visible{transform:translateY(-4px) rotate(-.5deg)}
.bg{position:absolute;inset:0;width:100%;height:100%;filter:drop-shadow(0 8px 14px rgba(0,40,50,.2))}
.bm{position:absolute;right:5.3cqw;top:5.3cqw;width:10.6cqw}
.obj{position:absolute;left:6.5cqw;right:6.5cqw;top:17cqw;height:53cqw;display:flex;align-items:center;justify-content:center;pointer-events:none}
.lot{width:58cqw;animation:lspin 80s linear infinite;filter:drop-shadow(0 6px 8px rgba(80,0,30,.25))}
@keyframes lspin{to{transform:rotate(360deg)}}
.bubs{display:flex;flex-direction:column;gap:3cqw;align-items:flex-start;width:100%}
.bubs i{font-style:normal;font-size:5.9cqw;color:#26332d;padding:3cqw 5.4cqw;border-radius:6.4cqw 6.4cqw 6.4cqw 1.8cqw;background:#fffaf2;box-shadow:0 4px 10px rgba(0,0,0,.16);line-height:1.2}
.bubs .r{align-self:flex-end;border-radius:6.4cqw 6.4cqw 1.8cqw 6.4cqw}
.bk{display:flex;align-items:flex-end;gap:2cqw;border-bottom:3cqw solid #a97b4f}
.bk b{width:13cqw;border-radius:2.6cqw 2.6cqw .6cqw .6cqw;writing-mode:vertical-rl;text-align:center;color:#fff;font:600 5.6cqw/13cqw var(--serif)}
.lb{position:absolute;left:7.6cqw;bottom:6.4cqw;font-size:5.6cqw;text-shadow:0 1px 5px rgba(0,0,0,.45);line-height:1.1}
.lb em{display:block;font:italic 600 10cqw/1 var(--serif);color:#fff}
.no{position:absolute;right:1.8cqw;bottom:1.8cqw;width:20cqw;height:20cqw;border-radius:50%;background:#f6ebd8;color:#26332d;display:grid;place-items:center;font:600 10cqw var(--serif)}
.list .g+.g{margin-top:30px}
.list h2{font-size:1.8rem;display:flex;align-items:center;gap:12px;margin-bottom:12px}
.gn{display:inline-grid;place-items:center;width:40px;height:40px;border-radius:50%;background:var(--pill);border:1px solid var(--line);font-size:1.3rem}
article{padding:14px 18px;border-radius:20px;background:var(--pill);border:1px solid var(--line);margin-bottom:10px}
h3{font-size:1.35rem;font-weight:600}
.meta{margin:2px 0 6px;font-size:.88rem;opacity:.8}
.big{margin:4px 0}.big strong{font:600 1.8rem var(--serif);color:var(--pink1)}
ul{margin:4px 0 0;padding-left:1.2em;font-size:.95rem}
.chips{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0 0}
.veil{position:fixed;inset:0;z-index:100;background:rgba(10,40,48,.55);backdrop-filter:blur(6px);display:grid;place-items:center;padding:14px}
.dlg{width:min(760px,100%);max-height:88vh;display:flex;flex-direction:column;background:var(--surface);color:var(--text);border-radius:32px;border:1px solid var(--line);box-shadow:0 30px 80px rgba(0,30,40,.5);outline:none}
.dlg header{display:flex;align-items:center;gap:14px;padding:18px 22px;border-bottom:1px solid var(--line)}
.dlg h2{font-size:clamp(1.6rem,4vw,2.3rem);flex:1}.dlg h2 em{font-weight:600}
.no2{width:46px;height:46px;border-radius:50%;background:#f6ebd8;color:#26332d;display:grid;place-items:center;font:600 1.6rem var(--serif)}
.x{width:42px;height:42px;border-radius:50%;border:1px solid var(--line);background:var(--pill);font-size:1.6rem;line-height:1}
.scroll{overflow:auto;padding:18px 22px 24px;display:flex;flex-direction:column;gap:12px}
.role{display:grid;grid-template-columns:120px 1fr;gap:16px;margin:0}
.photo{aspect-ratio:4/5;border-radius:60px 60px 16px 16px;border:2px dashed var(--line);display:grid;place-items:center;text-align:center;font:italic 1.1rem var(--serif);background:linear-gradient(160deg,rgba(166,184,139,.3),rgba(233,169,185,.3))}
.role.wide{grid-template-columns:1fr;gap:10px}.role.wide .photo.has{border-radius:18px;max-width:420px}
.photo.has{border:0;padding:0;overflow:hidden;background:var(--pill)}.photo.has img{width:100%;height:100%;object-fit:cover;display:block}
.ig{margin:10px 0 0}.ig figcaption{font-size:.8rem;opacity:.85;margin-bottom:6px}.ig figcaption b{color:var(--pink1)}
.igs{display:grid;grid-template-columns:1.6fr 1fr 1fr;gap:8px;align-items:start}.igs img{width:100%;border-radius:12px;border:1px solid var(--line);display:block}
.photo small{font:400 .7rem var(--sans);opacity:.7}
.more{display:inline-block;margin-top:8px;font-size:.9rem;color:var(--pink1)}
.fade-enter-active,.fade-leave-active{transition:opacity .25s}.fade-enter-from,.fade-leave-to{opacity:0}
@media (max-width:560px){.role{grid-template-columns:1fr}.photo{max-width:110px}.panel{border-radius:26px}}
@media (prefers-reduced-motion:reduce){.lot{animation:none}.card{transition:none}}
</style>
