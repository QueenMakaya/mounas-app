"""L'alphabet des sons : lignes d'écriture, grande bouche qui montre le son, frise A-Z et 26 illustrations."""
from draw import *
from draw_afro import djembe, WOOD, WOOD2, GREEN
LIP, LIP2, INSIDE, TONGUE, TOOTH = '#9C3B33', '#B8524A', '#3A1410', '#E0566F', '#FFFDF7'

# lettre, nom (texte à l'écran), nom pour la voix brouillon, son affiché, son pour la voix brouillon,
# forme de bouche, mot (|x| = en rouge), mot dit, note éventuelle
ABC = [
    ('A', 'a',  'a',      'a',   'a',      'open',  '|a|nanas',       'ananas',     None),
    ('B', 'bé', 'bé',     'b',   'beu',    'closed','|b|anane',       'banane',     None),
    ('C', 'cé', 'cé',     'k',   'keu',    'back',  '|c|alebasse',    'calebasse',  'devant e et i, il fait « s » : citron'),
    ('D', 'dé', 'dé',     'd',   'deu',    'tongue','|d|ent',         'dent',       None),
    ('E', 'e',  'euh',    'e',   'euh',    'eu',    '|é|léphant',     'éléphant',   'avec un accent, é fait « é »'),
    ('F', 'èf', 'èf',     'fff', 'fffff',  'lip',   '|f|oufou',       'foufou',     None),
    ('G', 'gé', 'jé',     'g',   'gueu',   'back',  '|g|orille',      'gorille',    'devant e et i, il fait « j » : girafe'),
    ('H', 'ache','ache',  'chut','chut',   'chut',  '|h|ibou',        'hibou',      'le h ne fait pas de bruit'),
    ('I', 'i',  'i',      'i',   'i',      'smile', '|i|gname',       'igname',     None),
    ('J', 'ji', 'ji',     'j',   'jeu',    'pout2', '|j|us',          'jus',        None),
    ('K', 'ka', 'ka',     'k',   'keu',    'back',  '|k|ora',         'kora',       None),
    ('L', 'èl', 'èl',     'lll', 'lllle',  'tongue','|l|ion',         'lion',       None),
    ('M', 'èm', 'èm',     'mmm', 'mmmm',   'closed','|m|angue',       'mangue',     None),
    ('N', 'èn', 'èn',     'nnn', 'nnnne',  'tongue','|n|oix de coco', 'noix de coco', None),
    ('O', 'o',  'o',      'o',   'o',      'round', '|o|range',       'orange',     None),
    ('P', 'pé', 'pé',     'p',   'peu',    'closed','|p|irogue',      'pirogue',    None),
    ('Q', 'ku', 'ku',     'k',   'keu',    'back',  '|qu|atre',       'quatre',     'q + u fait « k »'),
    ('R', 'èr', 'èr',     'rrr', 'rrreu',  'back',  '|r|iz',          'riz',        None),
    ('S', 'èss','èss',    'sss', 'ssss',   'smile', '|s|oleil',       'soleil',     None),
    ('T', 'té', 'té',     't',   'teu',    'tongue','|t|ortue',       'tortue',     None),
    ('U', 'u',  'u',      'u',   'u',      'pout',  '|u|nivers',      'univers',    None),
    ('V', 'vé', 'vé',     'vvv', 'vvvv',   'lip',   '|v|élo',         'vélo',       None),
    ('W', 'double vé', 'double vé', 'ou', 'ou', 'round', '|w|ax', 'wax', 'il fait souvent « ou »'),
    ('X', 'iks','iks',    'ks',  'ksss',   'smile', '|x|ylophone',    'xylophone',  None),
    ('Y', 'i grec', 'i grec', 'i', 'i',    'smile', 'st|y|lo',        'stylo',      'le y fait souvent « i »'),
    ('Z', 'zèd','zèd',    'zzz', 'zzzz',   'smile', '|z|èbre',        'zèbre',      None),
]

# ---------- lignes d'écriture ----------
TOP, MID, BASE = 268, 348, 548     # capitale = 280 px (Fredoka : capitale 0,70, x 0,50)
def ruled(x0=110, x1=1010):
    o = ''
    for y, col, dash in ((TOP, PUR, ''), (MID, RED, ' stroke-dasharray="22 14"'), (BASE, PUR, '')):
        o += f'<path d="M{x0} {y} H{x1}" stroke="{col}" stroke-width="7"{dash}/><circle cx="{x0}" cy="{y}" r="13" fill="{col}"/><circle cx="{x1}" cy="{y}" r="13" fill="{col}"/>'
    return o

