"""Épisode « Le C caméléon » : le C fait « k » devant a, o, u et « s » devant e, i, y."""
import sys
from engine import say as _say, hold, countdown, render, total, T, LINES
from draw import *
from draw_c import *
from draw_afro import djembe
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
def duo(y=880, hl=None):
    """Les deux pastilles en bas d'écran : C rouge « k » (a o u) et C vert « s » (e i y)."""
    o = []
    for m, x in (('k', 640), ('s', 1280)):
        c = CK if m == 'k' else CS
        if hl == m: o.append(f'<circle cx="{x}" cy="{y}" r="120" fill="{c}" opacity=".15" [[PULSE {x} {y}]]/>')
        o.append(f'<g opacity="{1 if hl in (None, m) else .35}"><circle cx="{x - 150}" cy="{y}" r="58" fill="{c}"/>' + text(x - 150, y + 24, 'C', 70, '#fff')
                 + text(x + 30, y + 30, '« k »' if m == 'k' else '« s »', 80, c) + text(x + 30, y + 80, 'a  o  u' if m == 'k' else 'e  i  y', 36, PUR, 'nx') + '</g>')
    return ''.join(o)
K, SS = 'keu', 'sse'     # prononciation de la voix brouillon

# ============ 0. PAGE TITRE ============
def ouverture(mode='n'):
    big = ''; cx = 960 - width('MOUNAS', 150) / 2
    for ch, col in zip('MOUNAS', [YEL, TEAL, YEL, RED, PUR, RED]):
        big += text(cx, 240, ch, 150, col, 'black', 'start'); cx += width(ch, 150) + 2
    return svg(bg(None, prog=False).replace(logo(), ''), confetti(43, 60), big,
               text(640, 470, 'Le C caméléon', 140, PUR), pill(640, 530, 'ca co cu · ce ci cy', RED, 56),
               text(420, 870, 'C', 260, CK), text(860, 870, 'C', 260, CS), cali(1430, 640, .95, mode))
S('titre')
hold(ouverture(), 1.0, 'tada')
say(ouverture('k'), "Le C caméléon !")
hold(ouverture('s'), 0.8)

# ============ 1. ACCROCHE ============
S('intro')
say(svg(bg(None), confetti(4), bigc(620, 480, 420, PUR), pill(620, 760, 'une lettre, deux sons !', RED, 56), amara(1450, 520, 1.15, L='down', R='up')),
    "Coucou ! C'est Amara. Regarde cette lettre : c'est le C. Prêt ? Prête ?")
say(scr('LE C CAMÉLÉON', PUR, h1('Le C a deux sons', 250, PUR),
        text(560, 560, 'C', 260, CK) + text(560, 720, '« k »', 120, CK), text(1360, 560, 'C', 260, CS) + text(1360, 720, '« s »', 120, CS), amara(960, 900, .45, L='up', R='up')),
    "Le C est une lettre magique : parfois, il fait « k ». Et parfois, il fait « sss ».", f"Le C est une lettre magique : parfois, il fait {K}. Et parfois, il fait {SS}.")
say(scr('À LA FIN DE LA VIDÉO', TEAL, h1('Tu vas fabriquer ta tente du caméléon', 250), tente(640, 620, 'k', .9), tente(1180, 620, 's', .9), amara(1640, 780, .6, R='out')),
    "Et à la fin, tu vas fabriquer ta tente du caméléon !")

# ============ 2. MOT AUX PARENTS ============
S('parents')
def mat(i, label, sub, icon):
    x = 250 + i * 370
    return (card(x, 330, 310, 360, [TEAL, RED, YEL, PUR][i]) + icon(x + 155, 480) + text(x + 155, 625, label, 34, PUR, 'nx') + text(x + 155, 665, sub, 26, '#7A6A80', 'nb'))
