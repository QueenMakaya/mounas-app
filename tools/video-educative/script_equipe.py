"""Épisode « Les lettres qui font équipe » : au · eau (son o), ai · ei (son è)."""
import sys
from engine import say as _say, hold, countdown, render, total, T, LINES
from draw import *
from draw_equipe import *
_sec = ['x']; _n = [0]
def S(name): _sec[0] = name; _n[0] = 0
import re
_E = re.compile(r'(?<![\wÀ-ÿ])è(?![\wÀ-ÿ])')
def say(*a, **k):
    """La voix brouillon lit « è » tout seul comme « accent grave » : on lui donne « hè »."""
    a = list(a)
    if len(a) > 2 and a[2]: a[2] = _E.sub('hè', a[2])
    elif _E.search(a[1]): a = a[:2] + [_E.sub('hè', a[1])] + a[3:]
    if 'key' in k: return _say(*a, **k)
    key = f'{_sec[0]}{_n[0]}'; _n[0] += 1
    return _say(*a, key=key, **k)
def scr(title, col, *parts, deco=True): return svg(bg(title, col, deco), *parts)
def h1(s, y=230, col=RED, size=64): return text(960, y, s, size, col)
def toi(x=960, y=900): return pill(x - 40, y, 'À toi !', RED, 60) + f'[[RING {x + 200} {y + 52} 40]]'
def cdn(k, x=230, y=470): return (f'<circle cx="{x}" cy="{y}" r="90" fill="{YEL}"/>' + text(x, y + 42, str(k), 120, PUR, 'fr') + f'[[RING {x} {y} 104]]') if k else ''
def ta(line, w, off=0.3):
    """Estime le moment où le mot w est dit dans la réplique (pour faire entrer le mot avec la voix)."""
    pre = line[:line.index(w)]
    return off + len(pre) / 12.5 + 0.3 * sum(pre.count(p) for p in ',.:!?')
def duo(y=900, hl=None, r=58):
    """Les deux pastilles 1 « o » · 2 « è », en bas d'écran."""
    out = []
    for n, x in zip((1, 2), (720, 1200)):
        g, c = SON[n]
        if hl == n: out.append(f'<circle cx="{x}" cy="{y}" r="{r+62}" fill="{c}" opacity=".18" [[PULSE {x} {y}]]/>')
        out.append(f'<g opacity="{1 if hl in (None, n) else .35}">{badge(x - r*1.07, y, n, c, r)}{text(x + r, y + r*.48, g, int(r*1.45), c)}</g>')
    return ''.join(out)
def wic(cx, cy, w, word, c, size=90, s=.7):
    """Un mot avec son dessin au-dessus."""
    return ICON[w](cx, cy - 170, s) + rich(cx, cy + 60, word, size, c)

# ============ 0. PAGE TITRE ============
def ouverture():
    big = ''; cx = 960 - width('MOUNAS', 150) / 2
    for ch, col in zip('MOUNAS', [YEL, TEAL, YEL, RED, PUR, RED]):
        big += text(cx, 240, ch, 150, col, 'black', 'start'); cx += width(ch, 150) + 2
    return svg(bg(None, prog=False).replace(logo(), ''), confetti(43, 60), big,
               text(720, 430, 'Les lettres', 130, PUR), text(720, 560, 'qui font équipe', 130, PUR), pill(720, 620, 'au · eau · ai · ei', RED, 60),
               badge(560, 870, 1, CO, 80) + text(700, 905, 'o', 110, CO), badge(860, 870, 2, CE, 80) + text(1000, 905, 'è', 110, CE),
               amara(1530, 520, .95, L='up', R='up'))
S('titre')
hold(ouverture(), 1.0, 'tada')
say(ouverture(), "Les lettres qui font équipe !")
hold(ouverture(), 0.8)

