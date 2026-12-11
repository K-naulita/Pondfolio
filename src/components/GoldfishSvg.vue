<script setup>
// Hand-drawn goldfish, modelled on the photo cut-outs (orange back, pale belly, flowing translucent fins).
// The parent drives --w1/--w2/--w3 (-1..1): a travelling wave that runs from the body down the tail.
defineProps({ hue: { type: Number, default: 0 } })
const id = Math.random().toString(36).slice(2, 7)
</script>
<template>
  <svg viewBox="0 0 240 120" aria-hidden="true" :style="{ filter: `hue-rotate(${hue}deg)` }">
    <defs>
      <linearGradient :id="'b' + id" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ef5f14" /><stop offset=".45" stop-color="#ff8f2e" /><stop offset=".8" stop-color="#ffc27a" /><stop offset="1" stop-color="#ffe3b8" />
      </linearGradient>
      <radialGradient :id="'h' + id" cx=".85" cy=".35" r=".6">
        <stop offset="0" stop-color="#ff3d12" stop-opacity=".75" /><stop offset="1" stop-color="#ff3d12" stop-opacity="0" />
      </radialGradient>
      <linearGradient :id="'f' + id" x1="1" y1="0" x2="0" y2="0">
        <stop offset="0" stop-color="#ff8a2a" stop-opacity=".95" /><stop offset=".6" stop-color="#ffab5c" stop-opacity=".6" /><stop offset="1" stop-color="#ffe0b5" stop-opacity=".28" />
      </linearGradient>
    </defs>

    <g transform="translate(32 4)">
      <g class="fin far">
        <path d="M150 74C134 80 120 94 118 106C138 102 152 92 160 78Z" :fill="`url(#f${id})`" stroke="#fff" stroke-opacity=".3" stroke-width=".8" />
      </g>

      <g class="t1">
        <path d="M80 60C68 38 44 20 12 12C24 34 26 50 22 60C26 70 24 88 12 108C44 100 68 82 80 60Z" :fill="`url(#f${id})`" stroke="#fff" stroke-opacity=".3" stroke-width=".8" />
        <path d="M76 60C60 50 40 38 20 24M76 60C58 60 40 60 24 60M76 60C60 70 40 82 20 96" stroke="#ff7a1c" stroke-width=".9" fill="none" opacity=".45" stroke-linecap="round" />
        <g class="t2">
          <path d="M48 60C38 44 18 32 -14 32C-6 48 -6 72 -14 88C18 88 38 76 48 60Z" :fill="`url(#f${id})`" opacity=".72" stroke="#fff" stroke-opacity=".25" stroke-width=".8" />
          <path d="M44 60C28 54 10 46 -8 38M44 60C28 66 10 74 -8 82" stroke="#ff7a1c" stroke-width=".8" fill="none" opacity=".35" stroke-linecap="round" />
          <g class="t3">
            <path d="M6 60C-2 50 -14 44 -30 46C-24 56 -24 66 -30 76C-14 76 -2 70 6 60Z" :fill="`url(#f${id})`" opacity=".5" />
          </g>
        </g>
      </g>

      <g class="bodyg">
        <path d="M72 60C82 44 112 24 160 30C190 36 206 54 198 68C190 84 150 96 112 90C88 86 76 72 72 60Z" :fill="`url(#b${id})`" />
        <path d="M148 32C178 36 204 54 196 72C192 82 180 90 166 94C182 78 184 52 148 32Z" :fill="`url(#h${id})`" />
        <g stroke="#e0701f" stroke-width=".9" fill="none" opacity=".28" stroke-linecap="round">
          <path d="M100 48q6 6 0 12M112 44q6 8 0 16M124 41q6 9 0 18M100 68q6 6 0 12M112 68q6 7 0 14M124 68q6 7 0 14M136 40q6 9 0 18" />
        </g>
        <path d="M162 38C172 54 170 72 162 86" stroke="#d9561a" stroke-width="2" fill="none" opacity=".35" stroke-linecap="round" />
        <ellipse cx="124" cy="44" rx="32" ry="7" fill="#fff" opacity=".24" transform="rotate(-7 124 44)" />
        <g class="fin dorsal">
          <path d="M100 38C102 16 128 0 154 8C150 20 144 32 140 40Z" :fill="`url(#f${id})`" stroke="#fff" stroke-opacity=".3" stroke-width=".8" />
          <path d="M110 34C114 20 130 9 148 10M122 36C126 24 138 15 150 14" stroke="#ff7a1c" stroke-width=".8" fill="none" opacity=".4" />
        </g>
        <g class="fin anal">
          <path d="M114 92C110 108 98 116 88 114C94 106 98 98 100 90Z" :fill="`url(#f${id})`" stroke="#fff" stroke-opacity=".3" stroke-width=".8" />
        </g>
        <g class="fin pect">
          <path d="M160 68C142 62 120 74 114 94C134 94 154 86 166 74Z" :fill="`url(#f${id})`" stroke="#fff" stroke-opacity=".3" stroke-width=".8" />
          <path d="M156 70C142 70 128 78 120 90M160 74C148 80 136 88 124 92" stroke="#ff7a1c" stroke-width=".7" fill="none" opacity=".4" />
        </g>
        <circle cx="180" cy="52" r="7" fill="#ffd488" opacity=".9" /><circle cx="180.5" cy="52" r="5" fill="#1d130c" /><circle cx="182.2" cy="50.2" r="1.5" fill="#fff" />
      </g>
    </g>
  </svg>
</template>
<style scoped>
svg{display:block;width:100%;height:auto;overflow:visible}
g{transform-box:fill-box}
.t1{transform-origin:100% 50%;transform:rotate(calc(var(--w1, 0) * 8deg))}
.t2{transform-origin:100% 50%;transform:rotate(calc(var(--w2, 0) * 11deg))}
.t3{transform-origin:100% 50%;transform:rotate(calc(var(--w3, 0) * 14deg))}
.bodyg{transform-origin:90% 55%;transform:rotate(calc(var(--w1, 0) * -2.5deg))}
.dorsal{transform-origin:20% 100%;transform:rotate(calc(var(--w2, 0) * 4deg))}
.anal{transform-origin:70% 0%;transform:rotate(calc(var(--w3, 0) * 6deg))}
.pect{transform-origin:100% 40%;transform:rotate(calc(var(--w2, 0) * -9deg))}
.far{transform-origin:100% 0%;transform:rotate(calc(var(--w3, 0) * 7deg))}
</style>
