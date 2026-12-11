# Builder-drawn lotus SVGs (petal by petal), modeled on ASSET LOTUS (1), (2), (4). No photo is embedded or traced.
import math, sys
OUT = sys.argv[1] if len(sys.argv) > 1 else '.'

def petal(cx, cy, ang, L, W, fill, rim='#e0728f', rimw=1.2, mid=True, op=1, rd=False):
    d = f"M0 0C{-.62*W:.1f} {-.18*L:.1f} {-.58*W:.1f} {-.72*L:.1f} 0 {-L:.1f}C{.58*W:.1f} {-.72*L:.1f} {.62*W:.1f} {-.18*L:.1f} 0 0Z"
    if rd: d = f"M0 0C{-.75*W:.1f} {-.05*L:.1f} {-.78*W:.1f} {-.98*L:.1f} 0 {-L:.1f}C{.78*W:.1f} {-.98*L:.1f} {.75*W:.1f} {-.05*L:.1f} 0 0Z"
    m = f'<path d="M0 {-.1*L:.1f}V{-.78*L:.1f}" stroke="#fff" stroke-opacity=".35" stroke-width="1.4" fill="none"/>' if mid else ''
    return f'<g transform="translate({cx} {cy}) rotate({ang})" opacity="{op}"><path d="{d}" fill="url(#{fill})" stroke="{rim}" stroke-width="{rimw}" stroke-linejoin="round"/>{m}</g>'

def defs():
    g = lambda i, a, b, c=None: f'<linearGradient id="{i}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="{a}"/>' + (f'<stop offset=".5" stop-color="{c}"/>' if c else '') + f'<stop offset="1" stop-color="{b}"/></linearGradient>'
    return ('<defs>' + g('pA', '#fde9ef', '#e9809f', '#f5b7c9') + g('pB', '#fff4f7', '#f2a2ba', '#f9cfdb') + g('pC', '#fbe6b0', '#ee7c9c', '#f6b0b3') + g('pD', '#ffe9ef', '#d8548a', '#f09bb8')
        + '<radialGradient id="pad1" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#3f7a35"/><stop offset=".7" stop-color="#2c5f2b"/><stop offset="1" stop-color="#1f4a22"/></radialGradient>'
        + '<radialGradient id="leaf2" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#4b6b42"/><stop offset=".65" stop-color="#718f58"/><stop offset="1" stop-color="#a3b27c"/></radialGradient>'
        + '<radialGradient id="leaf4" cx=".5" cy=".45" r=".65"><stop offset="0" stop-color="#4f9442"/><stop offset="1" stop-color="#2f6f2c"/></radialGradient>'
        + '<linearGradient id="stem" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7d9242"/><stop offset=".5" stop-color="#93a655"/><stop offset="1" stop-color="#6c8238"/></linearGradient>'
        + '<radialGradient id="pod" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#bcd27a"/><stop offset="1" stop-color="#5f8a3c"/></radialGradient></defs>')

def wavy_blob(cx, cy, rx, ry, n=14, amp=.05, seed=1, notch=None):
    pts = []
    for i in range(360):
        t = math.radians(i)
        w = 1 + amp * math.sin(n * t + seed) + amp * .6 * math.sin((n + 5) * t + seed * 2)
        pts.append((cx + rx * w * math.cos(t), cy + ry * w * math.sin(t)))
    return pts

def pad(cx, cy, rx, ry, notch_deg=92, gap=9, seed=2):
    pts = []
    for i in range(notch_deg + gap, notch_deg - gap + 361, 2):
        a = i % 360
        t = math.radians(a)
        w = 1 + .035 * math.sin(11 * t + seed) + .02 * math.sin(17 * t + seed * 3)
        pts.append((cx + rx * w * math.cos(t), cy + ry * w * math.sin(t)))
    d = 'M%.1f %.1f' % (cx, cy) + ''.join(f'L{x:.1f} {y:.1f}' for x, y in pts) + 'Z'
    return d

def veins(cx, cy, rx, ry, n, col, op, notch_deg=92, gap=9):
    s = ''
    for k in range(n):
        a = notch_deg + gap + 4 + k * (360 - 2 * gap - 8) / (n - 1)
        t = math.radians(a)
        x1, y1 = cx + rx * .93 * math.cos(t), cy + ry * .93 * math.sin(t)
        mx, my = cx + rx * .5 * math.cos(t + .06), cy + ry * .5 * math.sin(t + .06)
        s += f'<path d="M{cx} {cy}Q{mx:.1f} {my:.1f} {x1:.1f} {y1:.1f}" />'
    return f'<g stroke="{col}" stroke-opacity="{op}" stroke-width="1.6" fill="none">{s}</g>'

