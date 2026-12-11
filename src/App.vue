<script setup>
import PondBackground from './components/PondBackground.vue'
import ThemeToggle from './components/ThemeToggle.vue'
</script>
<template>
  <PondBackground />
  <ThemeToggle />
  <router-view v-slot="{ Component }">
    <transition name="pg" mode="out-in"><component :is="Component" /></transition>
  </router-view>
</template>
<style>
.pg-enter-active,.pg-leave-active{transition:opacity .35s ease}
.pg-enter-from,.pg-leave-to{opacity:0}
</style>
