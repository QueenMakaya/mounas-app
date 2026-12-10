"""« Mon premier alphabet » (tout-petits) : illustrations simples en plus de celles de draw_abc, et un registre unique item(mot)."""
from draw import *
from draw_abc import ICONS as ABC_ICONS, _g, ABC, frise
from draw_afro import djembe, baobab, WOOD, WOOD2, GREEN
from draw_c import cacao

def i_avion():
    return (f'<path d="M-200 0 Q-200 -40 -150 -40 H150 Q200 -40 210 0 Q200 40 150 40 H-150 Q-200 40 -200 0Z" fill="#fff" stroke="{PUR}" stroke-width="7"/>'
            f'<path d="M-40 -30 L30 -160 H80 L50 -30Z M-40 30 L30 160 H80 L50 30Z" fill="{RED}" stroke="{PUR}" stroke-width="6" stroke-linejoin="round"/>'
            f'<path d="M-200 -10 L-230 -100 H-190 L-150 -30Z" fill="{RED}" stroke="{PUR}" stroke-width="6" stroke-linejoin="round"/>'
            + ''.join(f'<circle cx="{x}" cy="-5" r="14" fill="{TEAL}"/>' for x in (-90, -45, 0, 45, 90)) + f'<path d="M160 -30 Q195 -20 200 0 H160Z" fill="{TEAL}"/>')
def i_abeille():
    return (f'<ellipse cx="-40" cy="-90" rx="60" ry="40" fill="#DDF4FF" stroke="{PUR}" stroke-width="5" opacity=".9"/><ellipse cx="40" cy="-95" rx="60" ry="40" fill="#DDF4FF" stroke="{PUR}" stroke-width="5" opacity=".9"/>'
            f'<defs><clipPath id="abl"><ellipse cx="0" cy="10" rx="140" ry="95"/></clipPath></defs><ellipse cx="0" cy="10" rx="140" ry="95" fill="{YEL}" stroke="{HAIR}" stroke-width="7"/>'
            f'<g clip-path="url(#abl)">' + ''.join(f'<rect x="{x}" y="-90" width="34" height="200" fill="{HAIR}"/>' for x in (-60, 0, 60)) + '</g>'
            f'<circle cx="-150" cy="0" r="62" fill="{YEL}" stroke="{HAIR}" stroke-width="7"/><circle cx="-165" cy="-12" r="11" fill="{HAIR}"/><path d="M-180 25 Q-160 42 -140 25" stroke="{HAIR}" stroke-width="6" fill="none" stroke-linecap="round"/>'
            f'<path d="M-160 -58 Q-170 -110 -200 -120 M-130 -55 Q-120 -110 -90 -120" stroke="{HAIR}" stroke-width="6" fill="none"/><path d="M140 10 l40 0" stroke="{HAIR}" stroke-width="10" stroke-linecap="round"/>')
def i_ballon():
    return (f'<circle r="150" fill="#fff" stroke="{PUR}" stroke-width="7"/><path d="M0 -150 A150 150 0 0 1 150 0 H0Z" fill="{RED}"/><path d="M0 150 A150 150 0 0 1 -150 0 H0Z" fill="{TEAL}"/>'
            f'<path d="M-150 0 H150 M0 -150 V150" stroke="{PUR}" stroke-width="6"/><circle r="150" fill="none" stroke="{PUR}" stroke-width="7"/><ellipse cx="-60" cy="-70" rx="30" ry="16" fill="#fff" opacity=".6"/>')
def i_etoile():
    import math
    pts = ' '.join(f'{(160 if k % 2 == 0 else 70) * math.sin(k * math.pi / 5):.0f},{-(160 if k % 2 == 0 else 70) * math.cos(k * math.pi / 5):.0f}' for k in range(10))
    return f'<polygon points="{pts}" fill="{YEL}" stroke="{GOLD}" stroke-width="8" stroke-linejoin="round"/><circle cx="-30" cy="0" r="10" fill="{HAIR}"/><circle cx="30" cy="0" r="10" fill="{HAIR}"/><path d="M-22 30 Q0 48 22 30" stroke="{HAIR}" stroke-width="6" fill="none" stroke-linecap="round"/>'
