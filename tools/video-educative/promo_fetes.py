"""Pack fêtes : carrousel « 14 jeux pour une maison pleine », miniature et Story du grand quiz, Story « La boîte des fêtes »."""
import os, io
os.environ['DRY'] = '1'
import cairosvg, anim
from PIL import Image
from draw import *
from draw_fetes import *
from draw_abc import icon
from draw_afro import note, djembe
D = '../../public/promo/fetes/'
os.makedirs(D, exist_ok=True)
def out(w, h, body, path):
    s = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">{body}</svg>'
    s = anim.resolve(s, 9, 10, 1.0, 0, 0)
    png = cairosvg.svg2png(bytestring=s.encode(), output_width=w, output_height=h)
    im = Image.open(io.BytesIO(png)).convert('RGBA'); b = Image.new('RGB', im.size, CREAM); b.paste(im, mask=im.split()[3]); b.save(D + path, quality=90)
def base(w, h):
    return (f'<rect width="{w}" height="{h}" fill="{CREAM}"/><circle cx="{w-40}" cy="40" r="120" fill="{TEAL}" opacity=".45"/>'
            f'<circle cx="60" cy="{h-50}" r="130" fill="{YEL}" opacity=".8"/><circle cx="{w-80}" cy="{h-70}" r="42" fill="{RED}" opacity=".6"/>')
def tc(x, y, s, size, fill=PUR, font='black'): return text(x, y, s, size, fill, font)
def biglogo(cx, y, size):
    o = ''; x = cx - width('MOUNAS', size) / 2
    for ch, col in zip('MOUNAS', [YEL, TEAL, YEL, RED, PUR, RED]):
        o += text(x, y, ch, size, col, 'black', 'start'); x += width(ch, size) + 1
    return o
CTA = 'lesmounas.school/connect'
COLS = [RED, TEALT, GOLD, PUR]

# ---------- petits dessins des jeux ----------
def brochette(cx, cy, s=1):
    fr = [(RED, 26), ('#FF8A00', 28), (YEL, 28), (SGREEN, 26), ('#7B2D8E', 24)]
    g = '<path d="M-150 0 H150" stroke="#C99A5B" stroke-width="10" stroke-linecap="round"/>'
    g += ''.join(f'<circle cx="{-110 + k*55}" cy="0" r="{r}" fill="{c}"/>' for k, (c, r) in enumerate(fr))
    return f'<g transform="translate({cx} {cy}) scale({s})">{g}</g>'
def camera(cx, cy, s=1):
    return (f'<g transform="translate({cx} {cy}) scale({s})"><rect x="-90" y="-50" width="180" height="120" rx="20" fill="{PUR}"/>'
            f'<rect x="-40" y="-75" width="70" height="35" rx="8" fill="{PUR}"/><circle cx="0" cy="10" r="42" fill="#fff"/><circle cx="0" cy="10" r="26" fill="{TEAL}"/>'
            f'<circle cx="60" cy="-25" r="9" fill="{YEL}"/></g>')
def bocal(cx, cy, s=1):
    papers = ''.join(f'<rect x="{x}" y="{y}" width="40" height="26" rx="4" fill="{c}" transform="rotate({r} {x+20} {y+13})"/>'
                     for x, y, c, r in [(-55, 20, YEL, -15), (-5, 40, TEAL, 10), (20, 0, RED, -20), (-40, -20, '#F7A1C0', 25), (10, -40, YEL, 5)])
    return (f'<g transform="translate({cx} {cy}) scale({s})"><rect x="-70" y="-110" width="140" height="30" rx="8" fill="{GOLD}"/>'
            f'<path d="M-80 -80 H80 Q95 -80 95 -60 V90 Q95 110 75 110 H-75 Q-95 110 -95 90 V-60 Q-95 -80 -80 -80Z" fill="#E6F6F4" stroke="{TEALT}" stroke-width="6"/>'
            f'{papers}<path d="M-40 -55 l0 0" /></g>')
