"""Décors de la méditation du soir : le fleuve au coucher du soleil puis la nuit, silhouettes d'animaux, lucioles."""
import random
import anim
from draw import text, amara, YEL, RED, PUR, TEAL, CREAM, SKIN, HAIR

# ciel : coucher de soleil -> crépuscule -> nuit -> nuit profonde
SKIES = [('#4D0065', '#C2185B', '#FEBD57'), ('#2B1550', '#7A2E6E', '#E9805A'),
         ('#0E0B2E', '#22164A', '#4A2A6B'), ('#06061C', '#110F33', '#2A1A4F')]
INK = ['#2A0E2E', '#22102E', '#120A26', '#0B0820']        # silhouettes, un peu plus froides la nuit
WATER = [('#F4A45B', '#7A1F5C'), ('#C66A6A', '#3A1A4E'), ('#3E2A6E', '#120B30'), ('#2A1F5A', '#08071E')]
HOR = 600     # ligne d'horizon

def _defs(st):
    a, b, c = SKIES[st]; w1, w2 = WATER[st]
    return (f'<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{a}"/>'
            f'<stop offset=".62" stop-color="{b}"/><stop offset="1" stop-color="{c}"/></linearGradient>'
            f'<linearGradient id="wat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{w1}"/><stop offset="1" stop-color="{w2}"/></linearGradient>'
            '<radialGradient id="sun"><stop offset="0" stop-color="#FFF4C8"/><stop offset=".45" stop-color="#FFD36E"/>'
            '<stop offset=".7" stop-color="#FEBD57" stop-opacity=".35"/><stop offset="1" stop-color="#FEBD57" stop-opacity="0"/></radialGradient>'
            '<radialGradient id="moon"><stop offset="0" stop-color="#FFFBEA"/><stop offset=".42" stop-color="#F6EBC8"/>'
            '<stop offset=".55" stop-color="#F6EBC8" stop-opacity=".25"/><stop offset="1" stop-color="#F6EBC8" stop-opacity="0"/></radialGradient>'
            '<radialGradient id="lu"><stop offset="0" stop-color="#FFE98A"/><stop offset=".35" stop-color="#FFD84A" stop-opacity=".55"/>'
            '<stop offset="1" stop-color="#FFD84A" stop-opacity="0"/></radialGradient>'
            '<radialGradient id="br"><stop offset="0" stop-color="#FFF6D8" stop-opacity=".95"/><stop offset=".55" stop-color="#FFE3A0" stop-opacity=".55"/>'
            '<stop offset="1" stop-color="#FFE3A0" stop-opacity="0"/></radialGradient>'
            '<radialGradient id="brb"><stop offset="0" stop-color="#E6F7FF" stop-opacity=".9"/><stop offset=".55" stop-color="#9FE3E0" stop-opacity=".45"/>'
            '<stop offset="1" stop-color="#9FE3E0" stop-opacity="0"/></radialGradient></defs>')

def _stars(st):
    if st < 1: return ''
    r = random.Random(7); o = []
    for k in range(70 if st >= 2 else 25):
        x, y, s = r.randint(10, 1910), r.randint(10, HOR - 90), r.choice([2, 2, 3, 3, 4])
        o.append(f'<circle cx="{x}" cy="{y}" r="{s}" fill="#FFF7DD" [[TW {r.random():.2f}]]/>')
    return f'<g opacity="{0.45 if st == 1 else 1}">{"".join(o)}</g>'

def _sky_light(st):
    if st == 0: return '<circle cx="1180" cy="575" r="230" fill="url(#sun)"/>'
    if st == 1: return '<circle cx="1180" cy="640" r="210" fill="url(#sun)" opacity=".7"/>'
    return '<circle cx="1450" cy="190" r="150" fill="url(#moon)"/>'

def _hills(st):
    k = INK[st]
    return (f'<path d="M0 {HOR-10} C200 {HOR-70} 380 {HOR-60} 560 {HOR-20} S900 {HOR-40} 1100 {HOR-15} S1500 {HOR-80} 1700 {HOR-35} S1880 {HOR-20} 1920 {HOR-30} V{HOR+50} H0Z" fill="{k}" opacity=".55"/>'
            f'<path d="M0 {HOR+10} C300 {HOR-20} 600 {HOR+5} 900 {HOR-5} S1500 {HOR-25} 1920 {HOR+5} V{HOR+60} H0Z" fill="{k}" opacity=".8"/>')

