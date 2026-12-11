#!/usr/bin/env python3
"""Reshape the film-roll SVGs so each frame is portrait (4:5, like an Instagram post).
Usage: python3 tools/reshape_rolls.py <original_dir> <output_dir>
Compresses the strip length, narrows the 3 frames to 245 wide (~4:5 with the ~306 tall frame area),
regenerates the perforations and moves the end label / lotus."""
import re, sys, os

SRC, OUT = sys.argv[1], sys.argv[2]
STRIP_END_OLD, STRIP_END_NEW = 1570.0, 1370.0
K = (STRIP_END_NEW - 350) / (STRIP_END_OLD - 350)
FRAME_W, FRAME_X = 245.0, [386.0, 665.0, 944.0]
OLD_CX = [542.0, 876.0, 1210.0]
PF = r'(-?\d+\.?\d*) (-?\d+\.?\d*)'

def interp(pts, x):
    for (x0, y0), (x1, y1) in zip(pts, pts[1:]):
        if x0 <= x <= x1:
            return y0 + (y1 - y0) * (x - x0) / (x1 - x0)
    return pts[0][1] if x < pts[0][0] else pts[-1][1]

def xo(xn): return 350 + (xn - 350) / K
def fmt(p): return ' '.join(f'{x:.1f} {y:.1f}' for x, y in p)

for name in sorted(f for f in os.listdir(SRC) if f.endswith('.svg')):
    s = open(os.path.join(SRC, name)).read()
    m = re.search(r'<path d="([^"]*)" fill="#5f9c98"', s)
    pts = [tuple(map(float, q)) for q in re.findall(PF, m.group(1))]
    top, bot = pts[:21], pts[21:][::-1]
    T = lambda x: interp(top, x); B = lambda x: interp(bot, x)
    # strip
    xs = [350 + i * (STRIP_END_NEW - 350) / 20 for i in range(21)]
    nt = [(x, T(xo(x))) for x in xs]; nb = [(x, B(xo(x))) for x in xs]
    strip_d = 'M' + ' L'.join(f'{x:.1f} {y:.1f}' for x, y in nt + nb[::-1]) + 'Z'
    s = s.replace(m.group(1), strip_d)
    # perforations (old ones: width 22, height 30, rx 6, cream)
    old_perf = re.findall(r'<rect x="[^"]*" y="[^"]*" width="22" height="30" rx="6" fill="#f6ebd8"/>', s)
    ex = [(372, 207.3, 554.8)]  # offsets from the original at x=372
    dt = 207.3 - T(372 + 11); db = B(372 + 11) - (554.8 + 30)
    perfs = []
    x = 372.0
    while x + 22 <= STRIP_END_NEW - 12:
        ty = T(xo(x + 11)) + dt; by = B(xo(x + 11)) - db - 30
        perfs += [f'<rect x="{x:.0f}" y="{ty:.1f}" width="22" height="30" rx="6" fill="#f6ebd8"/>',
                  f'<rect x="{x:.0f}" y="{by:.1f}" width="22" height="30" rx="6" fill="#f6ebd8"/>']
        x += 36
    first = s.index(old_perf[0])
    for o in old_perf: s = s.replace(o, '', 1)
    s = s[:first] + ''.join(perfs) + s[first:]
    # frames
    for i in range(3):
        g = re.search(rf'<g class="frame" data-i="{i}"><path d="([^"]*)"', s)
        fp = [tuple(map(float, q)) for q in re.findall(PF, g.group(1))]
        ftop, fbot = fp[:21], fp[21:][::-1]
        a = ftop[0][1] - T(ftop[0][0]); b = B(fbot[0][0]) - fbot[0][1]
        x0 = FRAME_X[i]; xsf = [x0 + FRAME_W * j / 20 for j in range(21)]
        nt = [(x, T(xo(x)) + a) for x in xsf]; nb = [(x, B(xo(x)) - b) for x in xsf]
        d = 'M' + ' L'.join(f'{x:.1f} {y:.1f}' for x, y in nt + nb[::-1]) + 'Z'
        s = s.replace(g.group(1), d)
        cx = x0 + FRAME_W / 2
        delta = T(xo(cx)) - T(OLD_CX[i])
        blk = re.search(rf'<g class="frame" data-i="{i}">.*?</g>', s, re.S)
        nb_ = re.sub(r'<text x="[\d.]+" y="([\d.]+)"', lambda t: f'<text x="{cx:.0f}" y="{float(t.group(1)) + delta:.0f}"', blk.group(0))
        s = s.replace(blk.group(0), nb_)
    # end label + lotus, viewBox
    s = s.replace('<text x="1468" y="349"', '<text x="1290" y="349"').replace('<text x="1468" y="385"', '<text x="1290" y="385"')
    s = s.replace('x="1505" y="439" width="90"', 'x="1305" y="439" width="90"')
    s = s.replace('viewBox="0 0 1600 700"', 'viewBox="0 0 1400 700"')
    open(os.path.join(OUT, name), 'w').write(s)
    print(name, 'ok', len(perfs) // 2, 'perfs/side')
