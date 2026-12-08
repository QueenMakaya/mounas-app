"""Éléments de l'épisode « Les lettres qui font équipe » : au · eau (son o), ai · ei (son è)."""
from draw import *
from draw_afro import baobab, WOOD, WOOD2, GREEN
CO, CE = TEALT, RED          # son « o » · son « è »
SON = {1: ('o', CO), 2: ('è', CE)}
SEA = '#3FA9E0'; SEA2 = '#1F7FB8'; WHALE = '#4C6A92'; WHALE2 = '#36506F'

def _g(cx, cy, s, body): return f'<g transform="translate({cx} {cy}) scale({s})">{body}</g>'

def chapeau(cx, cy, s=1):
    return _g(cx, cy, s, f'<ellipse cx="0" cy="40" rx="130" ry="30" fill="{PUR}"/><path d="M-78 40 C-78 -70 78 -70 78 40Z" fill="{PUR}"/>'
                         f'<rect x="-78" y="0" width="156" height="26" fill="{YEL}"/><circle cx="56" cy="12" r="14" fill="{RED}"/>')

def gateau(cx, cy, s=1):
    return _g(cx, cy, s, f'<rect x="-120" y="-10" width="240" height="110" rx="18" fill="#F7A1C0"/><path d="M-120 20 q30 30 60 0 q30 30 60 0 q30 30 60 0 q30 30 60 0" stroke="#fff" stroke-width="12" fill="none"/>'
                         f'<rect x="-90" y="-80" width="180" height="76" rx="14" fill="{YEL}"/><rect x="-8" y="-140" width="16" height="60" rx="5" fill="{TEAL}"/>'
                         f'<path d="M0 -170 C14 -152 10 -140 0 -136 C-10 -140 -14 -152 0 -170Z" fill="{RED}"/><ellipse cx="0" cy="104" rx="150" ry="14" fill="#000" opacity=".1"/>')

def bateau(cx, cy, s=1):
    return _g(cx, cy, s, f'<path d="M-140 30 H140 L100 100 H-100Z" fill="{RED}"/><rect x="-6" y="-150" width="12" height="180" fill="{WOOD2}"/>'
                         f'<path d="M10 -140 L110 10 H10Z" fill="#fff" stroke="{PUR}" stroke-width="5"/><path d="M-10 -110 L-90 10 H-10Z" fill="{YEL}" stroke="{PUR}" stroke-width="5"/>'
                         f'<path d="M-170 112 q28 -18 56 0 q28 18 56 0 q28 -18 56 0 q28 18 56 0 q28 -18 56 0 q28 18 56 0" stroke="{SEA}" stroke-width="12" fill="none" stroke-linecap="round"/>')

def seau(cx, cy, s=1):
    return _g(cx, cy, s, f'<path d="M-70 -60 C-70 -150 70 -150 70 -60" stroke="{PUR}" stroke-width="10" fill="none"/>'
                         f'<path d="M-90 -60 H90 L70 90 H-70Z" fill="{YEL}" stroke="{GOLD}" stroke-width="7" stroke-linejoin="round"/><ellipse cx="0" cy="-60" rx="90" ry="20" fill="{SEA}" stroke="{GOLD}" stroke-width="7"/>')

def oiseau(cx, cy, s=1):
    return _g(cx, cy, s, f'<ellipse cx="0" cy="0" rx="100" ry="80" fill="{TEAL}"/><path d="M-20 -10 Q-90 -90 -110 10 Q-60 20 -20 10Z" fill="{TEALT}"/>'
                         f'<circle cx="50" cy="-20" r="14" fill="#fff"/><circle cx="54" cy="-20" r="7" fill="{HAIR}"/><path d="M92 -10 L140 6 L92 20Z" fill="{YEL}"/>'
                         f'<path d="M-20 78 v30 M20 78 v30" stroke="{GOLD}" stroke-width="8" stroke-linecap="round"/>')

def chaussure(cx, cy, s=1):
    return _g(cx, cy, s, f'<path d="M-130 40 V-60 Q-130 -80 -100 -80 H-30 Q-10 -20 60 -10 Q130 0 130 40Z" fill="{RED}"/>'
                         f'<rect x="-136" y="34" width="272" height="30" rx="14" fill="{PUR}"/><path d="M-40 -60 l30 14 M-30 -40 l30 14" stroke="#fff" stroke-width="8" stroke-linecap="round"/>')

def fraise(cx, cy, s=1):
    dots = ''.join(f'<ellipse cx="{x}" cy="{y}" rx="5" ry="8" fill="{YEL}"/>' for x, y in ((-40, -10), (0, 0), (40, -10), (-20, 40), (20, 40), (0, 80), (-55, 25), (55, 25)))
    return _g(cx, cy, s, f'<path d="M0 120 C-60 90 -110 20 -100 -30 C-90 -70 -40 -70 0 -60 C40 -70 90 -70 100 -30 C110 20 60 90 0 120Z" fill="{RED}"/>{dots}'
                         f'<path d="M0 -60 L-50 -100 L-14 -76 L0 -118 L14 -76 L50 -100Z" fill="#3FA34D"/>')