def _river(st):
    sheen = ['#FFE3A0', '#F7B58A', '#9C8BD6', '#7C74C2'][st]
    waves = ''.join(f'<path d="M{x} {y} q30 -9 60 0 t60 0" stroke="{sheen}" stroke-width="4" fill="none" stroke-linecap="round" opacity="{op}"/>'
                    for y, op, dx in [(668, .55, 0), (700, .45, 70), (738, .4, 30), (776, .35, 110)]
                    for x in range(-240 + dx, 2160, 240))
    refl = ''
    if st <= 1:
        refl = ''.join(f'<rect x="{1180 - w/2}" y="{y}" width="{w}" height="6" rx="3" fill="#FFE9B0" opacity="{.55 - i*.06}"/>'
                       for i, (y, w) in enumerate([(650, 260), (672, 200), (694, 240), (718, 150), (744, 180), (772, 110)]))
    elif st >= 2:
        refl = ''.join(f'<rect x="{1450 - w/2}" y="{y}" width="{w}" height="5" rx="2.5" fill="#F6EBC8" opacity="{.45 - i*.06}"/>'
                       for i, (y, w) in enumerate([(660, 120), (690, 90), (722, 110), (756, 70)]))
    return (f'<path d="M0 {HOR+30} C500 {HOR+10} 1400 {HOR+40} 1920 {HOR+20} V830 H0Z" fill="url(#wat)"/>{refl}'
            f'<g [[FLOW 18 240]]>{waves}</g>')

def _bank(st):
    k = INK[st]
    tufts = ''.join(f'<path d="M{x} 842 l-8 -46 l14 34 l6 -58 l8 56 l12 -40 l-4 54Z" fill="{k}"/>' for x in range(30, 1900, 115))
    return f'<path d="M0 820 C400 800 900 836 1300 812 S1800 806 1920 818 V1080 H0Z" fill="{k}"/>{tufts}'

def baobab(st, x=330, y=830, s=1.0):
    k = INK[st]
    g = (f'<path d="M-95 0 C-70 -110 -80 -230 -60 -330 L-140 -420 L-120 -428 L-40 -360 L-30 -470 L-10 -470 L0 -370 L60 -480 L80 -470 '
         f'L40 -350 L150 -430 L165 -415 L70 -320 C70 -220 70 -110 95 0Z" fill="{k}"/>'
         + ''.join(f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="{k}"/>' for cx, cy, rx, ry in
                   [(-140, -432, 70, 30), (-30, -480, 80, 32), (70, -490, 70, 28), (160, -432, 70, 30)]))
    return f'<g transform="translate({x} {y}) scale({s})">{g}</g>'

def palm(st, x=1700, y=830, nest=False):
    k = INK[st]
    fr = ''.join(f'<path d="M0 0 Q{dx*.5} {dy-60} {dx} {dy}" stroke="{k}" stroke-width="14" fill="none" stroke-linecap="round"/>'
                 f'<path d="M0 0 Q{dx*.5} {dy-60} {dx} {dy}" stroke="{k}" stroke-width="40" fill="none" stroke-dasharray="6 16" opacity=".9"/>'
                 for dx, dy in [(-230, 60), (-180, -60), (-40, -130), (120, -110), (220, 20), (150, 110)])
    nests = ''
    if nest:
        nests = (f'<g [[SWAY -150 30 4]]><path d="M-150 30 V70" stroke="{k}" stroke-width="5"/>'
                 f'<ellipse cx="-150" cy="120" rx="42" ry="54" fill="#7A5A2A"/><ellipse cx="-150" cy="120" rx="42" ry="54" fill="none" stroke="#5A3F18" stroke-width="5" stroke-dasharray="10 8"/>'
                 f'<ellipse cx="-150" cy="166" rx="15" ry="11" fill="#2A1A0A"/></g>'
                 f'<g [[SWAY 180 30 3 1.3]]><path d="M180 30 V80" stroke="{k}" stroke-width="5"/>'
                 f'<ellipse cx="180" cy="122" rx="34" ry="44" fill="#7A5A2A"/><ellipse cx="180" cy="160" rx="12" ry="9" fill="#2A1A0A"/></g>')
    return (f'<g transform="translate({x} {y})"><path d="M0 0 C-10 -150 30 -300 0 -470" stroke="{k}" stroke-width="34" fill="none" stroke-linecap="round"/>'
            f'<g transform="translate(0 -470)">{fr}{nests}</g></g>')