def big_upper(L, x=330):
    if L == 'I':   # I avec ses barres, pour ne pas le confondre avec l
        return (f'<rect x="{x-24}" y="{TOP}" width="48" height="{BASE-TOP}" rx="22" fill="{PUR}"/>'
                f'<rect x="{x-95}" y="{TOP}" width="190" height="46" rx="22" fill="{PUR}"/><rect x="{x-95}" y="{BASE-46}" width="190" height="46" rx="22" fill="{PUR}"/>')
    return text(x, BASE, L, 400, PUR, 'fr')

def big_lower(l, x=760):
    return text(x, BASE, l, 400, RED, 'fr')

# ---------- la grande bouche ----------
# forme : (demi-largeur, demi-hauteur, ouverture rx, ry, dents du haut, dents du bas, langue)
SHAPES = {
    'open':   (190, 150, 118, 92, True, False, 'low'),
    'eu':     (160, 125, 78, 58, True, False, 'low'),
    'round':  (140, 130, 70, 72, False, False, 'low'),
    'pout':   (112, 112, 30, 30, False, False, None),
    'pout2':  (140, 120, 62, 40, True, True, None),
    'smile':  (235, 95, 180, 32, True, True, None),
    'closed': (215, 78, 0, 0, False, False, None),
    'lip':    (215, 92, 110, 22, True, False, 'lip'),
    'tongue': (195, 120, 112, 58, True, True, 'tip'),
    'back':   (195, 125, 115, 62, True, True, 'back'),
    'chut':   (200, 78, 0, 0, False, False, None),
}
def mouth(cx, cy, shape, uid, s=1.0):
    W, H, rx, ry, tt, tb, tongue = SHAPES[shape]
    lips = (f'<path d="M{-W} 0 C{-W*.62} {-H*.95} {-W*.28} {-H*1.08} 0 {-H*.74} C{W*.28} {-H*1.08} {W*.62} {-H*.95} {W} 0 Z" fill="{LIP}"/>'
            f'<path d="M{-W} 0 C{-W*.6} {H*1.12} {W*.6} {H*1.12} {W} 0 Z" fill="{LIP2}"/>'
            f'<ellipse cx="{-W*.22}" cy="{H*.55}" rx="{W*.18}" ry="{H*.1}" fill="#fff" opacity=".22"/>')
    g = lips
    if rx:
        oy = H * 0.08
        clip = f'<clipPath id="m{uid}"><ellipse cx="0" cy="{oy}" rx="{rx}" ry="{ry}"/></clipPath>'
        inner = f'<ellipse cx="0" cy="{oy}" rx="{rx}" ry="{ry}" fill="{INSIDE}"/>'
        if tongue == 'low':  inner += f'<ellipse cx="0" cy="{oy + ry*.85}" rx="{rx*.8}" ry="{ry*.45}" fill="{TONGUE}"/>'
        if tongue == 'back': inner += f'<path d="M{-rx} {oy+ry} Q{-rx*.2} {oy+ry*.55} {rx*.1} {oy-ry*.1} Q{rx*.5} {oy-ry*.25} {rx} {oy+ry*.2} V{oy+ry} Z" fill="{TONGUE}"/>'
        if tongue == 'tip':  inner += f'<path d="M{-rx*.75} {oy+ry} Q{-rx*.45} {oy-ry*.2} 0 {oy-ry*.55} Q{rx*.45} {oy-ry*.2} {rx*.75} {oy+ry} Z" fill="{TONGUE}"/>'
        th = ry * (0.5 if tt and tb else 0.42)
        if shape == 'lip': th = ry * 2.2
        if tt: inner += ''.join(f'<rect x="{x}" y="{oy-ry-2}" width="{rx*.27}" height="{th + 2}" rx="6" fill="{TOOTH}" stroke="#E6DDD0" stroke-width="2"/>' for x in [-rx*.54, -rx*.27, 0, rx*.27])
        if tb: inner += ''.join(f'<rect x="{x}" y="{oy+ry-th}" width="{rx*.24}" height="{th + 2}" rx="6" fill="{TOOTH}" stroke="#E6DDD0" stroke-width="2"/>' for x in [-rx*.48, -rx*.24, 0, rx*.24])
        g += f'<defs>{clip}</defs><g clip-path="url(#m{uid})">{inner}</g>'
        if shape == 'lip':   # la lèvre du bas remonte sous les dents du haut
            g += f'<path d="M{-rx*1.05} {oy+ry*.2} Q0 {oy-ry*.6} {rx*1.05} {oy+ry*.2} Q0 {oy+ry*2} {-rx*1.05} {oy+ry*.2}Z" fill="{LIP2}"/>'
    else:
        g += f'<path d="M{-W*.92} 0 Q0 {H*.18} {W*.92} 0" stroke="#6E2520" stroke-width="7" fill="none" stroke-linecap="round"/>'
    if shape == 'chut':
        g += (f'<rect x="-26" y="{-H*2.1}" width="52" height="{H*3.6}" rx="26" fill="{SKIN}" stroke="#5E361E" stroke-width="4"/>'
              f'<ellipse cx="0" cy="{-H*1.85}" rx="16" ry="20" fill="#C08A6A"/>')
    return f'<g transform="translate({cx} {cy}) scale({s})"><g [[TALK 0 0]]>{g}</g></g>'