def i_fleur():
    import math
    pet = ''.join(f'<circle cx="{90 * math.cos(a * math.pi / 3):.0f}" cy="{-60 + 90 * math.sin(a * math.pi / 3):.0f}" r="62" fill="{RED if a % 2 else "#F7A1C0"}"/>' for a in range(6))
    return (f'<path d="M0 0 Q-10 120 0 200" stroke="{GREEN}" stroke-width="18" fill="none"/><ellipse cx="50" cy="130" rx="50" ry="22" fill="{GREEN}" transform="rotate(-30 50 130)"/>'
            f'{pet}<circle cx="0" cy="-60" r="58" fill="{YEL}"/>')
def i_gateau():
    return (f'<rect x="-160" y="-20" width="320" height="170" rx="20" fill="#F7A1C0" stroke="{PUR}" stroke-width="7"/><path d="M-160 20 Q-120 60 -80 20 Q-40 60 0 20 Q40 60 80 20 Q120 60 160 20 V-20 H-160Z" fill="#fff"/>'
            f'<rect x="-160" y="80" width="320" height="22" fill="{YEL}"/>' + ''.join(f'<rect x="{x - 10}" y="-110" width="20" height="90" rx="6" fill="{c}"/><path d="M{x} -150 q16 22 0 36 q-16 -14 0 -36Z" fill="#FF9A1F"/>' for x, c in ((-70, TEAL), (0, RED), (70, PUR))))
def i_hippo():
    return (f'<ellipse cx="40" cy="40" rx="170" ry="110" fill="#9C8CB0"/>' + ''.join(f'<rect x="{x}" y="100" width="50" height="70" rx="16" fill="#8A7AA0"/>' for x in (-60, 20, 110))
            + f'<ellipse cx="-120" cy="0" rx="110" ry="90" fill="#9C8CB0"/><ellipse cx="-170" cy="30" rx="80" ry="60" fill="#B7A8CA"/><circle cx="-200" cy="20" r="9" fill="{HAIR}"/><circle cx="-150" cy="20" r="9" fill="{HAIR}"/>'
            f'<circle cx="-130" cy="-60" r="12" fill="{HAIR}"/><circle cx="-80" cy="-60" r="12" fill="{HAIR}"/><ellipse cx="-150" cy="-95" rx="20" ry="16" fill="#8A7AA0"/><ellipse cx="-60" cy="-95" rx="20" ry="16" fill="#8A7AA0"/>')
def i_igloo():
    return (f'<path d="M-190 120 A190 190 0 0 1 190 120Z" fill="#EAF6FF" stroke="#6FA8D8" stroke-width="7"/>'
            + ''.join(f'<path d="M-{r} {120 - h} H{r}" stroke="#9CC6E8" stroke-width="5"/>' for r, h in ((182, 55), (160, 110), (118, 160)))
            + f'<path d="M-60 120 V60 A60 60 0 0 1 60 60 V120Z" fill="#4D6E8C"/>')
def i_jupe():
    return (f'<rect x="-110" y="-150" width="220" height="40" rx="10" fill="{PUR}"/><path d="M-110 -110 L-190 150 H190 L110 -110Z" fill="{YEL}" stroke="{RED}" stroke-width="7"/>'
            + ''.join(f'<circle cx="{x}" cy="{y}" r="22" fill="{c}"/>' for x, y, c in ((-90, 0, RED), (0, -40, TEAL), (90, 0, RED), (-120, 100, TEAL), (0, 80, PUR), (120, 100, TEAL))))
def i_kiwi():
    return (f'<circle r="150" fill="#7A5A2E"/><circle r="130" fill="#8CC63F"/><circle r="50" fill="#F4F1C9"/>'
            + ''.join(f'<ellipse cx="{80 * __import__("math").cos(a / 12 * 6.283):.0f}" cy="{80 * __import__("math").sin(a / 12 * 6.283):.0f}" rx="7" ry="12" fill="{HAIR}" transform="rotate({a * 30} {80 * __import__("math").cos(a / 12 * 6.283):.0f} {80 * __import__("math").sin(a / 12 * 6.283):.0f})"/>' for a in range(12)))
