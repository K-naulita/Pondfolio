<script setup>
// Builder-designed book covers. Each `type` is a different layout; some are typography only.
// Nothing here is a photo or a copied design.
defineProps({ cover: { type: Object, required: true } })
const id = Math.random().toString(36).slice(2, 7)
</script>

<template>
  <div class="cv" :class="'t-' + cover.type" :style="{ '--fg': cover.fg, '--ac': cover.accent, background: `linear-gradient(155deg, ${cover.bg[0]}, ${cover.bg[1]})` }">
    <svg v-if="cover.type === 'roof'" class="art" viewBox="0 0 200 120" aria-hidden="true">
      <path d="M20 96 100 30l80 66" fill="none" stroke="var(--ac)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M44 96V70M156 96V70" stroke="var(--fg)" stroke-opacity=".55" stroke-width="4" stroke-linecap="round" />
      <path d="M70 96h60" stroke="var(--fg)" stroke-width="4" stroke-linecap="round" />
      <path d="M100 96V68" stroke="var(--ac)" stroke-width="4" stroke-linecap="round" />
    </svg>
    <svg v-else-if="cover.type === 'nodes'" class="art" viewBox="0 0 200 120" aria-hidden="true">
      <g fill="none" stroke="var(--fg)" stroke-opacity=".5" stroke-width="2"><path d="M30 30 100 60 170 24M100 60 60 100M100 60 150 98M30 30 60 100" /></g>
      <g fill="var(--ac)"><circle cx="30" cy="30" r="8" /><circle cx="170" cy="24" r="8" /><circle cx="60" cy="100" r="8" /><circle cx="150" cy="98" r="8" /></g>
      <circle cx="100" cy="60" r="12" fill="var(--fg)" />
    </svg>
    <svg v-else-if="cover.type === 'circles'" class="art" viewBox="0 0 200 120" aria-hidden="true">
      <circle cx="78" cy="60" r="44" fill="var(--ac)" opacity=".9" /><circle cx="122" cy="60" r="44" fill="var(--fg)" opacity=".16" />
      <circle cx="100" cy="60" r="12" fill="#fffaf0" />
    </svg>
    <svg v-else-if="cover.type === 'grid'" class="art" viewBox="0 0 200 120" aria-hidden="true">
      <g fill="none" stroke="var(--fg)" stroke-opacity=".35" stroke-width="1.5"><path v-for="x in 9" :key="'x' + x" :d="`M${x * 20} 0V120`" /><path v-for="y in 5" :key="'y' + y" :d="`M0 ${y * 20}H200`" /></g>
      <text x="14" y="86" font-size="64" font-weight="600" fill="var(--fg)" font-family="Cormorant Garamond,Georgia,serif">C</text>
      <text x="92" y="86" font-size="64" font-style="italic" fill="var(--ac)" font-family="Cormorant Garamond,Georgia,serif">Go</text>
    </svg>
    <svg v-else-if="cover.type === 'circuit'" class="art" viewBox="0 0 200 120" aria-hidden="true">
      <g fill="none" stroke="var(--fg)" stroke-opacity=".6" stroke-width="3" stroke-linecap="round"><path d="M10 30H70L90 50H150M10 60H50L70 80H190M10 90H110L130 70H190M150 50V20H190" /></g>
      <g fill="var(--ac)"><circle cx="150" cy="50" r="6" /><circle cx="190" cy="20" r="5" /><circle cx="190" cy="80" r="5" /></g>
      <rect x="86" y="56" width="26" height="20" rx="4" fill="var(--fg)" />
    </svg>
    <div v-else-if="cover.type === 'type'" class="bar" aria-hidden="true" />
    <div v-else-if="cover.type === 'blank'" class="dash" aria-hidden="true" />
    <div class="txt">
      <b>{{ cover.title }}</b>
      <small>{{ cover.sub }}</small>
    </div>
  </div>
</template>

<style scoped>
.cv{container-type:inline-size;position:relative;width:100%;aspect-ratio:3/4;border-radius:22px;overflow:hidden;color:var(--fg);display:flex;flex-direction:column;justify-content:flex-end;padding:12% 11%;box-shadow:inset 0 0 0 1px rgba(255,255,255,.18),0 12px 24px rgba(0,40,50,.28)}
.cv::after{content:"";position:absolute;left:5%;top:0;bottom:0;width:2px;background:rgba(255,255,255,.28);box-shadow:3px 0 0 rgba(0,0,0,.08)}
.art{position:absolute;left:8%;right:8%;top:10%;width:84%;height:auto}
.txt{position:relative;z-index:1;display:flex;flex-direction:column;gap:.35em}
.txt b{font:600 italic clamp(1.1rem,6.2cqw,1.7rem)/1 var(--serif)}
.txt small{font:400 .72rem/1.3 var(--sans);opacity:.8}
.t-type{background-image:none}
.t-type .txt b{font:600 clamp(2.8rem,22cqw,4.4rem)/.9 var(--serif);font-style:normal;letter-spacing:.02em}
.bar{position:absolute;left:11%;right:11%;top:12%;height:34%;border-radius:999px 999px 14px 14px;background:var(--ac)}
.t-blank{border:2px dashed currentColor;box-shadow:none}.dash{position:absolute;inset:12% 11% 34%;border-radius:16px;border:2px dashed var(--ac);opacity:.6}
</style>