def mouth_card(L, shape, x=1120, y=210, w=690, h=350):
    return (card(x, y, w, h, TEAL, sw=7) + text(x + 34, y + 52, 'regarde ma bouche', 30, TEALT, 'nx', 'start')
            + mouth(x + w/2, y + h/2 + 22, shape, L, 0.95 if shape not in ('smile', 'closed', 'chut') else 1.0))

def sound_pill(s, y=600, cx=1465):
    lab = '« ' + s + ' »' if s != 'chut' else 'chut ! (muet)'
    return f'<g [[PULSE {cx} {y + 50}]]>' + pill(cx, y, lab, RED, 62, h=104, font='fr') + '</g>'

# ---------- frise A-Z (dans le fond : elle ne clignote pas d'une lettre à l'autre) ----------
def frise(i, y=168):
    o = ''
    for k, (L, *_r) in enumerate(ABC):
        x = 185 + k * 62
        if k == i:
            o += f'<circle cx="{x}" cy="{y - 14}" r="28" fill="{RED}"/>' + text(x, y, L, 40, '#fff', 'fr')
        else:
            o += text(x, y, L, 36, TEALT if k < i else '#C9BBD0', 'fr')
    return o

# ---------- 26 illustrations (centrées en cx, cy, environ 300 px) ----------
def _g(cx, cy, s, body, bob=True, ph=0):
    inner = f'<g [[BOB {ph} 6]]>{body}</g>' if bob else body
    return f'<g transform="translate({cx} {cy}) scale({s})">{inner}</g>'

def i_ananas():
    leaves = ''.join(f'<path d="M0 -70 Q{d*.5} -150 {d} -190 Q{d*.2} -120 0 -70Z" fill="{GREEN}" stroke="#2F7A3A" stroke-width="4"/>' for d in (-70, -35, 0, 35, 70))
    grid = ''.join(f'<path d="M{-80+i*32} -60 L{-20+i*32} 130" stroke="#C77A00" stroke-width="5"/><path d="M{80-i*32} -60 L{20-i*32} 130" stroke="#C77A00" stroke-width="5"/>' for i in range(6))
    return leaves + f'<defs><clipPath id="anan"><ellipse cx="0" cy="35" rx="92" ry="110"/></clipPath></defs><ellipse cx="0" cy="35" rx="92" ry="110" fill="{YEL}" stroke="#C77A00" stroke-width="6"/><g clip-path="url(#anan)">{grid}</g>'
def i_banane():
    return (f'<path d="M-140 -60 Q-120 110 90 110 Q150 100 150 70 Q-20 80 -100 -70Z" fill="#FFD23F" stroke="#B88A00" stroke-width="7" stroke-linejoin="round"/>'
            f'<path d="M-140 -60 l-10 -26 l26 -4 l10 24Z" fill="#6B4A1E"/><path d="M-90 -20 Q-40 70 80 88" stroke="#E8B800" stroke-width="6" fill="none"/>')
