"""Éléments de l'épisode « Les jours de la semaine » : la chenille des jours, le calendrier, le soleil et la lune."""
from draw import *
PINK, ORANGE = '#F7A1C0', '#F28C28'
JOURS = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche']
JCOL = [TEALT, RED, GOLD, PUR, TEAL, ORANGE, PINK]

def rond(cx, cy, r, i, label=True, size=None, hl=False, dim=False):
    """Un rond de la chenille : sa couleur et le nom du jour."""
    c = JCOL[i]; size = size or int(r * .42)
    size = int(min(size, r * 1.66 / (width(JOURS[i], 100) / 100)))
    o = f'<circle cx="{cx}" cy="{cy}" r="{r + 26}" fill="{c}" opacity=".25" [[PULSE {cx} {cy}]]/>' if hl else ''
    o += f'<circle cx="{cx + 6}" cy="{cy + 8}" r="{r}" fill="#000" opacity=".08"/><circle cx="{cx}" cy="{cy}" r="{r}" fill="{c}" stroke="#fff" stroke-width="{max(4, r * .07):.0f}"/>'
    if label: o += text(cx, cy + size * .35, JOURS[i], size, '#fff')
    return f'<g opacity="{.3 if dim else 1}">{o}</g>'

def tete(cx, cy, r, look=1):
    """La tête de la chenille : antennes, yeux, sourire."""
    return (f'<path d="M{cx - r * .35} {cy - r * .8} Q{cx - r * .6} {cy - r * 1.5} {cx - r * .8} {cy - r * 1.6}" stroke="{PUR}" stroke-width="{r * .1:.0f}" fill="none" stroke-linecap="round"/>'
            f'<path d="M{cx + r * .35} {cy - r * .8} Q{cx + r * .6} {cy - r * 1.5} {cx + r * .8} {cy - r * 1.6}" stroke="{PUR}" stroke-width="{r * .1:.0f}" fill="none" stroke-linecap="round"/>'
            f'<circle cx="{cx - r * .8}" cy="{cy - r * 1.6}" r="{r * .14:.0f}" fill="{RED}"/><circle cx="{cx + r * .8}" cy="{cy - r * 1.6}" r="{r * .14:.0f}" fill="{RED}"/>'
            f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="#5DBB63" stroke="#fff" stroke-width="{max(4, r * .07):.0f}"/>'
            f'<circle cx="{cx - r * .32 + look * r * .06:.0f}" cy="{cy - r * .15:.0f}" r="{r * .2:.0f}" fill="#fff"/><circle cx="{cx + r * .32 + look * r * .06:.0f}" cy="{cy - r * .15:.0f}" r="{r * .2:.0f}" fill="#fff"/>'
            f'<circle cx="{cx - r * .28 + look * r * .1:.0f}" cy="{cy - r * .13:.0f}" r="{r * .1:.0f}" fill="{HAIR}"/><circle cx="{cx + r * .36 + look * r * .1:.0f}" cy="{cy - r * .13:.0f}" r="{r * .1:.0f}" fill="{HAIR}"/>'
            f'<path d="M{cx - r * .35} {cy + r * .3} Q{cx} {cy + r * .65} {cx + r * .35} {cy + r * .3}" stroke="{HAIR}" stroke-width="{r * .08:.0f}" fill="none" stroke-linecap="round"/>')

def chenille(x0=260, y=600, r=110, n=7, today=None, hl=None, wave=True, label=True, gap=None, clip=False):
    """La chenille des jours : sept ronds (lundi en queue) et la tête au bout. today = indice du trombone."""
    gap = gap or r * 2.05; o = []
    for i in range(n):
        cx = x0 + i * gap; cy = y + (-r * .22 if i % 2 else 0) if wave else y
        o.append(rond(round(cx), round(cy), r, i, label, hl=(hl == i), dim=(hl is not None and hl != i)))
        if today == i:
            o.append(trombone(round(cx), round(cy - r - 18), r / 110))
    o.append(tete(round(x0 + n * gap), y - r * .1, r * 1.05))
    return ''.join(o)

def trombone(cx, cy, s=1):
    """Le trombone qui montre « aujourd'hui »."""
    return (f'<g transform="translate({cx} {cy}) scale({s})"><path d="M-12 30 V-40 a16 16 0 0 1 32 0 V40 a22 22 0 0 1 -44 0 V-20" stroke="#8A96A8" stroke-width="9" fill="none" stroke-linecap="round"/></g>'
            + pill(cx, cy - 110 * s, "aujourd'hui", RED, int(24 * s)))

def soleil(cx, cy, r=70):
    rays = ''.join(f'<path d="M{cx} {cy - r * 1.25} V{cy - r * 1.6}" stroke="{YEL}" stroke-width="{r * .16:.0f}" stroke-linecap="round" transform="rotate({a} {cx} {cy})"/>' for a in range(0, 360, 45))
    return rays + f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{YEL}"/>'

def lune(cx, cy, r=60):
    return f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="#FFF1B8"/><circle cx="{cx + r * .45:.0f}" cy="{cy - r * .25:.0f}" r="{r * .85:.0f}" fill="#2E2366"/>'

def bebe(cx, cy, s=1):
    """Un bébé dans son pagne (pour l'histoire des prénoms du jour)."""
    return (f'<g transform="translate({cx} {cy}) scale({s})"><path d="M-110 20 Q0 -40 110 20 Q120 120 0 130 Q-120 120 -110 20Z" fill="{RED}"/>'
            + ''.join(f'<circle cx="{x}" cy="{y}" r="12" fill="{YEL}"/>' for x, y in ((-60, 50), (0, 80), (60, 50), (-20, 20), (40, 20)))
            + f'<circle cx="0" cy="-40" r="62" fill="{SKIN}"/><circle cx="-6" cy="-100" r="14" fill="{HAIR}"/>'
            f'<path d="M-30 -44 q8 6 16 0 M14 -44 q8 6 16 0" stroke="{HAIR}" stroke-width="5" fill="none" stroke-linecap="round"/>'
            f'<path d="M-12 -14 q12 8 24 0" stroke="#3A1410" stroke-width="4" fill="none" stroke-linecap="round"/></g>')
