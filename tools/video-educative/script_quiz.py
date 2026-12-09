"""« Le grand quiz des fêtes de Mounaville » : 5 manches, 28 questions, à jouer en famille sur la télé.

Le texte vient de docs/fetes/quiz-video-noel.md (une réplique numérotée = une clé « r<n> » dans l'enregistrement de Pam).
Les questions et les réponses à l'écran sont lues dans ce même fichier : le document reste la seule source.
"""
import os, re, sys
from engine import say as _say, hold, countdown, render, total, T, LINES
from draw_fetes import *
from draw_abc import icon
from draw_nez import AFR

DOC = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../docs/fetes/quiz-video-noel.md')
raw = open(DOC).read()
raw = raw[raw.index('## Répliques à enregistrer'):raw.index('## Version courte')]
R = {int(m.group(1)): m.group(2).strip() for m in re.finditer(r'^(\d+)\. (.+)$', raw, re.M)}
def spoken(s): return re.sub(r'\*\*.*?\*\*\s*', '', s).strip()

def say(n, svg, sfx_name=None, pad=0.55):
    return _say(svg, spoken(R[n]), key=f'r{n}', sfx_name=sfx_name, pad=pad)

# ---------- questions lues dans le document ----------
LAB = ['Rond rouge :', 'Carré vert :', 'Triangle jaune :']
def parse_q(s):
    head = re.match(r'\*\*Question (\d+)[^*]*\*\*', s); num = int(head.group(1))
    country = re.search(r'· ([^*]+?)\.\*\*', s); country = country.group(1) if country else None
    body = spoken(s); q = body[:body.index(LAB[0])].strip()
    ans = []
    for k in range(3):
        a = body.index(LAB[k]) + len(LAB[k]); b = body.index(LAB[k + 1]) if k < 2 else len(body)
        ans.append(body[a:b].strip().rstrip('.').strip())
    return num, country, q, ans
def good_of(s):
    b = spoken(s)
    for k, l in enumerate(['Rond rouge', 'Carré vert', 'Triangle jaune']):
        if b.startswith(l): return k
    raise ValueError(s)
def cap(s): return s[0].upper() + s[1:]

MANCHES = {1: ('NOËL ICI ET LÀ-BAS', RED), 2: ('KWANZAA', KGRN), 3: ('LES SONS DE MOUNAVILLE', TEALT), 4: ("L'AFRIQUE ET LA DIASPORA", PUR), 5: ('LE TOUR DES PAYS', GOLD)}
PAYS = {'Sénégal': (8, 31), 'Côte d\'Ivoire': (22, 46), 'Cameroun': (45, 50), 'Éthiopie': (82, 42), 'Les deux Congo': (52, 60), 'Mali': (22, 30), 'Burkina Faso': (28, 39)}
_m = [1]

def scr(*parts, title=None, col=None):
    t, c = MANCHES[_m[0]]
    return svg(bg(title or f'MANCHE {_m[0]} · {t}', col or c), *parts)

def carte(cx, cy, size, name):
    k = size / 100
    o = f'<g transform="translate({cx - size/2} {cy - size/2}) scale({k})"><path d="{AFR}" fill="#F6D9A6" stroke="{GOLD}" stroke-width=".9"/></g>'
    if name in PAYS or name == 'tous':
        for nm in (PAYS if name == 'tous' else [name]):
            px, py = PAYS[nm]; x, y = cx - size/2 + px*k, cy - size/2 + py*k
            o += f'<circle cx="{x:.0f}" cy="{y:.0f}" r="34" fill="{RED}" opacity=".25"/><circle cx="{x:.0f}" cy="{y:.0f}" r="18" fill="{RED}" stroke="#fff" stroke-width="5"/>'
    else:   # Haïti, dans la mer des Caraïbes
        o = (f'<rect x="{cx-size/2}" y="{cy-size/2}" width="{size}" height="{size}" rx="40" fill="#BFE9F2"/>'
             f'<g transform="translate({cx} {cy}) scale(1.2) translate({-cx} {-cy})"><path d="M{cx-120} {cy-10} q40 -40 90 -20 q50 -10 80 10 q20 20 -10 30 q-60 10 -90 -5 q-40 10 -70 -15z" fill="#F6D9A6" stroke="{GOLD}" stroke-width="3"/></g>'
             f'<circle cx="{cx-60}" cy="{cy}" r="20" fill="{RED}" stroke="#fff" stroke-width="5"/>' + text(cx, cy - size/2 + 60, 'Haïti', 44, PUR) + text(cx, cy + size/2 - 40, 'mer des Caraïbes', 30, TEALT, 'nb'))
    return o

