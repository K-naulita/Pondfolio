<script setup>
import PageShell from '../components/PageShell.vue'
import { about, person, contacts, toolkit } from '../data/content'
import lotus4 from '../assets/lotus-4.svg'
const base = import.meta.env.BASE_URL
const photo = about.portrait.card || about.portrait.src
const names = n => toolkit.tools.filter(t => n.includes(t.name)).map(t => t.name)
const software = [
  { k: 'Programming and data', items: names(['C', 'C++', 'Python', 'Go', 'HTML', 'CSS', 'MySQL / SQL', 'Bash', 'GitHub']) },
  { k: 'Design', items: names(['Figma', 'Canva']) },
  { k: 'Office and docs', items: names(['Word', 'Excel', 'PowerPoint', 'Google Docs', 'Google Sheets', 'Google Slides']) }
]
const links = [
  { k: 'Email', v: contacts.email, href: `mailto:${contacts.email}` },
  { k: 'LinkedIn', v: 'in/kartikanana', href: contacts.linkedin },
  { k: 'GitHub', v: 'K-naulita', href: contacts.github },
  { k: 'Instagram', v: '@k.naulita', href: contacts.instagram }
]
</script>
<template>
  <PageShell title="About Me" :n="1" :intro="`Informatics Engineering student at ${person.school}, focused on UI/UX design, web development and computer networks.`">
    <template #deco><img :src="lotus4" alt="" /></template>
    <div class="grid">
      <div class="side">
      <figure class="lan">
        <div class="swing">
          <svg class="strap" viewBox="0 0 120 170" aria-hidden="true">
            <defs>
              <linearGradient id="ab-strap" x1="0" x2="1"><stop offset="0" stop-color="var(--lan-a)" /><stop offset=".5" stop-color="var(--lan-b)" /><stop offset="1" stop-color="var(--lan-a)" /></linearGradient>
              <linearGradient id="ab-metal" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#f4f1ea" /><stop offset=".5" stop-color="#b9bfc2" /><stop offset="1" stop-color="#e9ecec" /></linearGradient>
            </defs>
            <rect x="40" y="-4" width="40" height="104" fill="url(#ab-strap)" />
            <line x1="45" y1="-4" x2="45" y2="100" stroke="#fff" stroke-opacity=".5" stroke-width="1" stroke-dasharray="4 3" />
            <line x1="75" y1="-4" x2="75" y2="100" stroke="#fff" stroke-opacity=".5" stroke-width="1" stroke-dasharray="4 3" />
            <text transform="translate(64 6) rotate(90)" class="st">KARTIKA · PONDFOLIO · ITS ·</text>
            <path d="M40 100h40v10a20 8 0 0 1-40 0z" fill="url(#ab-strap)" />
            <rect x="40" y="96" width="40" height="8" fill="#000" opacity=".16" />
            <rect x="49" y="106" width="22" height="9" rx="3" fill="url(#ab-metal)" stroke="#8d9496" stroke-width=".8" />
            <circle cx="60" cy="126" r="11" fill="none" stroke="url(#ab-metal)" stroke-width="4" />
            <path d="M52 134q-2 18 8 26q10-8 8-26" fill="url(#ab-metal)" stroke="#8d9496" stroke-width=".9" />
            <path d="M55 138v14M65 138v14" stroke="#8d9496" stroke-width="1" opacity=".6" />
            <circle cx="60" cy="152" r="3.2" fill="var(--lan-hole)" />
          </svg>
          <div class="card">
            <span class="slot" aria-hidden="true" />
            <img class="its" :src="`${base}img/its-logo.png`" alt="Logo of Institut Teknologi Sepuluh Nopember" />
            <div class="pic">
              <img v-if="about.portrait.src" :src="`${base}${photo}`" :alt="about.portrait.alt" loading="lazy" />
              <div v-else class="ph"><span>Portrait<br /><small>Photo coming soon</small></span></div>
            </div>
            <figcaption>
              <b>{{ person.name }}</b>
              <span>{{ person.program }} · ITS</span>
              <small>{{ about.dates }}</small>
              <i class="bar" aria-hidden="true" />
            </figcaption>
          </div>
        </div>
      </figure>
      <div class="mini" aria-hidden="true">
        <svg class="fount" viewBox="0 0 300 250">
          <defs>
            <linearGradient id="ab-stone" x1="0" x2="1"><stop offset="0" stop-color="#e4d9c6" /><stop offset=".55" stop-color="#bfb3a1" /><stop offset="1" stop-color="#9d9282" /></linearGradient>
            <linearGradient id="ab-stone2" x1="0" x2="1"><stop offset="0" stop-color="#efe6d4" /><stop offset="1" stop-color="#b6aa98" /></linearGradient>
            <linearGradient id="ab-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe8f7" /><stop offset="1" stop-color="#5fb4de" /></linearGradient>
          </defs>
          <!-- stem and bowls, back to front -->
          <path d="M132 190c4-18 4-30 0-44h36c-4 14-4 26 0 44z" fill="url(#ab-stone)" />
          <path d="M141 146c2-14 2-26 0-38h18c-2 12-2 24 0 38z" fill="url(#ab-stone)" />
          <path d="M18 196c0 26 58 42 132 42s132-16 132-42c0-8-4-14-12-18H30c-8 4-12 10-12 18z" fill="url(#ab-stone)" />
          <ellipse cx="150" cy="180" rx="132" ry="34" fill="url(#ab-stone2)" />
          <ellipse cx="150" cy="182" rx="116" ry="27" fill="url(#ab-water)" />
          <path d="M70 148c0 14 36 24 80 24s80-10 80-24c0-4-3-8-8-10H78c-5 2-8 6-8 10z" fill="url(#ab-stone)" />
          <ellipse cx="150" cy="140" rx="80" ry="19" fill="url(#ab-stone2)" />
          <ellipse cx="150" cy="142" rx="68" ry="14" fill="url(#ab-water)" />
          <path d="M112 112c0 8 18 14 38 14s38-6 38-14c0-3-2-5-5-6h-66c-3 1-5 3-5 6z" fill="url(#ab-stone)" />
          <ellipse cx="150" cy="106" rx="39" ry="10" fill="url(#ab-stone2)" />
          <ellipse cx="150" cy="107" rx="31" ry="6.5" fill="url(#ab-water)" />
          <!-- water jets -->
          <g fill="none" stroke-linecap="round">
            <g class="jet">
              <path id="ab-j1" d="M138 104C118 14 44 20 60 138" stroke="#8fd0f0" stroke-width="9" stroke-opacity=".85" />
              <path d="M162 104C182 14 256 20 240 138" stroke="#8fd0f0" stroke-width="9" stroke-opacity=".85" />
              <path d="M146 104C134 50 98 56 98 136" stroke="#a9defa" stroke-width="7" stroke-opacity=".85" />
              <path d="M154 104C166 50 202 56 202 136" stroke="#a9defa" stroke-width="7" stroke-opacity=".85" />
              <path d="M150 104C150 70 150 62 150 52" stroke="#c9ecfb" stroke-width="7" stroke-opacity=".9" />
            </g>
            <g class="flow" stroke="#fff" stroke-width="2.6" stroke-opacity=".8" stroke-dasharray="7 15">
              <path d="M138 104C118 14 44 20 60 138" /><path d="M162 104C182 14 256 20 240 138" />
              <path d="M146 104C134 50 98 56 98 136" /><path d="M154 104C166 50 202 56 202 136" />
              <path d="M150 104C150 70 150 62 150 52" />
            </g>
          </g>
          <!-- ripples and splashes -->
          <g fill="none" stroke="#fff" stroke-width="1.6">
            <ellipse class="rp r1" cx="60" cy="142" rx="14" ry="4" /><ellipse class="rp r2" cx="240" cy="142" rx="14" ry="4" />
            <ellipse class="rp r3" cx="98" cy="140" rx="12" ry="3.4" /><ellipse class="rp r4" cx="202" cy="140" rx="12" ry="3.4" />
            <ellipse class="rp r5" cx="70" cy="188" rx="22" ry="6" /><ellipse class="rp r6" cx="232" cy="188" rx="22" ry="6" />
          </g>
          <g fill="#e6f6ff"><circle class="dr d1" cx="150" cy="50" r="2.6" /><circle class="dr d2" cx="146" cy="52" r="2" /><circle class="dr d3" cx="154" cy="52" r="2.2" /></g>
        </svg>
      </div>
      </div>

      <div class="info">
        <section class="panel edu">
          <h2>Education</h2>
          <div class="row">
            <div><b>Informatics Engineering</b><span>{{ person.school }}</span><small>{{ about.dates }}</small></div>
            <div class="gpa"><em>GPA</em><strong>{{ about.gpa }}</strong></div>
          </div>
        </section>
        <div class="two">
          <div class="col">
            <section class="panel">
              <h2>Interests</h2>
              <p class="chips"><span v-for="i in about.interests" :key="i" class="chip">{{ i }}</span></p>
            </section>
            <section class="panel">
              <h2>Strengths</h2>
              <p class="chips"><span v-for="s in about.strengths" :key="s" class="chip">{{ s }}</span></p>
            </section>
          </div>
          <section class="panel">
            <h2>Software skills</h2>
            <div v-for="g in software" :key="g.k" class="grp">
              <small>{{ g.k }}</small>
              <p class="chips"><span v-for="t in g.items" :key="t" class="chip">{{ t }}</span></p>
            </div>
          </section>
        </div>
        <section class="panel contact">
          <h2>Contact</h2>
          <ul>
            <li v-for="l in links" :key="l.k"><span>{{ l.k }}</span><a :href="l.href" :target="l.k === 'Email' ? null : '_blank'" rel="noopener">{{ l.v }}</a></li>
          </ul>
        </section>
      </div>
    </div>
  </PageShell>