def tisserin(x, y, s=1.0):
    """Le tisserin : petit oiseau jaune au masque noir, un brin d'herbe dans le bec."""
    g = (f'<path d="M-46 8 L-86 -8 L-80 14Z" fill="#C98E00"/><ellipse cx="0" cy="0" rx="48" ry="34" fill="{YEL}"/>'
         f'<path d="M-30 -6 Q0 -30 30 0 Q0 14 -30 -6Z" fill="#E0A100"/><circle cx="42" cy="-22" r="26" fill="{YEL}"/>'
         f'<path d="M30 -38 Q60 -40 64 -16 Q48 -4 30 -10Z" fill="#1A1208"/><circle cx="50" cy="-24" r="4" fill="#C23A1C"/>'
         f'<path d="M64 -22 L84 -16 L64 -10Z" fill="#2A1A0A"/><path d="M80 -16 q30 10 46 40" stroke="#9BC45A" stroke-width="5" fill="none" stroke-linecap="round"/>'
         f'<path d="M-6 32 l-4 18 M10 32 l4 18" stroke="#5A3F18" stroke-width="5" stroke-linecap="round"/>')
    return f'<g transform="translate({x} {y}) scale({s})"><g [[BOB 0.3 4]]>{g}</g></g>'

def elephant(st, x=760, y=828, s=1.0):
    """Maman éléphant qui boit au fleuve (silhouette, tournée vers la gauche)."""
    k = INK[st]
    g = (f'<ellipse cx="60" cy="-150" rx="150" ry="105" fill="{k}"/>'
         + ''.join(f'<rect x="{lx}" y="-90" width="52" height="96" rx="16" fill="{k}"/>' for lx in (-40, 20, 110, 160))
         + f'<path d="M200 -170 q40 20 30 80" stroke="{k}" stroke-width="9" fill="none"/>'
         f'<circle cx="-90" cy="-190" r="78" fill="{k}"/><path d="M-60 -250 C20 -270 40 -150 -20 -120 C-50 -110 -70 -150 -60 -250Z" fill="{k}" opacity=".95"/>'
         f'<path d="M-150 -170 C-190 -120 -180 -40 -150 10" stroke="{k}" stroke-width="40" fill="none" stroke-linecap="round"/>'
         f'<path d="M-140 -150 q-20 -8 -36 6" stroke="#F6EBC8" stroke-width="7" fill="none" stroke-linecap="round" opacity=".8"/>')
    return f'<g transform="translate({x} {y}) scale({s})"><g [[BREATH 60 -150 0.985 1.015]]>{g}</g></g>'

def tortue(st, x=1180, y=870, s=1.0, dx=0):
    k = '#3A2A1E' if st <= 1 else '#241A30'
    g = (f'<path d="M-90 0 A90 70 0 0 1 90 0Z" fill="#5E7A3A"/><path d="M-90 0 A90 70 0 0 1 90 0Z" fill="none" stroke="{k}" stroke-width="6"/>'
         f'<path d="M-45 -8 L-25 -50 L25 -50 L45 -8Z M-25 -50 L0 -68 L25 -50" stroke="#3E5424" stroke-width="5" fill="none"/>'
         f'<ellipse cx="112" cy="-16" rx="30" ry="22" fill="#7E9A52"/><circle cx="122" cy="-22" r="4" fill="{k}"/>'
         f'<rect x="-70" y="-6" width="30" height="28" rx="10" fill="#7E9A52"/><rect x="40" y="-6" width="30" height="28" rx="10" fill="#7E9A52"/>')
    return f'<g transform="translate({x + dx} {y}) scale({s})"><g [[BOB 0 2]]>{g}</g></g>'

