"""Épisode « La Lune et ses visages » : pourquoi la Lune change de forme, et l'assiette-calendrier."""
import sys
from engine import say as _say, hold, countdown, render, total, T, LINES
from draw import *
from draw_lune import *
_sec = ['x']; _n = [0]
def S(name): _sec[0] = name; _n[0] = 0
def say(*a, **k):
    if 'key' in k: return _say(*a, **k)
    key = f'{_sec[0]}{_n[0]}'; _n[0] += 1
    return _say(*a, key=key, **k)
def scr(title, col, *parts, deco=True): return svg(bg(title, col, deco), *parts)
def h1(s, y=230, col=RED, size=64): return text(960, y, s, size, col)
def toi(x=960, y=900): return pill(x - 40, y, 'À toi !', RED, 60) + f'[[RING {x + 200} {y + 52} 40]]'
def cdn(k, x=230, y=470): return (f'<circle cx="{x}" cy="{y}" r="90" fill="{YEL}"/>' + text(x, y + 42, str(k), 120, PUR, 'fr') + f'[[RING {x} {y} 104]]') if k else ''
def ta(line, w, off=0.3):
    pre = line[:line.index(w)]
    return off + len(pre) / 12.5 + 0.3 * sum(pre.count(p) for p in ',.:!?')
def trio(y=900, hl=None, r=52):
    """Les trois pastilles 1 croissant · 2 demi-lune · 3 pleine lune."""
    out = []
    for n, x in zip((1, 2, 3), (500, 960, 1420)):
        g, c, p = FORME[n]
        if hl == n: out.append(f'<circle cx="{x}" cy="{y}" r="{r + 70}" fill="{c}" opacity=".18" [[PULSE {x} {y}]]/>')
        out.append(f'<g opacity="{1 if hl in (None, n) else .35}">{badge(x - 150, y, n, c, r)}<circle cx="{x - 40}" cy="{y}" r="52" fill="{NIGHT}"/>{moon(x - 40, y, 42, p)}{text(x + 24, y + 14, g, 40, c, "black", "start")}</g>')
    return ''.join(out)

# ============ 0. PAGE TITRE ============
def ouverture():
    big = ''; cx = 960 - width('MOUNAS', 150) / 2
    for ch, col in zip('MOUNAS', [YEL, TEAL, YEL, RED, PUR, RED]):
        big += text(cx, 240, ch, 150, col, 'black', 'start'); cx += width(ch, 150) + 2
    return svg(bg(None, prog=False).replace(logo(), ''), confetti(44, 50), big,
               text(700, 430, 'La Lune', 140, PUR), text(700, 570, 'et ses visages', 120, PUR),
               ciel(300, 640, 800, 300, 5), *[moon(400 + i * 200, 790, 70, p, glow=True) for i, p in enumerate((.125, .25, .375, .5))],
               amara(1500, 520, .95, L='up', R='down'))
S('titre')
hold(ouverture(), 1.0, 'tada')
say(ouverture(), "La Lune et ses visages !")
hold(ouverture(), 0.8)

# ============ 1. ACCROCHE ============
S('intro')
def soir(p, k=0):
    sky = ciel(0, 0, 1920, 1080, 7, rx=0)
    ground = f'<rect x="0" y="830" width="1920" height="250" fill="#2A2A5A"/>' + houses(670).replace('#BFE8A6', '#2A2A5A')
    return svg(sky, ground, f'<g opacity=".55">{baobab(1650, 820, .8)}</g>', moon(960, 300, 150, p, glow=True, face=(k == 2)),
               amara(560, 640, .62, L='down', R='up' if k else 'down'), kofi(1320, 650, .6, L='up' if not k else 'down', R='down'))
