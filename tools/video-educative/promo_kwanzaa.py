"""Kwanzaa avec les petits : carrousel de 11 images et 7 Stories (une par jour, du 26 décembre au 1er janvier)."""
import os, io
os.environ['DRY'] = '1'
import cairosvg, anim
from PIL import Image
from draw import *
from draw_fetes import *
from draw_abc import icon
D = '../../public/promo/fetes/'
os.makedirs(D, exist_ok=True)
def out(w, h, body, path):
    s = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">{body}</svg>'
    s = anim.resolve(s, 9, 10, 1.0, 0, 0)
    png = cairosvg.svg2png(bytestring=s.encode(), output_width=w, output_height=h)
    im = Image.open(io.BytesIO(png)).convert('RGBA'); b = Image.new('RGB', im.size, CREAM); b.paste(im, mask=im.split()[3]); b.save(D + path, quality=90)
def base(w, h):
    return (f'<rect width="{w}" height="{h}" fill="{CREAM}"/><circle cx="{w-40}" cy="40" r="120" fill="{KGRN}" opacity=".35"/>'
            f'<circle cx="60" cy="{h-50}" r="130" fill="{YEL}" opacity=".8"/><circle cx="{w-80}" cy="{h-70}" r="42" fill="{KRED}" opacity=".6"/>')
def tc(x, y, s, size, fill=PUR, font='black'): return text(x, y, s, size, fill, font)
def biglogo(cx, y, size):
    o = ''; x = cx - width('MOUNAS', size) / 2
    for ch, col in zip('MOUNAS', [YEL, TEAL, YEL, RED, PUR, RED]):
        o += text(x, y, ch, size, col, 'black', 'start'); x += width(ch, size) + 1
    return o
