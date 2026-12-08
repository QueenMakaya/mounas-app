"""Décors de la méditation « La pluie sur le toit » : la maison sous la pluie, la chambre d'Amara, le manguier."""
import random
from draw import text, amara, YEL, RED, PUR, TEAL, SKIN, HAIR
from draw_nuit import _defs, souffle, amara_dort, fade

SKY = ('#1E2448', '#2E3A66', '#4A5A86')     # ciel de pluie, bleu-gris
SKY_CLEAR = ('#06061C', '#110F33', '#2A1A4F')
WALL, WALL2 = '#C98B5A', '#A86E42'
ROOF, ROOF2 = '#8A96A8', '#6C788A'
LEAF, LEAF2 = '#1F5A4A', '#2C7A5E'

def _sky(clear=False):
    a, b, c = SKY_CLEAR if clear else SKY
    return (f'<defs><linearGradient id="psky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{a}"/><stop offset=".6" stop-color="{b}"/>'
            f'<stop offset="1" stop-color="{c}"/></linearGradient><radialGradient id="lamp"><stop offset="0" stop-color="#FFE9A8" stop-opacity=".9"/>'
            f'<stop offset=".5" stop-color="#FFD36E" stop-opacity=".35"/><stop offset="1" stop-color="#FFD36E" stop-opacity="0"/></radialGradient>'
            f'<clipPath id="win"><rect x="1180" y="250" width="520" height="420" rx="10"/></clipPath></defs>'
            f'<rect width="1920" height="1080" fill="url(#psky)"/>')

def stars(n=60, area=(10, 10, 1900, 550)):
    r = random.Random(9); x0, y0, w, h = area
    return ''.join(f'<circle cx="{x0 + r.random() * w:.0f}" cy="{y0 + r.random() * h:.0f}" r="{r.choice((2, 2, 3))}" fill="#FFF7DD" [[TW {r.random():.2f}]]/>' for _ in range(n))

def clouds(op=1.0, dx=0):
    c = ''.join(f'<ellipse cx="{x + dx}" cy="{y}" rx="{rx}" ry="{ry}" fill="#3B4670"/>' for x, y, rx, ry in
                ((200, 90, 300, 110), (560, 60, 280, 100), (980, 100, 340, 120), (1400, 70, 300, 110), (1780, 110, 280, 110),
                 (380, 170, 260, 80), (1200, 180, 300, 80)))
    return f'<g opacity="{op}">{c}</g>'

def rain(k=2, seed=3, area=(0, 0, 1920, 1080), clip=None, col='#BFD3F2'):
    """La pluie : k = 1 petite pluie, 2 pluie. Les gouttes tombent en boucle."""
    if not k: return ''
    x0, y0, w, h = area; r = random.Random(seed); n = int(w * h / (14000 if k == 2 else 32000))
    drops = []
    for _ in range(n):
        x, y, L = x0 + r.random() * w, y0 + r.random() * h, r.uniform(26, 46)
        d = f'M{x:.0f} {y:.0f} l-5 {L:.0f}'
        drops.append(f'<path d="{d}" stroke="{col}" stroke-width="4" stroke-linecap="round" opacity="{r.uniform(.35, .7):.2f}"/>')
    one = ''.join(drops)
    g = f'<g [[FALL {700 if k == 2 else 420} {h}]]>{one}<g transform="translate(0 -{h})">{one}</g></g>'
    return f'<g clip-path="url(#{clip})">{g}</g>' if clip else g

def maison(cx=900, base=840, s=1.0, lit=True):
    """La maison d'Amara : murs en terre, toit de tôle ondulée, une fenêtre allumée."""
    w, h = 620, 300
    tole = ''.join(f'<path d="M{-w/2 - 60 + i * 34} -6 L{-w/2 - 20 + i * 34} -190" stroke="{ROOF2}" stroke-width="6"/>' for i in range(0, 22))
    g = (f'<rect x="{-w/2}" y="{-h}" width="{w}" height="{h}" fill="{WALL}"/><rect x="{-w/2}" y="-40" width="{w}" height="40" fill="{WALL2}"/>'
         f'<path d="M{-w/2 - 70} {-h + 10} L{-w/2 + 20} {-h - 170} L{w/2 + 40} {-h - 170} L{w/2 + 90} {-h + 10}Z" fill="{ROOF}"/>'
         f'<g transform="translate(0 {-h + 10})">{tole}</g>'
         f'<rect x="-250" y="-200" width="120" height="200" rx="8" fill="#5B3A1E"/><circle cx="-148" cy="-100" r="7" fill="{YEL}"/>'
         f'<rect x="20" y="-230" width="190" height="150" rx="8" fill="{"#FFD98A" if lit else "#2A2F4F"}" stroke="#5B3A1E" stroke-width="12"/>'
         f'<path d="M115 -230 V-80 M20 -155 H210" stroke="#5B3A1E" stroke-width="8"/>')
    glow = f'<circle cx="{cx + 115 * s}" cy="{base - 155 * s}" r="{260 * s}" fill="url(#lamp)" opacity=".6"/>' if lit else ''
    return glow + f'<g transform="translate({cx} {base}) scale({s})">{g}</g>'