say(soir(.5), "Coucou ! C'est Amara. Ce soir, Kofi et moi, on regarde le ciel de Mounaville.")
say(soir(.25), "Kofi n'est pas content : « Hier, la Lune était toute ronde. Et ce soir, elle est coupée en deux ! Quelqu'un l'a mangée ? »")
say(soir(.5, 2), "Mais non, Kofi ! Personne n'a mangé la Lune. La Lune change de visage. Aujourd'hui, on découvre pourquoi. Prêt ? Prête ?")
say(scr('À LA FIN DE LA VIDÉO', TEAL, h1('Tu vas fabriquer ton assiette-calendrier de la Lune', 250, RED, 58), assiette(860, 640, 300, peg=2), amara(1520, 700, .6, R='out')),
    "Et à la fin, tu vas fabriquer ton assiette-calendrier de la Lune !")

# ============ 2. MOT AUX PARENTS ============
S('parents')
def mat(i, label, sub, icon):
    x = 250 + i * 370
    return (card(x, 330, 310, 360, [TEAL, RED, YEL, PUR][i]) + icon(x + 155, 480) + text(x + 155, 625, label, 34, PUR, 'nx') + text(x + 155, 665, sub, 26, '#7A6A80', 'nb'))
def i_plate(cx, cy): return f'<circle cx="{cx}" cy="{cy}" r="85" fill="#fff" stroke="#E2D6C4" stroke-width="6"/><circle cx="{cx}" cy="{cy}" r="55" fill="none" stroke="#EDE3D3" stroke-width="4"/>'
def i_pens(cx, cy):
    return ''.join(f'<g transform="rotate({a} {cx} {cy})"><rect x="{cx-11}" y="{cy-80}" width="22" height="130" rx="8" fill="{c}"/><path d="M{cx-9} {cy+50} L{cx} {cy+78} L{cx+9} {cy+50}Z" fill="{PUR}"/></g>' for a, c in ((-14, '#333'), (14, YEL)))
def i_peg(cx, cy): return pince(cx, cy, .9, 20)
def i_fiche(cx, cy): return f'<rect x="{cx-58}" y="{cy-80}" width="116" height="150" rx="6" fill="#fff" stroke="{PUR}" stroke-width="5"/><path d="M{cx-36} {cy-40} h72 M{cx-36} {cy-10} h72 M{cx-36} {cy+20} h50" stroke="{PUR}" stroke-width="6" stroke-linecap="round"/>'
materiel = scr('MOT AUX PARENTS', PUR, h1('Matériel de l\'atelier', 240, PUR),
               mat(0, 'une assiette', 'en carton', i_plate), mat(1, 'deux feutres', 'noir et jaune', i_pens),
               mat(2, 'une pince', 'à linge', i_peg), mat(3, 'la fiche', 'à imprimer (facultatif)', i_fiche),
               pill(960, 800, 'La fiche avec les huit Lunes : dans la communauté Skool', PUR, 34))
say(materiel, "Bonjour les parents ! Pour l'atelier, préparez une assiette en carton, un feutre noir, un feutre jaune, et une pince à linge.")
say(materiel, "La fiche à imprimer, avec les huit Lunes à colorier, vous attend dans la communauté Les Mounas, sur Skool. Et ce soir, regardez la Lune avec votre enfant !")

# ============ 3. LA LUNE NE BRILLE PAS TOUTE SEULE ============
S('soleil')
def eclaire(k):
    rays = ''.join(f'<path d="M{560} {540 + d} L{1180} {540 + d * .45}" stroke="{SUNC}" stroke-width="10" stroke-dasharray="26 20" opacity=".7"/>' for d in (-120, -40, 40, 120)) if k else ''
    return scr('LA LUMIÈRE DE LA LUNE', YEL, h1('La Lune ne brille pas toute seule', 250, PUR),
               soleil(400, 560, 120), text(400, 800, 'le Soleil', 50, GOLD), rays,
               ciel(1150, 330, 560, 460, 9), moon(1430, 560, 150, .25 if k else 0) if k < 2 else moon(1430, 560, 150, .5),
               text(1430, 850, 'la Lune', 50, PUR))
say(eclaire(0), "Le savais-tu ? La Lune ne fait pas de lumière toute seule.")
say(eclaire(1), "C'est le Soleil qui l'éclaire, comme une lampe qui éclaire un ballon.", sfx_name='ding')
say(eclaire(1), "Le côté de la Lune tourné vers le Soleil est éclairé. L'autre côté reste dans le noir.")

