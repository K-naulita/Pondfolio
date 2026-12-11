<script setup>
import { theme, toggleTheme } from '../composables'
</script>
<template>
  <button class="tt" type="button" @click="toggleTheme" :aria-label="theme === 'dark' ? 'Switch to daylight pond' : 'Switch to moonlit pond'" :aria-pressed="theme === 'dark'">
    <svg v-if="theme === 'dark'" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="4.2" fill="currentColor"/><g stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3 7 7M17 17l1.7 1.7M5.3 18.7 7 17M17 7l1.7-1.7"/></g></svg>
    <svg v-else viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" fill="currentColor"/></svg>
    <span>{{ theme === 'dark' ? 'Daylight' : 'Moonlit' }}</span>
  </button>
</template>
<style scoped>
.tt{position:fixed;top:max(14px,env(safe-area-inset-top));right:14px;z-index:50;display:flex;align-items:center;gap:.5em;padding:.5em .95em;border-radius:999px;border:1px solid var(--line);background:var(--pill);backdrop-filter:blur(8px);font-size:.85rem}
.tt:hover{background:var(--surface)}
</style>
