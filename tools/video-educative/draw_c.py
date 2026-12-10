"""Éléments de l'épisode « Le C caméléon » : Cali le caméléon, la tente des deux sons, cacao, citron, calebasse, noix de cola."""
from draw import *
from draw_afro import baobab, note, WOOD, WOOD2, GREEN
from draw_nez import AFR
CK, CS = RED, TEALT              # C dur « k » en rouge, C doux « s » en vert
CAM = {'k': ('#F30041', '#A8002D', '#FF8FA6'), 's': ('#00CFBF', '#00897E', '#8FF0E6'), 'n': ('#FEBD57', '#D98A00', '#FFE3A8')}

def cali(cx, cy, s=1, mode='n', tongue=False):
    """Cali le caméléon, tourné vers la droite, sur sa branche. mode : k (rouge), s (vert), n (jaune, avant la leçon)."""
    c, d, l = CAM[mode]
    leg = lambda x, b: f'<path d="M{x} 40 Q{x + b} 80 {x + b * 2} 108" stroke="{d}" stroke-width="22" fill="none" stroke-linecap="round"/>'
    g = (f'<path d="M-150 30 C-270 50 -310 -50 -250 -100 C-195 -140 -138 -90 -165 -55 C-185 -32 -214 -52 -204 -72" stroke="{c}" stroke-width="34" fill="none" stroke-linecap="round"/>'
         + leg(-110, -8) + leg(60, 8)
         + f'<path d="M-170 40 C-170 -95 60 -135 145 -45 C175 -10 160 55 120 62 L-130 62 C-160 60 -170 52 -170 40Z" fill="{c}" stroke="{d}" stroke-width="7"/>'
         + ''.join(f'<path d="M{x} -{80 - abs(x) * 0.15:.0f} l14 -22 l14 22" fill="{d}"/>' for x in (-120, -80, -40, 0, 40))
         + ''.join(f'<ellipse cx="{x}" cy="{y}" rx="16" ry="10" fill="{l}" opacity=".9"/>' for x, y in ((-110, -10), (-50, -40), (10, -20), (-70, 25), (60, 5)))
         + leg(-70, -6) + leg(100, 6)
         + f'<path d="M100 -55 C130 -150 230 -120 270 -25 C262 35 200 72 115 58Z" fill="{c}" stroke="{d}" stroke-width="7"/>'
         + f'<path d="M270 -25 Q240 8 200 22" stroke="{d}" stroke-width="6" fill="none" stroke-linecap="round"/>'
         + f'<circle cx="190" cy="-35" r="38" fill="{c}" stroke="{d}" stroke-width="7"/><circle cx="198" cy="-35" r="20" fill="#fff"/><circle cx="204" cy="-35" r="10" fill="{HAIR}"/>'
         + f'<circle cx="150" cy="20" r="14" fill="{RED if mode != "k" else YEL}" opacity=".4"/>')
    if tongue:
        g += f'<path d="M262 0 Q360 -10 430 -40" stroke="#F7A1C0" stroke-width="14" fill="none" stroke-linecap="round"/><circle cx="436" cy="-42" r="18" fill="#F7A1C0"/>'
    br = (f'<path d="M-330 118 Q0 96 340 124" stroke="{WOOD}" stroke-width="26" fill="none" stroke-linecap="round"/>'
          f'<ellipse cx="-300" cy="96" rx="40" ry="18" fill="{GREEN}" transform="rotate(-25 -300 96)"/><ellipse cx="310" cy="100" rx="40" ry="18" fill="{GREEN}" transform="rotate(25 310 100)"/>')
    return f'<g data-char="cali" transform="translate({cx} {cy}) scale({s})">{br}<g [[BOB 0.3 4]]>{g}</g></g>'

def bigc(cx, cy, size=300, col=PUR):
    return text(cx, cy + size * 0.35, 'C', size, col)

def tente(cx, cy, mode, s=1, vowel=None):
    """La tente des deux sons (le bricolage) vue de face : un côté rouge « k », un côté vert « s »."""
    col = CK if mode == 'k' else CS
    lab = 'ca co cu' if mode == 'k' else 'ce ci cy'
    g = (f'<path d="M-230 260 L-170 -250 L170 -250 L230 260Z" fill="#fff" stroke="{col}" stroke-width="10" stroke-linejoin="round"/>'
         f'<rect x="-170" y="-250" width="340" height="70" fill="{col}"/>' + text(0, -198, lab, 50, '#fff')
         + f'<g transform="translate(-10 -60) scale(.38)">' + cali(0, 0, 1, mode).replace('data-char="cali"', '') + '</g>'
         + text(-60, 215, 'C', 190, PUR) + text(70, 215, 'k' if mode == 'k' else 's', 150, col))
    if vowel:
        g += card(260, 30, 150, 190, col, sw=7, rx=18) + text(335, 170, vowel, 130, col)
    return f'<g transform="translate({cx} {cy}) scale({s})">{g}</g>'