S('tour')
def orbite(i=None):
    import math
    o = [ciel(360, 300, 1200, 640, 11), soleil(230, 620, 70), terre(960, 620, 80), f'<circle cx="960" cy="620" r="230" fill="none" stroke="#8C84C8" stroke-width="5" stroke-dasharray="14 12"/>']
    for j in range(4):
        a = math.pi - j * math.pi / 2; x = 960 + math.cos(a) * 230; y = 620 - math.sin(a) * 230
        lit = f'<circle cx="{x:.0f}" cy="{y:.0f}" r="44" fill="{MOOND}"/><path d="M{x:.0f} {y - 44:.0f} A44 44 0 0 0 {x:.0f} {y + 44:.0f}Z" fill="{MOON}"/>'
        o.append(f'<g opacity="{1 if i is None or i == j else .3}">{lit}</g>')
    return scr('LA LUNE FAIT LE TOUR DE LA TERRE', TEAL, *o, pill(960, 960, 'un tour : environ un mois', PUR, 40) if i is None else '')
say(orbite(), "Et la Lune tourne autour de la Terre. Un tour complet dure environ un mois.", sfx_name='whoosh')
say(orbite(), "Pendant ce voyage, on voit un petit morceau de son côté éclairé, puis un plus grand, puis tout son côté éclairé.")
say(orbite(2), "C'est pour ça que la Lune change de visage !")

# ============ 4. LES VISAGES DE LA LUNE ============
S('visages')
def visage(p, name, col, sub, t=False, mouth='smile'):
    return scr('LES VISAGES DE LA LUNE', col, ciel(330, 290, 640, 640, int(p * 40) + 2), moon(650, 610, 220, p, glow=True),
               text(1360, 520, name, 100, col), pill(1360, 580, sub, PUR, 36), toi(1340, 720) if t else '',
               amara(1640, 900, .36, L='down', R='up', mouth=mouth))
say(visage(0, 'nouvelle lune', PUR, 'on ne la voit presque pas'), "Le premier visage, c'est la nouvelle lune. Son côté éclairé est tourné vers le Soleil, pas vers nous : on ne la voit presque pas.", sfx_name='whoosh')
say(visage(.125, 'croissant', TEALT, 'un fin morceau de Lune'), "Quelques jours plus tard, voici le croissant : un fin morceau de Lune, comme une tranche de mangue.", sfx_name='whoosh')
say(visage(.125, 'croissant', TEALT, 'un fin morceau de Lune'), "Répète avec moi : croissant !")
hold(visage(.125, 'croissant', TEALT, 'un fin morceau de Lune', True), 2.6, 'pop')
say(visage(.25, 'demi-lune', RED, 'une moitié de Lune'), "Puis la Lune grossit. Voici la demi-lune : on voit une moitié de Lune. On l'appelle aussi le quartier.", sfx_name='whoosh')
say(visage(.25, 'demi-lune', RED, 'une moitié de Lune'), "Répète avec moi : demi-lune !")
hold(visage(.25, 'demi-lune', RED, 'une moitié de Lune', True), 2.6, 'pop')
say(visage(.5, 'pleine lune', GOLD, 'toute ronde !'), "Et environ deux semaines après la nouvelle lune, voici la pleine lune : toute ronde, toute brillante !", sfx_name='tada')
say(visage(.5, 'pleine lune', GOLD, 'toute ronde !'), "Répète avec moi : pleine lune !")
hold(visage(.5, 'pleine lune', GOLD, 'toute ronde !', True), 2.6, 'pop')
def cycle(n=8, hl=None):
    o = [ciel(140, 330, 1640, 440, 13)]
    for i, (p, nm) in enumerate(PH[:n]):
        x = 260 + i * 200
        o.append(f'<g opacity="{1 if hl is None or hl == i else .35}">{moon(x, 500, 70, p, glow=True)}{text(x, 640, nm, 26, "#fff", "nx")}</g>')
    if n == 8: o.append('<path d="M260 720 H1660" stroke="#fff" stroke-width="6" stroke-dasharray="4 14" stroke-linecap="round"/><path d="M1640 700 L1670 720 L1640 740" stroke="#fff" stroke-width="6" fill="none"/>')
    return scr('LE VOYAGE DE LA LUNE', PUR, h1('Elle grossit, puis elle rapetisse', 250, PUR), *o)