def i_sheets(cx, cy): return ''.join(f'<rect x="{cx-60+d}" y="{cy-85-d/2}" width="110" height="145" rx="6" fill="#fff" stroke="{PUR}" stroke-width="5"/>' for d in (-14, 14))
def i_pens(cx, cy):
    return ''.join(f'<g transform="rotate({a} {cx} {cy})"><rect x="{cx-11}" y="{cy-80}" width="22" height="130" rx="8" fill="{c}"/><path d="M{cx-9} {cy+50} L{cx} {cy+78} L{cx+9} {cy+50}Z" fill="{PUR}"/></g>' for a, c in ((-15, CK), (15, CS)))
def i_cis(cx, cy):
    return (f'<circle cx="{cx-28}" cy="{cy+45}" r="26" fill="none" stroke="{RED}" stroke-width="10"/><circle cx="{cx+28}" cy="{cy+45}" r="26" fill="none" stroke="{RED}" stroke-width="10"/>'
            f'<path d="M{cx-18} {cy+22} L{cx+26} {cy-88} M{cx+18} {cy+22} L{cx-26} {cy-88}" stroke="#9AA" stroke-width="10" stroke-linecap="round"/>')
def i_fiche(cx, cy): return f'<rect x="{cx-58}" y="{cy-80}" width="116" height="150" rx="6" fill="#fff" stroke="{PUR}" stroke-width="5"/><path d="M{cx-36} {cy-40} h72 M{cx-36} {cy-10} h72 M{cx-36} {cy+20} h50" stroke="{PUR}" stroke-width="6" stroke-linecap="round"/>'
materiel = scr('MOT AUX PARENTS', PUR, h1('Matériel de l\'atelier', 240, PUR),
               mat(0, 'deux feuilles', 'de papier', i_sheets), mat(1, 'deux feutres', 'un rouge, un vert', i_pens),
               mat(2, 'des ciseaux', 'pour un adulte', i_cis), mat(3, 'la fiche', 'à imprimer (facultatif)', i_fiche),
               pill(960, 800, 'La fiche et les cartes à découper : dans la communauté Skool', PUR, 34))
say(materiel, "Bonjour les parents ! Pour l'atelier, préparez deux feuilles de papier, deux feutres, un rouge et un vert, et des ciseaux pour un adulte.")
say(materiel, "La fiche à imprimer, avec les cartes à découper, vous attend dans la communauté Les Mounas, sur Skool.")

# ============ 3. CALI LE CAMÉLÉON ============
S('cali')
def foret(mode='n', k=0):
    it = [baobab(260, 800, .8), baobab(1720, 780, .6), f'<rect x="0" y="820" width="1920" height="260" fill="#BFE8A6"/>', cali(900, 560, 1.0, mode)]
    if k == 1: it.append(pill(900, 250, 'il change de couleur !', PUR, 50))
    return svg(bg('À MOUNAVILLE', TEAL, deco=False), *it, amara(1460, 720, .55, L='hip', R='out'), kofi(1660, 740, .52, L='out', R='hip'))
say(foret(), "Dans le grand arbre de Mounaville vit Cali, le caméléon.")
say(foret('k', 1), "Cali a un secret : il change de couleur ! Tantôt il devient rouge...", sfx_name='pop')
say(foret('s', 1), "...tantôt il devient vert.", sfx_name='pop')
say(scr('LE SAVAIS-TU ?', YEL, h1('Beaucoup de caméléons vivent en Afrique et à Madagascar', 250, PUR, 54),
        cali(960, 600, .9, 'n', tongue=True), pill(960, 860, 'ses yeux bougent chacun de leur côté', PUR, 44)),
    "Le savais-tu ? Beaucoup de caméléons vivent en Afrique et à Madagascar. Et leurs deux yeux peuvent regarder chacun d'un côté différent !")
say(scr('LE C CAMÉLÉON', PUR, h1('Le C change de son, comme Cali change de couleur', 250, PUR, 56),
        cali(560, 600, .6, 'k'), text(560, 860, 'C « k »', 90, CK), cali(1360, 600, .6, 's'), text(1360, 860, 'C « s »', 90, CS)),
    "Le C, c'est comme Cali. Il change de son. Et pour savoir quel son il fait, on regarde la lettre qui vient juste après lui.",
    sfx_name='ding')