def i_calebasse():
    return (f'<ellipse cx="0" cy="40" rx="150" ry="110" fill="#E7A94A" stroke="{WOOD2}" stroke-width="7"/><path d="M-150 20 H150" stroke="{WOOD2}" stroke-width="6"/>'
            f'<path d="M-150 20 Q0 -40 150 20Z" fill="#7A3E12"/>' + ''.join(f'<path d="M{-110+i*55} 70 l20 -26 l20 26" stroke="{WOOD2}" stroke-width="5" fill="none"/>' for i in range(5))
            + f'<ellipse cx="-30" cy="0" rx="40" ry="22" fill="#FFF3DC"/><ellipse cx="30" cy="-6" rx="34" ry="20" fill="#F5D9A8"/>')
def i_dent():
    return (f'<path d="M-95 -110 Q-50 -140 0 -112 Q50 -140 95 -110 Q130 -40 90 30 Q75 140 45 140 Q25 140 15 60 Q0 40 -15 60 Q-25 140 -45 140 Q-75 140 -90 30 Q-130 -40 -95 -110Z" fill="#fff" stroke="{PUR}" stroke-width="8" stroke-linejoin="round"/>'
            f'<circle cx="-35" cy="-30" r="10" fill="{PUR}"/><circle cx="35" cy="-30" r="10" fill="{PUR}"/><path d="M-26 8 Q0 32 26 8" stroke="{PUR}" stroke-width="7" fill="none" stroke-linecap="round"/>'
            f'<path d="M110 -120 l10 -24 l10 24 l24 10 l-24 10 l-10 24 l-10 -24 l-24 -10Z" fill="{YEL}"/>')
def i_elephant():
    return (f'<ellipse cx="20" cy="40" rx="140" ry="95" fill="#9AA5B1"/>' + ''.join(f'<rect x="{x}" y="90" width="44" height="80" rx="14" fill="#9AA5B1"/>' for x in (-90, -30, 50, 100))
            + f'<circle cx="-110" cy="-30" r="80" fill="#9AA5B1"/><ellipse cx="-60" cy="-30" rx="58" ry="74" fill="#7E8995"/>'
            f'<path d="M-170 -10 Q-210 80 -170 140 Q-160 150 -150 138 Q-175 80 -140 20Z" fill="#9AA5B1"/>'
            f'<circle cx="-135" cy="-48" r="10" fill="{HAIR}"/><path d="M-150 10 l-18 30" stroke="#fff" stroke-width="9" stroke-linecap="round"/>')
def i_foufou():
    return (f'<path d="M-170 20 H170 Q160 150 0 150 Q-160 150 -170 20Z" fill="{RED}"/><path d="M-110 85 h220" stroke="{YEL}" stroke-width="9" stroke-dasharray="18 12"/>'
            f'<ellipse cx="-40" cy="10" rx="90" ry="62" fill="#FFF8EA" stroke="#E2D4B8" stroke-width="5"/><ellipse cx="70" cy="18" rx="66" ry="46" fill="#FFF8EA" stroke="#E2D4B8" stroke-width="5"/>'
            f'<path d="M-170 20 H170" stroke="#B0002E" stroke-width="8"/><path d="M-30 -80 q14 -22 0 -44 M20 -80 q14 -22 0 -44" stroke="#C9BBD0" stroke-width="7" fill="none" stroke-linecap="round"/>')
def i_gorille():
    return (f'<circle cx="-110" cy="-20" r="36" fill="#2E2A2A"/><circle cx="110" cy="-20" r="36" fill="#2E2A2A"/><circle cx="0" cy="0" r="130" fill="#2E2A2A"/>'
            f'<path d="M-90 -10 Q0 -70 90 -10 Q110 80 0 120 Q-110 80 -90 -10Z" fill="#6B5A55"/>'
            f'<circle cx="-40" cy="-20" r="14" fill="#fff"/><circle cx="40" cy="-20" r="14" fill="#fff"/><circle cx="-38" cy="-18" r="7" fill="{HAIR}"/><circle cx="42" cy="-18" r="7" fill="{HAIR}"/>'
            f'<ellipse cx="-14" cy="30" rx="9" ry="6" fill="#2E2A2A"/><ellipse cx="14" cy="30" rx="9" ry="6" fill="#2E2A2A"/><path d="M-36 70 Q0 92 36 70" stroke="#2E2A2A" stroke-width="7" fill="none" stroke-linecap="round"/>')