def manguier(x=1550, y=850, s=1.0, sway=True):
    g = (f'<path d="M-30 0 Q-20 -160 -10 -260 L20 -260 Q30 -160 40 0Z" fill="#4A2E1A"/>'
         + ''.join(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{c}"/>' for cx, cy, r, c in
                   ((-150, -300, 130, LEAF), (0, -380, 150, LEAF2), (150, -300, 130, LEAF), (-60, -240, 110, LEAF2), (90, -230, 110, LEAF2), (0, -270, 120, LEAF)))
         + ''.join(f'<ellipse cx="{cx}" cy="{cy}" rx="16" ry="22" fill="#F4A23A"/>' for cx, cy in ((-90, -210), (60, -190), (130, -260))))
    sw = f' [[SWAY 0 0 1.2 .5]]' if sway else ''
    return f'<g transform="translate({x} {y}) scale({s})"><g{sw}>{g}</g></g>'

def bananier(x=260, y=860, s=1.0):
    leaves = ''.join(f'<g transform="translate(0 -300) rotate({a})"><ellipse cx="0" cy="-130" rx="46" ry="140" fill="{LEAF2 if i % 2 else LEAF}"/>'
                     f'<path d="M0 0 V-260" stroke="#16443A" stroke-width="5"/></g>' for i, a in enumerate((-80, -40, -5, 35, 75)))
    return f'<g transform="translate({x} {y}) scale({s})"><g [[SWAY 0 0 1.6 1.4]]><rect x="-22" y="-300" width="44" height="300" rx="16" fill="#5E8A3A"/>{leaves}</g></g>'

def sol(wet=True):
    puddles = ''.join(f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{rx * .18:.0f}" fill="#6F86B8" opacity=".55"/>' for x, y, rx in ((560, 930, 120), (1240, 980, 150), (1700, 920, 90))) if wet else ''
    return f'<rect x="0" y="840" width="1920" height="240" fill="#3E2C24"/><rect x="0" y="840" width="1920" height="18" fill="#2E211B"/>{puddles}'

def grenouille(x, y, s=1.0):
    g = (f'<ellipse cx="0" cy="0" rx="60" ry="40" fill="#5DBB63"/><circle cx="-30" cy="-34" r="20" fill="#5DBB63"/><circle cx="30" cy="-34" r="20" fill="#5DBB63"/>'
         f'<circle cx="-30" cy="-36" r="9" fill="#fff"/><circle cx="30" cy="-36" r="9" fill="#fff"/><circle cx="-30" cy="-36" r="4" fill="{HAIR}"/><circle cx="30" cy="-36" r="4" fill="{HAIR}"/>'
         f'<path d="M-22 6 Q0 20 22 6" stroke="#2E6B33" stroke-width="5" fill="none" stroke-linecap="round"/>')
    return f'<g transform="translate({x} {y}) scale({s})"><g [[BOB 1.1 3]]>{g}</g></g>'

def dehors(k=2, *els, clear=False, cap=None):
    """La maison sous la pluie, vue du jardin."""
    body = (_sky(clear) + (stars() if clear else clouds()) + bananier() + maison() + manguier() + sol(wet=True)
            + ''.join(e for e in els if e) + rain(k) + (text(960, 100, cap, 54, '#FFF6D8', 'semi', op=.9) if cap else ''))
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080">' + _defs(3) + body + '<!--P--></svg>'

def chambre(k=2, *els, clear=False, sleep=False):
    """La chambre d'Amara : la fenêtre où l'on voit la pluie, la lampe tempête, Amara sur sa natte."""
    a, b, c = SKY_CLEAR if clear else SKY
    win = (f'<rect x="1180" y="250" width="520" height="420" rx="10" fill="{b}"/>' + (f'<g clip-path="url(#win)">{stars(28, (1190, 260, 500, 400))}</g>' if clear else '')
           + rain(k, 5, (1180, 250, 520, 420), 'win') + f'<rect x="1180" y="250" width="520" height="420" rx="10" fill="none" stroke="#5B3A1E" stroke-width="18"/>'
           f'<path d="M1440 250 V670 M1180 460 H1700" stroke="#5B3A1E" stroke-width="12"/><rect x="1160" y="664" width="560" height="26" rx="8" fill="#7A4E2A"/>')
    lamp = (f'<circle cx="420" cy="560" r="330" fill="url(#lamp)" opacity="{.5 if sleep else .8}"/><rect x="380" y="610" width="80" height="14" rx="5" fill="#5B3A1E"/>'
            f'<path d="M392 610 Q380 540 420 520 Q460 540 448 610Z" fill="#FFE9A8" stroke="#7A4E2A" stroke-width="6"/><path d="M400 520 Q420 470 440 520" stroke="#7A4E2A" stroke-width="6" fill="none"/>'
            f'<rect x="300" y="624" width="240" height="30" rx="6" fill="#7A4E2A"/>')
    body = ('<defs><radialGradient id="lamp"><stop offset="0" stop-color="#FFE9A8" stop-opacity=".9"/><stop offset=".5" stop-color="#FFD36E" stop-opacity=".35"/>'
            '<stop offset="1" stop-color="#FFD36E" stop-opacity="0"/></radialGradient><clipPath id="win"><rect x="1180" y="250" width="520" height="420" rx="10"/></clipPath></defs>'
            f'<rect width="1920" height="1080" fill="#3A2A4A"/><rect y="760" width="1920" height="320" fill="#2C2038"/>' + win + lamp
            + ''.join(e for e in els if e))
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080">' + _defs(3) + body + '<!--P--></svg>'

def amara_ecoute(x=760, y=600, s=0.62):
    """Amara assise, les yeux fermés, qui écoute la pluie."""
    import anim
    return amara(x, y, s, L='down', R='down').replace('[[EYES 0.0]]', anim.EYES_SHUT).replace('[[MOUTH smile]]', anim.MOUTHS['smile'])