# ============ 4. LE C DUR : CA CO CU ============
S('k')
def syll(mode, k, t=False, hl=None):
    c = CK if mode == 'k' else CS
    vs = ['a', 'o', 'u'] if mode == 'k' else ['e', 'i', 'y']
    o = []
    for i, v in enumerate(vs[:k]):
        x = 460 + i * 500
        o.append(card(x - 200, 340, 400, 300, c if hl in (None, i) else '#D8CCE0', sw=9) + text(x - 50, 560, 'c', 200, c) + text(x + 70, 560, v, 200, PUR))
    title = 'LE C QUI FAIT « K »' if mode == 'k' else 'LE C QUI FAIT « S »'
    if k == 0:
        ic = djembe(560, 640, 1.1) if mode == 'k' else ''.join(f'<path d="M{380+i*30} {500+i*90} q60 -40 120 0 t120 0 t120 0" stroke="{CS}" stroke-width="14" fill="none" stroke-linecap="round" opacity=".7"/>' for i in range(3))
        return scr(title, c, ic, text(1000, 640, 'C', 300, c), text(1300, 640, '« k »' if mode == 'k' else '« s »', 150, c), cali(1650, 820, .45, mode))
    return scr(title, c, h1('Devant a, o, u' if mode == 'k' else 'Devant e, i, y', 250, c), *o,
               toi(960, 820) if t else cali(1700, 860, .28, mode))
say(syll('k', 0), "Premier son du C : « k », comme un coup sec sur le djembé.", f"Premier son du C : {K}, comme un coup sec sur le djembé.", sfx_name='djembe')
say(syll('k', 3), "Devant a, o, u, le C fait « k ». Écoute : ca, co, cu.", f"Devant a, o, u, le C fait {K}. Écoute : ka, ko, ku.")
say(syll('k', 3), "Répète après moi : ca, co, cu !", "Répète après moi : ka, ko, ku !")
hold(syll('k', 3, True), 3.0, 'pop')
def mots(mode, title, ws, icons=(), sub=None, size=110):
    c = CK if mode == 'k' else CS
    xs = {2: [640, 1280], 3: [420, 960, 1500]}[len(ws)]
    return scr(title, c, h1(sub, 250, c) if sub else '',
               *[(ic(x, 480, 1.05) if ic else '') + rich(x, 730, w, size, c) for x, w, ic in zip(xs, ws, list(icons) + [None] * 3)], duo(920, mode))
say(mots('k', 'LE C QUI FAIT « K »', ['|ca|cao', '|ca|lebasse', '|co|la'], (cacao, calebasse, cola), 'Écoute...', 100),
    "On l'entend dans cacao, dans calebasse, et dans cola.", "On l'entend dans kakao, dans calebasse, et dans kola.")
say(scr('LE SAVAIS-TU ?', YEL, h1('Le premier pays du cacao, c\'est la Côte d\'Ivoire', 250, PUR, 56), cacao(700, 580, 1.4), cacao(900, 610, 1.1), pill(1350, 560, 'le chocolat vient du cacao', PUR, 44)),
    "Le savais-tu ? Le pays qui produit le plus de cacao au monde, c'est la Côte d'Ivoire. Et avec le cacao, on fait le chocolat !", sfx_name='chant')
say(scr('LE SAVAIS-TU ?', YEL, h1('La noix de cola, la noix de l\'accueil', 250, PUR), cola(760, 600, 1.6), pill(1260, 600, 'on l\'offre pour dire bienvenue', PUR, 44)),
    "Et en Afrique de l'Ouest, on offre la noix de cola aux invités, pour dire : bienvenue !")
say(mots('k', 'LE C QUI FAIT « K »', ['|cu|illère', '|co|co'], (cuillere, coco), 'Avec u et o aussi', 120),
    "Et encore : cuillère, coco. Le C fait « k ».", f"Et encore : cuillère, coco. Le C fait {K}.")