def i_hibou():
    return (f'<path d="M-110 -110 L-70 -60 L70 -60 L110 -110 L120 60 Q110 160 0 160 Q-110 160 -120 60Z" fill="#8A5A3A"/>'
            f'<ellipse cx="0" cy="80" rx="70" ry="72" fill="#E9C9A0"/>' + ''.join(f'<path d="M{x} {y} q12 12 24 0" stroke="#B58A5E" stroke-width="5" fill="none"/>' for x, y in ((-40, 60), (0, 60), (-20, 95), (16, 95)))
            + f'<circle cx="-48" cy="-20" r="44" fill="#fff"/><circle cx="48" cy="-20" r="44" fill="#fff"/><circle cx="-44" cy="-18" r="20" fill="{HAIR}"/><circle cx="44" cy="-18" r="20" fill="{HAIR}"/>'
            f'<path d="M-16 20 L0 46 L16 20Z" fill="{YEL}"/><path d="M-60 165 l-10 20 M-40 165 l0 22 M40 165 l0 22 M60 165 l10 20" stroke="{YEL}" stroke-width="8" stroke-linecap="round"/>')
def i_igname():
    return (f'<path d="M-170 30 Q-160 -60 -40 -70 Q100 -80 170 -10 Q190 40 120 70 Q0 110 -110 90 Q-175 80 -170 30Z" fill="#7A4E2E" stroke="#4E2E16" stroke-width="7"/>'
            + ''.join(f'<path d="M{x} {y} l12 -8" stroke="#4E2E16" stroke-width="5" stroke-linecap="round"/>' for x, y in ((-100, 0), (-40, -30), (30, 20), (90, -20), (0, 50), (-70, 50)))
            + f'<ellipse cx="150" cy="10" rx="34" ry="50" fill="#FFF3E0" stroke="#4E2E16" stroke-width="6"/>')
def i_jus():
    return (f'<path d="M-80 -130 H80 L62 140 H-62Z" fill="#fff" stroke="{PUR}" stroke-width="7" stroke-linejoin="round"/><path d="M-72 -60 H72 L60 132 H-60Z" fill="#A3123A"/>'
            f'<path d="M30 -170 L10 -30" stroke="{TEAL}" stroke-width="14" stroke-linecap="round"/><circle cx="-90" cy="-130" r="34" fill="{RED}"/><path d="M-90 -164 l0 -14" stroke="{GREEN}" stroke-width="7"/>'
            f'<ellipse cx="-30" cy="0" rx="10" ry="40" fill="#fff" opacity=".3"/>')
def i_kora():
    strings = ''.join(f'<path d="M{x} -190 L{x*.6} 60" stroke="#F7E8CC" stroke-width="3"/>' for x in (-20, -10, 0, 10, 20))
    return (f'<rect x="-10" y="-230" width="20" height="330" rx="8" fill="{WOOD2}"/><circle cx="0" cy="110" r="120" fill="#C9852E" stroke="{WOOD2}" stroke-width="7"/>'
            f'<ellipse cx="0" cy="110" rx="80" ry="80" fill="#F2DDB3"/><rect x="-40" y="30" width="80" height="24" rx="6" fill="{WOOD}"/>{strings}'
            + ''.join(f'<circle cx="{x}" cy="{y}" r="7" fill="{YEL}"/>' for x, y in ((-60, 170), (0, 190), (60, 170))))
def i_lion():
    mane = ''.join(f'<circle cx="{110*__import__("math").cos(a/8*6.283):.0f}" cy="{110*__import__("math").sin(a/8*6.283):.0f}" r="52" fill="#C2661A"/>' for a in range(8))
    return (mane + f'<circle cx="0" cy="0" r="105" fill="#C2661A"/><circle cx="0" cy="10" r="82" fill="#F2B34A"/><circle cx="-60" cy="-70" r="22" fill="#F2B34A"/><circle cx="60" cy="-70" r="22" fill="#F2B34A"/>'
            f'<circle cx="-30" cy="-5" r="10" fill="{HAIR}"/><circle cx="30" cy="-5" r="10" fill="{HAIR}"/><path d="M-16 30 L16 30 L0 46Z" fill="#6B3A1A"/>'
            f'<path d="M0 46 Q-18 66 -34 56 M0 46 Q18 66 34 56" stroke="#6B3A1A" stroke-width="6" fill="none" stroke-linecap="round"/>')