def kente(y, w=1080, h=26):
    cols = [KRED, YEL, KGRN, KBLK, YEL, KRED, KGRN, YEL]
    return ''.join(f'<rect x="{k*60}" y="{y}" width="60" height="{h}" fill="{cols[k % len(cols)]}"/>' for k in range(w // 60 + 1))
def lines_(cx, y, s, maxw, size, fill=PUR, font='nx', lh=1.3):
    return ''.join(text(cx, y + k * size * lh, r, size, fill, font) for k, r in enumerate(wrap(s, maxw, size, font)))
CTA = 'lesmounas.school/connect'

DAYS = [  # date, principe, prononciation, sens, en mots d'enfant, activité
    ('26 décembre', 'Umoja', 'ou-mo-dja', "l'unité", 'On est ensemble', 'Chacun trace sa main sur du papier et écrit son prénom dedans. On relie toutes les mains en guirlande.'),
    ('27 décembre', 'Kujichagulia', 'kou-dji-tcha-gou-lia', 'se définir soi-même', 'Je sais qui je suis', '« Mon prénom, mon histoire » : l\'enfant demande pourquoi on a choisi son prénom, puis le décore en grandes lettres.'),
    ('28 décembre', 'Ujima', 'ou-dji-ma', 'travailler ensemble', "On s'aide", 'Grand chantier en équipe : la plus haute tour de cubes ou de gobelets, puis on range tout ensemble en chanson.'),
    ('29 décembre', 'Ujamaa', 'ou-dja-ma', 'partager, faire vivre sa communauté', 'On partage', 'Le petit marché : des fruits, des jouets, des cauris ou des pièces en papier. Chacun est vendeur, puis client.'),
    ('30 décembre', 'Nia', 'ni-a', 'avoir un but', "J'ai un rêve", '« Quand je serai grand·e… » : l\'enfant dessine son rêve, un adulte écrit sa phrase en dessous. On l\'affiche.'),
    ('31 décembre', 'Kuumba', 'kou-oum-ba', 'la créativité', "J'invente", 'Fabriquer un instrument avec du recyclé (bouteille et riz, boîte et élastiques), et jouer au karamu, le repas de fête.'),
    ('1er janvier', 'Imani', 'i-ma-ni', 'la confiance, la foi', 'Je crois en moi et en nous', 'Chacun dit une qualité de la personne à sa droite. Puis on ouvre le bocal à mercis.'),
]
COLS = [KBLK, KRED, KGRN, KRED, KGRN, KRED, KGRN]

N = 11; W, H = 1080, 1350
def slide(i, body): out(W, H, base(W, H) + kente(H - 26) + text(540, 1290, f'{i} / {N}', 30, '#7A6A80', 'nx') + biglogo(140, 80, 40) + body, f'carrousel-kwanzaa-{i:02d}.jpg')

slide(1, pill(540, 150, 'DU 26 DÉC. AU 1er JANV.', KGRN, 34) + tc(540, 390, 'Kwanzaa', 180, KGRN) + tc(540, 500, 'avec les petits', 90)
      + pill(540, 540, '7 jours · 7 valeurs · 7 activités de 10 min', KRED, 36) + kinara(540, 1000, 1.05, lit=7))
cards = [('1966', 'une fête créée aux États-Unis', 'par le professeur Maulana Karenga'), ('« Premiers fruits »', 'son nom vient du swahili :', 'on fête la récolte ensemble'),
         ('Pour la diaspora', 'célébrer les familles', 'et les cultures africaines'), ('Noël + Kwanzaa', "ce n'est pas une religion :", 'beaucoup de familles fêtent les deux')]
b = pill(540, 140, "C'EST QUOI ?", KRED, 32) + tc(540, 300, 'Kwanzaa, en bref', 84)
for k, (t1, a, c) in enumerate(cards):
    y = 360 + k * 220; col = [KGRN, KRED, KBLK, GOLD][k]
    b += card(90, y, 900, 195, col, sw=7) + text(540, y + 75, t1, 54, col if col != KBLK else PUR) + text(540, y + 125, a, 36, '#3D2F45', 'nx') + text(540, y + 170, c, 36, '#3D2F45', 'nx')
slide(2, b)
slide(3, pill(540, 140, 'LE KINARA', KGRN, 32) + tc(540, 300, '7 bougies, une par jour', 70) + kinara(540, 680, .95, lit=7)
      + pill(220, 860, 'rouge : le courage', KRED, 32) + pill(540, 950, 'noir : le peuple', KBLK, 32) + pill(860, 860, "vert : l'espoir", KGRN, 32)
      + card(90, 1060, 900, 170, GOLD, sw=6) + text(540, 1130, 'Pour les petits : un kinara en papier', 40, PUR)
      + text(540, 1185, '7 rouleaux peints, une flamme en papier par jour', 34, '#3D2F45', 'nx'))
for d, (date, nom, pron, sens, kid, act) in enumerate(DAYS):
    col = COLS[d]
    b = (pill(540, 140, f'JOUR {d+1} · {date.upper()}', col, 34) + tc(540, 330, nom, 130 if len(nom) < 9 else 100, col if col != KBLK else PUR)
         + text(540, 390, f'« {pron} » · {sens}', 36, '#7A6A80', 'nx') + tc(540, 500, kid, 72, PUR)
         + kinara(540, 790, .85, lit=d + 1)
         + card(90, 990, 900, 250, col, sw=7) + pill(540, 965, "L'ACTIVITÉ DE 10 MIN", col, 30) + lines_(540, 1080, act, 800, 40))
    slide(4 + d, b)
slide(11, kinara(540, 470, .8, lit=7) + tc(540, 760, 'Enregistre-le', 96, KGRN) + tc(540, 850, 'et allume une flamme en papier chaque soir', 40, PUR, 'nx')
      + tc(540, 970, '+ le grand quiz des fêtes sur YouTube', 42, KRED, 'nx') + pill(540, 1040, '14 jours gratuits · ' + CTA, KRED, 38))

# ---------- 7 Stories ----------
for d, (date, nom, pron, sens, kid, act) in enumerate(DAYS):
    col = COLS[d]
    b = (base(1080, 1920) + kente(120) + kente(1890, h=30) + biglogo(540, 280, 90) + pill(540, 330, f'KWANZAA · JOUR {d+1} SUR 7', col, 40)
         + text(540, 470, date, 54, '#7A6A80', 'nx') + tc(540, 650, nom, 170 if len(nom) < 9 else 120, col if col != KBLK else PUR)
         + text(540, 730, f'« {pron} » · {sens}', 40, '#7A6A80', 'nx') + tc(540, 860, kid, 80 if width(kid, 80) < 960 else 66, PUR)
         + kinara(540, 1130, 1.0, lit=d + 1) + text(540, 1410, f'Ce soir, on allume la flamme n° {d+1}', 46, col if col != KBLK else PUR, 'nx')
         + card(90, 1500, 900, 330, col, sw=8) + pill(540, 1470, "L'ACTIVITÉ DE 10 MIN", col, 36) + lines_(540, 1600, act, 820, 46))
    out(1080, 1920, b, f'story-kwanzaa-{d+1}.jpg')
print('ok')