# ============ 5. LE C DOUX : CE CI CY ============
S('s')
say(syll('s', 0), "Deuxième son du C : « sss », tout doux, comme le vent dans les feuilles.", f"Deuxième son du C : {SS}, tout doux, comme le vent dans les feuilles.", sfx_name='whoosh')
say(syll('s', 3), "Devant e, i, y, le C fait « s ». Écoute : ce, ci, cy.", f"Devant e, i, i grec, le C fait {SS}. Écoute : se, si, si.")
say(syll('s', 3), "Répète après moi : ce, ci, cy !", "Répète après moi : se, si, si !")
hold(syll('s', 3, True), 3.0, 'pop')
say(mots('s', 'LE C QUI FAIT « S »', ['|ci|tron', '|ci|el', '|ce|rise'], (citron, ciel, None), 'Écoute...', 110),
    "On l'entend dans citron, dans ciel, et dans cerise.")
say(mots('s', 'LE C QUI FAIT « S »', ['|cy|clone', '|ce|rceau'], (cyclone, cerceau), 'Avec y et e aussi', 120),
    "Et encore : cyclone, cerceau. Le C fait « s ».", f"Et encore : cyclone, cerceau. Le C fait {SS}.")

# ============ 6. LA CHANSON DU C ============
S('chanson')
def chanson(k, t=False):
    rows = [('ca  co  cu', '« k » !', CK), ('ce  ci  cy', '« sss » !', CS)]
    o = [card(360, 330 + i * 220, 1200, 180, c, sw=8) + text(780, 450 + i * 220, a, 110, c) + text(1290, 450 + i * 220, b, 100, c) for i, (a, b, c) in enumerate(rows[:k])]
    return scr('LA CHANSON DU C', YEL, *o, toi(960, 820) if t else '', note(200, 400, .9), note(1720, 420, .9, CK, .4))
say(chanson(2), "Voici la chanson du C. Ca, co, cu : « k » ! Ce, ci, cy : « sss » !", f"Voici la chanson du C. Ka, ko, ku : {K} ! Se, si, si : {SS} !", sfx_name='chant')
say(chanson(2), "Chante avec moi : ca, co, cu : « k » ! Ce, ci, cy : « sss » !", f"Chante avec moi : ka, ko, ku : {K} ! Se, si, si : {SS} !")
hold(chanson(2, True), 4.0, 'pop')

# ============ 7. DEBOUT ! LA DANSE DE CALI ============
S('danse')
GESTE = {'k': 'tape sur tes genoux', 's': 'frotte tes mains'}
say(scr('DEBOUT ! LA DANSE DE CALI', TEAL, h1('On joue avec tout le corps', 260, TEALT), amara(760, 520, 1.1, L='up', R='up'), cali(1320, 600, .7, 'k')),
    "Debout ! C'est la danse de Cali.", sfx_name='tada')
say(scr('DEBOUT ! LA DANSE DE CALI', TEAL, h1('Écoute le mot, et bouge !', 240, TEALT),
        card(320, 330, 560, 440, CK, sw=8) + text(600, 480, '« k »', 120, CK) + lines(600, 600, ['tape sur', 'tes genoux'], 50, PUR, 'nx'),
        card(1040, 330, 560, 440, CS, sw=8) + text(1320, 480, '« s »', 120, CS) + lines(1320, 600, ['frotte', 'tes mains'], 50, PUR, 'nx')),
    "Si le C fait « k », tape sur tes genoux, comme sur un djembé. Si le C fait « s », frotte tes mains, tout doux.",
    f"Si le C fait {K}, tape sur tes genoux, comme sur un djembé. Si le C fait {SS}, frotte tes mains, tout doux.")