def lune(cx, cy, s=1):
    return (f'<g transform="translate({cx} {cy}) scale({s})"><circle r="70" fill="{YEL}"/><circle cx="30" cy="-20" r="62" fill="{CREAM}"/>'
            + star(90, -70, 20) + star(110, 30, 14) + star(-60, -90, 12) + '</g>')
def momie(cx, cy, s=1):
    bands = ''.join(f'<path d="M-62 {y} Q0 {y+14} 62 {y-6}" stroke="#E3DCCF" stroke-width="5" fill="none"/>' for y in range(-10, 220, 34))
    return (f'<g transform="translate({cx} {cy}) scale({s})"><rect x="-65" y="-20" width="130" height="240" rx="50" fill="#fff" stroke="#D8CFC0" stroke-width="4"/>{bands}'
            f'<circle cx="0" cy="-80" r="62" fill="#fff" stroke="#D8CFC0" stroke-width="4"/><rect x="-48" y="-100" width="96" height="30" rx="12" fill="{PUR}"/>'
            f'<path d="M-30 -55 Q0 -35 30 -55" stroke="{RED}" stroke-width="6" fill="none" stroke-linecap="round"/>'
            f'<path d="M-90 -128 H90" stroke="{GOLD}" stroke-width="14" stroke-linecap="round"/><path d="M-55 -130 Q0 -200 55 -130Z" fill="{GOLD}"/></g>')
def notes(cx, cy, s=1):
    return note(cx - 60 * s, cy, s, RED) + note(cx + 50 * s, cy - 50 * s, s * .9, TEALT, .3)

GAMES = [
    ('Danse et fige', 'dès 2 ans', '10 min', ['On danse… la musique s\'arrête :', 'tout le monde en statue !'], lambda x, y: notes(x, y, 1.1)),
    ('Les cadeaux perdus', 'dès 3 ans', '20 min', ['Chasse au trésor, indice après indice :', 'dessins pour les petits, devinettes pour les grands'], lambda x, y: gift(x, y, .8)),
    ('Il était une fois chez nous', 'dès 3 ans', '30 min', ['Mamie raconte, les enfants miment :', 'Anansi, la tortue, Papa Noël à Abidjan…'], lambda x, y: icon('tortue', x, y, .6, bob=False)),
    ("L'écho du tam-tam", 'dès 2 ans', '10 min', ['Le chef tape un rythme sur les casseroles,', 'tout le monde répète en écho'], lambda x, y: djembe(x, y + 10, .55)),
    ('Les animaux de la savane', 'dès 3 ans', '15 min', ['On pioche un animal et on le mime :', "l'équipe doit deviner"], lambda x, y: icon('lion', x, y, .55, bob=False)),
    ('Le relais de la clémentine', 'dès 3 ans', '10 min', ['Traverser la pièce, la clémentine', 'dans la cuillère… sans la toucher !'], lambda x, y: icon('orange', x, y, .6, bob=False)),
    ("L'étoile en wax", 'dès 3 ans', '30 min', ['Du carton, des chutes de pagne :', 'une décoration à emporter'], lambda x, y: star(x, y, 85, YEL) + star(x, y, 50, RED)),
    ('Les brochettes arc-en-ciel', 'dès 3 ans', '20 min', ['Ananas, mangue, banane, raisin :', 'les enfants servent le dessert'], lambda x, y: brochette(x, y, .9)),
    ('Le mot mystère des fêtes', 'dès 3 ans', '10 min', ['On tape les syllabes dans les mains :', 'NO-ËL, É-TOI-LE, CA-DEAU'], lambda x, y: text(x - 10, y + 20, 'NO-ËL', 58, RED, 'fr')),
    ('Le photomaton de la famille', 'tous', 'toute la fête', ['Un cadre en carton décoré, et la photo', 'de chaque invité : « la famille lion » !'], lambda x, y: camera(x, y, .9)),
    ('Le bocal à mercis', 'dès 3 ans', '15 min', ['Chacun écrit ou dessine un merci,', 'on les lit pendant le repas'], lambda x, y: bocal(x, y, .8)),
    ('La veillée des ombres', 'dès 2 ans', '15 min', ['Lumières éteintes, une lampe :', 'oiseau, lapin, crocodile… puis dodo'], lambda x, y: lune(x, y, .9)),
    ("Le bonhomme de neige d'Abidjan", 'dès 3 ans', '10 min', ['Pas de neige ? On enroule Tonton', 'dans du papier toilette… et défilé !'], lambda x, y: momie(x, y + 5, .5)),
    ('Chut, Papa Noël dort !', 'dès 3 ans', '15 min', ['On s\'approche sans bruit… « Ho ho ho ! »', 'il se retourne : tout le monde se fige'], lambda x, y: bonnet(x - 25, y + 45, .85)),
]