l = "Après la pleine lune, la Lune rapetisse : presque pleine, demi-lune, croissant... et de nouveau la nouvelle lune. Et ça recommence !"
say(cycle(5), "La Lune grossit : nouvelle lune, croissant, demi-lune, presque pleine, pleine lune.")
say(cycle(8), l)

# ============ 5. LA CHANSON DE LA LUNE ============
S('chanson')
CH = [('Cachée', 0), ('croissant', .125), ('demi', .25), ('toute ronde', .5), ('demi', .75), ('croissant', .875), ('cachée', 0)]
def chanson(t=False, anim=False):
    line = "Voici la chanson de la Lune : cachée, croissant, demi, toute ronde. Demi, croissant, cachée !"
    o = []
    for i, (w, p) in enumerate(CH):
        x = 220 + i * 245
        el = moon(x, 520, 80, p, glow=True) + text(x, 680, w, 40, PUR)
        o.append(at(ta(line, 'cachée, croissant') + i * .62 + (.5 if i > 3 else 0), el) if anim else el)
    return scr('LA CHANSON DE LA LUNE', YEL, h1('On chante le voyage de la Lune', 250, PUR), ciel(100, 400, 1720, 220, 17), *o, toi(960, 800) if t else '')
say(chanson(anim=True), "Voici la chanson de la Lune : cachée, croissant, demi, toute ronde. Demi, croissant, cachée !", sfx_name='tada')
say(chanson(), "À toi ! Chante-la avec moi, deux fois.")
hold(chanson(True), 6.0, 'pop')

# ============ 6. LE SAVAIS-TU ============
S('savais')
say(scr('LE SAVAIS-TU ?', YEL, h1('Des traces de pas sur la Lune', 250, PUR), f'<rect x="300" y="330" width="1320" height="520" rx="30" fill="#BDB4A4"/>',
        *[f'<circle cx="{x}" cy="{y}" r="{r}" fill="#A79E8E"/>' for x, y, r in ((420, 420, 40), (1500, 760, 60), (1380, 420, 30), (560, 760, 26))],
        empreinte(820, 620, 1.0, -12), empreinte(1060, 560, 1.0, -12), pill(960, 900, '1969 : les premiers pas sur la Lune', PUR, 40)),
    "Le savais-tu ? En mille neuf cent soixante-neuf, des astronautes ont marché sur la Lune. Et leurs traces de pas sont toujours là, car sur la Lune, il n'y a pas de vent pour les effacer !", sfx_name='ding')

# ============ 7. LE PIÈGE ============
S('piege')
jour = scr('ATTENTION, UN PIÈGE !', RED, h1('La Lune, ce n\'est pas seulement la nuit !', 250, RED, 60),
           f'<rect x="460" y="320" width="1000" height="520" rx="30" fill="#8FD3F4"/>', soleil(640, 470, 70), moon(1220, 470, 90, .25, dark='#A9D9F2'),
           pill(960, 880, 'regarde le ciel l\'après-midi, avec un adulte', PUR, 38))
say(jour, "Attention, un piège ! On croit que la Lune sort seulement la nuit. Mais parfois, on la voit aussi le jour, dans le ciel bleu !", sfx_name='oops')
say(jour, "Cherche-la un après-midi, avec un adulte. Et attention : on ne regarde jamais le Soleil !")

# ============ 8. LA DANSE DE LA LUNE ============
S('danse')
GESTE = {0: 'cache tes yeux', 1: 'un bras en l\'air', 3: 'un grand rond au-dessus de ta tête'}
NOM = {0: 'nouvelle lune', 1: 'croissant', 3: 'pleine lune'}
PHA = {0: 0, 1: .125, 3: .5}
say(scr('DEBOUT ! LA DANSE DE LA LUNE', TEAL, h1('On joue avec tout le corps', 260, TEALT), amara(760, 520, 1.1, L='up', R='up'), kofi(1250, 540, 1.0, L='nose', R='nose')),
    "Debout ! C'est la danse de la Lune.", sfx_name='tada')