def danse(word, m=None, hop=False, k=None):
    c = (CK if m == 'k' else CS) if m else PUR
    pose = {None: ('down', 'down'), 'k': ('down', 'down'), 's': ('out', 'out')}[m]
    return scr('DEBOUT ! LA DANSE DE CALI', TEAL,
               (rich(700, 520, word, 160, c) if m else text(700, 540, word.replace('|', ''), 160, PUR)),
               (text(700, 690, GESTE[m] + ' !', 64, c) if m else pill(700, 640, 'écoute bien...', PUR, 44)), cdn(k, 230, 470),
               f'<ellipse cx="1420" cy="975" rx="150" ry="20" fill="#000" opacity=".12"/>',
               f'<g [[HOP {110 if hop else 0}]]>' + amara(1420, 460, 1.1, L=pose[0], R=pose[1]) + '</g>')
for word, plain, m, phrase, alt in [('|ca|cao', 'Cacao.', 'k', 'Cacao : « k » ! Tape sur tes genoux !', f'Kakao : {K} ! Tape sur tes genoux !'),
                                    ('|ci|tron', 'Citron.', 's', 'Citron : « s » ! Frotte tes mains !', f'Citron : {SS} ! Frotte tes mains !'),
                                    ('|cu|illère', 'Cuillère.', 'k', 'Cuillère : « k » ! Tape sur tes genoux !', f'Cuillère : {K} ! Tape sur tes genoux !'),
                                    ('|ce|rise', 'Cerise.', 's', 'Cerise : « s » ! Frotte tes mains !', f'Cerise : {SS} ! Frotte tes mains !')]:
    say(danse(word), plain, pad=0.3)
    countdown(lambda k: danse(word, k=k), 3)
    say(danse(word, m), phrase, alt, pad=0.2, sfx_name='ding')
    for _ in range(2): hold(danse(word, m, hop=True), 0.55, 'boing')

# ============ 8. LE VOYAGE DE CALI ============
S('voyage')
def voyage(k):
    rows = [('Côte d\'Ivoire', 'k', '|Cô|te d\'Ivoire'), ('Cameroun', 'k', '|Ca|meroun'), ('Congo', 'k', '|Co|ngo'), ('Centrafrique', 's', '|Ce|ntrafrique')]
    show = rows[:[0, 3, 4][k]]
    o = [afrique_c(700, 620, 760, [(n_, m_) for n_, m_, _ in show])]
    for i, (n_, m_, lab) in enumerate(show):
        c = CK if m_ == 'k' else CS
        o.append(card(1160, 300 + i * 140, 620, 118, c, sw=6, rx=22) + rich(1470, 384 + i * 140, lab, 66, c))
    return scr('LE VOYAGE DE CALI', TEAL, *o, cali(240, 900, .28, 'k' if k < 2 else 's'))
say(voyage(0), "Cali part en voyage à travers l'Afrique. Écoute bien le nom des pays !", sfx_name='whoosh')
say(voyage(1), "Côte d'Ivoire, Cameroun, Congo : le C fait « k ».", f"Côte d'Ivoire, Cameroun, Congo : le C fait {K}.")
say(voyage(2), "Mais en Centrafrique, après le C, il y a un e. Alors le C fait « s » !", f"Mais en Centrafrique, après le C, il y a un e. Alors le C fait {SS} !", sfx_name='pop')

# ============ 9. QUIZ ============
S('quiz')
def quiz(word, k=None, m=None):
    if m:
        c = CK if m == 'k' else CS
        mid = card(480, 330, 960, 280, c, sw=9) + rich(960, 530, word, 160, c) + check(1560, 470, 60)
    else:
        mid = card(480, 330, 960, 280, PUR, sw=9) + text(960, 530, word.replace('|', ''), 160, PUR)
    return scr('PETIT QUIZ', RED, h1('Le C fait « k » ou « s » ?', 250), mid, cdn(k, 260, 470), duo(840, m))
say(scr('PETIT QUIZ', RED, h1('Le C fait « k » ou « s » ?', 260), duo(560), pill(960, 760, 'regarde la lettre juste après le C', PUR, 44)),
    "Petit quiz ! Dans chaque mot, le C fait « k » ou « s » ? Regarde bien la lettre juste après lui.",
    f"Petit quiz ! Dans chaque mot, le C fait {K} ou {SS} ? Regarde bien la lettre juste après lui.", sfx_name='tada')
