<script setup>
import { siLinkedin, siGithub, siInstagram } from 'simple-icons'
import { contacts, person } from '../data/content'
import lotus from '../assets/lotus-3.svg'

const base = import.meta.env.BASE_URL
// brand icons come from simple-icons; Email and Google Sites (no brand icon in the set) are small line icons
const socials = [
  { label: 'Email', href: `mailto:${contacts.email}`, line: '<rect x="3" y="5.5" width="18" height="13" rx="2.6"/><path d="m4 8 8 5.6L20 8"/>' },
  { label: 'LinkedIn', href: contacts.linkedin, path: siLinkedin.path },
  { label: 'GitHub', href: contacts.github, path: siGithub.path },
  { label: 'Instagram', href: contacts.instagram, path: siInstagram.path },
  { label: 'Google Sites', href: contacts.loop, line: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M4 9.5h16M9.5 9.5V20"/>' }
]
</script>
<template>
  <footer class="foot">
    <div class="sea" aria-hidden="true">
      <span class="sw s1"><img :src="`${base}img/swim-2.png`" alt="" draggable="false" /></span>
      <span class="sw s2 rev"><img :src="`${base}img/swim-6.png`" alt="" draggable="false" /></span>
      <span class="sw s3"><img :src="`${base}img/swim-4.png`" alt="" draggable="false" /></span>
    </div>
    <div class="panel">
      <div class="bed" aria-hidden="true">
        <i class="rip r1" /><i class="rip r2" /><i class="rip r3" />
        <img class="fs f1" :src="`${base}img/swim-3.png`" alt="" draggable="false" />
        <span class="fw w2"><img class="fs f2" :src="`${base}img/swim-8.png`" alt="" draggable="false" /></span>
      </div>
      <img class="lotus" :src="lotus" alt="" />
      <div class="center">
        <h2>{{ person.name }}</h2>
        <p class="tag">{{ person.program }}</p>
        <div class="cta">
          <a class="btn a" :href="`mailto:${contacts.email}`">Say hi <span aria-hidden="true">→</span></a>
          <router-link class="btn b" to="/code">See my work <span aria-hidden="true">→</span></router-link>
        </div>
        <ul class="social" aria-label="Find me online">
          <li v-for="s in socials" :key="s.label">
            <a :href="s.href" :target="s.label === 'Email' ? null : '_blank'" rel="noopener" :aria-label="s.label">
              <span class="ic">
                <svg v-if="s.path" viewBox="0 0 24 24" aria-hidden="true"><path :d="s.path" fill="currentColor" /></svg>
                <svg v-else viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" v-html="s.line" />
              </span>
              <small>{{ s.label }}</small>
            </a>
          </li>
        </ul>
      </div>
      <p class="small">© 2026 {{ person.name }}</p>
      <img class="garden" :src="`${base}img/lotus-border.png`" alt="" draggable="false" />
    </div>
  </footer>
</template>
<style scoped>
.foot{padding:110px 14px 18px;position:relative;z-index:2}
.sea{position:absolute;left:0;right:0;top:0;height:120px;overflow:hidden;pointer-events:none}
.sw{position:absolute;left:0;display:block;will-change:transform;animation:sea 38s linear infinite}
.sw img{display:block;width:100%;height:auto;filter:drop-shadow(0 8px 6px rgba(0,40,50,.25));animation:bobf 3.8s ease-in-out infinite alternate}
.s1{top:10px;width:92px}.s2{top:52px;width:70px;animation:sear 50s linear infinite -18s}.s3{top:26px;width:58px;animation-duration:62s;animation-delay:-40s}
.rev img{scale:-1 1}
@keyframes sea{from{transform:translateX(-160px)}to{transform:translateX(calc(100vw + 160px))}}
@keyframes sear{from{transform:translateX(calc(100vw + 160px))}to{transform:translateX(-160px)}}
.panel{position:relative;max-width:1100px;margin:0 auto;background:#183C42 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='400' viewBox='0 0 600 400' fill='none' stroke='%23F2E8DA' stroke-opacity='.07'%3E%3Cpath d='M-20 120C80 60 160 170 260 110S440 40 620 120'/%3E%3Cpath d='M-20 170C90 110 170 220 270 160S450 90 620 170'/%3E%3Cpath d='M-20 230C100 180 180 280 280 220S460 160 620 230'/%3E%3Cpath d='M-20 300C120 250 200 340 300 290S470 240 620 310'/%3E%3C/svg%3E");color:#F2E8DA;border-radius:44px;padding:110px clamp(20px,5vw,56px) 24px;box-shadow:0 20px 50px rgba(0,30,40,.35)}
.bed{position:absolute;inset:0;border-radius:inherit;overflow:hidden;pointer-events:none}
.bed::before{content:"";position:absolute;inset:auto 0 0 0;height:70%;background:radial-gradient(ellipse at 50% 100%,rgba(130,200,180,.34),rgba(130,200,180,.12) 45%,rgba(130,200,180,0) 72%)}
.rip{position:absolute;border-radius:50%;border:1.5px solid rgba(242,232,218,.16);animation:ripple 7s ease-out infinite}
.rip::before,.rip::after{content:"";position:absolute;inset:-22%;border-radius:50%;border:1.5px solid rgba(242,232,218,.1)}
.rip::after{inset:-48%;border-color:rgba(242,232,218,.06)}
.r1{width:150px;height:150px;left:6%;bottom:-40px}
.r2{width:110px;height:110px;right:9%;bottom:30px;animation-delay:-2.5s}
.r3{width:80px;height:80px;left:34%;top:54%;animation-delay:-4.5s;opacity:.7}
@keyframes ripple{0%{transform:scale(.55);opacity:0}25%{opacity:1}100%{transform:scale(1.25);opacity:0}}
.fs{position:absolute;height:auto;filter:drop-shadow(0 8px 6px rgba(0,0,0,.3));opacity:.9}
.f1{width:96px;bottom:4%;left:0;animation:cross 46s linear infinite,bobf 3.6s ease-in-out infinite alternate}
.fw{position:absolute;right:0;bottom:20%;width:70px;animation:crossl 62s linear infinite -20s}
.f2{position:static;width:100%;scale:-1 1;animation:bobf 4.4s ease-in-out infinite alternate}
@keyframes cross{from{transform:translateX(-140px)}to{transform:translateX(calc(1100px + 140px))}}
@keyframes crossl{from{transform:translateX(140px)}to{transform:translateX(calc(-1100px - 140px))}}
@keyframes bobf{from{translate:0 -5px;rotate:-3deg}to{translate:0 5px;rotate:3deg}}
.lotus{position:absolute;left:50%;top:-82px;width:170px;height:170px;margin-left:-85px;animation:spin 50s linear infinite;filter:drop-shadow(0 8px 12px rgba(0,20,30,.4))}
@keyframes spin{to{transform:rotate(360deg)}}
.center{position:relative;text-align:center}
h2{font-size:clamp(2.2rem,6vw,3.8rem);font-weight:600;line-height:1}
.tag{font-family:var(--serif);font-style:italic;font-size:1.3rem;margin:.4em 0 1.4em;opacity:.9}
.cta{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
.btn{display:inline-flex;gap:.6em;align-items:center;padding:.65em 1.3em;border-radius:999px;text-decoration:none;font-weight:500;font-size:.95rem;transition:transform .2s}
.btn:hover{transform:translateY(-2px)}
.a{background:#E9A9B9;color:#183C42}.b{background:#244C50;color:#F2E8DA;border:1px solid rgba(242,232,218,.25)}
.social{list-style:none;margin:34px 0 0;padding:0;display:flex;gap:clamp(14px,3.5vw,34px);justify-content:center;flex-wrap:wrap}
.social a{display:flex;flex-direction:column;align-items:center;gap:8px;text-decoration:none;color:#F2E8DA}
.ic{width:58px;height:58px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(150deg,#2f5d61,#1f4a4f);border:1px solid rgba(242,232,218,.3);box-shadow:inset 0 1px 0 rgba(255,255,255,.25),0 8px 18px rgba(0,20,30,.3);transition:transform .25s cubic-bezier(.3,1.4,.5,1),background .25s,color .25s,border-color .25s}
.ic svg{width:25px;height:25px}
.social small{font-size:.78rem;opacity:.8;letter-spacing:.03em}
.social a:hover .ic,.social a:focus-visible .ic{transform:translateY(-5px) scale(1.06);background:#E9A9B9;color:#183C42;border-color:transparent}
.small{position:relative;z-index:1;margin:34px 0 0;text-align:center;font-size:.78rem;opacity:.7}
.garden{position:relative;z-index:0;display:block;width:min(100%,860px);height:auto;margin:-6px auto -24px;filter:drop-shadow(0 -6px 18px rgba(0,0,0,.18));user-select:none;pointer-events:none}
@media (max-width:640px){.s3{display:none}.panel{border-radius:32px}.ic{width:52px;height:52px}.w2,.f1{display:none}}
@media (prefers-reduced-motion:reduce){.sw,.sw img{animation:none}.s1{left:10%}.s2{left:70%}.lotus,.rip,.fs{animation:none}.f1{left:12%}.fw{right:10%;animation:none}}
</style>