# ============ 1. ACCROCHE ============
S('intro')
def marche(k=0):
    stall = (f'<rect x="560" y="520" width="800" height="300" rx="20" fill="{WOOD}" stroke="{WOOD2}" stroke-width="8"/>'
             + ''.join(f'<path d="M{560 + i*100} 360 h100 v90 a50 50 0 0 1 -100 0Z" fill="{[RED, YEL][i % 2]}"/>' for i in range(8))
             + f'<rect x="570" y="300" width="780" height="64" rx="12" fill="{PUR}"/>' + text(960, 348, 'LE MARCHÉ DE MOUNAVILLE', 40, '#fff'))
    it = [houses(560), stall]
    if k >= 1: it += [chapeau(700, 470, .6), gateau(880, 480, .55), lait(1040, 470, .5), fraise(1200, 480, .45)]
    return svg(bg('AU MARCHÉ', TEAL, deco=False), *it, amara(300, 560, .7, L='down', R='out'), kofi(1620, 580, .66, L='out', R='down'))
say(marche(0), "Coucou ! C'est Amara. Aujourd'hui, Kofi et moi, on va au marché de Mounaville. Tu viens avec nous ? Prêt ? Prête ?")
L_ = "Au marché, il y a un chapeau, un gâteau, du lait et des fraises."
say(marche(1), L_)
say(scr('DES LETTRES QUI FONT ÉQUIPE', PUR, h1('Parfois, deux ou trois lettres chantent un seul son', 250, PUR, 58),
        card(300, 380, 600, 380, CO, sw=9) + text(600, 560, 'au  eau', 140, CO) + text(600, 700, 'chantent « o »', 56, PUR),
        card(1020, 380, 600, 380, CE, sw=9) + text(1320, 560, 'ai  ei', 140, CE) + text(1320, 700, 'chantent « è »', 56, PUR),
        amara(960, 920, .38, L='up', R='up')),
    "Écoute bien : dans ces mots, il y a des lettres qui font équipe. Ensemble, deux ou trois lettres chantent un seul son.")
say(scr('À LA FIN DE LA VIDÉO', TEAL, h1('Tu vas fabriquer les maisons des sons', 250), maison(680, 480, 1, 380, 420), maison(1240, 480, 2, 380, 420), amara(1700, 760, .55, R='out')),
    "Et à la fin, tu vas fabriquer les maisons des sons !")

# ============ 2. MOT AUX PARENTS ============
S('parents')
def mat(i, label, sub, icon):
    x = 250 + i * 370
    return (card(x, 330, 310, 360, [TEAL, RED, YEL, PUR][i]) + icon(x + 155, 480) + text(x + 155, 625, label, 34, PUR, 'nx') + text(x + 155, 665, sub, 26, '#7A6A80', 'nb'))
def i_sheets(cx, cy): return ''.join(f'<rect x="{cx-60+d}" y="{cy-85-d/2}" width="110" height="145" rx="6" fill="#fff" stroke="{PUR}" stroke-width="5"/>' for d in (-18, 0, 18))
def i_pens(cx, cy):
    return ''.join(f'<g transform="rotate({a} {cx} {cy})"><rect x="{cx-11}" y="{cy-80}" width="22" height="130" rx="8" fill="{c}"/><path d="M{cx-9} {cy+50} L{cx} {cy+78} L{cx+9} {cy+50}Z" fill="{PUR}"/></g>' for a, c in ((-14, CO), (14, CE)))
def i_cis(cx, cy):
    return (f'<circle cx="{cx-28}" cy="{cy+45}" r="26" fill="none" stroke="{RED}" stroke-width="10"/><circle cx="{cx+28}" cy="{cy+45}" r="26" fill="none" stroke="{RED}" stroke-width="10"/>'
            f'<path d="M{cx-18} {cy+22} L{cx+26} {cy-88} M{cx+18} {cy+22} L{cx-26} {cy-88}" stroke="#9AA" stroke-width="10" stroke-linecap="round"/>')
def i_fiche(cx, cy): return f'<rect x="{cx-58}" y="{cy-80}" width="116" height="150" rx="6" fill="#fff" stroke="{PUR}" stroke-width="5"/><path d="M{cx-36} {cy-40} h72 M{cx-36} {cy-10} h72 M{cx-36} {cy+20} h50" stroke="{PUR}" stroke-width="6" stroke-linecap="round"/>'
materiel = scr('MOT AUX PARENTS', PUR, h1('Matériel de l\'atelier', 240, PUR),
               mat(0, 'trois feuilles', 'de papier', i_sheets), mat(1, 'deux feutres', 'vert et rouge', i_pens),
               mat(2, 'des ciseaux', 'pour un adulte', i_cis), mat(3, 'la fiche', 'à imprimer (facultatif)', i_fiche),
               pill(960, 800, 'La fiche, les maisons et les cartes : dans la communauté Skool', PUR, 34))