for word, plain, m, phrase, alt in [('|ca|méléon', 'Caméléon.', 'k', 'Caméléon : c, a. Le C fait « k » !', f'Caméléon : c, a. Le C fait {K} !'),
                                    ('|ci|néma', 'Cinéma.', 's', 'Cinéma : c, i. Le C fait « s » !', f'Cinéma : c, i. Le C fait {SS} !'),
                                    ('|co|chon', 'Cochon.', 'k', 'Cochon : c, o. Le C fait « k » !', f'Cochon : c, o. Le C fait {K} !'),
                                    ('|ce|ntre', 'Centre.', 's', 'Centre : c, e. Le C fait « s » ! Bien joué !', f'Centre : c, e. Le C fait {SS} ! Bien joué !')]:
    say(quiz(word), plain, pad=0.2)
    countdown(lambda k: quiz(word, k), 3)
    say(quiz(word, m=m), phrase, alt, sfx_name='ding')

# ============ 10. LE DÉFI DES DIX SECONDES ============
S('defi10')
def chrono(k=None, done=False):
    return scr('LE DÉFI DES DIX SECONDES', YEL, h1('Trouve dans ta maison un objet avec un C', 250, PUR, 56),
               cdn(k, 960, 520) if k else '', cuillere(420, 560, .9), citron(1500, 560, 1.0),
               pill(960, 800, 'cuillère, coussin, citron, casserole...', PUR, 44) if done else '')
say(chrono(), "Le défi des dix secondes ! Cours chercher dans ta maison un objet avec un C. Prêt ? Prête ? Partez !", sfx_name='tada')
countdown(lambda k: chrono(k), 10)
say(chrono(done=True), "Stop ! Qu'as-tu trouvé ? Une cuillère, un coussin, un citron, une casserole ? Dis son nom, et écoute bien le C !", sfx_name='ding')

# ============ 11. LA PHRASE MAGIQUE ============
S('magique')
def magique(t=False):
    ws = [('|Ca|li', CK), ('boit', PUR), ('du', PUR), ('|ca|cao', CK), ('au', PUR), ('|ci|tron', CS)]
    sp = 46; ww = [width(w.replace('|', ''), 110) for w, _ in ws]; x = 960 - (sum(ww) + sp * 5) / 2; xs = []
    for w_ in ww: xs.append(x + w_ / 2); x += w_ + sp
    o = [rich(x, 560, w, 110, c) for x, (w, c) in zip(xs, ws)]
    return scr('LA PHRASE MAGIQUE', YEL, h1('Les deux sons du C dans une seule phrase', 250, PUR), card(140, 410, 1640, 230, PUR, sw=6), *o,
               toi(960, 760) if t else cali(960, 880, .3, 's'))
say(magique(), "Voici la phrase magique, avec les deux sons du C : Cali boit du cacao au citron !", sfx_name='tada')
say(magique(), "Répète-la trois fois, de plus en plus vite !")
hold(magique(True), 6.0, 'pop')

# ============ 12. L'ATELIER ============
S('atelier')
AT = 'L\'ATELIER : LA TENTE DU CAMÉLÉON'
def etape(n, *parts, sub=None):
    return scr(AT, TEAL, pill(960, 130, f'ÉTAPE {n}', RED, 34), text(960, 290, sub, 50, PUR) if sub else '', *parts)
def pause(msg):
    return scr(AT, TEAL, f'<rect x="860" y="330" width="70" height="230" rx="16" fill="{RED}"/><rect x="990" y="330" width="70" height="230" rx="16" fill="{RED}"/>',
               text(960, 700, 'METS SUR PAUSE', 100, RED), text(960, 790, msg, 46, PUR, 'nx'))