def wleaf(cx, cy, rx, ry, seed, fill, stroke, amp=.05, rot=0, n=9):
    pts = []
    for i in range(0, 360, 3):
        t = math.radians(i)
        w = 1 + amp * math.sin(n * t + seed) + amp * .7 * math.sin((n + 4) * t + seed * 2.3)
        pts.append((cx + rx * w * math.cos(t), cy + ry * w * math.sin(t)))
    d = 'M' + 'L'.join(f'{x:.1f} {y:.1f}' for x, y in pts) + 'Z'
    return f'<path d="{d}" fill="{fill}" stroke="{stroke}" stroke-width="2.5" stroke-linejoin="round" transform="rotate({rot} {cx} {cy})"/>'

def stem(d, w=13, col='url(#stem)'):
    return f'<path d="{d}" fill="none" stroke="{col}" stroke-width="{w}" stroke-linecap="round"/>'

def stamens(cx, cy, rx, ry, n=46, col='#f2b13a', r=2.6):
    s = ''
    for i in range(n):
        t = 2 * math.pi * i / n + .1 * (i % 3)
        k = .72 + .28 * ((i * 37) % 10) / 10
        s += f'<ellipse cx="{cx + rx * k * math.cos(t):.1f}" cy="{cy + ry * k * math.sin(t):.1f}" rx="{r + 3}" ry="{r}" transform="rotate({math.degrees(t):.0f} {cx + rx * k * math.cos(t):.1f} {cy + ry * k * math.sin(t):.1f})"/>'
    return f'<g fill="{col}" opacity=".95">{s}</g>'

def podtop(cx, cy, rx, ry, holes=7):
    s = f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="url(#pod)" stroke="#4d7a30" stroke-width="2"/>'
    for i in range(holes):
        t = 2 * math.pi * i / holes
        r = .55 if i else 0
        s += f'<circle cx="{cx + rx * r * math.cos(t) * .8:.1f}" cy="{cy + ry * r * math.sin(t) * .8:.1f}" r="{max(rx / 11, 2.2):.1f}" fill="#3c6a2a" opacity=".75"/>'
    return s

# ---------- LOTUS 1: foam lily on a round pad with a notch (735 x 689)
def lotus1():
    cx, cy, rx, ry = 372, 270, 298, 250
    s = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 735 689">{defs()}'
    s += f'<path d="{pad(cx, cy + 4, rx, ry)}" fill="url(#pad1)" stroke="#1d4420" stroke-width="3" stroke-linejoin="round"/>'
    s += veins(cx, cy + 4, rx, ry, 46, '#8fc06a', .35)
    s += f'<g fill="#7fb25a" opacity=".16"><ellipse cx="190" cy="150" rx="90" ry="40" transform="rotate(-25 190 150)"/><ellipse cx="560" cy="400" rx="80" ry="36" transform="rotate(-20 560 400)"/><ellipse cx="170" cy="400" rx="60" ry="30"/></g>'
    s += '<g transform="translate(372 240) rotate(-8 372 240) scale(1.14 .8) translate(-372 -240)">'
    for a, L, W in [(-64, 215, 87), (-26, 225, 89), (12, 222, 90), (50, 228, 92), (88, 215, 89), (124, 205, 87), (160, 200, 86), (196, 200, 87), (232, 208, 89), (268, 212, 87), (302, 214, 87)]:
        s += petal(372, 240, a, L, W, 'pA', '#f9dfe6', 2.6, rd=True)
    for a, L, W in [(-48, 170, 68), (-12, 176, 70), (26, 176, 70), (64, 172, 68), (102, 160, 67), (142, 158, 67), (184, 162, 68), (226, 168, 68), (266, 170, 68), (302, 168, 68)]:
        s += petal(372, 240, a, L, W, 'pB', '#f4afc3', 2, rd=True)
    for a, L, W in [(-30, 118, 49), (8, 124, 50), (46, 120, 49), (88, 112, 47), (132, 108, 47), (178, 112, 49), (224, 118, 49), (268, 122, 49)]:
        s += petal(372, 240, a, L, W, 'pA', '#ef8fa9', 1.6, rd=True)
    for a in range(0, 360, 38):
        s += petal(372, 240, a + 10, 62, 40, 'pB', '#ec86a3', 1.3, rd=True)
    s += '<ellipse cx="372" cy="240" rx="30" ry="26" fill="#f4d34a" stroke="#d9a21f" stroke-width="2"/>'
    s += ''.join(f'<circle cx="{372 + 19 * math.cos(i * .9):.1f}" cy="{240 + 16 * math.sin(i * .9):.1f}" r="5.5" fill="#f7e26a" stroke="#e0b32c" stroke-width="1"/>' for i in range(7))
    s += '<circle cx="372" cy="240" r="9" fill="#e8b92e"/></g></svg>'
    return s