def i_mangue():
    return (f'<g transform="rotate(-25)"><defs><linearGradient id="mg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7DB04C"/><stop offset=".45" stop-color="#FFC533"/><stop offset="1" stop-color="#F0582B"/></linearGradient></defs>'
            f'<path d="M-170 10 Q-170 -95 -40 -100 Q120 -105 175 -10 Q200 80 90 105 Q-40 125 -120 95 Q-172 70 -170 10Z" fill="url(#mg)" stroke="#B5651D" stroke-width="5"/>'
            f'<path d="M-165 -20 l-26 -14" stroke="{WOOD2}" stroke-width="10" stroke-linecap="round"/><path d="M-185 -30 Q-170 -110 -90 -110 Q-120 -50 -185 -30Z" fill="{GREEN}"/>'
            f'<ellipse cx="40" cy="-55" rx="60" ry="16" fill="#fff" opacity=".3"/></g>')
def i_coco():
    return (f'<circle r="130" fill="#6B3F1D" stroke="#3E2410" stroke-width="7"/><circle cx="-38" cy="-50" r="14" fill="#3E2410"/><circle cx="38" cy="-50" r="14" fill="#3E2410"/><circle cx="0" cy="4" r="14" fill="#3E2410"/>'
            f'<path d="M-90 60 q30 22 70 6 M20 76 q36 10 66 -16" stroke="#8A5A30" stroke-width="7" fill="none"/>')
def i_orange():
    return (f'<circle cx="0" cy="20" r="135" fill="#FF8A1F"/>' + ''.join(f'<circle cx="{x}" cy="{y}" r="5" fill="#E26D00"/>' for x, y in ((-50, -20), (40, 0), (-10, 60), (70, 80), (-80, 70), (10, -60)))
            + f'<path d="M0 -112 l6 -30" stroke="{WOOD2}" stroke-width="10" stroke-linecap="round"/><path d="M6 -130 Q70 -180 120 -130 Q70 -100 6 -130Z" fill="{GREEN}"/>'
            f'<ellipse cx="-60" cy="-40" rx="24" ry="40" fill="#fff" opacity=".3" transform="rotate(40 -60 -40)"/>')
def i_pirogue():
    return (f'<path d="M-200 40 Q-210 0 -230 -20 Q0 20 230 -20 Q210 0 200 40 Q100 110 0 110 Q-100 110 -200 40Z" fill="{WOOD}" stroke="{WOOD2}" stroke-width="7"/>'
            f'<path d="M-180 40 H180" stroke="{YEL}" stroke-width="10"/><path d="M-120 64 H120" stroke="{RED}" stroke-width="10"/>'
            f'<path d="M-260 140 q30 -20 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0" stroke="{TEAL}" stroke-width="10" fill="none" stroke-linecap="round"/>'
            f'<path d="M40 -10 L120 -150" stroke="{WOOD2}" stroke-width="10" stroke-linecap="round"/><ellipse cx="34" cy="0" rx="14" ry="30" fill="{WOOD2}" transform="rotate(30 34 0)"/>')
def i_quatre():
    dots = ''.join(f'<circle cx="{x}" cy="160" r="20" fill="{c}"/>' for x, c in ((-105, TEAL), (-35, YEL), (35, RED), (105, PUR)))
    return text(0, 110, '4', 300, PUR, 'fr') + dots
def i_riz():
    grains = ''.join(f'<ellipse cx="{x}" cy="{y}" rx="12" ry="6" fill="#fff" stroke="#E7DCC8" stroke-width="2" transform="rotate({r} {x} {y})"/>'
                     for x, y, r in ((-90, -10, 20), (-50, -40, -30), (-10, -55, 10), (30, -45, 40), (70, -20, -20), (-60, 0, 60), (0, -15, -50), (50, 5, 15), (100, 5, 70), (-20, 10, 30)))
    return (f'<path d="M-140 -10 Q0 -130 140 -10Z" fill="#FFF8EA"/>{grains}<path d="M-170 0 H170 Q160 140 0 140 Q-160 140 -170 0Z" fill="{TEAL}"/>'
            f'<path d="M-110 70 h220" stroke="#fff" stroke-width="9" stroke-dasharray="16 12"/>')
