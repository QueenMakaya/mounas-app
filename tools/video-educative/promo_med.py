"""Pack promo « Le fleuve du soir » : miniature, story, habillage du Reel, carte de fin, carrousel (ambiance nuit)."""
import os, io
os.environ['DRY'] = '1'
import cairosvg, anim
from PIL import Image
from draw import *
from draw_nuit import *
D = '../../public/promo/meditation-du-soir/'
CTA = 'lesmounas.school/connect'
NIGHT, MOON = '#140C34', '#FFF6D8'
def out(w, h, body, path, jpg=True):
    s = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">{body}</svg>'
    s = anim.resolve(s, 9, 10, 1.0, 0, 0)
    png = cairosvg.svg2png(bytestring=s.encode(), output_width=w, output_height=h)
    if jpg:
        im = Image.open(io.BytesIO(png)).convert('RGBA'); b = Image.new('RGB', im.size, NIGHT); b.paste(im, mask=im.split()[3]); b.save(D + path, quality=90)
    else: open(D + path, 'wb').write(png)
def sc(svg_, x, y, w, h, align='xMidYMid'):
    """Une scène 1920x1080 posée dans une boîte (recadrée pour la remplir)."""
    return svg_.replace('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080">',
                        f'<svg x="{x}" y="{y}" width="{w}" height="{h}" viewBox="0 0 1920 1080" preserveAspectRatio="{align} slice">')
def veil(w, h, y0, y1, top=True):
    a, b = ('0', '.85') if not top else ('.85', '0')
    return (f'<defs><linearGradient id="v{y0}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{NIGHT}" stop-opacity="{a}"/>'
            f'<stop offset="1" stop-color="{NIGHT}" stop-opacity="{b}"/></linearGradient></defs><rect y="{y0}" width="{w}" height="{y1 - y0}" fill="url(#v{y0})"/>')
def logo_n(cx, y, size):
    o = ''; x = cx - width('MOUNAS', size) / 2
    for ch, col in zip('MOUNAS', [YEL, TEAL, YEL, RED, MOON, RED]):
        o += text(x, y, ch, size, col, 'black', 'start'); x += width(ch, size) + 1
    return o
def t(x, y, s, size, fill=MOON, font='black'): return text(x, y, s, size, fill, font)
A1 = [elephant(0), baobab(0), amara_calme()]
SUNSET = scene(0, *A1)
NUIT = scene(3, baobab(3), back(pirogue(3, 1250, 700)), back(hippo(3)), hibou(3), amara_dort(), fire=14)
os.makedirs(D, exist_ok=True)

out(1280, 720, sc(SUNSET, 0, 0, 1280, 720) + veil(1280, 720, 0, 330) + logo_n(150, 70, 44)
    + t(640, 190, 'Le fleuve du soir', 104) + pill(640, 230, 'méditation avant le dodo', RED, 40), 'miniature.jpg')
out(1080, 1920, sc(NUIT, 0, 0, 1080, 1920) + veil(1080, 1920, 0, 900) + logo_n(540, 200, 90) + pill(540, 270, 'NOUVELLE VIDÉO', RED, 44)
    + t(540, 500, 'Le fleuve', 150) + t(540, 650, 'du soir', 150) + t(540, 740, 'méditation avant le dodo', 52, '#FFE3A0', 'semi')
    + pill(540, 1760, 'Sur YouTube · lien en bio', PUR, 50), 'story.jpg')
out(1080, 1920, f'<rect width="1080" height="1920" fill="{NIGHT}"/>' + sc(NUIT, 0, 1250, 1080, 670, 'xMidYMax') + veil(1080, 1920, 1250, 1500)
    + logo_n(540, 190, 90) + t(540, 390, 'Le fleuve du soir', 100) + pill(540, 440, '8 minutes pour bien dormir', RED, 40)
    + pill(540, 1700, 'Méditation complète sur YouTube', PUR, 42), 'reel_bg.png', jpg=False)
out(1080, 1920, sc(NUIT, 0, 0, 1080, 1920) + f'<rect width="1080" height="1920" fill="{NIGHT}" opacity=".55"/>' + logo_n(540, 330, 110)
    + t(540, 1180, '14 JOURS', 150, YEL) + t(540, 1320, 'GRATUITS', 150, YEL) + t(540, 1430, 'Une activité de 10 minutes chaque jour', 46, MOON, 'semi')
    + pill(540, 1500, CTA, RED, 54), 'reel_fin.png', jpg=False)

W, H = 1080, 1350
def slide(i, sc_svg, tag, rows, sub='', col=RED, align='xMidYMax'):
    b = sc(sc_svg, 0, 0, W, H, align) + veil(W, H, 0, 760) + logo_n(140, 80, 40) + pill(540, 150, tag, col, 34)
    b += ''.join(t(540, 290 + k * 96, r, 82) for k, r in enumerate(rows))
    if sub: b += ''.join(t(540, 290 + len(rows) * 96 + 10 + k * 56, s, 44, '#FFE3A0', 'semi') for k, s in enumerate(sub if isinstance(sub, list) else [sub]))
    b += text(540, 1300, f'{i} / 9', 30, MOON, 'semi', op=.8)
    out(W, H, b, f'carrousel-{i:02d}.jpg')
B = [baobab(1)]
C2 = [baobab(1), palm(1, nest=True), tisserin(1450, 420, 0.9)]
E_ = [baobab(2)]
slide(1, SUNSET, 'MÉDITATION AVANT LE DODO', ['Le fleuve', 'du soir'], ['Un rituel de 8 minutes', 'pour s\'endormir apaisé'])
slide(2, scene(0, elephant(0), baobab(0)), 'POUR LES PARENTS', ['Avant de commencer'], ['Baissez la lumière', 'installez-vous près de votre enfant', 'il n\'y a rien à réussir'], PUR)
slide(3, scene(0, *A1, souffle('in', cx=960, cy=560, r=140)), 'ÉTAPE 1', ['Respirer comme', 'l\'éléphant'], ['On inspire par le nez : le ventre se gonfle', 'on souffle tout doucement par la bouche'], TEAL)
slide(4, scene(1, *B, back(feuille(760, 720, 0.85))), 'ÉTAPE 2', ['Le fleuve emporte', 'ce qui est lourd'], ['Sur une feuille de bananier, on pose', 'la colère, la tristesse, la fatigue'], TEAL)
slide(5, scene(1, *C2), 'ÉTAPE 3', ['Penser à', 'un effort'], ['Comme le tisserin qui tresse son nid :', 'un brin d\'herbe de plus chaque jour'], TEAL)
slide(6, scene(2, *E_, souffle('in', True, cx=960, cy=560, r=140)), 'ÉTAPE 4', ['La lumière dorée'], ['Elle entre quand on inspire,', 'elle se répand quand on souffle'], TEAL)
slide(7, scene(2, *E_), 'ÉTAPE 5', ['Les phrases', 'du soir'], ['Je suis calme · Je suis fort, je suis forte', 'Demain, je continue · Je suis aimé, aimée'], TEAL)
slide(8, NUIT, 'ÉTAPE 6', ['Bonne nuit,', 'mon trésor'], ['Les lucioles s\'allument,', 'le hibou veille'], TEAL)
slide(9, NUIT, 'CE SOIR', ['La méditation', 'complète'], ['est sur YouTube', '14 jours gratuits · ' + CTA], RED)
print('ok')