def lait(cx, cy, s=1):
    return _g(cx, cy, s, f'<path d="M-60 -110 H60 L48 110 H-48Z" fill="#E9F4FB" stroke="{SEA2}" stroke-width="7" stroke-linejoin="round"/>'
                         f'<path d="M-55 -40 H55 L48 110 H-48Z" fill="#fff"/><path d="M-55 -40 q27 -14 55 0 q27 14 55 0" stroke="#D9E8F2" stroke-width="6" fill="none"/>')

def balai(cx, cy, s=1):
    straws = ''.join(f'<path d="M{x} 50 L{x*1.5} 150" stroke="{GOLD}" stroke-width="9" stroke-linecap="round"/>' for x in range(-50, 51, 20))
    return _g(cx, cy, s, f'<rect x="-8" y="-170" width="16" height="200" rx="6" fill="{WOOD2}"/><path d="M-60 30 H60 L50 60 H-50Z" fill="{RED}"/>{straws}')

def baleine(cx, cy, s=1, spout=True):
    sp = (f'<path d="M-30 -110 v-50 M-30 -140 q-30 -30 -50 -10 M-30 -140 q30 -30 50 -10" stroke="{SEA}" stroke-width="10" fill="none" stroke-linecap="round"/>' if spout else '')
    return _g(cx, cy, s, f'{sp}<path d="M-190 0 C-190 -110 120 -120 150 -20 L230 -80 L220 10 L240 90 L150 30 C110 90 -190 100 -190 0Z" fill="{WHALE}"/>'
                         f'<path d="M-180 30 C-100 80 60 80 130 30" stroke="#DCE6F0" stroke-width="22" fill="none" stroke-linecap="round"/>'
                         f'<circle cx="-120" cy="-20" r="12" fill="#fff"/><circle cx="-118" cy="-20" r="6" fill="{HAIR}"/><path d="M-40 30 Q0 90 40 40" fill="{WHALE2}"/>')

def neige(cx, cy, s=1, col=SEA):
    arms = ''.join(f'<g transform="rotate({a})"><path d="M0 0 V-100 M0 -60 l-24 -24 M0 -60 l24 -24" stroke="{col}" stroke-width="12" fill="none" stroke-linecap="round"/></g>' for a in range(0, 360, 60))
    return _g(cx, cy, s, arms + f'<circle r="14" fill="{col}"/>')

def couronne(cx, cy, s=1):
    return _g(cx, cy, s, f'<path d="M-110 50 L-120 -60 L-60 -10 L0 -90 L60 -10 L120 -60 L110 50Z" fill="{YEL}" stroke="{GOLD}" stroke-width="7" stroke-linejoin="round"/>'
                         f'<rect x="-110" y="40" width="220" height="34" rx="8" fill="{GOLD}"/><circle cx="-50" cy="57" r="10" fill="{RED}"/><circle cx="0" cy="57" r="10" fill="{TEAL}"/><circle cx="50" cy="57" r="10" fill="{RED}"/>')

def soleil(cx, cy, s=1):
    rays = ''.join(f'<path d="M0 -100 V-140" stroke="{YEL}" stroke-width="14" stroke-linecap="round" transform="rotate({a})"/>' for a in range(0, 360, 45))
    return _g(cx, cy, s, rays + f'<circle r="80" fill="{YEL}"/>')

def sauce(cx, cy, s=1):
    return _g(cx, cy, s, f'<path d="M-130 -20 H130 C130 70 70 110 0 110 C-70 110 -130 70 -130 -20Z" fill="{TEAL}"/><ellipse cx="0" cy="-20" rx="130" ry="30" fill="{RED}"/>'
                         f'<path d="M60 -30 L150 -130" stroke="{WOOD2}" stroke-width="14" stroke-linecap="round"/><circle cx="-40" cy="-24" r="8" fill="#fff" opacity=".5"/>')

ICON = {'sauce': sauce, 'chapeau': chapeau, 'gâteau': gateau, 'bateau': bateau, 'seau': seau, 'oiseau': oiseau, 'chaussure': chaussure,
        'fraise': fraise, 'lait': lait, 'balai': balai, 'baleine': baleine, 'neige': neige, 'reine': couronne, 'jaune': soleil}

def maison(cx, y, n, w=520, h=560, words=(), hl=False, label=True):
    """La maison d'un son : un toit coloré, le son écrit dessus, des cartes-mots dedans."""
    g_, c = SON[n]; x = cx - w / 2
    o = (f'<rect x="{x - 16}" y="{y - 150}" width="{w + 32}" height="{h + 170}" rx="30" fill="{c}" opacity=".2"/>' if hl else '')
    o += (f'<rect x="{x + 10}" y="{y + 12}" width="{w}" height="{h}" rx="16" fill="#000" opacity=".08"/>'
          f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="16" fill="#fff" stroke="{c}" stroke-width="9"/>'
          f'<path d="M{x - 30} {y + 6} L{cx} {y - 140} L{x + w + 30} {y + 6}Z" fill="{c}" stroke-linejoin="round"/>')
    if label: o += text(cx, y - 22, g_, 110, '#fff')
    for i, wd in enumerate(words):
        o += rich(cx, y + 80 + i * 78, wd, 58, c)
    return o
