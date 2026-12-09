"""Le grand quiz des fêtes : formes des réponses, cartes, minuteur, kinara, équipes-tissus, décor de fête."""
from draw import *
from draw_afro import baobab, djembe, GREEN, WOOD, WOOD2

SGREEN = '#2FA84F'                      # carré vert (réponse B)
SHAPE_COL = [RED, SGREEN, YEL]
SHAPE_TXT = [RED, SGREEN, GOLD]          # pour du texte lisible
KRED, KBLK, KGRN = '#C8102E', '#1E1E1E', '#1F8A3B'   # couleurs du kinara
TEAMS = [('Bogolan', '#3B2416', 'Mali'), ('Kuba', '#C9A66B', 'RD Congo'), ('Ndop', '#1B2A6B', 'Cameroun'), ('Kanga', '#D81B60', 'Kenya, Tanzanie')]

def shape(i, cx, cy, r, col=None, stroke='#fff', sw=0):
    c = col or SHAPE_COL[i]; st = f' stroke="{stroke}" stroke-width="{sw}"' if sw else ''
    if i == 0: return f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{c}"{st}/>'
    if i == 1: return f'<rect x="{cx - r*.9}" y="{cy - r*.9}" width="{r*1.8}" height="{r*1.8}" rx="{r*.18}" fill="{c}"{st}/>'
    return f'<path d="M{cx} {cy - r*1.05} L{cx + r*1.1} {cy + r*.85} L{cx - r*1.1} {cy + r*.85}Z" fill="{c}" stroke-linejoin="round"{st}/>'

def wrap(s, maxw, size, font='black'):
    out, cur = [], ''
    for w in s.split():
        t = (cur + ' ' + w).strip()
        if width(t, size, font) > maxw and cur: out.append(cur); cur = w
        else: cur = t
    return out + [cur] if cur else out

def para(cx, y, s, maxw, size, fill=PUR, font='black', lh=1.22, maxlines=3):
    while True:
        rows = wrap(s, maxw, size, font)
        if len(rows) <= maxlines or size < 30: break
        size -= 3
    return ''.join(text(cx, y + k * size * lh, r, size, fill, font) for k, r in enumerate(rows)), len(rows) * size * lh

def answer(i, label, x, y, w, h, state=None):
    """state : None (neutre), 'good' (bonne réponse), 'dim' (grisée)."""
    col = SHAPE_COL[i]; dim = state == 'dim'
    o = ''
    if state == 'good': o += f'<rect x="{x-14}" y="{y-14}" width="{w+28}" height="{h+28}" rx="40" fill="{SGREEN}" opacity=".22"/>'
    o += card(x, y, w, h, '#D9CFDD' if dim else col, fill='#F4EFF3' if dim else '#fff', sw=8 if state == 'good' else 6, rx=30)
    o += shape(i, x + h / 2, y + h / 2, h * .28, '#CFC4D3' if dim else None)
    tw = w - h - 40
    size = 56
    while width(label, size, 'nx') > tw and size > 30: size -= 2
    rows = [label] if width(label, size, 'nx') <= tw else wrap(label, tw, size, 'nx')[:2]
    for k, r in enumerate(rows):
        o += text(x + h + 10, y + h / 2 + size * .36 + (k - (len(rows) - 1) / 2) * size * 1.12, r, size, '#B5A9BA' if dim else PUR, 'nx', 'start')
    if state == 'good': o += check(x + w - 50, y + 46, 40)
    return o

def timer(k, cx=1760, cy=240, r=88):
    return (f'<circle cx="{cx}" cy="{cy}" r="{r+14}" fill="#fff" stroke="{RED}" stroke-width="10"/>'
            + text(cx, cy + r * .42, str(k), int(r * 1.2), RED, 'fr') + f'[[RING {cx} {cy} {r + 30}]]')

def gift(cx, cy, s=1, col=RED, rib=YEL):
    return (f'<g transform="translate({cx} {cy}) scale({s})"><rect x="-80" y="-40" width="160" height="120" rx="10" fill="{col}"/>'
            f'<rect x="-92" y="-70" width="184" height="40" rx="8" fill="{col}" stroke="#fff" stroke-width="4"/>'
            f'<rect x="-14" y="-70" width="28" height="150" fill="{rib}"/><path d="M0 -70 C-40 -120 -80 -100 -50 -72 M0 -70 C40 -120 80 -100 50 -72" stroke="{rib}" stroke-width="14" fill="none" stroke-linecap="round"/></g>')

def star(cx, cy, r=40, col=YEL, rot=0):
    import math
    pts = ' '.join(f'{cx + (r if k % 2 == 0 else r*.45) * math.sin(math.pi * k / 5 + rot):.1f},{cy - (r if k % 2 == 0 else r*.45) * math.cos(math.pi * k / 5 + rot):.1f}' for k in range(10))
    return f'<polygon points="{pts}" fill="{col}"/>'

def sapin(cx, cy, s=1):
    g = (f'<rect x="-18" y="150" width="36" height="50" fill="{WOOD}"/>'
         f'<path d="M0 -170 L110 0 H60 L140 150 H-140 L-60 0 H-110Z" fill="#1F8A3B"/>'
         + ''.join(f'<circle cx="{x}" cy="{y}" r="13" fill="{c}"/>' for x, y, c in [(-40, -30, RED), (30, 10, YEL), (-70, 100, TEAL), (60, 110, RED), (0, 70, PUR), (90, 60, YEL), (-20, -90, TEAL)])
         + f'<path d="M-90 40 Q0 80 95 30" stroke="{YEL}" stroke-width="6" fill="none" stroke-dasharray="4 10" stroke-linecap="round"/>' + star(0, -175, 42))
    return f'<g transform="translate({cx} {cy}) scale({s})">{g}</g>'

