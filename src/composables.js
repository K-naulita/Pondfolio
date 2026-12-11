import { ref, watchEffect } from 'vue'
const KEY = 'pond-theme'
function initial() {
  try { const s = localStorage.getItem(KEY); if (s === 'light' || s === 'dark') return s } catch (e) {}
  return window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}
export const theme = ref(initial())
watchEffect(() => {
  document.documentElement.dataset.theme = theme.value
})
export function toggleTheme() {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
  try { localStorage.setItem(KEY, theme.value) } catch (e) {}
}
export const reduceMotion = typeof window !== 'undefined' && window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)').matches : false