def i_soleil():
    import math
    rays = ''.join(f'<path d="M{95*math.cos(a/12*6.283):.0f} {95*math.sin(a/12*6.283):.0f} L{150*math.cos(a/12*6.283):.0f} {150*math.sin(a/12*6.283):.0f}" stroke="#F7A21B" stroke-width="20" stroke-linecap="round"/>' for a in range(12))
    return (rays + f'<circle r="90" fill="{YEL}" stroke="#F7A21B" stroke-width="8"/><circle cx="-30" cy="-12" r="10" fill="{PUR}"/><circle cx="30" cy="-12" r="10" fill="{PUR}"/>'
            f'<path d="M-30 24 Q0 50 30 24" stroke="{PUR}" stroke-width="8" fill="none" stroke-linecap="round"/>')
def i_tortue():
    hexes = ''.join(f'<path d="M{x-24} {y} l12 -20 h24 l12 20 l-12 20 h-24Z" fill="#5E9E3A" stroke="#2F6B1E" stroke-width="4"/>' for x, y in ((-50, -30), (0, -50), (50, -30), (-25, 5), (25, 5)))
    return (f'<ellipse cx="-140" cy="40" rx="50" ry="42" fill="#9BCB6B"/><circle cx="-150" cy="30" r="8" fill="{HAIR}"/>'
            + ''.join(f'<ellipse cx="{x}" cy="80" rx="26" ry="34" fill="#9BCB6B"/>' for x in (-70, 70))
            + f'<path d="M-110 50 Q-110 -110 0 -110 Q110 -110 110 50Z" fill="#7DB04C" stroke="#2F6B1E" stroke-width="6"/>{hexes}<path d="M-120 50 H120" stroke="#2F6B1E" stroke-width="10" stroke-linecap="round"/>')
def i_univers():
    stars = ''.join(f'<path d="M{x} {y-14} l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4Z" fill="{YEL}"/>' for x, y in ((-150, -120), (140, -140), (160, 60), (-170, 90), (40, -170), (-60, 150)))
    return (f'<circle r="190" fill="#2A1450"/>{stars}<circle cx="-40" cy="10" r="70" fill="{TEAL}"/><path d="M-80 -20 q30 -10 40 20 q-20 30 -50 10Z M-10 30 q20 -10 30 10 q-10 24 -30 4Z" fill="{GREEN}"/>'
            f'<circle cx="90" cy="-60" r="34" fill="{RED}"/><ellipse cx="90" cy="-60" rx="58" ry="12" fill="none" stroke="{YEL}" stroke-width="6"/><circle cx="100" cy="90" r="22" fill="#F7A1C0"/>')
def i_velo():
    wheel = lambda x: f'<circle cx="{x}" cy="60" r="78" fill="none" stroke="{PUR}" stroke-width="12"/><circle cx="{x}" cy="60" r="10" fill="{PUR}"/>'
    return (wheel(-120) + wheel(120) + f'<path d="M-120 60 L-30 60 L60 -40 L-70 -40 Z M-30 60 L-80 -70 M60 -40 L120 60 M60 -40 L48 -88 L90 -96" stroke="{RED}" stroke-width="13" fill="none" stroke-linejoin="round" stroke-linecap="round"/>'
            f'<path d="M-110 -72 H-50" stroke="{HAIR}" stroke-width="16" stroke-linecap="round"/>')
def i_wax():
    cells = ''
    for r in range(3):
        for c in range(4):
            x, y = -165 + c * 85, -120 + r * 85
            col = [YEL, RED, TEAL, PUR][(r + c) % 4]
            cells += f'<rect x="{x}" y="{y}" width="85" height="85" fill="{col}"/><circle cx="{x+42}" cy="{y+42}" r="26" fill="{CREAM}"/><circle cx="{x+42}" cy="{y+42}" r="12" fill="{[RED, PUR, YEL, TEAL][(r+c)%4]}"/>'
    return f'<g transform="rotate(-6)">{cells}<rect x="-165" y="-120" width="340" height="255" fill="none" stroke="{PUR}" stroke-width="7"/><path d="M175 -120 q30 120 0 255" stroke="{PUR}" stroke-width="7" fill="{YEL}"/></g>'
