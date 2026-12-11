<script setup>
import { ref, computed, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import PageShell from '../components/PageShell.vue'
import BookShelf from '../components/BookShelf.vue'
import CoverArt from '../components/CoverArt.vue'
import { books, shelves } from '../data/content'


const route = useRoute()
const open = ref(null)
const dlg = ref(null)
let opener = null
const book = computed(() => books.find(b => b.id === open.value))
async function openBook(b) {
  opener = document.activeElement
  open.value = b.id
  await nextTick()
  dlg.value && dlg.value.focus()
}
function close() { open.value = null; nextTick(() => opener && opener.focus && opener.focus()) }
const onKey = e => { if (e.key === 'Escape' && open.value) close() }
onMounted(() => {
  window.addEventListener('keydown', onKey)
  const id = (route.hash || '').slice(1)
  if (id && books.some(b => b.id === id)) setTimeout(() => (open.value = id), 350)
})
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <PageShell title="Code Lab" :n="2" intro="Technical work and teaching, on the shelves.">
    <BookShelf v-for="s in shelves" :key="s.id" :shelf="s" :books="books.filter(b => b.shelf === s.id)" @open="openBook" />


    <teleport to="body">
      <transition name="fade">
        <div v-if="book" class="veil" @click.self="close">
          <div ref="dlg" class="dlg" role="dialog" aria-modal="true" :aria-label="book.title" tabindex="-1">
            <button type="button" class="x" aria-label="Close" @click="close">×</button>
            <div class="cov"><CoverArt :cover="book.cover" /></div>
            <div class="info">
              <small>{{ book.kind }}</small>
              <h2>{{ book.title }}</h2>
              <p>{{ book.text }}</p>
              <p v-if="book.tools.length" class="mw"><span class="lbl">Made with</span>
                <span class="chips"><span v-for="t in book.tools" :key="t" class="chip">{{ t }}</span></span></p>
              <p v-if="book.team" class="lbl">{{ book.team }}</p>
              <p v-if="book.repo || book.demo" class="links">
                <a v-if="book.repo" :href="book.repo" target="_blank" rel="noopener">Open repo on GitHub ↗</a>
                <a v-if="book.demo" :href="book.demo" target="_blank" rel="noopener">{{ book.demoLabel || (book.repo ? 'Live demo' : 'Visit site') }} ↗</a>
              </p>
              <p v-if="book.placeholder" class="ph">Placeholder: repositories will be added after review.</p>
            </div>
          </div>
        </div>
      </transition>
    </teleport>
  </PageShell>
</template>

<style scoped>

.chips{display:inline-flex;gap:6px;flex-wrap:wrap}
.links{display:flex;gap:10px;flex-wrap:wrap;margin-top:12px}.links a{padding:.5em 1.1em;border-radius:999px;background:var(--pink1);color:#fff;text-decoration:none;font-weight:500;font-size:.9rem}:root[data-theme=dark] .links a{color:#183C42}
.veil{position:fixed;inset:0;z-index:100;background:rgba(10,40,48,.55);backdrop-filter:blur(6px);display:grid;place-items:center;padding:14px}
.dlg{position:relative;width:min(720px,100%);max-height:90vh;overflow:auto;display:grid;grid-template-columns:230px 1fr;gap:24px;padding:26px;background:var(--surface);color:var(--text);border-radius:32px;border:1px solid var(--line);box-shadow:0 30px 80px rgba(0,30,40,.5);outline:none}
.x{position:absolute;right:14px;top:14px;width:42px;height:42px;border-radius:50%;border:1px solid var(--line);background:var(--pill);font-size:1.6rem;line-height:1;z-index:2}
.info small{letter-spacing:.1em;text-transform:uppercase;opacity:.7;font-size:.72rem}.info h2{font-size:clamp(1.7rem,4vw,2.4rem);margin:4px 0 10px;padding-right:40px}
.info p{margin:0 0 10px}.mw{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.lbl{font-size:.8rem;opacity:.7}.ph{font-size:.85rem;font-style:italic}
.fade-enter-active,.fade-leave-active{transition:opacity .25s}.fade-enter-from,.fade-leave-to{opacity:0}
@media (max-width:620px){.dlg{grid-template-columns:1fr}.cov{max-width:200px}}
</style>
