"""Éléments de l'épisode « La Lune et ses visages » : la Lune en phases, le ciel, l'assiette-calendrier."""
from draw import *
from draw_afro import baobab
import math
NIGHT, NIGHT2 = '#1B1446', '#2E2366'
MOON, MOOND, MOONC = '#FFF1B8', '#3A3270', '#E8D78E'
SUNC = '#FFB703'
# phases : p = 0 nouvelle lune, 0.25 demi-lune, 0.5 pleine lune, 0.75 demi-lune (qui décroît)
PH = [(0, 'nouvelle lune'), (0.125, 'croissant'), (0.25, 'demi-lune'), (0.375, 'presque pleine'),
      (0.5, 'pleine lune'), (0.625, 'presque pleine'), (0.75, 'demi-lune'), (0.875, 'croissant')]
FORME = {1: ('croissant', TEALT, 0.125), 2: ('demi-lune', RED, 0.25), 3: ('pleine lune', GOLD, 0.5)}

def moon(cx, cy, r, p, dark=MOOND, face=False, glow=False):
    """La Lune vue de la Terre : la partie éclairée par le Soleil grossit, puis rapetisse."""
    p %= 1
    o = f'<circle cx="{cx}" cy="{cy}" r="{r * 1.35:.0f}" fill="{MOON}" opacity=".18"/>' if glow and 0.06 < p < 0.94 else ''
    o += f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{dark}" stroke="{MOONC if p < .03 or p > .97 else "none"}" stroke-width="{max(2, r * .04):.0f}" stroke-dasharray="{"10 10" if p < .03 or p > .97 else "0"}"/>'
    k = math.cos(2 * math.pi * p); rx = abs(k) * r; top = f'{cx} {cy - r}'; bot = f'{cx} {cy + r}'
    if 0.02 < p < 0.98:
        if p <= 0.5: d = f'M{top} A{r} {r} 0 0 1 {bot} A{rx:.1f} {r} 0 0 {0 if k > 0 else 1} {top}Z'
        else: d = f'M{top} A{r} {r} 0 0 0 {bot} A{rx:.1f} {r} 0 0 {1 if k > 0 else 0} {top}Z'
        o += f'<path d="{d}" fill="{MOON}"/>'
        if 0.3 < p < 0.7 and not face:   # des cratères seulement quand on voit bien la Lune
            o += ''.join(f'<circle cx="{cx + dx * r:.0f}" cy="{cy + dy * r:.0f}" r="{rr * r:.0f}" fill="{MOONC}"/>' for dx, dy, rr in ((-.3, -.25, .14), (.25, .2, .18), (-.1, .45, .1)))
    if face and abs(p - .5) < .05:
        o += (f'<circle cx="{cx - r * .3:.0f}" cy="{cy - r * .1:.0f}" r="{r * .07:.0f}" fill="{HAIR}"/><circle cx="{cx + r * .3:.0f}" cy="{cy - r * .1:.0f}" r="{r * .07:.0f}" fill="{HAIR}"/>'
              f'<path d="M{cx - r * .25:.0f} {cy + r * .25:.0f} Q{cx} {cy + r * .45:.0f} {cx + r * .25:.0f} {cy + r * .25:.0f}" stroke="{HAIR}" stroke-width="{r * .06:.0f}" fill="none" stroke-linecap="round"/>')
    return o

def ciel(x, y, w, h, seed=3, rx=30):
    """Un morceau de ciel de nuit avec des étoiles."""
    import random
    R = random.Random(seed)
    st = ''.join(f'<circle cx="{x + R.random() * w:.0f}" cy="{y + R.random() * h:.0f}" r="{R.choice((2, 3, 4))}" fill="#fff" opacity="{R.choice((.5, .8, 1))}"/>' for _ in range(int(w * h / 9000)))
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{NIGHT}"/>{st}'

def soleil(cx, cy, r=90):
    rays = ''.join(f'<path d="M{cx} {cy - r * 1.25} V{cy - r * 1.6}" stroke="{SUNC}" stroke-width="{r * .16:.0f}" stroke-linecap="round" transform="rotate({a} {cx} {cy})"/>' for a in range(0, 360, 30))
    return rays + f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{SUNC}"/>'

def terre(cx, cy, r=80):
    return (f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="#3FA9E0"/>'
            f'<path d="M{cx - r * .2} {cy - r * .8} C{cx + r * .3} {cy - r * .7} {cx + r * .4} {cy - r * .2} {cx + r * .2} {cy + r * .1} C{cx} {cy + r * .4} {cx + r * .2} {cy + r * .7} {cx} {cy + r * .9} C{cx - r * .3} {cy + r * .5} {cx - r * .5} {cy} {cx - r * .6} {cy - r * .3} C{cx - r * .5} {cy - r * .6} {cx - r * .4} {cy - r * .75} {cx - r * .2} {cy - r * .8}Z" fill="#5DBB63"/>')

def empreinte(cx, cy, s=1, rot=0):
    """Une trace de pas de botte d'astronaute."""
    stripes = ''.join(f'<rect x="-34" y="{y}" width="68" height="10" rx="4" fill="#B9B0A0"/>' for y in range(-70, 80, 24))
    return (f'<g transform="translate({cx} {cy}) rotate({rot}) scale({s})"><ellipse cx="0" cy="0" rx="46" ry="100" fill="#D8D0C0"/>{stripes}</g>')

def pince(cx, cy, s=1, rot=0):
    """Une pince à linge (le repère qu'on déplace sur l'assiette)."""
    return (f'<g transform="translate({cx} {cy}) rotate({rot}) scale({s})"><rect x="-16" y="-90" width="32" height="180" rx="10" fill="{RED}"/>'
            f'<rect x="-20" y="-10" width="40" height="22" rx="6" fill="#9AA3B2"/><rect x="-4" y="-90" width="8" height="80" fill="#C2003F"/></g>')

def assiette(cx, cy, R=330, upto=8, peg=None, title=True):
    """L'assiette-calendrier : huit Lunes en cercle, la nouvelle lune en haut, une pince pour ce soir."""
    o = (f'<circle cx="{cx + 10}" cy="{cy + 14}" r="{R}" fill="#000" opacity=".08"/><circle cx="{cx}" cy="{cy}" r="{R}" fill="#fff" stroke="#E2D6C4" stroke-width="8"/>'
         f'<circle cx="{cx}" cy="{cy}" r="{R * .62:.0f}" fill="none" stroke="#EDE3D3" stroke-width="5"/>')
    rr = R * .15
    for i, (p, _) in enumerate(PH[:upto]):
        a = -math.pi / 2 + i * math.pi / 4; x = cx + math.cos(a) * R * .79; y = cy + math.sin(a) * R * .79
        o += moon(round(x), round(y), round(rr), p, dark='#3A3A3A')
    if title: o += text(cx, cy - 10, 'MA LUNE', int(R * .13), PUR) + text(cx, cy + R * .14, 'de ce soir', int(R * .09), '#7A6A80', 'nx')
    if peg is not None:
        a = -math.pi / 2 + peg * math.pi / 4; x = cx + math.cos(a) * (R + 20); y = cy + math.sin(a) * (R + 20)
        o += pince(round(x), round(y), R / 420, math.degrees(a) + 90)
    return o