def question(num, country, q, ans, k=None, good=None):
    o = [pill(250, 150, f'Question {num}', PUR, 40)]
    if country: o.append(pill(250 + width(f'Question {num}', 40) + 120 + width(country, 40) / 2, 150, country, GOLD, 40))
    qt, _ = para(860, 310, q, 1400, 62, maxlines=3); o.append(qt)
    for i, a in enumerate(ans):
        st = None if good is None else ('good' if i == good else 'dim')
        o.append(answer(i, cap(a), 140, 500 + i * 180, 1300, 150, st))
    if country: o.append(carte(1700, 740, 340, country))
    else: o.append(amara(1690, 720, .62, L='down', R='out' if good is None else 'up'))
    if k is not None: o.append(timer(k))
    if good is not None: o.append(confetti(num, 30))
    return scr(*o)

def play(nq):
    num, country, q, ans = parse_q(R[nq]); g = good_of(R[nq + 1])
    say(nq, question(num, country, q, ans), pad=0.3)
    countdown(lambda k: question(num, country, q, ans, k=k), 10)
    say(nq + 1, question(num, country, q, ans, good=g), 'ding')

def manche(n, nline, art):
    _m[0] = n; t, c = MANCHES[n]
    s = svg(bg(None), confetti(n * 7, 40), pill(960, 250, f'MANCHE {n}', c, 60), text(960, 480, cap(t.lower()).replace('afrique', 'Afrique').replace('diaspora', 'diaspora').replace('mounaville', 'Mounaville').replace('noël', 'Noël').replace('kwanzaa', 'Kwanzaa'), 110, PUR), art)
    hold(s, 0.6, 'tada'); say(nline, s)

# ============ OUVERTURE ============
def titre():
    big = ''; cx = 960 - width('MOUNAS', 110) / 2
    for ch, col in zip('MOUNAS', [YEL, TEAL, YEL, RED, PUR, RED]):
        big += text(cx, 330, ch, 110, col, 'black', 'start'); cx += width(ch, 110) + 2
    return svg(bg(None, prog=False).replace(logo(), ''), garland(110), confetti(3, 60), big,
               text(960, 520, 'Le grand quiz', 150, PUR), text(960, 680, 'des fêtes', 150, RED),
               pill(960, 730, 'à jouer en famille, sur la télé', TEAL, 44),
               sapin(330, 790, 1.15), palmier(1600, 1010, 1.05), amara(960, 920, .55, L='up', R='up'))
hold(titre(), 1.2, 'tada')
say(1, titre())
say(2, svg(bg(None), garland(150), text(960, 330, 'Toute la maison joue !', 100, PUR),
           amara(560, 640, .8, L='up', R='up'), kofi(960, 660, .78, L='up', R='down'), amara(1360, 640, .8, L='down', R='up'),
           pill(960, 930, 'les petits · les grands · les tontons · les tatas · les mamies · les papis', RED, 36)))
say(3, svg(bg('CHOISISSEZ VOTRE ÉQUIPE', PUR), *[team_card(i, 330 + i * 420, 330) for i in range(4)],
           text(960, 900, 'Une équipe = un tissu de Mounaville', 56, PUR, 'nx')))
