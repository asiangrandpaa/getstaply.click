import math, sys, os
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

OUT = os.path.expanduser('~/getstaply.click/brand/svg')
FONT = os.path.expanduser('~/getstaply.click/dist/assets/font-8.ttf')  # Manrope ExtraBold
INK, BLUE, WHITE = '#111A2B', '#3D6EF0', '#FFFFFF'

def rounded_poly(pts, r):
    """Closed polygon with circular-ish rounded corners (cubic approximation)."""
    n = len(pts); d = []
    k = 0.5523
    for i in range(n):
        p0, p1, p2 = pts[i-1], pts[i], pts[(i+1) % n]
        def toward(a, b, dist):
            L = math.hypot(b[0]-a[0], b[1]-a[1]); return (a[0]+(b[0]-a[0])*dist/L, a[1]+(b[1]-a[1])*dist/L)
        a = toward(p1, p0, r); b = toward(p1, p2, r)
        c1 = (a[0]+(p1[0]-a[0])*k, a[1]+(p1[1]-a[1])*k); c2 = (b[0]+(p1[0]-b[0])*k, b[1]+(p1[1]-b[1])*k)
        d.append(('M' if i == 0 else 'L') + f'{a[0]:.1f} {a[1]:.1f}')
        d.append(f'C{c1[0]:.1f} {c1[1]:.1f} {c2[0]:.1f} {c2[1]:.1f} {b[0]:.1f} {b[1]:.1f}')
    return ' '.join(d) + 'Z'

# --- Folder geometry (1024 x 1024 artboard) ---
BACK = ('M150 560 L150 299 C150 274.7 169.7 255 194 255 L438 255 '
        'C476 255 486 325 528 325 L836 325 C860.3 325 880 344.7 880 369 L880 560 Z')
FRONT = rounded_poly([(126, 408), (898, 408), (872, 806), (152, 806)], 46)

def defs(uid):
    return f'''<defs>
  <linearGradient id="{uid}back" x1="0" y1="255" x2="0" y2="560" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#3F86FF"/><stop offset=".45" stop-color="#2470F6"/><stop offset="1" stop-color="#1A5EEC"/>
  </linearGradient>
  <linearGradient id="{uid}backRim" x1="0" y1="255" x2="0" y2="372" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
  </linearGradient>
  <linearGradient id="{uid}front" x1="0" y1="408" x2="0" y2="806" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#B9D0FF"/><stop offset=".5" stop-color="#97B8FD"/><stop offset="1" stop-color="#A7C3FF"/>
  </linearGradient>
  <radialGradient id="{uid}glow" cx="512" cy="612" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(512 612) scale(420 260) translate(-512 -612)">
    <stop offset="0" stop-color="#4A84F5" stop-opacity=".62"/><stop offset=".55" stop-color="#5B8FF7" stop-opacity=".32"/><stop offset="1" stop-color="#6A98F8" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="{uid}sheen" x1="126" y1="408" x2="560" y2="806" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#fff" stop-opacity=".42"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/>
  </linearGradient>
  <linearGradient id="{uid}rim" x1="0" y1="408" x2="0" y2="806" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".5" stop-color="#fff" stop-opacity=".45"/><stop offset="1" stop-color="#fff" stop-opacity=".8"/>
  </linearGradient>
  <filter id="{uid}soft" x="-20%" y="-200%" width="140%" height="500%"><feGaussianBlur stdDeviation="16"/></filter>
  <filter id="{uid}lift" x="-10%" y="-10%" width="120%" height="130%">
    <feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="#0B3FBF" flood-opacity=".28"/>
  </filter>
  <clipPath id="{uid}frontClip"><path d="{FRONT}"/></clipPath>
</defs>'''

def mark_body(uid):
    return f'''<ellipse cx="512" cy="826" rx="330" ry="20" fill="#2253D6" opacity=".30" filter="url(#{uid}soft)"/>
<path d="{BACK}" fill="url(#{uid}back)"/>
<path d="{BACK}" fill="none" stroke="url(#{uid}backRim)" stroke-width="5"/>
<g filter="url(#{uid}lift)"><path d="{FRONT}" fill="url(#{uid}front)"/></g>
<g clip-path="url(#{uid}frontClip)">
  <rect x="100" y="400" width="830" height="420" fill="url(#{uid}glow)"/>
  <rect x="100" y="400" width="830" height="420" fill="url(#{uid}sheen)"/>
</g>
<path d="{FRONT}" fill="none" stroke="url(#{uid}rim)" stroke-width="5"/>
<path d="{FRONT}" fill="none" stroke="#7FA3F2" stroke-opacity=".55" stroke-width="1.5"/>'''

