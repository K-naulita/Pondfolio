<script setup>
import { siC, siCplusplus, siPython, siGo, siHtml5, siCss3, siMysql, siGnubash, siFigma, siCanva, siGoogledocs, siGooglesheets, siGoogleslides, siGithub } from 'simple-icons'
const si = { siC, siCplusplus, siPython, siGo, siHtml5, siCss3, siMysql, siGnubash, siFigma, siCanva, siGoogledocs, siGooglesheets, siGoogleslides, siGithub }
import PageShell from '../components/PageShell.vue'
import { toolkit } from '../data/content'
const tools = toolkit.tools.map(t => ({ ...t, path: t.icon && si[t.icon] ? si[t.icon].path : null, color: t.icon && si[t.icon] ? '#' + si[t.icon].hex : t.color }))
</script>
<template>
  <PageShell title="Toolkit" :n="7" intro="Tools I work with, and the areas I like to work in.">
    <h2>Tools</h2>
    <ul class="tools">
      <li v-for="t in tools" :key="t.name">
        <span class="ic" :style="{ '--c': t.color }">
          <svg v-if="t.path" viewBox="0 0 24 24" aria-hidden="true"><path :d="t.path" /></svg>
          <b v-else>{{ t.letter }}</b>
        </span>{{ t.name }}
      </li>
    </ul>
    <h2>Areas</h2>
    <p class="chips"><span v-for="a in toolkit.areas" :key="a" class="chip">{{ a }}</span></p>
  </PageShell>
</template>
<style scoped>
h2{font-size:1.8rem;margin:0 0 12px}h2:not(:first-child){margin-top:30px}
.tools{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px}
.tools li{display:flex;align-items:center;gap:10px;padding:10px 14px;border-radius:18px;background:var(--pill);border:1px solid var(--line);font-size:.95rem}
.ic{width:34px;height:34px;border-radius:10px;display:grid;place-items:center;background:#fff;flex:none;box-shadow:0 2px 6px rgba(0,0,0,.12)}
.ic svg{width:20px;height:20px;fill:var(--c)}.ic b{color:var(--c);font:600 1.1rem var(--sans)}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin:0}
</style>