def i_xylophone():
    bars = ''.join(f'<rect x="{-190 + i*66}" y="{-70 + i*8}" width="54" height="{170 - i*16}" rx="10" fill="{c}"/><circle cx="{-163 + i*66}" cy="{-50 + i*8}" r="6" fill="#fff"/>'
                   for i, c in enumerate([RED, '#F7A21B', YEL, GREEN, TEAL, PUR]))
    return (f'<path d="M-200 -40 L200 0 M-200 90 L200 70" stroke="{WOOD2}" stroke-width="14" stroke-linecap="round"/>{bars}'
            f'<path d="M60 -170 L130 -60" stroke="{WOOD}" stroke-width="10" stroke-linecap="round"/><circle cx="56" cy="-176" r="20" fill="{RED}"/>')
def i_stylo():
    return (f'<g transform="rotate(-35)"><rect x="-40" y="-170" width="80" height="260" rx="18" fill="{TEAL}"/><rect x="-40" y="-170" width="80" height="60" rx="18" fill="{PUR}"/>'
            f'<rect x="28" y="-160" width="16" height="110" rx="8" fill="{PUR}"/><path d="M-40 90 L0 170 L40 90Z" fill="#F7E8CC"/><path d="M-12 146 L0 170 L12 146Z" fill="{PUR}"/></g>'
            f'<path d="M60 150 q40 -40 80 0 t80 0" stroke="{PUR}" stroke-width="8" fill="none" stroke-linecap="round"/>')
def i_zebre():
    stripes = ''.join(f'<path d="M{x} -40 q14 40 0 110" stroke="{HAIR}" stroke-width="16" fill="none" stroke-linecap="round"/>' for x in (-40, 0, 40, 80))
    return (f'<defs><clipPath id="zb"><ellipse cx="20" cy="20" rx="130" ry="72"/></clipPath></defs>'
            + ''.join(f'<rect x="{x}" y="60" width="30" height="110" rx="10" fill="#fff" stroke="{HAIR}" stroke-width="5"/>' for x in (-90, -40, 60, 110))
            + f'<ellipse cx="20" cy="20" rx="130" ry="72" fill="#fff" stroke="{HAIR}" stroke-width="6"/><g clip-path="url(#zb)">{stripes}</g>'
            f'<path d="M-90 0 L-150 -110 Q-170 -150 -200 -120 L-210 -60 Q-200 -40 -170 -50 L-110 30Z" fill="#fff" stroke="{HAIR}" stroke-width="6" stroke-linejoin="round"/>'
            f'<path d="M-160 -130 l20 -40 l14 44" fill="#fff" stroke="{HAIR}" stroke-width="5"/><path d="M-120 -90 l-30 20 M-110 -60 l-30 20 M-100 -30 l-30 20" stroke="{HAIR}" stroke-width="10" stroke-linecap="round"/>'
            f'<circle cx="-175" cy="-100" r="7" fill="{HAIR}"/><path d="M-140 -150 Q-90 -120 -80 -40" stroke="{HAIR}" stroke-width="12" fill="none" stroke-dasharray="10 8"/>')

ICONS = {'ananas': i_ananas, 'banane': i_banane, 'calebasse': i_calebasse, 'dent': i_dent, 'éléphant': i_elephant, 'foufou': i_foufou,
         'gorille': i_gorille, 'hibou': i_hibou, 'igname': i_igname, 'jus': i_jus, 'kora': i_kora, 'lion': i_lion, 'mangue': i_mangue,
         'noix de coco': i_coco, 'orange': i_orange, 'pirogue': i_pirogue, 'quatre': i_quatre, 'riz': i_riz, 'soleil': i_soleil,
         'tortue': i_tortue, 'univers': i_univers, 'vélo': i_velo, 'wax': i_wax, 'xylophone': i_xylophone, 'stylo': i_stylo, 'zèbre': i_zebre}
def icon(word, cx, cy, s=1.0, bob=True, ph=0):
    return _g(cx, cy, s, ICONS[word](), bob, ph)

def fit(s, maxw, size, font='black'):
    w = width(s.replace('|', ''), size, font)
    return size if w <= maxw else int(size * maxw / w)