say(materiel, "Bonjour les parents ! Pour l'atelier, préparez trois feuilles de papier, deux feutres, un vert et un rouge, et des ciseaux pour un adulte.")
say(materiel, "La fiche à imprimer, avec les maisons et les cartes à découper, vous attend dans la communauté Les Mounas, sur Skool.")

# ============ 3. LE SON « O » ============
ORD = {1: 'PREMIER SON : « O »', 2: 'DEUXIÈME SON : « È »'}
MOUTH = {1: 'o', 2: 'wide'}
def son_intro(n):
    g, c = SON[n]
    return scr(ORD[n], c, badge(560, 520, n, c, 120), text(960, 640, g, 360, c), amara(1480, 470, 1.0, L='down', R='up', mouth=MOUTH[n]))
def repete(n, tip, t=False):
    g, c = SON[n]
    return scr('RÉPÈTE AVEC MOI', c, text(680, 620, f'« {g} »', 300, c), amara(1400, 480, 1.25, L='down', R='down', mouth=MOUTH[n]), pill(680, 740, tip, PUR, 38), toi(680, 840) if t else '')
def equipe(n, letters, sub):
    """Les lettres de l'équipe, une carte par lettre, puis le son qu'elles chantent ensemble."""
    g, c = SON[n]; k = len(letters); w = 200; gap = 30; x0 = 760 - (k * w + (k - 1) * gap) / 2
    o = [card(x0 + i * (w + gap), 400, w, 250, PUR) + text(x0 + i * (w + gap) + w / 2, 590, l, 180, PUR) for i, l in enumerate(letters)]
    o.append(f'<rect x="{x0 - 30}" y="370" width="{k * w + (k - 1) * gap + 60}" height="310" rx="34" fill="none" stroke="{c}" stroke-width="8" stroke-dasharray="20 14"/>')
    o.append(text(1260, 580, '=', 130, '#7A6A80', 'fr') + card(1340, 400, 300, 250, c, sw=9) + text(1490, 590, g, 190, c))
    return scr(ORD[n], c, h1(sub, 250, c), *o, duo(900, n))
def mots(n, title, ws, line, sub=None, gr=None):
    g, c = SON[n]
    xs = {2: [700, 1220], 3: [480, 960, 1440], 4: [500, 870, 1240, 1610]}[len(ws)]
    left = (card(80, 290, 220, 170, c, sw=9) + text(190, 420, gr, 110, c)) if gr else ''
    return scr(title, c, h1(sub, 250, c) if sub else '', left,
               *[at(ta(line, w.replace('|', '')), wic(x, 620, w.replace('|', ''), w, c, 92 if len(ws) < 4 else 80, .95 if len(ws) < 4 else .85)) for x, w in zip(xs, ws)], duo(940, n))
S('o')
say(son_intro(1), "Premier son : o.", sfx_name='whoosh')
say(repete(1, 'ta bouche fait un rond'), "Ta bouche fait un rond. Répète avec moi : o !")
hold(repete(1, 'ta bouche fait un rond', True), 2.6, 'pop')
say(equipe(1, ['o'], 'Souvent, il s\'écrit tout seul'), "Souvent, le son o s'écrit tout seul, avec la lettre o. Comme dans moto.")
say(equipe(1, ['a', 'u'], 'Équipe numéro un : a et u'), "Mais il y a aussi des équipes ! Équipe numéro un : a, u. Ensemble, a et u chantent : o.", sfx_name='ding')
l = "On l'entend dans jaune, dans sauce, et dans chaussure."
say(mots(1, 'L\'ÉQUIPE « AU »', ['j|au|ne', 's|au|ce', 'ch|au|ssure'], l, gr='au'), l)
say(equipe(1, ['e', 'a', 'u'], 'Équipe numéro deux : e, a et u'), "Équipe numéro deux : e, a, u. Trois lettres ! Ensemble, elles chantent : o.", sfx_name='ding')
l = "On l'entend dans chapeau, dans bateau, dans gâteau, et dans oiseau."
say(mots(1, 'L\'ÉQUIPE « EAU »', ['chap|eau|', 'bat|eau|', 'gât|eau|', 'ois|eau|'], l, gr='eau'), l)
say(scr('LE SAVAIS-TU ?', YEL, h1('Le mot « eau » s\'écrit e, a, u', 250, PUR), card(640, 340, 640, 340, SEA2, sw=9) + text(960, 580, 'eau', 230, CO),
        f'<path d="M960 720 C930 770 920 800 960 830 C1000 800 990 770 960 720Z" fill="{SEA}"/>', pill(960, 880, 'trois lettres pour un seul son !', PUR, 44)),
    "Le savais-tu ? Le mot eau, l'eau que tu bois, s'écrit avec trois lettres : e, a, u. Trois lettres pour un seul son !", sfx_name='ding')