N = 11
W, H = 1080, 1350
def slide(i, body): out(W, H, base(W, H) + text(540, 1295, f'{i} / {N}', 30, '#7A6A80', 'nx') + biglogo(140, 80, 40) + body, f'carrousel-jeux-{i:02d}.jpg')

def game_card(n, y, g):
    name, age, dur, lines_, art = g; col = COLS[(n - 1) % 4]; h = 470
    nsize = 54
    while width(name, nsize) > 500 and nsize > 36: nsize -= 2
    o = card(70, y, 940, h, col, sw=7, rx=36) + badge(160, y + 95, n, col, 56) + text(250, y + 115, name, nsize, PUR, 'black', 'start')
    o += pill(330, y + 165, age, col, 32) + pill(330 + width(age, 32) / 2 + width(dur, 32) / 2 + 110, y + 165, dur, PUR, 32)
    rows = wrap(' '.join(lines_), 860, 40, 'nx')
    o += ''.join(text(110, y + 330 + k * 60, l, 40, '#3D2F45', 'nx', 'start') for k, l in enumerate(rows))
    o += f'<g>{art(895, y + 150)}</g>'
    return o

# 1. Couverture
slide(1, garland(130) + pill(540, 200, 'SPÉCIAL FÊTES', RED, 36) + tc(540, 450, '14 jeux', 190, RED) + tc(540, 560, 'pour une', 84) + tc(540, 660, 'maison pleine', 84)
      + pill(540, 700, 'sans écran · dès 2 ans · presque sans matériel', TEALT, 34)
      + sapin(190, 1060, .85) + palmier(900, 1230, .8) + amara(470, 1000, .5, L='up', R='up') + kofi(640, 1015, .48, L='up', R='down'))
# 2. Astuces
TIPS = [('La boîte des fêtes', 'tout le matériel prêt dans un carton'), ('Des capitaines', 'les grands cousins aident les petits'),
        ('Personne n\'est éliminé', 'avant 6 ans : on change de rôle'), ('Un coin calme', 'coussins et livres pour souffler'),
        ('20 minutes, on change', 'un jeu qui bouge, puis un jeu calme')]
b = pill(540, 140, 'AVANT LA FÊTE', TEALT, 32) + tc(540, 300, '5 astuces', 96)
for k, (t1, t2) in enumerate(TIPS):
    y = 360 + k * 170; c = COLS[k % 4]
    b += card(90, y, 900, 145, c, sw=6) + badge(175, y + 72, k + 1, c, 46) + text(260, y + 65, t1, 46, PUR, 'black', 'start') + text(260, y + 115, t2, 34, '#5A4A60', 'nx', 'start')
slide(2, b)
# 3 à 9. Deux jeux par carte
for s in range(7):
    slide(3 + s, game_card(2 * s + 1, 170, GAMES[2 * s]) + game_card(2 * s + 2, 720, GAMES[2 * s + 1]))
# 10. Devinettes
RID = [('J\'ai une couronne,', 'mais je ne suis pas roi.', "l'ananas"), ('Je porte ma maison sur mon dos,', 'et je ne suis jamais pressée.', 'la tortue'),
       ('Je brille tout en haut', 'du sapin.', "l'étoile"), ('Plus je sèche,', 'plus je suis mouillée.', 'la serviette')]
