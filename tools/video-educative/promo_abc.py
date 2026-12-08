"""Pack promo « L'alphabet des sons » : miniature, story, habillage du Reel, carte de fin, carrousel."""
import os, io
os.environ['DRY'] = '1'
import cairosvg, anim
from PIL import Image
from draw import *
from draw_abc import ABC, icon, mouth, fit
D = '../../public/promo/alphabet-des-sons/'
def out(w, h, body, path, jpg=True):
    s = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">{body}</svg>'
    s = anim.resolve(s, 9, 10, 1.0, 0, 0)
    png = cairosvg.svg2png(bytestring=s.encode(), output_width=w, output_height=h)
    if jpg:
        im = Image.open(io.BytesIO(png)).convert('RGBA'); b = Image.new('RGB', im.size, '#FDF6EC'); b.paste(im, mask=im.split()[3]); b.save(D + path, quality=90)
    else: open(D + path, 'wb').write(png)
def base(w, h):
    return (f'<rect width="{w}" height="{h}" fill="{CREAM}"/><circle cx="{w-40}" cy="40" r="120" fill="{TEAL}" opacity=".45"/>'
            f'<circle cx="60" cy="{h-50}" r="130" fill="{YEL}" opacity=".8"/><circle cx="{w-80}" cy="{h-70}" r="42" fill="{RED}" opacity=".6"/>')
def tc(x, y, s, size, fill=PUR, font='black'): return text(x, y, s, size, fill, font)
def biglogo(cx, y, size):
    o = ''; x = cx - width('MOUNAS', size) / 2
    for ch, col in zip('MOUNAS', [YEL, TEAL, YEL, RED, PUR, RED]):
        o += text(x, y, ch, size, col, 'black', 'start'); x += width(ch, size) + 1
    return o
COLS = [TEALT, RED, GOLD, PUR]
def tuiles(cx, y, letters, size=110, gap=150):
    x0 = cx - (len(letters) - 1) * gap / 2
    return ''.join(card(x0 + k * gap - 62, y - 100, 124, 130, COLS[k % 4], sw=6) + text(x0 + k * gap, y, L, size, COLS[k % 4], 'fr')
                   for k, L in enumerate(letters))
CTA = 'lesmounas.school/connect'
os.makedirs(D, exist_ok=True)

out(1280, 720, base(1280, 720) + biglogo(250, 90, 60) + tc(470, 280, "L'alphabet", 120) + tc(470, 410, 'des sons', 120, RED)
    + pill(470, 450, 'de A à Z, chaque lettre a sa musique', TEAL, 32) + tuiles(470, 640, 'ABMSZ', 92, 135) + amara(1040, 330, .8, L='up', R='up'), 'miniature.jpg')
out(1080, 1920, base(1080, 1920) + biglogo(540, 230, 100) + pill(540, 300, 'NOUVELLE VIDÉO', RED, 44) + tc(540, 560, "L'alphabet", 160) + tc(540, 730, 'des sons', 160, RED)
    + pill(540, 790, 'les 26 lettres et leur musique', PUR, 42) + amara(540, 1170, 1.0, L='up', R='up') + tuiles(540, 1560, 'AMOUR', 100, 160)
    + pill(540, 1740, 'Sur YouTube · lien en bio', PUR, 50), 'story.jpg')
out(1080, 1920, base(1080, 1920) + biglogo(540, 190, 90) + tc(540, 390, "L'alphabet des sons", 92) + pill(540, 440, 'de A à Z, chaque lettre a sa musique', RED, 38)
    + tuiles(540, 1500, 'ABCDE', 100, 160) + pill(540, 1640, 'Vidéo complète sur YouTube', PUR, 42), 'reel_bg.png', jpg=False)
out(1080, 1920, base(1080, 1920) + biglogo(540, 330, 110) + amara(540, 640, 1.1, L='up', R='up')
    + tc(540, 1280, '14 JOURS', 150, RED) + tc(540, 1420, 'GRATUITS', 150, RED) + tc(540, 1530, 'Une activité de 10 minutes chaque jour', 46, PUR, 'nx')
    + pill(540, 1600, CTA, PUR, 54), 'reel_fin.png', jpg=False)

W, H = 1080, 1350
def slide(i, body): out(W, H, base(W, H) + text(540, 1290, f'{i} / 9', 30, '#7A6A80', 'nx') + biglogo(140, 80, 40) + body, f'carrousel-{i:02d}.jpg')
def head(tag, title, col=RED, y=210, size=70):
    rows = title if isinstance(title, list) else [title]
    return pill(540, 120, tag, col, 32) + ''.join(tc(540, y + 90 + k * size * 1.15, r, size) for k, r in enumerate(rows))
slide(1, tc(540, 330, "L'alphabet", 140) + tc(540, 480, 'des sons', 140, RED) + pill(540, 530, 'de A à Z, chaque lettre a sa musique', TEAL, 40)
      + tuiles(540, 760, 'ABCDE', 110, 170) + amara(540, 1030, .62, L='up', R='up'))
slide(2, head('LE SECRET', ['Chaque lettre a un nom', 'et un son'], size=62)
      + card(110, 480, 400, 560, PUR, sw=8) + tc(310, 560, 'son nom', 46, PUR, 'nx') + text(310, 800, 'M', 240, PUR, 'fr') + pill(310, 860, 'èm', PUR, 56, h=96, font='fr')
      + card(570, 480, 400, 560, RED, sw=8) + tc(770, 560, 'son son', 46, RED, 'nx') + mouth(770, 720, 'closed', 'cm', .6) + pill(770, 860, '« mmm »', RED, 56, h=96, font='fr')
      + tc(540, 1160, 'Pour lire, c\'est le son qui compte !', 46, PUR, 'nx'))
GROUPS = ['ABCDE', 'FGHI', 'JKLM', 'NOPQ', 'RSTU', 'VWXYZ']
for gi, grp in enumerate(GROUPS):
    rows = [r for r in ABC if r[0] in grp]; n = len(rows); rh = 930 / n
    b = pill(540, 120, 'LES SONS', COLS[gi % 4], 32) + tc(540, 250, f'{grp[0]} à {grp[-1]}', 80)
    for k, (L, nom, _n, snd, _s, shape, mot, dit, note) in enumerate(rows):
        y = 300 + k * rh; c = COLS[k % 4]; hh = rh - 22
        lab = '« ' + snd + ' »' if snd != 'chut' else 'muet'
        b += (card(90, y, 900, hh, c, sw=6) + text(190, y + hh / 2 + 40, L + L.lower(), fit(L + L.lower(), 170, int(min(120, hh * .72)), 'fr'), c, 'fr')
              + pill(420, y + hh / 2 - 30, lab, c, 40, h=70, font='fr')
              + rich(690, y + hh / 2 + 22, mot, fit(mot, 260, 64), c, PUR, 'fr') + icon(dit, 900, y + hh / 2, min(.42, hh / 460) * (.75 if dit in ('pirogue', 'xylophone') else 1), bob=False))
    slide(3 + gi, b)
slide(9, amara(540, 420, 0.95, L='up', R='up') + tc(540, 880, 'Les 26 lettres', 76) + tc(540, 970, 'en vidéo sur YouTube', 76)
      + tc(540, 1060, 'Regarde ma bouche et répète !', 44, PUR, 'nx') + pill(540, 1110, '14 jours gratuits · ' + CTA, RED, 38))
print('ok')