l = "Pour la nouvelle lune, cache tes yeux. Pour le croissant, lève un bras. Pour la pleine lune, fais un grand rond au-dessus de ta tête."
say(scr('DEBOUT ! LA DANSE DE LA LUNE', TEAL, h1('Regarde la Lune, et danse !', 240, TEALT),
        *[at(ta(l, w), card(x - 270, 320, 540, 480, PUR, sw=8) + ciel(x - 90, 350, 180, 180, 3 + k, 20) + moon(x, 440, 70, PHA[k], glow=True) + text(x, 610, NOM[k], 54, PUR) + lines(x, 690, r, 40, '#7A6A80', 'nx'))
          for k, x, w, r in ((0, 380, 'Pour la nouvelle', ['cache tes yeux']), (1, 960, 'Pour le croissant', ['lève un bras']), (3, 1540, 'Pour la pleine', ['un grand rond', 'au-dessus de ta tête']))]), l)
def danse(k, show=False, hop=False, c=None):
    pose = {0: ('nose', 'nose'), 1: ('up', 'down'), 3: ('up', 'up')}[k] if show else ('down', 'down')
    return scr('DEBOUT ! LA DANSE DE LA LUNE', TEAL, ciel(380, 300, 640, 520, 21 + k), moon(700, 560, 170, PHA[k], glow=True), cdn(c, 230, 470),
               text(700, 920, (GESTE[k] + ' !') if show else 'quel visage ?', 56, TEALT if show else PUR),
               f'<ellipse cx="1420" cy="975" rx="150" ry="20" fill="#000" opacity=".12"/>',
               f'<g [[HOP {110 if hop else 0}]]>' + amara(1420, 460, 1.1, L=pose[0], R=pose[1]) + '</g>')
for k, phrase in [(3, 'Pleine lune ! Un grand rond !'), (1, 'Croissant ! Un bras en l\'air !'), (0, 'Nouvelle lune ! Cache tes yeux !'), (3, 'Pleine lune ! Un grand rond !')]:
    hold(danse(k), 0.8)
    countdown(lambda c: danse(k, c=c), 3)
    say(danse(k, True), phrase, pad=0.2, sfx_name='ding')
    for _ in range(2): hold(danse(k, True, hop=True), 0.55, 'boing')

# ============ 9. QUIZ ============
S('quiz')
def quiz(p, c=None, n=None, none_=False):
    col = PUR if not (n or none_) else (PUR if none_ else FORME[n][1])
    ans = (text(1280, 640, 'nouvelle lune' if none_ else FORME[n][0], 70, col) + check(1280, 480, 60)) if (n or none_) else text(1280, 560, '?', 200, PUR)
    return scr('PETIT QUIZ', RED, h1('Quel visage de la Lune ?', 240), ciel(470, 300, 520, 480, 31), moon(730, 540, 170, p, glow=True), ans, cdn(c, 260, 500),
               trio(880, n if not none_ else 0), pill(960, 975, 'on ne la voit pas : poing fermé', PUR, 30) if none_ else '')
say(scr('PETIT QUIZ', RED, h1('Quel visage de la Lune ?', 260), trio(540, None, 70), pill(960, 760, 'un doigt : croissant · deux doigts : demi-lune · trois doigts : pleine lune', PUR, 34)),
    "Petit quiz ! Quel visage a la Lune ? Montre un doigt pour le croissant, deux doigts pour la demi-lune, trois doigts pour la pleine lune.", sfx_name='tada')
for p, n, phrase in [(.5, 3, 'La pleine lune ! Trois doigts.'), (.125, 1, 'Le croissant ! Un doigt.'), (.75, 2, 'La demi-lune ! Deux doigts.'), (.875, 1, 'Encore un croissant ! Un doigt.')]:
    hold(quiz(p), 0.8)
    countdown(lambda c: quiz(p, c), 3)
    say(quiz(p, n=n), phrase, sfx_name='ding')