# ============ 4. LE SON « È » ============
S('e')
say(son_intro(2), "Deuxième son : è.", sfx_name='whoosh')
say(repete(2, 'ta bouche s\'ouvre, comme pour un sourire'), "Ta bouche s'ouvre, comme pour un sourire. Répète avec moi : è !")
hold(repete(2, 'ta bouche s\'ouvre, comme pour un sourire', True), 2.6, 'pop')
say(equipe(2, ['è'], 'Parfois, un e avec un accent'), "Parfois, le son è s'écrit avec un e et un petit accent. Comme dans mère.")
say(equipe(2, ['a', 'i'], 'Équipe numéro trois : a et i'), "Mais il a aussi ses équipes ! Équipe numéro trois : a, i. Ensemble, a et i chantent : è.", sfx_name='ding')
l = "On l'entend dans lait, dans balai, et dans fraise."
say(mots(2, 'L\'ÉQUIPE « AI »', ['l|ai|t', 'bal|ai|', 'fr|ai|se'], l, gr='ai'), l)
say(equipe(2, ['e', 'i'], 'Équipe numéro quatre : e et i'), "Équipe numéro quatre : e, i. Ensemble, e et i chantent aussi : è.", sfx_name='ding')
l = "On l'entend dans baleine, dans neige, et dans reine."
say(mots(2, 'L\'ÉQUIPE « EI »', ['bal|ei|ne', 'n|ei|ge', 'r|ei|ne'], l, gr='ei'), l)
def ocean():
    waves = ''.join(f'<path d="M{x} 760 q40 -24 80 0 q40 24 80 0" stroke="#fff" stroke-width="8" fill="none" opacity=".6"/>' for x in range(0, 1920, 320))
    return svg(bg('LE SAVAIS-TU ?', YEL, deco=False), f'<rect x="0" y="700" width="1920" height="380" fill="{SEA}"/>', waves,
               h1('Les baleines à bosse viennent près du Gabon', 250, PUR, 58), pill(960, 300, 'de juillet à septembre', PUR, 40),
               baleine(820, 820, 1.0), baleine(1240, 880, .5, spout=False), amara(1650, 560, .55, L='down', R='out'))
say(ocean(), "Le savais-tu ? Chaque année, de juillet à septembre, les baleines à bosse viennent près des côtes du Gabon, pour avoir leurs bébés.", sfx_name='chant')

# ============ 5. LE PIÈGE ============
piege = scr('ATTENTION, UN PIÈGE !', RED, h1('a, i et n : ce n\'est plus « è » !', 250, RED, 60),
            rich(560, 560, 'p|ain|', 180, GOLD), rich(1360, 560, 'm|ain|', 180, GOLD), cross(560, 680), cross(1360, 680),
            pill(960, 800, 'a, i, n : c\'est un son du nez, « in »', PUR, 40))
say(piege, "Attention, un piège ! Si un n arrive après a, i, l'équipe change de chanson.", "Attention, un piège ! Si un ène arrive après a, i, l'équipe change de chanson.", sfx_name='oops')
say(piege, "Pain. Main. On n'entend pas è : on entend in, le son du nez. Tu te souviens ?", "Pain. Main. On n'entend pas è : on entend hein, le son du nez. Tu te souviens ?")