def feuille(x=520, y=720, s=1.0, moving=False, vx=95, k=0.06):
    """Feuille de bananier posée sur l'eau, avec trois petits nuages gris (ce qui est lourd)."""
    clouds = ''.join(f'<g transform="translate({cx} {cy})"><circle cx="-14" cy="0" r="16" fill="#8A8494"/><circle cx="6" cy="-8" r="20" fill="#8A8494"/>'
                     f'<circle cx="24" cy="2" r="14" fill="#8A8494"/><rect x="-28" y="0" width="64" height="16" rx="8" fill="#8A8494"/></g>'
                     for cx, cy in [(-80, -34), (0, -40), (80, -32)])
    g = (f'<path d="M-170 0 C-110 -60 110 -60 170 0 C110 30 -110 30 -170 0Z" fill="#4FA35A"/>'
         f'<path d="M-170 0 H170" stroke="#2E7A3C" stroke-width="6"/>'
         + ''.join(f'<path d="M{xx} 0 l-18 -30 M{xx} 0 l-18 20" stroke="#2E7A3C" stroke-width="3"/>' for xx in range(-120, 160, 40))
         + clouds)
    if moving:
        return f'<g [[FLOAT {vx} {x} {y} {k}]]><g transform="scale({s})">{g}</g></g>'
    return f'<g transform="translate({x} {y}) scale({s})"><g [[BOB 0.2 4]]>{g}</g></g>'

def pirogue(st, x=1250, y=700, s=1.0):
    k = INK[st]
    g = (f'<path d="M-200 -10 Q0 40 200 -10 L180 10 Q0 46 -180 10Z" fill="{k}"/>'
         f'<circle cx="20" cy="-110" r="22" fill="{k}"/><path d="M0 -88 L40 -88 L44 -10 L-4 -10Z" fill="{k}"/>'
         f'<path d="M-60 -150 L90 40" stroke="{k}" stroke-width="8" stroke-linecap="round"/>')
    return f'<g transform="translate({x} {y}) scale({s})"><g [[SWAY 0 0 1.6]]>{g}</g></g>'

def hippo(st, x=600, y=742, s=1.0):
    """L'hippopotame qui dort dans l'eau : on ne voit que son dos, ses oreilles et ses yeux fermés."""
    k = '#3B2E55' if st >= 2 else '#5A3A5E'; rip = '#9C8BD6' if st >= 2 else '#F7B58A'
    g = (f'<path d="M-130 0 A130 42 0 0 1 130 0Z" fill="{k}"/><path d="M-200 0 A72 46 0 0 1 -56 0Z" fill="{k}"/>'
         f'<circle cx="-160" cy="-40" r="12" fill="{k}"/><circle cx="-108" cy="-42" r="12" fill="{k}"/>'
         f'<path d="M-160 -18 q10 8 20 0 M-118 -20 q10 8 20 0" stroke="#F6EBC8" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>'
         f'<path d="M-230 6 q40 -8 80 0 M-60 6 q60 -8 120 0 M100 6 q40 -8 70 0" stroke="{rip}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".6"/>')
    return f'<g transform="translate({x} {y}) scale({s})"><g [[BOB 0.5 3]]>{g}</g></g>'

def hibou(st, x=492, y=372, s=1.3):
    k = INK[st]
    g = (f'<ellipse cx="0" cy="0" rx="38" ry="50" fill="{k}"/><path d="M-30 -40 L-26 -66 L-8 -46Z M30 -40 L26 -66 L8 -46Z" fill="{k}"/>'
         f'<circle cx="-15" cy="-18" r="11" fill="#FFD84A"/><circle cx="15" cy="-18" r="11" fill="#FFD84A"/>'
         f'<circle cx="-15" cy="-18" r="4" fill="{k}"/><circle cx="15" cy="-18" r="4" fill="{k}"/><path d="M-5 -4 L0 6 L5 -4Z" fill="#E0A100"/>')
    return f'<g transform="translate({x} {y}) scale({s})"><g [[BOB 0.9 2]]>{g}</g></g>'