say(quiz(0), "Attention, le dernier est un piège !", pad=0.2)
countdown(lambda c: quiz(0, c), 3)
say(quiz(0, none_=True), "C'est la nouvelle lune : on ne la voit presque pas ! Poing fermé. Bien joué !", sfx_name='ding')

# ============ 10. L'ATELIER ============
S('atelier')
AT = 'L\'ATELIER : L\'ASSIETTE-CALENDRIER'
def etape(n, *parts, sub=None):
    return scr(AT, TEAL, pill(960, 130, f'ÉTAPE {n}', RED, 34), text(960, 290, sub, 50, PUR) if sub else '', *parts)
def pause(msg):
    return scr(AT, TEAL, f'<rect x="860" y="330" width="70" height="230" rx="16" fill="{RED}"/><rect x="990" y="330" width="70" height="230" rx="16" fill="{RED}"/>',
               text(960, 700, 'METS SUR PAUSE', 100, RED), text(960, 790, msg, 46, PUR, 'nx'))
def plate_empty(n=8, label=True):
    import math
    o = f'<circle cx="960" cy="660" r="330" fill="#fff" stroke="#E2D6C4" stroke-width="8"/><circle cx="960" cy="660" r="205" fill="none" stroke="#EDE3D3" stroke-width="5"/>'
    for i in range(n):
        a = -math.pi / 2 + i * math.pi / 4
        o += f'<circle cx="{960 + math.cos(a) * 260:.0f}" cy="{660 + math.sin(a) * 260:.0f}" r="50" fill="none" stroke="#3A3A3A" stroke-width="5"/>'
    if label: o += text(960, 650, 'MA LUNE', 43, PUR) + text(960, 706, 'de ce soir', 30, '#7A6A80', 'nx')
    return o
say(scr(AT, TEAL, h1('C\'est l\'heure de l\'atelier !', 250), assiette(860, 640, 300, peg=4), amara(1520, 700, .6, R='out')),
    "C'est l'heure de l'atelier ! On fabrique l'assiette-calendrier de la Lune.", sfx_name='tada')
say(etape(1, plate_empty(8, False), sub='Huit petits ronds, comme sur une horloge'),
    "Prends ton assiette. Tout autour, dessine huit petits ronds, comme les chiffres d'une horloge.")
say(etape(2, plate_empty(8, True), sub='Au milieu : MA LUNE de ce soir'),
    "Au milieu, avec l'aide d'un adulte, écris : ma Lune de ce soir.")
say(etape(3, assiette(960, 660, 330, title=True), sub='Le noir pour la partie cachée, le jaune pour la partie éclairée'),
    "Maintenant, colorie les huit Lunes, en suivant la fiche : en haut la nouvelle lune, puis le croissant, la demi-lune, et la pleine lune en bas. Le noir pour la partie cachée, le jaune pour la partie éclairée.")
hold(pause('et colorie tes huit Lunes'), 0.4, 'ding')
say(pause('et colorie tes huit Lunes'), "Mets sur pause, et reviens quand tes huit Lunes sont coloriées.")
hold(pause('et colorie tes huit Lunes'), 2.5)
say(etape(4, assiette(960, 660, 330, peg=2), sub='La pince à linge sur la Lune de ce soir'),
    "Dernière étape : la pince à linge. Ce soir, regarde la Lune avec un adulte, et accroche la pince sur la Lune qui lui ressemble. Ton assiette-calendrier est prête !", sfx_name='tada')

# ============ 11. ON JOUE ============
S('jeu')
def defi(n, titre_, *parts):
    return scr('ON JOUE !', PUR, pill(960, 130, f'DÉFI {n}' if n else 'TON DÉFI À TOI', RED, 34), lines(960, 270, titre_, 50, PUR), *parts)
say(defi(1, ['Chaque soir, regarde la Lune', 'et avance la pince'], assiette(760, 650, 280, peg=3), ciel(1180, 420, 420, 420, 41), moon(1390, 630, 130, .375, glow=True)),
    "Défi numéro un. Chaque soir, regarde la Lune par la fenêtre, et avance la pince sur ton assiette.")
