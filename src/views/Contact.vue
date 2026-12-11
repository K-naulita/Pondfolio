<script setup>
import { ref, computed } from 'vue'
import PageShell from '../components/PageShell.vue'
import { contacts } from '../data/content'
const name = ref(''), msg = ref('')
const href = computed(() => `mailto:${contacts.email}?subject=${encodeURIComponent('Hi from ' + (name.value || 'a visitor'))}&body=${encodeURIComponent(msg.value)}`)
const links = [['Email', 'mailto:' + contacts.email, contacts.email], ['LinkedIn', contacts.linkedin, 'kartikanana'], ['GitHub', contacts.github, 'K-naulita'], ['Instagram', contacts.instagram, '@k.naulita'], ['Google Sites', contacts.loop, 'its.id/m/loopnaulita']]
</script>
<template>
  <PageShell title="Say Hi" :n="6" intro="Write a note, seal the bottle, and it opens in your email app.">
    <div class="grid">
      <form class="bottle" @submit.prevent>
        <svg class="glass" viewBox="0 0 80 200" aria-hidden="true"><path d="M30 6h20v24c0 10 20 20 20 50v104c0 8-6 12-14 12H24c-8 0-14-4-14-12V80c0-30 20-40 20-50Z" fill="rgba(255,255,255,.25)" stroke="currentColor" stroke-width="3" /><rect x="29" y="2" width="22" height="12" rx="4" fill="#c79a62" /></svg>
        <div class="fields">
          <label>Your name<input v-model="name" autocomplete="name" placeholder="optional" /></label>
          <label>Message<textarea v-model="msg" rows="6" placeholder="Write something kind…" /></label>
          <a class="send" :href="href">Seal the bottle &amp; open email →</a>
        </div>
      </form>
      <ul class="links">
        <li v-for="l in links" :key="l[0]"><span>{{ l[0] }}</span><a :href="l[1]" :target="l[0] === 'Email' ? null : '_blank'" rel="noopener">{{ l[2] }}</a></li>
      </ul>
    </div>
  </PageShell>
</template>
<style scoped>
.grid{display:grid;grid-template-columns:1.4fr 1fr;gap:26px}
.bottle{display:flex;gap:18px;align-items:flex-start;animation:float 6s ease-in-out infinite alternate}
@keyframes float{from{transform:translateY(0) rotate(-.6deg)}to{transform:translateY(-6px) rotate(.6deg)}}
.glass{width:64px;flex:none;color:var(--teal)}
.fields{flex:1;display:flex;flex-direction:column;gap:12px}
label{display:flex;flex-direction:column;gap:4px;font-size:.85rem}
input,textarea{font:inherit;padding:.7em .9em;border-radius:16px;border:1px solid var(--line);background:var(--pill);color:var(--text)}
.send{align-self:flex-start;padding:.7em 1.3em;border-radius:999px;background:var(--pink1);color:#fff;text-decoration:none;font-weight:500}
:root[data-theme=dark] .send{color:#183C42}
.links{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:10px}
.links li{background:var(--pill);border:1px solid var(--line);border-radius:20px;padding:12px 16px;display:flex;flex-direction:column;word-break:break-all}
.links span{font-size:.75rem;letter-spacing:.1em;text-transform:uppercase;opacity:.7}
@media (max-width:760px){.grid{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){.bottle{animation:none}}
</style>