b = pill(540, 140, 'BONUS', RED, 32) + tc(540, 290, 'Les devinettes', 90) + tc(540, 350, 'à lire à table, entre deux plats', 38, PUR, 'nx')
for k, (l1, l2, ans) in enumerate(RID):
    y = 400 + k * 205; c = COLS[k % 4]
    b += (card(90, y, 900, 180, c, sw=6) + text(130, y + 75, l1, 42, PUR, 'black', 'start') + text(130, y + 130, l2, 42, PUR, 'black', 'start')
          + f'<g transform="rotate(180 {900} {y + 140})">' + text(900, y + 150, ans, 30, c, 'nx') + '</g>')
b += tc(540, 1255, '+ 50 devinettes dans le carnet des fêtes', 36, TEALT, 'nx')
slide(10, b)
# 11. Fin
slide(11, amara(540, 330, .72, L='up', R='up') + tc(540, 820, 'Enregistre-le', 96, RED) + tc(540, 910, 'pour le jour où les cousins arrivent', 44, PUR, 'nx')
      + tc(540, 1030, '+ le grand quiz des fêtes sur YouTube', 44, TEALT, 'nx') + pill(540, 1100, '14 jours gratuits · ' + CTA, RED, 38))

# ---------- Quiz : miniature et Story ----------
def shapes_row(cx, y, r, gap):
    return ''.join(shape(i, cx + (i - 1) * gap, y, r) for i in range(3))
out(1280, 720, base(1280, 720) + garland(40) + biglogo(200, 150, 50) + tc(520, 310, 'Le grand quiz', 104) + tc(520, 430, 'des fêtes', 104, RED)
    + pill(520, 470, '28 questions · à jouer en famille', TEALT, 34) + shapes_row(520, 640, 55, 170)
    + sapin(930, 560, .7) + amara(1140, 500, .48, L='up', R='up'), 'miniature-quiz.jpg')
out(1080, 1920, base(1080, 1920) + garland(150) + biglogo(540, 300, 100) + pill(540, 370, 'NOUVELLE VIDÉO', RED, 44) + tc(540, 620, 'Le grand quiz', 140) + tc(540, 780, 'des fêtes', 140, RED)
    + pill(540, 830, 'Noël · Kwanzaa · Afrique · Antilles', PUR, 42) + shapes_row(540, 1080, 95, 290)
    + amara(540, 1380, .8, L='up', R='up') + pill(540, 1740, 'Sur YouTube · lien en bio', PUR, 50), 'story-quiz.jpg')
out(1080, 1920, base(1080, 1920) + garland(150) + biglogo(540, 300, 100) + pill(540, 370, 'CE SOIR', RED, 44) + tc(540, 600, 'On joue au quiz', 110)
    + tc(540, 740, 'en famille !', 110, RED) + shapes_row(540, 980, 95, 290) + kinara(540, 1460, .9, lit=7)
    + pill(540, 1740, '28 questions sur YouTube · lien en bio', PUR, 44), 'story-quiz-ce-soir.jpg')
# ---------- Story : la boîte des fêtes ----------
ITEMS = ['de la musique', '2 cuillères et des clémentines', 'casseroles et cuillères en bois', 'carton, pagne, colle, ficelle', 'feutres, papiers et un bocal',
         'une lampe de poche', 'papier toilette et un bonnet', '6 petites surprises à emballer']
b = base(1080, 1920) + garland(150) + biglogo(540, 300, 100) + pill(540, 370, 'À PRÉPARER CE WEEK-END', RED, 40) + tc(540, 580, 'La boîte', 140) + tc(540, 730, 'des fêtes', 140, RED)
for k, it in enumerate(ITEMS):
    y = 860 + k * 100
    b += check(200, y + 30, 30) + text(260, y + 45, it, 46, PUR, 'nx', 'start')
b += gift(880, 1760, .9) + pill(420, 1720, 'le carnet des 14 jeux · lien en bio', PUR, 38)
out(1080, 1920, b, 'story-boite.jpg')
print('ok')