# ============ 6. LA DANSE DES ÉQUIPES ============
S('danse')
GESTE = {1: 'fais un rond avec tes bras', 2: 'ouvre grand les bras'}
say(scr('DEBOUT ! LA DANSE DES ÉQUIPES', TEAL, h1('On joue avec tout le corps', 260, TEALT), amara(760, 520, 1.1, L='up', R='up'), kofi(1250, 540, 1.0, L='out', R='out')),
    "Debout ! C'est la danse des équipes.", sfx_name='tada')
l = "Si tu entends o, fais un grand rond avec tes bras, au-dessus de ta tête. Si tu entends è, ouvre grand les bras."
say(scr('DEBOUT ! LA DANSE DES ÉQUIPES', TEAL, h1('Écoute le mot, et danse !', 240, TEALT),
        *[at(ta(l, w), card(x - 330, 330, 660, 440, SON[n][1], sw=8) + text(x, 490, f'« {SON[n][0]} »', 130, SON[n][1]) + lines(x, 610, r, 50, PUR, 'nx'))
          for n, x, w, r in ((1, 560, 'Si tu entends o', ['un grand rond', 'au-dessus de ta tête']), (2, 1360, 'Si tu entends è', ['les bras', 'grands ouverts']))]), l)
def danse(word, n=None, hop=False, k=None):
    c = SON[n][1] if n else PUR
    pose = {None: ('down', 'down'), 1: ('up', 'up'), 2: ('out', 'out')}[n]
    return scr('DEBOUT ! LA DANSE DES ÉQUIPES', TEAL,
               (rich(700, 520, word, 170, c) if n else text(700, 540, word.replace('|', ''), 170, PUR)),
               (text(700, 690, GESTE[n] + ' !', 64, c) if n else pill(700, 640, 'écoute bien...', PUR, 44)), cdn(k, 230, 470),
               f'<ellipse cx="1420" cy="975" rx="150" ry="20" fill="#000" opacity=".12"/>',
               f'<g [[HOP {110 if hop else 0}]]>' + amara(1420, 460, 1.1, L=pose[0], R=pose[1]) + '</g>')
for word, plain, n, phrase in [('bat|eau|', 'Bateau.', 1, 'Bateau : o ! Un grand rond !'), ('l|ai|t', 'Lait.', 2, 'Lait : è ! Ouvre grand les bras !'),
                               ('j|au|ne', 'Jaune.', 1, 'Jaune : o ! Un grand rond !'), ('r|ei|ne', 'Reine.', 2, 'Reine : è ! Ouvre grand les bras !')]:
    say(danse(word), plain, pad=0.3)
    countdown(lambda k: danse(word, k=k), 3)
    say(danse(word, n), phrase, pad=0.2, sfx_name='ding')
    for _ in range(2): hold(danse(word, n, hop=True), 0.55, 'boing')

# ============ 7. QUIZ ============
S('quiz')
def quiz(word, w=None, k=None, n=None, none_=False):
    ic = ICON[w](960, 450, .8) if w else ''
    if n or none_:
        c = GOLD if none_ else SON[n][1]
        mid = card(480, 300, 960, 400, c, sw=9) + ic + rich(960, 660, word, 120, c) + check(1560, 500, 60)
    else:
        mid = card(480, 300, 960, 400, PUR, sw=9) + ic + text(960, 660, word.replace('|', ''), 120, PUR)
    return scr('PETIT QUIZ', RED, h1('« o » ou « è » ?', 240), mid, cdn(k, 260, 500), duo(840, n if not none_ else 0),
               pill(960, 965, 'ni « o » ni « è » : poing fermé', PUR, 34) if none_ else '')
say(scr('PETIT QUIZ', RED, h1('Quel son entends-tu ?', 260), duo(560, None, 80), pill(960, 760, 'un doigt pour « o », deux doigts pour « è »', PUR, 44)),
    "Petit quiz ! Quel son entends-tu ? Montre un doigt pour o, deux doigts pour è.", sfx_name='tada')