def pliee():
    return (f'<path d="M760 840 L960 380 L1160 840" fill="none" stroke="{PUR}" stroke-width="10" stroke-linejoin="round"/>'
            f'<path d="M760 840 L960 380" stroke="{CK}" stroke-width="18"/><path d="M960 380 L1160 840" stroke="{CS}" stroke-width="18"/>'
            f'<ellipse cx="960" cy="850" rx="260" ry="20" fill="#000" opacity=".1"/>')
say(scr(AT, TEAL, h1('C\'est l\'heure de l\'atelier !', 250), tente(640, 620, 'k', .9), tente(1180, 620, 's', .9), amara(1640, 780, .6, R='out')),
    "C'est l'heure de l'atelier ! On fabrique la tente du caméléon.", sfx_name='tada')
say(etape(1, pliee(), sub='Plie une feuille en deux, comme une petite tente'),
    "Prends une feuille, et plie-la en deux. Pose-la sur la table : elle tient debout, comme une petite tente !")
say(etape(2, tente(700, 640, 'k', .85), tente(1220, 640, 's', .85), sub='Un côté rouge, un côté vert'),
    "Sur un côté, dessine Cali en rouge, et écris un grand C et la lettre k. Sur l'autre côté, dessine Cali en vert, avec un grand C et la lettre s.")
hold(pause('et reviens quand ta tente est prête'), 0.4, 'ding')
say(pause('et reviens quand ta tente est prête'), "Mets sur pause, et reviens quand ta tente est prête.")
hold(pause('et reviens quand ta tente est prête'), 2.5)
grid = ''.join(f'<path d="M{765 + i * 130} 360 v480" stroke="{PUR}" stroke-width="4" stroke-dasharray="12 10"/>' for i in (1, 2)) + f'<path d="M765 600 h390" stroke="{PUR}" stroke-width="4" stroke-dasharray="12 10"/>'
say(etape(3, f'<rect x="765" y="360" width="390" height="480" rx="8" fill="#fff" stroke="{PUR}" stroke-width="6"/>', grid, pill(1450, 560, 'un adulte t\'aide', RED, 40), sub='Six petites cartes'),
    "Un adulte t'aide à couper l'autre feuille en six petites cartes.")
def cartes():
    o = []
    for i, (v, c) in enumerate((('a', CK), ('o', CK), ('u', CK), ('e', CS), ('i', CS), ('y', CS))):
        x = 360 + i * 240
        o.append(card(x - 100, 420, 200, 260, c, sw=8, rx=20) + text(x, 600, v, 170, c))
    return ''.join(o)
say(etape(4, cartes(), sub='Une voyelle par carte'), "Sur les cartes, écris a, o, u en rouge, puis e, i, y en vert.")
say(pause('et écris tes six cartes'), "Mets sur pause, le temps d'écrire tes cartes.")
hold(pause('et écris tes six cartes'), 2.5)
say(etape(5, tente(800, 640, 'k', .9, vowel='a'), sub='Ta tente du caméléon est prête !'), "Ta tente du caméléon est prête !", sfx_name='tada')

# ============ 13. ON JOUE ============
S('joue')
def defi(n, titre_, *parts):
    return scr('ON JOUE !', PUR, pill(960, 130, f'DÉFI {n}' if n else 'TON DÉFI À TOI', RED, 34), lines(960, 270, titre_, 50, PUR), *parts)
say(defi(1, ['Pioche une carte, pose-la à côté du C,', 'et tourne Cali du bon côté'], tente(760, 660, 's', .8, vowel='i'), text(1450, 640, 'ci', 200, CS) + text(1450, 780, '« s »', 90, CS)),
    "Défi numéro un. Pioche une carte, pose-la à côté du C, et tourne Cali du bon côté. Puis dis le son : ci !")
say(defi(2, ['Un adulte dit un mot,', 'tu montres le bon côté de la tente'], tente(700, 660, 'k', .75), tente(1220, 660, 's', .75)),
    "Défi numéro deux. Un adulte dit un mot avec un C. Toi, tu montres le bon côté de la tente : le rouge pour « k », le vert pour « s ».",
    f"Défi numéro deux. Un adulte dit un mot avec un C. Toi, tu montres le bon côté de la tente : le rouge pour {K}, le vert pour {SS}.")