def amara_calme(x=1560, y=640, s=0.55):
    """Amara debout au bord du fleuve, les yeux fermés, qui respire."""
    a = amara(x, y, s, L='down', R='down')
    a = a.replace('[[EYES 0.0]]', anim.EYES_SHUT).replace('[[MOUTH smile]]', anim.MOUTHS['smile'])
    return a

def amara_dort(x=960, y=905, s=1.0):
    """Amara endormie sur sa natte, sous un pagne wax."""
    hair = ''.join(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{HAIR}"/>' for cx, cy, r in
                   [(-120, -40, 44), (-110, 20, 44), (-80, -80, 42), (-140, -5, 40)])
    wax = ''.join(f'<circle cx="{cx}" cy="{cy}" r="16" fill="{YEL}"/><circle cx="{cx}" cy="{cy}" r="7" fill="{RED}"/>'
                  for cx in range(10, 560, 60) for cy in (-40, 10) if (cx // 60 + (cy > 0)) % 2 == 0)
    g = (f'<rect x="-260" y="40" width="900" height="40" rx="12" fill="#C9A36A"/>'
         + ''.join(f'<path d="M{xx} 42 V78" stroke="#A9834A" stroke-width="5"/>' for xx in range(-240, 640, 40))
         + f'<ellipse cx="-90" cy="20" rx="130" ry="40" fill="#F6EBC8"/>{hair}'
         f'<circle cx="-60" cy="-10" r="70" fill="{SKIN}"/>'
         f'<path d="M-92 -12 q12 9 24 0 M-44 -12 q12 9 24 0" stroke="{HAIR}" stroke-width="5" fill="none" stroke-linecap="round"/>'
         f'<path d="M-72 22 q12 8 24 0" stroke="#3A1410" stroke-width="4" fill="none" stroke-linecap="round"/>'
         f'<circle cx="-100" cy="10" r="11" fill="{RED}" opacity=".4"/><circle cx="-18" cy="10" r="11" fill="{RED}" opacity=".4"/>'
         f'<g [[BREATH 300 40 1 1.03]]><path d="M0 -70 Q300 -95 600 -40 L610 40 H-10Z" fill="{PUR}"/>'
         f'<path d="M0 -70 Q300 -95 600 -40 L610 40 H-10Z" fill="none" stroke="{TEAL}" stroke-width="8"/>{wax}</g>')
    return f'<g transform="translate({x} {y}) scale({s})">{g}</g>'

def souffle(mode, gold=True, cx=960, cy=310, r=170, word=None):
    """Le rond qui respire : grandit quand on inspire, rapetisse quand on souffle."""
    s0, s1 = (0.5, 1.0) if mode == 'in' else (1.0, 0.5) if mode == 'out' else (0.75, 0.75)
    g = f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="url(#{"br" if gold else "brb"})"/><circle cx="{cx}" cy="{cy}" r="{r*.62}" fill="none" stroke="#FFF6D8" stroke-width="5" opacity=".7"/>'
    out = f'<g [[BREATH {cx} {cy} {s0} {s1}]]>{g}</g>'
    if word: out += text(cx, cy + r + 80, word, 64, '#FFF6D8', 'semi')
    return out

def scene(st, *els, cap=None, fire=0, extra_back=''):
    """Un écran complet : ciel, astre, étoiles, collines, fleuve, berge, puis les éléments (déjà dessinés)."""
    body = (f'<rect width="1920" height="1080" fill="url(#sky)"/>{_stars(st)}{_sky_light(st)}{extra_back}{_hills(st)}{_river(st)}'
            + ''.join(e for e in els if e and e.startswith('<!--back-->'))
            + _bank(st) + ''.join(e for e in els if e and not e.startswith('<!--back-->'))
            + (f'[[GLOW 3 {fire} 380 1000]]' if fire else '')
            + (text(960, 100, cap, 54, '#FFF6D8', 'semi', op=.9) if cap else ''))
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080">'
            + _defs(st) + body + '<!--P--></svg>')

def back(el):
    """Élément placé derrière la berge (dans l'eau)."""
    return '<!--back-->' + el

def fade(el, delay=0.0, dur=1.6):
    return f'<g [[FADEIN {delay} {dur}]]>{el}</g>'