for word, w, plain, n, phrase in [('chap|eau|', 'chapeau', 'Chapeau.', 1, 'Le son o ! Un doigt. Avec l\'équipe e, a, u.'),
                                  ('fr|ai|se', 'fraise', 'Fraise.', 2, 'Le son è ! Deux doigts. Avec l\'équipe a, i.'),
                                  ('s|au|ce', 'sauce', 'Sauce.', 1, 'Le son o ! Un doigt. Avec l\'équipe a, u.'),
                                  ('n|ei|ge', 'neige', 'Neige.', 2, 'Le son è ! Deux doigts. Avec l\'équipe e, i.')]:
    say(quiz(word, w), plain, pad=0.2)
    countdown(lambda k: quiz(word, w, k), 3)
    say(quiz(word, w, n=n), phrase, sfx_name='ding')
say(quiz('pain'), "Attention, le dernier est un piège : pain.", pad=0.2)
countdown(lambda k: quiz('pain', None, k), 3)
say(quiz('p|ain|', none_=True), "Ni o, ni è ! Avec le n, on entend in, le son du nez. Bien joué !", "Ni o, ni è ! Avec le ène, on entend hein, le son du nez. Bien joué !", sfx_name='ding')

# ============ 8. LE DÉFI DES DIX SECONDES ============
S('defi10')
def chrono(k=None, done=False):
    return scr('LE DÉFI DES DIX SECONDES', YEL, h1('Trouve un objet avec l\'équipe « eau »', 250, PUR),
               cdn(k, 960, 560) if k else (text(960, 600, '10', 200, PUR, 'fr') if not done else ''),
               (pill(960, 760, 'un verre d\'eau, un seau, un gâteau, un chapeau...', PUR, 42) if done else pill(960, 760, 'cours, cherche, et reviens !', PUR, 42)),
               seau(330, 700, .7), chapeau(1600, 700, .7))
say(chrono(), "Le défi des dix secondes ! Cours dans ta maison et trouve un objet avec l'équipe e, a, u. Partez !", sfx_name='tada')
countdown(lambda k: chrono(k), 10)
say(chrono(done=True), "Tu as trouvé ? Un verre d'eau, un seau, un gâteau, un chapeau... Bravo !", sfx_name='ding')

# ============ 9. LA PHRASE MAGIQUE ============
S('magique')
MW = [('La', None), ('r|ei|ne', CE), ('mange', None), ('un', None), ('gât|eau|', CO), ('au', CO), ('l|ai|t', CE)]
def magique(t=False, anim=False):
    o = []; sz = 100; sp = 40
    ws_ = [width(w.replace('|', ''), sz) for w, _ in MW]; x = 960 - (sum(ws_) + sp * (len(MW) - 1)) / 2
    line = "Voici la phrase magique : la reine mange un gâteau au lait."
    for i, ((w, c), wd) in enumerate(zip(MW, ws_)):
        cx = x + wd / 2; x += wd + sp
        el = rich(cx, 560, w, sz, c) if c else text(cx, 560, w, sz, PUR)
        o.append(at(ta(line, 'la reine') + .2 + i * .42, el) if anim else el)
    return scr('LA PHRASE MAGIQUE', YEL, h1('Quatre équipes dans une seule phrase', 250, PUR), *o, couronne(960, 760, .6) if not t else '', toi(960, 760) if t else '')
say(magique(anim=True), "Voici la phrase magique : la reine mange un gâteau au lait.", sfx_name='tada')
say(magique(), "La reine. Mange. Un gâteau. Au lait. Répète-la trois fois !")
hold(magique(True), 5.0, 'pop')

# ============ 10. L'ATELIER ============
S('atelier')
AT = 'L\'ATELIER : LES MAISONS DES SONS'
def etape(n, *parts, sub=None):
    return scr(AT, TEAL, pill(960, 130, f'ÉTAPE {n}', RED, 34), text(960, 290, sub, 50, PUR) if sub else '', *parts)
def pause(msg):
    return scr(AT, TEAL, f'<rect x="860" y="330" width="70" height="230" rx="16" fill="{RED}"/><rect x="990" y="330" width="70" height="230" rx="16" fill="{RED}"/>',
               text(960, 700, 'METS SUR PAUSE', 100, RED), text(960, 790, msg, 46, PUR, 'nx'))