def mono_body(uid, color):
    return f'''<defs><mask id="{uid}gap" maskUnits="userSpaceOnUse" x="0" y="0" width="1024" height="1024">
  <rect width="1024" height="1024" fill="#fff"/><path d="{FRONT}" fill="#000" stroke="#000" stroke-width="44" stroke-linejoin="round"/>
</mask></defs>
<path d="{BACK}" fill="{color}" mask="url(#{uid}gap)"/>
<path d="{FRONT}" fill="{color}"/>'''

def svg(w, h, body, title, vb=None):
    vb = vb or f'0 0 {w} {h}'
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="{vb}" role="img" aria-label="{title}">\n<title>{title}</title>\n{body}\n</svg>\n'

# --- Wordmark from Manrope ExtraBold glyph outlines ---
font = TTFont(FONT); gs = font.getGlyphSet(); cmap = font.getBestCmap(); upm = font['head'].unitsPerEm
def wordmark(size, ink, dot):
    """Return (svg_paths, width, ascent_top, descent_bottom) for 'staply.' at font size `size`, baseline y=0."""
    s = size / upm; x = 0.0; paths = []; track = -1.6/25 * size
    for i, ch in enumerate('staply.'):
        gname = cmap[ord(ch)]
        if ch == '.': x += (8 - 7)/25 * size  # header flex gap 8px + .wordmark-dot margin-left -7px
        pen = SVGPathPen(gs); gs[gname].draw(TransformPen(pen, (s, 0, 0, -s, x, 0)))
        paths.append(f'<path d="{pen.getCommands()}" fill="{dot if ch == "." else ink}"/>')
        x += gs[gname].width * s + track
    width = x - track
    return '\n'.join(paths), width

FOLDER_TOP, FOLDER_BOTTOM, FOLDER_L, FOLDER_R = 255, 806, 126, 898  # visible bounds in mark units

def lockup(ink, dot, uid, mono=None):
    F = 200.0
    text, tw = wordmark(F, ink, dot)
    fh = 0.92 * F; sc = fh / (FOLDER_BOTTOM - FOLDER_TOP); fw = (FOLDER_R - FOLDER_L) * sc
    capc = 0.36 * F   # optical centre above baseline
    fy = -capc - fh/2   # folder top in text coords
    gap = 0.30 * F
    pad = 0.18 * F
    tx = pad + fw + gap
    top = fy - 0.04*F; bottom = 0.30 * F  # room for descenders and shadow
    W = tx + tw + pad; H = bottom - top + 2*pad*0.4
    oy = -top + pad*0.4
    mark = mono_body(uid, mono) if mono else defs(uid) + mark_body(uid)
    g = (f'<g transform="translate({pad:.2f} {oy+fy:.2f}) scale({sc:.5f}) translate({-FOLDER_L} {-FOLDER_TOP})">\n{mark}\n</g>\n'
         f'<g transform="translate({tx:.2f} {oy:.2f})">\n{text}\n</g>')
    return svg(round(W), round(H), g, 'Staply')

files = {
  'staply-icon.svg': svg(1024, 1024, defs('s') + mark_body('s'), 'Staply icon'),
  'staply-icon-mono-blue.svg': svg(1024, 1024, mono_body('m', BLUE), 'Staply icon'),
  'staply-icon-mono-black.svg': svg(1024, 1024, mono_body('m', INK), 'Staply icon'),
  'staply-icon-mono-white.svg': svg(1024, 1024, mono_body('m', WHITE), 'Staply icon'),
  'staply-logo.svg': lockup(INK, BLUE, 'l'),
  'staply-logo-white.svg': lockup(WHITE, '#7FA6FF', 'l'),
  'staply-logo-mono-black.svg': lockup(INK, INK, 'l', mono=INK),
  'staply-logo-mono-white.svg': lockup(WHITE, WHITE, 'l', mono=WHITE),
}
for wm_name, ink, dot in [('staply-wordmark.svg', INK, BLUE), ('staply-wordmark-white.svg', WHITE, '#7FA6FF')]:
    t, w = wordmark(200, ink, dot); pad = 12
    files[wm_name] = svg(round(w + 2*pad), 250, f'<g transform="translate({pad} 180)">\n{t}\n</g>', 'Staply')
for name, data in files.items():
    open(os.path.join(OUT, name), 'w').write(data)
    print(name, len(data))