# ---------- LOTUS 2: watercolor lotus group (736 x 1041)
def lotus2():
    s = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 736 1041">{defs()}'
    # stems first
    for d in ['M283 205C298 330 345 450 352 560', 'M492 398C494 490 470 570 440 645', 'M290 522C300 600 322 690 340 748C360 830 380 905 382 962', 'M545 585C522 600 522 628 518 650C512 760 495 860 480 958', 'M300 852C325 900 340 930 335 962', 'M402 905C396 930 390 950 388 962']:
        s += stem(d)
    # leaves
    s += wleaf(334, 628, 104, 74, 1.2, 'url(#leaf2)', '#52733c', amp=.045, rot=-12, n=7)
    s += veins(334, 630, 100, 70, 11, '#e8f0d4', .55, notch_deg=-400, gap=0)
    s += wleaf(492, 800, 160, 148, 2.1, 'url(#leaf2)', '#52733c', amp=.05, rot=8, n=8)
    s += veins(484, 806, 150, 128, 19, '#eef3dc', .6, notch_deg=-400, gap=0)
    s += wleaf(205, 815, 122, 125, 3.3, 'url(#leaf2)', '#52733c', amp=.06, rot=20, n=6)
    s += '<path d="M120 880C170 800 260 740 322 760C300 800 270 850 205 938C170 940 140 920 120 880Z" fill="#4e6e3c" opacity=".45"/>'
    s += veins(238, 835, 110, 100, 9, '#eef3dc', .5, notch_deg=-400, gap=0)
    # bud
    s += '<path d="M232 120C230 95 245 70 258 76C275 82 308 118 302 160C298 195 262 212 245 200C228 188 232 150 232 120Z" fill="url(#pA)" stroke="#d96a8e" stroke-width="1.5"/>'
    s += '<path d="M246 190C228 178 232 160 238 150C248 170 262 182 270 196Z" fill="#9aae56"/><path d="M296 160C300 185 280 208 264 210C280 194 292 178 296 160Z" fill="#8ea34e"/>'
    # left bloom
    for a, L, W in [(-50, 125, 70), (-20, 135, 70), (20, 130, 70), (50, 120, 66)]:
        s += petal(215, 450, a, L, W, 'pB', '#e07a9a', 1.4)
    s += '<ellipse cx="190" cy="428" rx="40" ry="22" fill="#f2b13a" opacity=".9" transform="rotate(-18 190 428)"/>'
    for a, L, W in [(-95, 125, 80), (-70, 120, 74), (15, 120, 74), (62, 115, 80)]:
        s += petal(205, 470, a, L, W, 'pA', '#d9648a', 1.5)
    s += petal(205, 500, 235, 150, 70, 'pC', '#e0728f', 1.5, mid=False) + petal(250, 500, 150, 120, 66, 'pA', '#d9648a', 1.5)
    s += petal(205, 480, -125, 120, 100, 'pA', '#d9648a', 1.5)
    # right bloom
    for a, L, W in [(-62, 150, 72), (-36, 168, 76), (-12, 175, 76), (14, 172, 76), (40, 162, 76), (64, 150, 70)]:
        s += petal(480, 342, a, L, W, 'pB', '#e07a9a', 1.4)
    s += stamens(480, 282, 58, 42, 52)
    s += podtop(480, 278, 31, 24)
    for a, L, W in [(-92, 168, 84), (-122, 150, 72), (96, 172, 84), (126, 150, 76)]:
        s += petal(480, 345, a, L, W, 'pA', '#d9648a', 1.6)
    s += petal(460, 352, 200, 120, 84, 'pA', '#d9648a', 1.6) + petal(525, 354, 158, 135, 96, 'pD', '#cf4f7f', 1.6)
    # seed pod
    s += '<path d="M526 540C524 512 600 506 604 538C606 575 580 586 566 586C548 586 528 575 526 540Z" fill="url(#pod)" stroke="#4d7a30" stroke-width="2"/>' + podtop(565, 538, 38, 17, 8)
    s += '<g stroke="#d8993a" stroke-width="2" fill="none"><path d="M548 588l-10 22M556 590l-3 26M566 590l3 26M576 588l12 22M540 580l-18 14"/></g>'
    return s + '</svg>'

