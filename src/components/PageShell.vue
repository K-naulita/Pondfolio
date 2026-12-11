<script setup>
defineProps({ title: String, intro: String, n: Number })
</script>
<template>
  <main class="shell">
    <div class="deco" aria-hidden="true"><slot name="deco" /></div>
    <router-link class="back" :to="{ path: '/', hash: '#hub' }"><span aria-hidden="true">←</span> back to the pond</router-link>
    <header>
      <p v-if="n" class="num">{{ n }}</p>
      <h1>{{ title }}</h1>
      <p v-if="intro" class="intro">{{ intro }}</p>
    </header>
    <div class="body"><slot /></div>
    <footer class="end"><router-link :to="{ path: '/', hash: '#hub' }">← back to the reel</router-link></footer>
  </main>
</template>
<style scoped>
.shell{max-width:980px;margin:0 auto;padding:78px 18px 60px;position:relative}
.deco{position:absolute;right:-70px;top:70px;width:clamp(150px,19vw,250px);pointer-events:none;z-index:0;opacity:.95;filter:drop-shadow(0 12px 14px rgba(0,50,60,.25))}
.deco :deep(img){width:100%;display:block}
@media (max-width:1100px){.deco{display:none}}
.back{display:inline-flex;gap:.5em;padding:.45em 1em;border-radius:999px;background:var(--pill);border:1px solid var(--line);text-decoration:none;font-size:.9rem;backdrop-filter:blur(8px)}
.back:hover{background:var(--surface)}
header{margin:34px 0 28px}
.num{display:inline-grid;place-items:center;width:46px;height:46px;border-radius:50%;background:var(--surface);font:500 1.5rem var(--serif);margin:0 0 10px;border:1px solid var(--line)}
h1{font-size:clamp(2.6rem,8vw,5rem);font-style:italic;color:var(--title)}
.intro{font-size:1.15rem;max-width:36em;margin:.6em 0 0}
.body{background:var(--surface);border:1px solid var(--line);border-radius:32px;padding:clamp(18px,4vw,40px);box-shadow:0 14px 40px rgba(0,50,60,.14)}
.end{margin-top:26px;text-align:center}
.end a{display:inline-block;padding:.5em 1.2em;border-radius:999px;background:var(--pill);border:1px solid var(--line);text-decoration:none}
</style>