regles = lambda: svg(bg('LES RÈGLES', TEALT), text(960, 260, 'Trois réponses, trois formes', 80, PUR),
                     *[shape(i, 480 + i * 480, 560, 130) for i in range(3)],
                     *[text(480 + i * 480, 790, l, 56, SHAPE_TXT[i], 'nx') for i, l in enumerate(['rond rouge', 'carré vert', 'triangle jaune'])],
                     text(960, 930, 'Les petits : montrez la bonne forme avec le doigt !', 48, PUR, 'nx'))
say(4, regles())
say(5, svg(bg('LES RÈGLES', TEALT), timer(10, 700, 540, 170), text(1300, 470, '10 secondes', 90, RED),
           text(1300, 570, 'pour discuter en équipe', 56, PUR, 'nx'), amara(1300, 790, .45, L='down', R='out')))
say(6, svg(bg('LES RÈGLES', TEALT), confetti(6, 50), text(960, 400, '1 bonne réponse', 110, PUR), text(960, 560, '= 1 point', 130, RED),
           pill(960, 650, 'Manche 5 : 2 points par bonne réponse !', GOLD, 44), text(960, 900, 'Prêts ? C\'est parti !', 80, TEALT)))

# ============ MANCHE 1 ============
manche(1, 7, sapin(420, 820, .9) + palmier(1520, 1030, .85) + gift(960, 880, 1.1))
for nq in (8, 10, 12, 14, 16): play(nq)

# ============ MANCHE 2 · KWANZAA ============
manche(2, 18, kinara(960, 830, .9, lit=7))
_m[0] = 2
expl = 'KWANZAA, C\'EST QUOI ?'
say(19, scr(text(960, 300, 'Kwanzaa', 150, KGRN), pill(960, 340, 'une fête de famille', KRED, 46),
            card(260, 520, 640, 320, PUR, sw=6), text(580, 640, '1966', 110, PUR), text(580, 730, 'aux États-Unis', 48, PUR, 'nx'),
            card(1020, 520, 640, 320, PUR, sw=6), text(1340, 640, 'Maulana Karenga', 58, PUR), text(1340, 730, 'un professeur', 48, PUR, 'nx'),
            text(960, 950, 'pour fêter les racines africaines', 54, KGRN, 'nx'), title=expl, col=KGRN))
say(20, scr(pill(960, 200, 'en swahili', TEALT, 44), text(960, 400, '« les premiers fruits »', 100, PUR),
            icon('mangue', 420, 690, .9, ph=0), icon('banane', 760, 690, .9, ph=.3), icon('ananas', 1100, 690, .9, ph=.6), icon('orange', 1440, 690, .9, ph=.9),
            text(960, 950, 'les premiers fruits de la récolte, qu\'on fête ensemble', 48, KGRN, 'nx'), title=expl, col=KGRN))
VAL = ['être ensemble', 'savoir qui je suis', "s'aider", 'partager', 'avoir un rêve', 'inventer', 'croire en soi']
DAYS = ['26 déc.', '27 déc.', '28 déc.', '29 déc.', '30 déc.', '31 déc.', '1er janv.']
say(21, scr(text(960, 270, '7 jours, 7 valeurs', 90, PUR),
            *[card(70 + k * 258, 360, 238, 560, [KRED, KGRN][k % 2] if k != 0 else KBLK, sw=6) + text(189 + k * 258, 450, DAYS[k], 40, PUR, 'black')
              + ''.join(text(189 + k * 258, 640 + j * 56, r, 40, PUR, 'nx') for j, r in enumerate(wrap(VAL[k], 200, 40, 'nx')))
              + star(189 + k * 258, 830, 34, [KRED, KGRN][k % 2] if k else KBLK) for k in range(7)], title=expl, col=KGRN))