say(defi(2, ['L\'expérience de la lampe', '(avec un adulte, dans le noir)'],
         f'<rect x="300" y="400" width="1320" height="480" rx="30" fill="{NIGHT}"/>', f'<path d="M420 640 L1180 520 L1180 760Z" fill="{YEL}" opacity=".25"/>',
         f'<rect x="330" y="600" width="110" height="80" rx="14" fill="#9AA3B2"/><path d="M440 600 L480 580 V700 L440 680Z" fill="#C9D0DA"/>', moon(1300, 640, 110, .25), text(420, 840, 'une lampe', 34, '#fff', 'nx'), text(1300, 840, 'un ballon', 34, '#fff', 'nx')),
    "Défi numéro deux. L'expérience de la lampe : dans une pièce sombre, un adulte allume une lampe. Tiens un ballon, et tourne doucement sur toi-même. Regarde : la lumière sur le ballon change, comme sur la Lune !", sfx_name='ding')
say(defi(3, ['Dessine la Lune chaque soir', 'pendant une semaine'], *[card(240 + i * 210, 470, 180, 260, PUR, sw=5) + moon(330 + i * 210, 570, 60, .125 + i * .055, dark='#E6E0F0') + text(330 + i * 210, 690, ['lun', 'mar', 'mer', 'jeu', 'ven', 'sam', 'dim'][i], 30, PUR, 'nx') for i in range(7)]),
    "Défi numéro trois. Dessine la Lune chaque soir, pendant une semaine. Tu vas la voir changer !")
say(defi(0, ['Invente un nom pour la pleine lune'], ciel(560, 400, 800, 440, 51), moon(960, 620, 160, .5, glow=True, face=True)),
    "Et ton défi à toi : invente un joli nom pour la pleine lune, et raconte-le à ta famille.")

# ============ 12. RÉCAP ============
S('recap')
def recap():
    o = [ciel(160, 320, 1600, 480, 61)]
    for i, (p, nm) in enumerate(((0, 'nouvelle lune'), (.125, 'croissant'), (.25, 'demi-lune'), (.5, 'pleine lune'))):
        x = 360 + i * 400
        o.append(moon(x, 520, 110, p, glow=True) + text(x, 730, nm, 44, '#fff'))
    return scr('BRAVO !', RED, confetti(9, 50), h1('Tu connais les visages de la Lune', 240), *o, pill(960, 860, 'le Soleil éclaire la Lune · la Lune tourne autour de la Terre', PUR, 34))
say(recap(), "Bravo ! Tu connais les visages de la Lune.", sfx_name='tada')
say(recap(), "Le Soleil éclaire la Lune. La Lune tourne autour de la Terre. Et selon le jour, on voit la nouvelle lune, le croissant, la demi-lune, ou la pleine lune.")
say(scr('LA DERNIÈRE ASTUCE', YEL, h1('Chante la chanson de la Lune à ta famille', 230, PUR), pill(960, 270, 'cachée, croissant, demi, toute ronde !', PUR, 50),
        amara(660, 640, .9, L='down', R='out'), ciel(1100, 400, 400, 400, 71), moon(1300, 600, 130, .5, glow=True, face=True)),
    "Dernière astuce : ce soir, chante la chanson de la Lune à quelqu'un de ta famille. Et regardez la Lune ensemble !")
fin = svg(ciel(0, 0, 1920, 1080, 81, rx=0), moon(1500, 300, 160, .5, glow=True, face=True), amara(660, 460, 1.0, L='down', R='up'), kofi(1000, 490, .92, L='up', R='down'),
          text(960, 980, 'À bientôt chez les Mounas !', 80, '#fff'))
say(fin, "À bientôt chez les Mounas ! Bonne nuit, la Lune !")
hold(fin, 2.0)

if __name__ == '__main__':
    mode = sys.argv[1] if len(sys.argv) > 1 else 'video'
    if mode == 'lines':
        for i, (k, l) in enumerate(LINES, 1): print(f'{i}. {l}')
    else:
        print(render('lune-visages'), round(total()), 's')