say(defi(3, ['Trouve un mot pour chaque carte'],
         *[card(160 + i * 280, 420, 240, 300, c, sw=7) + text(280 + i * 280, 560, 'c' + v, 110, c) + text(280 + i * 280, 670, w, 40, PUR, 'nx')
           for i, (v, w, c) in enumerate((('a', 'canard', CK), ('o', 'coco', CK), ('u', 'cube', CK), ('e', 'cerise', CS), ('i', 'citron', CS), ('y', 'cyclone', CS)))]),
    "Défi numéro trois. Trouve un mot pour chaque carte : canard, coco, cube, cerise, citron, cyclone. À toi d'en trouver d'autres !")
say(defi(0, ['Cherche un C dans ton prénom,', 'ou dans celui de quelqu\'un de ta famille'], card(260, 480, 1400, 250, PUR, sw=6) + rich(620, 650, '|Cou|mba', 130, CK) + rich(1300, 650, '|Cé|cile', 130, CS), duo(880)),
    "Et ton défi à toi : cherche un C dans ton prénom, ou dans celui de quelqu'un de ta famille. Coumba ? Cécile ? Écoute bien son son !")

# ============ 14. RÉCAP ============
S('recap')
def recap():
    o = []
    for m, x in (('k', 560), ('s', 1360)):
        c = CK if m == 'k' else CS
        o.append(card(x - 340, 320, 680, 520, c, sw=8) + cali(x, 460, .32, m) + text(x, 650, '« k »' if m == 'k' else '« s »', 110, c)
                 + text(x, 730, 'devant a, o, u' if m == 'k' else 'devant e, i, y', 48, PUR) + text(x, 800, 'cacao, coco, cuillère' if m == 'k' else 'citron, cerise, cyclone', 38, '#7A6A80', 'nx'))
    return scr('BRAVO !', RED, confetti(9, 50), h1('Tu connais les deux sons du C', 240), *o)
say(recap(), "Bravo ! Tu connais les deux sons du C.", sfx_name='tada')
say(recap(), "Devant a, o, u, le C fait « k », comme dans cacao. Devant e, i, y, le C fait « s », comme dans citron.",
    f"Devant a, o, u, le C fait {K}, comme dans kakao. Devant e, i, i grec, le C fait {SS}, comme dans citron.")
say(scr('LA DERNIÈRE ASTUCE', YEL, h1('Apprends la phrase magique à ta famille', 230, PUR), pill(960, 270, 'Cali boit du cacao au citron', PUR, 56), amara(660, 640, .9, L='down', R='out'), cali(1300, 640, .6, 's')),
    "Dernière astuce : ce soir, apprends la phrase magique à quelqu'un de ta famille. Cali boit du cacao au citron !")
fin = svg(bg('AU REVOIR', TEAL), confetti(12), amara(560, 420, 1.0, L='down', R='up'), kofi(860, 450, .92, L='up', R='down'), cali(1400, 560, .7, 'k'), text(960, 970, 'À bientôt chez les Mounas !', 80, PUR))
say(fin, "À bientôt chez les Mounas !")
hold(fin, 2.0)

if __name__ == '__main__':
    mode = sys.argv[1] if len(sys.argv) > 1 else 'video'
    if mode == 'lines':
        for i, (k, l) in enumerate(LINES, 1): print(f'{i}. {l}')
    elif mode == 'frames':
        import os
        d = os.path.join(os.environ.get('MOUNAS_OUT', 'out'), 'frames'); os.makedirs(d, exist_ok=True)
        for i in range(len(T)): open(os.path.join(d, f'{i:03d}.png'), 'wb').write(__import__('engine').still(i))
        print(len(T), 'écrans', round(total()), 's')
    else:
        print(render('le-c-cameleon'), round(total()), 's')