# ---------- LOTUS 4: realistic group (735 x 879)
def lotus4():
    s = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 735 879">{defs()}'
    s += wleaf(360, 195, 215, 112, 1.7, 'url(#leaf4)', '#2b5f2a', amp=.04, rot=-6, n=7)
    s += veins(378, 245, 210, 140, 14, '#cfe8b0', .4, notch_deg=-400, gap=0)
    for d in ['M222 140C226 240 262 330 284 470', 'M470 308C440 380 420 450 415 560', 'M462 522C440 600 420 700 405 868', 'M330 520C340 640 345 760 340 868', 'M352 735C366 790 372 830 368 868', 'M265 718C300 790 315 830 322 868']:
        s += stem(d, 14)
    s += wleaf(222, 634, 182, 112, 2.9, 'url(#leaf4)', '#2b5f2a', amp=.06, rot=14, n=8)
    s += veins(215, 685, 180, 70, 12, '#cfe8b0', .45, notch_deg=-400, gap=0)
    # bud
    s += '<path d="M188 70C186 40 205 14 222 12C242 14 266 56 264 96C262 128 235 140 212 134C192 128 190 100 188 70Z" fill="url(#pA)" stroke="#d96a8e" stroke-width="1.5"/>'
    s += '<path d="M200 128C188 100 196 60 218 30C206 76 214 106 232 136Z" fill="#fff" opacity=".4"/>'
    # side bloom (closed, right)
    for a, L, W in [(-35, 105, 70), (25, 110, 70)]:
        s += petal(508, 330, a, L, W, 'pB', '#d9648a', 1.4)
    for a, L, W in [(-70, 120, 74), (0, 160, 80), (62, 128, 76)]:
        s += petal(508, 335, a, L, W, 'pA', '#d9648a', 1.6)
    s += petal(470, 320, -118, 90, 64, 'pD', '#cf4f7f', 1.4) + petal(520, 330, 122, 100, 66, 'pC', '#e0728f', 1.4)
    # main bloom
    for a, L, W in [(-28, 130, 80), (4, 135, 82), (34, 130, 80), (-60, 120, 76), (62, 118, 76)]:
        s += petal(295, 410, a, L, W, 'pB', '#e07a9a', 1.4)
    s += '<ellipse cx="297" cy="380" rx="46" ry="30" fill="#f2c13a" opacity=".9"/><ellipse cx="297" cy="372" rx="30" ry="22" fill="#f6d34a" stroke="#d9a21f" stroke-width="2"/>'
    for a, L, W in [(-98, 195, 96), (98, 190, 96), (-70, 170, 86), (72, 165, 86), (-40, 150, 80), (42, 150, 80)]:
        s += petal(295, 430, a, L, W, 'pD', '#cf4f7f', 1.5)
    for a, L, W in [(-20, 120, 80), (22, 120, 80), (-48, 125, 82), (50, 125, 82)]:
        s += petal(295, 450, a + 180, L * 0.9, W, 'pC', '#e0728f', 1.5, mid=False)
    s += petal(210, 470, 200, 150, 110, 'pC', '#e0728f', 1.6, mid=False) + petal(340, 470, 160, 130, 100, 'pC', '#e0728f', 1.6, mid=False)
    s += '<ellipse cx="297" cy="372" rx="26" ry="16" fill="#f7da57"/>'
    # pod
    s += '<ellipse cx="508" cy="498" rx="52" ry="44" fill="url(#pod)" stroke="#3f6b2d" stroke-width="2.5"/>' + podtop(508, 482, 44, 28, 14)
    s += '<path d="M430 740C422 700 436 684 426 692C422 720 424 740 430 760Z" fill="#8fb04c"/>'
    return s + '</svg>'

for n, f in [(1, lotus1), (2, lotus2), (4, lotus4)]:
    open(f'{OUT}/lotus-{n}.svg', 'w').write(f())
print('ok')