say(22, scr(pill(960, 170, 'le kinara', KGRN, 50), text(960, 340, '7 bougies, une par jour', 80, PUR), kinara(960, 760, 1.05, lit=7),
            title=expl, col=KGRN))
say(23, scr(kinara(960, 720, .85, lit=7),
            pill(330, 280, 'rouge : le courage', KRED, 46), pill(960, 200, 'noir : le peuple', KBLK, 46), pill(1590, 280, "vert : l'espoir", KGRN, 46),
            text(960, 1010, 'Chaque couleur a un sens', 54, PUR, 'nx'), title=expl, col=KGRN))
say(24, scr(sapin(560, 720, 1.1), text(960, 640, '+', 160, RED), kinara(1380, 800, .6, lit=7),
            text(960, 290, 'Noël et Kwanzaa', 100, PUR), pill(960, 340, 'beaucoup de familles fêtent les deux', TEALT, 44), title=expl, col=KGRN))
for nq in (25, 27, 29, 31, 33): play(nq)

# ============ MANCHE 3 ============
manche(3, 35, ''.join(text(560 + k * 400, 880, s, 120, [TEALT, RED, GOLD][k], 'fr') for k, s in enumerate(['NO', 'ËL', '!'])))
for nq in (36, 38, 40, 42, 44): play(nq)

# ============ MANCHE 4 ============
manche(4, 46, baobab(420, 1040, .9) + icon('kora', 1000, 820, 1.0) + carte(1540, 800, 380, 'Mali'))
for nq in (47, 49, 51, 53, 55): play(nq)

# ============ MANCHE 5 ============
manche(5, 57, carte(760, 860, 400, 'tous') + carte(1300, 860, 320, 'Haïti') + pill(960, 530, 'x2 points', GOLD, 46))
for nq in range(58, 73, 2): play(nq)

# ============ FIN ============
_m[0] = 1
say(74, svg(bg('ON COMPTE LES POINTS', PUR), *[team_card(i, 330 + i * 420, 330) for i in range(4)], text(960, 900, 'Quelle équipe a gagné ?', 70, RED)))
bravo = svg(bg('BRAVO !', RED), confetti(75, 90), text(960, 380, 'Bravo !', 170, RED), text(960, 520, 'Toute la famille gagne', 80, PUR),
            amara(660, 780, .6, L='up', R='up'), kofi(1260, 800, .58, L='up', R='up'))
say(75, bravo, 'tada')
say(76, svg(bg('LA DANSE DE LA VICTOIRE', TEALT), confetti(76, 60), f'<g [[HOP 30]]>{amara(560, 560, .85, L="up", R="up")}</g>',
            f'<g [[HOP 40]]>{kofi(960, 580, .8, L="up", R="up")}</g>', f'<g [[HOP 30]]>{amara(1360, 560, .85, L="up", R="up")}</g>',
            djembe(250, 820, .8), djembe(1680, 820, .8)))
fin = svg(bg('JOYEUSES FÊTES', RED), garland(150), confetti(77, 60), sapin(330, 790, 1.1), palmier(1600, 1010, 1.0),
          text(960, 450, 'Joyeuses fêtes', 140, RED), text(960, 600, 'la famille !', 110, PUR), amara(960, 860, .5, L='up', R='up'))
say(77, fin)
hold(fin, 2.5)

if __name__ == '__main__':
    mode = sys.argv[1] if len(sys.argv) > 1 else 'video'
    if mode == 'lines':
        for k, l in LINES: print(f'{k}: {l}')
    elif mode == 'frames':
        d = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'dry'); os.makedirs(d, exist_ok=True)
        idx = [int(x) for x in sys.argv[2:]] or range(len(T))
        for j in idx: __import__('engine').still(j, path=os.path.join(d, f'quiz-{j:03d}.png'))
        print(len(T), 'écrans', round(total()), 's')
    else:
        print(render('grand-quiz-des-fetes'), round(total()), 's')