def i_lune():
    return (f'<path d="M40 -160 A160 160 0 1 0 40 160 A125 125 0 1 1 40 -160Z" fill="{YEL}" stroke="{GOLD}" stroke-width="7"/><circle cx="-60" cy="-10" r="10" fill="{HAIR}"/>'
            f'<path d="M-80 40 Q-60 56 -40 40" stroke="{HAIR}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M150 -120 l8 -18 l8 18 l18 8 l-18 8 l-8 18 l-8 -18 l-18 -8Z" fill="{YEL}"/>')
def i_maison():
    return (f'<rect x="-150" y="-30" width="300" height="200" fill="{YEL}" stroke="{PUR}" stroke-width="7"/><path d="M-185 -20 L0 -180 L185 -20Z" fill="{RED}" stroke="{PUR}" stroke-width="7" stroke-linejoin="round"/>'
            f'<rect x="-40" y="60" width="80" height="110" rx="8" fill="{PUR}"/><rect x="-125" y="20" width="60" height="60" fill="#BFE6FF" stroke="{PUR}" stroke-width="5"/><rect x="65" y="20" width="60" height="60" fill="#BFE6FF" stroke="{PUR}" stroke-width="5"/>')
def i_nuage():
    return (f'<path d="M-180 80 A70 70 0 0 1 -150 -30 A100 100 0 0 1 40 -80 A80 80 0 0 1 170 0 A60 60 0 0 1 160 80Z" fill="#fff" stroke="#9CC6E8" stroke-width="8" stroke-linejoin="round"/>'
            f'<circle cx="-40" cy="20" r="10" fill="{HAIR}"/><circle cx="30" cy="20" r="10" fill="{HAIR}"/><path d="M-26 46 Q-5 62 16 46" stroke="{HAIR}" stroke-width="6" fill="none" stroke-linecap="round"/>')
def i_nez():
    return f'<path d="M0 -150 C-16 -40 -115 30 -100 100 C-85 165 85 165 100 100 C115 30 16 -40 0 -150Z" fill="{SKIN}"/><ellipse cx="-42" cy="104" rx="22" ry="16" fill="{HAIR}"/><ellipse cx="42" cy="104" rx="22" ry="16" fill="{HAIR}"/>'
def i_os():
    return (f'<g transform="rotate(-20)"><rect x="-130" y="-30" width="260" height="60" rx="20" fill="#FFF8E8" stroke="#C9B89A" stroke-width="7"/>'
            + ''.join(f'<circle cx="{x}" cy="{y}" r="42" fill="#FFF8E8" stroke="#C9B89A" stroke-width="7"/>' for x, y in ((-150, -32), (-150, 32), (150, -32), (150, 32)))
            + '<rect x="-128" y="-27" width="256" height="54" fill="#FFF8E8"/></g>')
def i_poisson():
    return (f'<path d="M-170 0 Q-60 -130 90 -40 L190 -110 V110 L90 40 Q-60 130 -170 0Z" fill="{TEAL}" stroke="#00897E" stroke-width="7" stroke-linejoin="round"/>'
            f'<circle cx="-90" cy="-20" r="20" fill="#fff"/><circle cx="-95" cy="-20" r="10" fill="{HAIR}"/>' + ''.join(f'<path d="M{x} -50 Q{x + 30} 0 {x} 50" stroke="#00897E" stroke-width="5" fill="none"/>' for x in (-20, 20, 60)))
def i_robe():
    return (f'<path d="M-60 -170 L-110 -120 L-80 -40 L-170 170 H170 L80 -40 L110 -120 L60 -170 Q0 -120 -60 -170Z" fill="{RED}" stroke="{PUR}" stroke-width="7" stroke-linejoin="round"/>'
            + ''.join(f'<path d="M{-150 + i * 60} 140 l30 -40 l30 40" stroke="{YEL}" stroke-width="10" fill="none"/>' for i in range(5))
            + ''.join(f'<circle cx="{x}" cy="{y}" r="16" fill="{YEL}"/>' for x, y in ((-40, -80), (40, -80), (0, -20), (-60, 40), (60, 40))))