# ---------- objets ----------
def cacao(cx, cy, s=1):
    ridges = ''.join(f'<path d="M{x} -110 Q{x * 1.25} 0 {x} 110" stroke="#B5531A" stroke-width="6" fill="none"/>' for x in (-40, 0, 40))
    return (f'<g transform="translate({cx} {cy}) scale({s})"><path d="M0 -140 C80 -120 95 -20 80 50 C65 110 30 140 0 145 C-30 140 -65 110 -80 50 C-95 -20 -80 -120 0 -140Z" fill="#E8862D" stroke="#9A4512" stroke-width="7"/>'
            f'{ridges}<path d="M0 -140 L0 -175" stroke="{WOOD2}" stroke-width="12" stroke-linecap="round"/></g>')

def citron(cx, cy, s=1):
    return (f'<g transform="translate({cx} {cy}) scale({s})"><path d="M-110 0 C-100 -70 100 -70 110 0 C100 70 -100 70 -110 0Z" fill="#FFE14D" stroke="{GOLD}" stroke-width="7"/>'
            f'<path d="M-110 0 l-22 0 M110 0 l22 0" stroke="{GOLD}" stroke-width="12" stroke-linecap="round"/><ellipse cx="-30" cy="-28" rx="30" ry="10" fill="#fff" opacity=".6"/>'
            f'<ellipse cx="30" cy="-75" rx="34" ry="14" fill="{GREEN}" transform="rotate(-20 30 -75)"/></g>')

def calebasse(cx, cy, s=1):
    return (f'<g transform="translate({cx} {cy}) scale({s})"><path d="M-30 -150 C-30 -110 -40 -95 -60 -80 C-140 -20 -130 120 0 130 C130 120 140 -20 60 -80 C40 -95 30 -110 30 -150Z" fill="#E9B45A" stroke="{WOOD}" stroke-width="7"/>'
            f'<path d="M-95 20 H95" stroke="{WOOD}" stroke-width="8" stroke-dasharray="16 10"/><path d="M-80 60 l20 -22 l20 22 l20 -22 l20 22 l20 -22 l20 22 l20 -22 l20 22" stroke="{PUR}" stroke-width="7" fill="none"/></g>')

def cola(cx, cy, s=1):
    return (f'<g transform="translate({cx} {cy}) scale({s})"><path d="M-80 -10 C-80 -80 0 -95 10 -40 C20 20 -20 70 -60 60 C-80 55 -82 30 -80 -10Z" fill="#E7A9A0" stroke="#9A4A3A" stroke-width="7"/>'
            f'<path d="M20 -50 C50 -100 120 -70 110 0 C100 60 40 80 20 40 C10 20 10 -20 20 -50Z" fill="#F2E3B5" stroke="#9A7A3A" stroke-width="7"/></g>')

def cuillere(cx, cy, s=1):
    return (f'<g transform="translate({cx} {cy}) scale({s}) rotate(-30)"><ellipse cx="0" cy="-90" rx="55" ry="75" fill="#C9D3DD" stroke="#7D8A98" stroke-width="7"/>'
            f'<rect x="-14" y="-20" width="28" height="200" rx="14" fill="#C9D3DD" stroke="#7D8A98" stroke-width="7"/></g>')

def ciel(cx, cy, s=1):
    return (f'<g transform="translate({cx} {cy}) scale({s})"><rect x="-150" y="-110" width="300" height="220" rx="30" fill="#BFE6FF"/>'
            f'<circle cx="60" cy="-30" r="40" fill="{YEL}"/><path d="M-110 50 a40 40 0 0 1 60 -40 a50 50 0 0 1 90 20 a30 30 0 0 1 10 60 H-100 a30 30 0 0 1 -10 -40Z" fill="#fff"/></g>')

PAYS = {'Côte d\'Ivoire': (21, 44), 'Cameroun': (44, 48), 'Congo': (50, 58), 'Centrafrique': (55, 45)}
def afrique_c(cx, cy, size, pins):
    """pins : (pays, 'k' ou 's')."""
    k = size / 100
    o = f'<g transform="translate({cx - size / 2} {cy - size / 2}) scale({k})"><path d="{AFR}" fill="#F6D9A6" stroke="{GOLD}" stroke-width=".9" stroke-linejoin="round"/></g>'
    for name, m in pins:
        px, py = PAYS[name]
        o += f'<circle cx="{cx - size / 2 + px * k:.0f}" cy="{cy - size / 2 + py * k:.0f}" r="20" fill="{CK if m == "k" else CS}" stroke="#fff" stroke-width="5"/>'
    return o

def cyclone(cx, cy, s=1):
    return (f'<g transform="translate({cx} {cy}) scale({s})">' + ''.join(f'<path d="M{-90+i*15} {-80+i*55} Q0 {-110+i*55} {90-i*20} {-80+i*55}" stroke="#7D8A98" stroke-width="16" fill="none" stroke-linecap="round"/>' for i in range(4))
            + '<path d="M0 140 q-20 -20 0 -40" stroke="#7D8A98" stroke-width="16" fill="none" stroke-linecap="round"/></g>')

def cerceau(cx, cy, s=1):
    return f'<g transform="translate({cx} {cy}) scale({s})"><circle r="100" fill="none" stroke="{YEL}" stroke-width="22"/><circle r="100" fill="none" stroke="{RED}" stroke-width="22" stroke-dasharray="40 40"/></g>'