def palmier(cx, cy, s=1, deco=True):
    leaves = ''.join(f'<path d="M0 -300 Q{dx*.5} {-360 + dy*.3} {dx} {-300 + dy}" stroke="#1F8A3B" stroke-width="34" fill="none" stroke-linecap="round"/>'
                     for dx, dy in [(-190, 60), (-150, -40), (-40, -90), (80, -80), (170, -20), (200, 70)])
    g = f'<path d="M-20 0 Q-10 -150 0 -300 L18 -300 Q12 -150 20 0Z" fill="{WOOD}"/>{leaves}'
    if deco:
        g += ''.join(f'<circle cx="{x}" cy="{y}" r="12" fill="{c}"/>' for x, y, c in [(-150, -270, RED), (-80, -330, YEL), (60, -340, TEAL), (150, -280, RED), (190, -235, YEL)])
        g += star(0, -330, 38)
    return f'<g transform="translate({cx} {cy}) scale({s})">{g}</g>'

def bonnet(cx, cy, s=1):
    return (f'<g transform="translate({cx} {cy}) scale({s})"><path d="M-70 0 Q-40 -110 40 -120 Q90 -110 90 -40 L70 -50 Q60 -90 30 -85 Q20 -40 70 0Z" fill="{RED}"/>'
            f'<rect x="-85" y="-10" width="170" height="36" rx="18" fill="#fff"/><circle cx="92" cy="-40" r="24" fill="#fff"/></g>')

def kinara(cx, cy, s=1, lit=7, flames=True):
    """lit : nombre de bougies allumées, dans l'ordre noire, puis rouge/verte en alternant de l'intérieur vers l'extérieur."""
    order = [3, 2, 4, 1, 5, 0, 6]
    cols = [KRED, KRED, KRED, KBLK, KGRN, KGRN, KGRN]
    g = (f'<path d="M-330 40 Q0 110 330 40 L320 70 Q0 140 -320 70Z" fill="{WOOD}"/><rect x="-60" y="95" width="120" height="70" fill="{WOOD2}"/>'
         f'<rect x="-150" y="160" width="300" height="34" rx="12" fill="{WOOD}"/>')
    for k in range(7):
        x = -300 + k * 100; yb = 45 + abs(k - 3) * -4
        g += f'<rect x="{x-26}" y="{yb-12}" width="52" height="22" rx="6" fill="{WOOD2}"/>'
        g += f'<rect x="{x-20}" y="{yb-150}" width="40" height="140" rx="6" fill="{cols[k]}"/>'
        if flames and k in order[:lit]:
            g += (f'<ellipse cx="{x}" cy="{yb-178}" rx="30" ry="40" fill="{YEL}" opacity=".35"/>'
                  f'<path d="M{x} {yb-215} Q{x+20} {yb-180} {x} {yb-152} Q{x-20} {yb-180} {x} {yb-215}Z" fill="#FFB000"/>')
    return f'<g transform="translate({cx} {cy}) scale({s})">{g}</g>'

def fabric(i, x, y, w, h):
    """Petit échantillon du tissu de l'équipe i (motif simplifié)."""
    name, col, _ = TEAMS[i]; cid = f'fab{i}_{int(x)}_{int(y)}'
    pat = {0: f'<path d="M0 10 h40 M0 30 h40" stroke="#E8D9B5" stroke-width="5"/><circle cx="20" cy="20" r="4" fill="#E8D9B5"/>',
           1: f'<path d="M0 0 L20 20 L40 0 M0 40 L20 20 L40 40" stroke="#6B4A1F" stroke-width="5" fill="none"/>',
           2: f'<circle cx="20" cy="20" r="9" fill="none" stroke="#fff" stroke-width="4"/><path d="M0 0 L8 8 M40 40 L32 32" stroke="#fff" stroke-width="4"/>',
           3: f'<circle cx="20" cy="20" r="11" fill="{YEL}"/><circle cx="20" cy="20" r="5" fill="#2A1A12"/>'}[i]
    return (f'<defs><pattern id="{cid}" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="{col}"/>{pat}</pattern></defs>'
            f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="24" fill="url(#{cid})" stroke="#fff" stroke-width="6"/>')

def team_card(i, cx, y, w=360, h=420):
    name, col, origin = TEAMS[i]
    return (card(cx - w / 2, y, w, h, col, sw=7) + fabric(i, cx - w / 2 + 30, y + 30, w - 60, h - 190)
            + text(cx, y + h - 95, name, 60, PUR) + text(cx, y + h - 40, origin, 34, '#7A6A80', 'nb'))

def garland(y=150, n=24):
    o = f'<path d="M0 {y} ' + ' '.join(f'Q{80 + 160*k} {y + 60} {160 + 160*k} {y}' for k in range(12)) + '" stroke="#1F8A3B" stroke-width="8" fill="none"/>'
    for k in range(n):
        x = 40 + k * 80; yy = y + (28 if k % 2 == 0 else 22)
        o += f'<circle cx="{x}" cy="{yy}" r="13" fill="{[RED, YEL, TEAL, PUR][k % 4]}"/>'
    return o