WORDS = {1: ['chap|eau|', 'bat|eau|', 'gât|eau|', 's|eau|', 'j|au|ne', 's|au|ce'], 2: ['l|ai|t', 'bal|ai|', 'fr|ai|se', 'bal|ei|ne', 'n|ei|ge', 'r|ei|ne']}
say(scr(AT, TEAL, h1('C\'est l\'heure de l\'atelier !', 250), maison(680, 480, 1, 380, 420), maison(1240, 480, 2, 380, 420), amara(1700, 760, .55, R='out')),
    "C'est l'heure de l'atelier ! On fabrique les maisons des sons.", sfx_name='tada')
say(etape(1, maison(640, 480, 1, 420, 460, label=False), maison(1280, 480, 2, 420, 460, label=False), sub='Une maison verte, une maison rouge'),
    "Sur une feuille, dessine une grande maison verte. Sur l'autre feuille, une grande maison rouge.")
say(etape(2, maison(640, 480, 1, 420, 460), maison(1280, 480, 2, 420, 460), sub='Un son sur chaque toit'),
    "Sur le toit de la maison verte, écris o. Sur le toit de la maison rouge, écris è.")
hold(pause('et reviens quand tes maisons sont prêtes'), 0.4, 'ding')
say(pause('et reviens quand tes maisons sont prêtes'), "Mets sur pause, et reviens quand tes maisons sont prêtes.")
hold(pause('et reviens quand tes maisons sont prêtes'), 2.5)
grid = ''.join(f'<path d="M{700 + i * 173} 360 v480" stroke="{PUR}" stroke-width="4" stroke-dasharray="12 10"/>' for i in (1, 2)) + ''.join(f'<path d="M700 {360 + j * 120} h520" stroke="{PUR}" stroke-width="4" stroke-dasharray="12 10"/>' for j in (1, 2, 3))
say(etape(3, f'<rect x="700" y="360" width="520" height="480" rx="8" fill="#fff" stroke="{PUR}" stroke-width="6"/>', grid, pill(1500, 560, 'un adulte t\'aide', RED, 40), sub='Douze petites cartes'),
    "Un adulte t'aide à couper la troisième feuille en douze petites cartes.")
