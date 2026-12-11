<script setup>
import HeroTitle from '../components/HeroTitle.vue'
import ViewMasterHub from '../components/ViewMasterHub.vue'
import SiteFooter from '../components/SiteFooter.vue'
import LilyPad from '../components/LilyPad.vue'
import { person } from '../data/content'
import lotus1 from '../assets/lotus-1.svg'
</script>
<template>
  <main class="home">
    <section class="hero" aria-label="Introduction">
      <div class="deco" aria-hidden="true">
        <div class="p p1"><img :src="lotus1" alt="" class="l1" /></div>
        <div class="p p2"><LilyPad :notch="120" /></div>
        <div class="p p3"><LilyPad :notch="300" /></div>
        <div class="p p4"><img :src="lotus1" alt="" class="l1" /></div>
        <div class="p p5"><LilyPad :notch="250" /></div>
        <div class="p p6"><LilyPad :notch="80" /></div>
      </div>
      <HeroTitle />
      <p class="sub"><span>{{ person.program }}</span><span>{{ person.tagline }}</span></p>
    </section>
    <ViewMasterHub />
    <SiteFooter />
  </main>
</template>
<style scoped>
.home{position:relative}
.hero{position:relative;min-height:100svh;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:80px 12px 60px;overflow:hidden}
.sub{text-align:center;padding:0 12px;position:relative;z-index:2;margin:2.2vh 0 0;display:flex;flex-direction:column;align-items:center;gap:.3em;font-size:clamp(.9rem,1.5vw,1.1rem);color:var(--title)}
.sub span:first-child{font-family:var(--serif);font-style:italic;font-size:1.35em}
.sub span:last-child{letter-spacing:.04em;opacity:.85}
.deco{position:absolute;inset:0;pointer-events:none}
.l1{display:block;width:100%;height:auto;filter:drop-shadow(0 10px 10px rgba(0,50,60,.3))}
.p{position:absolute;animation:bob 9s ease-in-out infinite alternate}
.p1{width:clamp(130px,19vw,260px);left:-3%;top:6%;rotate:-18deg}
.p2{width:clamp(90px,12vw,170px);left:20%;bottom:6%;rotate:40deg;animation-delay:-3s}
.p3{width:clamp(110px,15vw,210px);right:-2%;top:10%;rotate:70deg;animation-delay:-5s}
.p4{width:clamp(120px,16vw,230px);right:6%;bottom:2%;rotate:12deg;animation-delay:-2s}
.p5{width:clamp(70px,9vw,130px);left:6%;bottom:30%;rotate:-60deg;animation-delay:-6s}
.p6{width:clamp(60px,8vw,110px);right:30%;top:3%;rotate:150deg;animation-delay:-4s}
@keyframes bob{from{transform:translate(0,0)}to{transform:translate(10px,-8px)}}
@media (prefers-reduced-motion:reduce){.p{animation:none}}
</style>