def i_serpent():
    return (f'<path d="M-200 100 Q-140 -20 -60 60 Q20 140 80 40 Q130 -40 170 -80" stroke="{GREEN}" stroke-width="56" fill="none" stroke-linecap="round"/>'
            f'<path d="M-200 100 Q-140 -20 -60 60 Q20 140 80 40 Q130 -40 170 -80" stroke="{YEL}" stroke-width="10" fill="none" stroke-dasharray="20 30"/>'
            f'<ellipse cx="185" cy="-95" rx="52" ry="40" fill="{GREEN}"/><circle cx="200" cy="-110" r="10" fill="{HAIR}"/><path d="M235 -90 l30 0 l12 -10 M265 -90 l12 10" stroke="{RED}" stroke-width="6" fill="none" stroke-linecap="round"/>')
def i_tomate():
    return (f'<circle cy="20" r="140" fill="{RED}" stroke="#A8002D" stroke-width="7"/><path d="M0 -110 l-50 -30 l40 10 l10 -40 l10 40 l40 -10Z" fill="{GREEN}"/>'
            f'<ellipse cx="-60" cy="-30" rx="34" ry="18" fill="#fff" opacity=".45"/>')
def i_voiture():
    return (f'<path d="M-200 60 V0 Q-200 -30 -170 -30 L-110 -30 L-60 -110 H80 L140 -30 H180 Q210 -30 210 0 V60Z" fill="{RED}" stroke="{PUR}" stroke-width="7" stroke-linejoin="round"/>'
            f'<path d="M-90 -30 L-50 -90 H0 V-30Z M20 -30 V-90 H70 L110 -30Z" fill="#BFE6FF"/>'
            + ''.join(f'<circle cx="{x}" cy="70" r="48" fill="{HAIR}"/><circle cx="{x}" cy="70" r="20" fill="#C9D3DD"/>' for x in (-120, 130)))
def i_zero():
    return text(0, 120, '0', 360, TEALT, 'fr')
def i_baobab(): return baobab(0, 170, .62)
def i_djembe(): return djembe(0, -30, 1.0)
def i_cacao(): return cacao(0, 0, 1.25)

NEW = {'avion': i_avion, 'abeille': i_abeille, 'ballon': i_ballon, 'étoile': i_etoile, 'fleur': i_fleur, 'gâteau': i_gateau, 'hippopotame': i_hippo,
       'igloo': i_igloo, 'jupe': i_jupe, 'kiwi': i_kiwi, 'lune': i_lune, 'maison': i_maison, 'nuage': i_nuage, 'nez': i_nez, 'os': i_os,
       'poisson': i_poisson, 'robe': i_robe, 'serpent': i_serpent, 'tomate': i_tomate, 'voiture': i_voiture, 'zéro': i_zero,
       'baobab': i_baobab, 'djembé': i_djembe, 'cacao': i_cacao, 'coco': ABC_ICONS['noix de coco']}

def item(word, cx, cy, s=1.0, ph=0):
    f = NEW.get(word) or ABC_ICONS[word]
    return _g(cx, cy, s, f(), True, ph)

# lettre -> exemples (le premier mot est illustré dans draw_abc, la plupart avec un ancrage afro)
EX = {'A': ['ananas', 'avion', 'abeille'], 'B': ['banane', 'baobab', 'ballon'], 'C': ['calebasse', 'cacao', 'coco'], 'D': ['dent', 'djembé'],
      'E': ['éléphant', 'étoile'], 'F': ['foufou', 'fleur'], 'G': ['gorille', 'gâteau'], 'H': ['hibou', 'hippopotame'], 'I': ['igname', 'igloo'],
      'J': ['jus', 'jupe'], 'K': ['kora', 'kiwi'], 'L': ['lion', 'lune'], 'M': ['mangue', 'maison'], 'N': ['nuage', 'nez'], 'O': ['orange', 'os'],
      'P': ['pirogue', 'poisson'], 'Q': ['quatre'], 'R': ['riz', 'robe'], 'S': ['soleil', 'serpent'], 'T': ['tortue', 'tomate'], 'U': ['univers'],
      'V': ['vélo', 'voiture'], 'W': ['wax'], 'X': ['xylophone'], 'Y': ['stylo'], 'Z': ['zèbre', 'zéro']}