</template>
<style scoped>
.grid{--lan-a:#c9567c;--lan-b:#e48aa6;--lan-hole:#5b6366;--card-a:#5b9690;--card-b:#356b67;display:grid;grid-template-columns:minmax(220px,290px) 1fr;gap:clamp(22px,4vw,40px);align-items:start}
:root[data-theme=dark] .grid{--lan-a:#b8446c;--lan-b:#e07a9c;--card-a:#2f6f74;--card-b:#173f47}
figure{margin:0}
.lan{margin-top:-30px;padding-top:0}
.swing{transform-origin:50% 0;animation:sway 7s ease-in-out infinite;will-change:transform}
.lan:hover .swing{animation-duration:3.6s}
@keyframes sway{0%,100%{transform:rotate(-1.6deg)}50%{transform:rotate(1.6deg)}}
.strap{display:block;width:96px;margin:0 auto;position:relative;z-index:2;overflow:visible;margin-bottom:-24px;filter:drop-shadow(0 4px 4px rgba(0,40,50,.25))}
.st{font:600 6.4px var(--sans);letter-spacing:.2em;fill:#fff;fill-opacity:.85}
.card{position:relative;padding:26px 16px 18px;border-radius:24px;background:linear-gradient(160deg,var(--card-a),var(--card-b));border:3px solid #F6EBD8;box-shadow:0 18px 30px rgba(0,50,60,.28),inset 0 0 0 1px rgba(255,255,255,.18);color:#F6EBD8;text-align:center}
.slot{position:absolute;left:50%;top:10px;width:42px;height:9px;margin-left:-21px;border-radius:6px;background:rgba(0,0,0,.35);box-shadow:inset 0 1px 2px rgba(0,0,0,.5)}
.pic{margin-top:14px;aspect-ratio:4/5;border-radius:16px;overflow:hidden;border:3px solid #F6EBD8;background:#dfe6e4;box-shadow:6px 7px 0 rgba(233,169,185,.55)}
.pic img{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 30%}
.ph{height:100%;display:grid;place-items:center;font:1.4rem var(--serif);color:var(--text);text-align:center}.ph small{font:.72rem var(--sans);opacity:.7}
figcaption{display:flex;flex-direction:column;gap:2px;margin-top:16px}
figcaption b{font:italic 600 1.55rem/1.1 var(--serif)}
figcaption span{font-size:.82rem;letter-spacing:.04em}
figcaption small{font-size:.72rem;opacity:.75}
.bar{display:block;height:20px;margin:12px 10% 0;opacity:.6;background:repeating-linear-gradient(90deg,#F6EBD8 0 2px,transparent 2px 4px,#F6EBD8 4px 5px,transparent 5px 9px,#F6EBD8 9px 12px,transparent 12px 14px)}
.its{position:absolute;right:-16px;top:-20px;width:64px;height:64px;padding:4px;z-index:3;border-radius:50%;background:#F6EBD8;box-shadow:0 4px 10px rgba(0,30,40,.35)}
.side{display:flex;flex-direction:column;gap:22px;align-self:stretch;min-width:0}
.mini{position:relative;flex:1;min-height:210px;border-radius:28px;overflow:hidden;background:radial-gradient(circle at 50% 50%,var(--card-a),var(--card-b));border:1px solid rgba(246,235,216,.6);box-shadow:0 10px 22px rgba(0,50,60,.18)}
.fount{position:absolute;left:50%;top:50%;width:min(86%,270px);height:auto;transform:translate(-50%,-48%);filter:drop-shadow(0 10px 12px rgba(0,20,30,.3))}
.flow{animation:flow 1.1s linear infinite}
@keyframes flow{to{stroke-dashoffset:-44}}
.jet{animation:pulse 3.6s ease-in-out infinite alternate;transform-origin:150px 104px}
@keyframes pulse{from{opacity:.82}to{opacity:1}}
.rp{transform-box:fill-box;transform-origin:center;opacity:0;animation:rpl 2.2s ease-out infinite}
.r2{animation-delay:-.4s}.r3{animation-delay:-.9s}.r4{animation-delay:-1.3s}.r5{animation-delay:-1.7s}.r6{animation-delay:-.2s}
@keyframes rpl{0%{transform:scale(.4);opacity:0}30%{opacity:.9}100%{transform:scale(1.35);opacity:0}}
.dr{animation:drop 1.8s ease-out infinite}.d2{animation-delay:-.6s}.d3{animation-delay:-1.2s}
@keyframes drop{0%{transform:translate(0,0);opacity:0}15%{opacity:1}100%{transform:translate(var(--dx,14px),-26px);opacity:0}}
.d2{--dx:-14px}.d3{--dx:3px}
.info{display:grid;gap:16px;min-width:0}
.panel{background:var(--pill);border:1px solid var(--line);border-radius:24px;padding:16px 20px}
.panel h2{font-size:1.6rem;margin:0 0 8px;font-style:italic}
.two{display:grid;grid-template-columns:1fr 1fr;gap:16px;align-items:stretch}.col{display:grid;grid-template-rows:auto 1fr;gap:16px;min-width:0}
.grp+.grp{margin-top:10px}.grp small{display:block;margin-bottom:5px;font-size:.7rem;letter-spacing:.1em;text-transform:uppercase;opacity:.7}
.row{display:flex;gap:16px;justify-content:space-between;align-items:center;flex-wrap:wrap}
.row div:first-child{display:flex;flex-direction:column}.row b{font-size:1.1rem}.row span{font-size:.95rem}.row small{opacity:.7;margin-top:2px}
.gpa{display:flex;flex-direction:column;align-items:flex-end}.gpa em{font-style:normal;font-size:.72rem;letter-spacing:.1em;text-transform:uppercase;opacity:.7}.gpa strong{font:600 2.4rem/1 var(--serif);color:var(--pink1)}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin:0}
.contact{background:linear-gradient(160deg,var(--card-a),var(--card-b));border-color:rgba(246,235,216,.6);color:#F6EBD8;border-radius:28px;box-shadow:0 10px 22px rgba(0,50,60,.18)}
.contact ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px 18px}
.contact li:first-child{grid-column:1/-1}.contact li{display:flex;flex-direction:column;min-width:0}.contact li span{font-size:.7rem;letter-spacing:.1em;text-transform:uppercase;opacity:.7}
.contact a{color:inherit;overflow-wrap:anywhere;text-decoration-color:rgba(246,235,216,.5)}.contact a:hover{color:#F8C9D6}
@media (max-width:760px){.grid{grid-template-columns:1fr}.side{width:min(290px,100%);margin:-20px auto 0}.lan{margin-top:0}.mini{min-height:190px}.two,.contact ul{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){.swing,.flow,.jet,.rp,.dr{animation:none}}
</style>