def cartes(mix=True):
    o = []; allw = [(1, w) for w in WORDS[1]] + [(2, w) for w in WORDS[2]]
    if mix: allw = [allw[i] for i in (0, 6, 4, 9, 1, 7, 5, 10, 2, 8, 3, 11)]
    for i, (n, w) in enumerate(allw):
        x = 330 + (i % 4) * 420; y = 410 + (i // 4) * 170
        o.append(card(x - 190, y - 65, 380, 130, PUR, sw=5, rx=18) + text(x, y + 24, w.replace('|', ''), 64, PUR))
    return ''.join(o)
say(etape(4, cartes(), sub='Un mot par carte'), "Sur chaque carte, écris un mot. Les douze mots sont sur la fiche à imprimer.")
say(pause('et écris tes douze cartes'), "Mets sur pause, le temps d'écrire tes cartes.")
hold(pause('et écris tes douze cartes'), 2.5)
say(etape(5, maison(640, 480, 1, 480, 500, words=WORDS[1]), maison(1280, 480, 2, 480, 500, words=WORDS[2]), sub='Chaque carte dans la bonne maison'),
    "Lis chaque mot à voix haute, et range la carte dans la bonne maison. Tes maisons des sons sont prêtes !", sfx_name='tada')

# ============ 11. ON JOUE ============
S('jeu')
def defi(n, titre_, *parts):
    return scr('ON JOUE !', PUR, pill(960, 130, f'DÉFI {n}' if n else 'TON DÉFI À TOI', RED, 34), lines(960, 270, titre_, 50, PUR), *parts)
def ring(cx, w, sz=90):
    a, b, *_ = w.split('|'); full = w.replace('|', '')
    mid = cx - width(full, sz) / 2 + width(a, sz) + width(b, sz) / 2 + 12
    return f'<ellipse cx="{mid:.0f}" cy="560" rx="{width(b, sz) / 2 + 18:.0f}" ry="58" fill="none" stroke="{PUR}" stroke-width="6"/>'
say(defi(1, ['Mélange les cartes, pioche,', 'et range-la dans la bonne maison'], maison(900, 500, 1, 340, 380, hl=True), maison(1400, 500, 2, 340, 380),
         card(170, 560, 380, 130, CO, sw=5, rx=18) + rich(360, 650, 'chap|eau|', 64, CO)),
    "Défi numéro un. Mélange les cartes, pioche une carte, et range-la dans la bonne maison.")
say(defi(2, ['Entoure l\'équipe de lettres', 'sur chaque carte'],
         *[card(260 + i * 480, 470, 440, 180, SON[n][1], sw=6) + rich(480 + i * 480, 590, w, 90, SON[n][1]) + ring(480 + i * 480, w) for i, (n, w) in enumerate(((1, 'bat|eau|'), (2, 'fr|ai|se'), (2, 'n|ei|ge')))]),
    "Défi numéro deux. Sur chaque carte, entoure l'équipe de lettres qui chante.")
l = "Défi numéro trois. Trouve un nouveau mot pour chaque maison. O, comme cadeau. È, comme maison !"
say(defi(3, ['Trouve un nouveau mot pour chaque maison'],
         at(ta(l, 'O, comme'), card(420, 430, 480, 320, CO, sw=7) + text(660, 560, 'o', 130, CO) + rich(660, 690, 'cad|eau|', 70, CO)),
         at(ta(l, 'È, comme'), card(1020, 430, 480, 320, CE, sw=7) + text(1260, 560, 'è', 130, CE) + rich(1260, 690, 'm|ai|son', 70, CE))), l)
say(defi(0, ['Cherche une équipe de lettres', 'dans un livre, ou sur une boîte à la maison'], card(360, 470, 1200, 260, PUR, sw=6) + rich(700, 640, 'chât|eau|', 110, CO) + rich(1220, 640, 'm|ai|son', 110, CE), duo(880)),
    "Et ton défi à toi : cherche une équipe de lettres dans un livre, ou sur une boîte à la maison.")

# ============ 12. RÉCAP ============
S('recap')
def recap():
    o = []
    for i, (gr, n, ex) in enumerate((('au', 1, 'jaune'), ('eau', 1, 'bateau'), ('ai', 2, 'fraise'), ('ei', 2, 'reine'))):
        g, c = SON[n]; x = 330 + i * 420
        o.append(card(x - 190, 330, 380, 470, c, sw=8) + text(x, 500, gr, 140, c) + text(x, 600, f'chante « {g} »', 44, PUR) + ICON[ex](x, 690, .5) + text(x, 780, ex, 38, '#7A6A80', 'nx'))
    return scr('BRAVO !', RED, confetti(9, 50), h1('Tu connais les lettres qui font équipe', 240), *o)
say(recap(), "Bravo ! Tu connais les lettres qui font équipe.", sfx_name='tada')
say(recap(), "A, u et e, a, u chantent o, comme dans jaune et bateau. A, i et e, i chantent è, comme dans fraise et reine.")
say(scr('LA DERNIÈRE ASTUCE', YEL, h1('Apprends la phrase magique à ta famille', 230, PUR), pill(960, 270, 'la reine mange un gâteau au lait', PUR, 50), amara(660, 640, .9, L='down', R='out'), gateau(1250, 700, 1.0), couronne(1250, 470, .6)),
    "Dernière astuce : ce soir, apprends la phrase magique à quelqu'un de ta famille. La reine mange un gâteau au lait !")
fin = svg(bg('AU REVOIR', TEAL), confetti(12), amara(660, 420, 1.0, L='down', R='up'), kofi(1000, 450, .92, L='up', R='down'), oiseau(1450, 400, .9), text(960, 970, 'À bientôt chez les Mounas !', 80, PUR))
say(fin, "À bientôt chez les Mounas !")
hold(fin, 2.0)

if __name__ == '__main__':
    mode = sys.argv[1] if len(sys.argv) > 1 else 'video'
    if mode == 'lines':
        for i, (k, l) in enumerate(LINES, 1): print(f'{i}. {l}')
    else:
        print(render('lettres-equipe'), round(total()), 's')
