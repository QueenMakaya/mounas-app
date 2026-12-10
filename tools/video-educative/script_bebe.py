"""Épisode « Mon premier alphabet » (tout-petits, dès 18 mois) : chaque lettre, son nom, son son répété, et deux ou trois images."""
import sys
from engine import say as _say, hold, render, total, T, LINES
from draw import *
from draw_bebe import *
_sec = ['x']; _n = [0]
def S(name): _sec[0] = name; _n[0] = 0
def say(*a, **k):
    key = f'{_sec[0]}{_n[0]}'; _n[0] += 1
    return _say(*a, key=key, **k)
COLS = [RED, TEALT, GOLD, PUR]
TITLE = 'MON PREMIER ALPHABET'

def letter(L, x, y, size, col):
    up = text(x - size * 0.33, y, L, size, col, 'fr'); lo = text(x + size * 0.36, y, L.lower(), size, col, 'fr')
    return f'<g [[BOB 0 8]]>{up}{lo}</g>'
def word(w, L, x, y, size, col):
    i = w.lower().find({'Y': 'y', 'Q': 'qu', 'E': 'é'}.get(L, L.lower()))
    n = 2 if L == 'Q' else 1
    return rich(x, y, w[:i] + '|' + w[i:i + n] + '|' + w[i + n:], size, col, PUR, 'fr')

def ecran(i, phase, k=0):
    """phase 0 : la lettre ; 1 : son son ; 2 : exemple k ; 3 : tous les exemples."""
    L, nom, nt, snd, st, *_ = ABC[i]; c = COLS[i % 4]; ex = EX[L]
    if L == 'E': snd = st = 'é'
    base = bg(TITLE, c) + frise(i, 186)
    if phase == 0:
        return svg(base, f'<circle cx="960" cy="600" r="330" fill="{c}" opacity=".12"/>', letter(L, 960, 790, 520, c), amara(1680, 700, .55, L='down', R='up'))
    if phase == 1:
        lab = 'chut !' if snd == 'chut' else snd
        bubbles = [f'<circle cx="{1050 + j * 290}" cy="560" r="125" fill="{c}"/>' + text(1050 + j * 290, 560 + 40 * (1.2 if len(lab) < 4 else .8), lab, 120 if len(lab) < 4 else 70, '#fff', 'fr') for j in range(3 if snd != 'chut' else 1)]
        return svg(base, letter(L, 480, 700, 400, c), *bubbles, text(1340, 870, 'le H ne fait pas de bruit' if snd == 'chut' else 'répète !', 56, PUR, 'nx'))
    if phase == 2:
        w = ex[k]
        return svg(base, letter(L, 330, 640, 300, c), f'<circle cx="1180" cy="560" r="300" fill="{c}" opacity=".12"/>',
                   item(w, 1180, 560, 1.2 if w not in ('zéro',) else 1.0), word(w, L, 1180, 1000, 110, c))
    xs = {1: [1180], 2: [900, 1450], 3: [760, 1180, 1600]}[len(ex)]
    return svg(base, letter(L, 330, 640, 300, c), *[item(w, x, 560, .8, j * .3) + word(w, L, x, 860, 64, c) for j, (x, w) in enumerate(zip(xs, ex))], confetti(i + 3, 30))

# ============ OUVERTURE ============
def ouverture():
    big = ''; cx = 960 - width('MOUNAS', 150) / 2
    for ch, col in zip('MOUNAS', [YEL, TEAL, YEL, RED, PUR, RED]):
        big += text(cx, 240, ch, 150, col, 'black', 'start'); cx += width(ch, 150) + 2
    floating = ''.join(f'<g [[BOB {k * .37} 10]]>' + text(x, y, l, sz, c, 'fr') + '</g>'
                       for k, (x, y, l, sz, c) in enumerate([(170, 470, 'A', 150, RED), (330, 800, 'b', 130, TEALT), (160, 990, 'C', 120, GOLD), (1820, 470, 'Z', 120, TEALT), (1830, 870, 'o', 130, RED)]))
    return svg(bg(None, prog=False).replace(logo(), ''), confetti(41, 60), big, floating,
               text(820, 460, 'Mon premier', 140, PUR), text(820, 610, 'alphabet', 150, RED), pill(820, 670, 'dès 18 mois', TEAL, 48),
               item('ananas', 560, 880, .55), item('ballon', 820, 900, .5), item('calebasse', 1080, 900, .5), amara(1540, 640, 1.0, L='up', R='up'))
S('titre')
hold(ouverture(), 1.0, 'tada')
say(ouverture(), "Mon premier alphabet !")
S('intro')
say(svg(bg(None), confetti(4), text(760, 380, 'Coucou !', 150, PUR), text(760, 540, 'On regarde les lettres', 80, RED), text(760, 640, 'et on répète !', 80, RED), amara(1450, 520, 1.15, L='down', R='up')),
    "Coucou ! C'est Amara. On regarde les lettres, et on répète ensemble !")
say(svg(bg('MOT AUX PARENTS', PUR), text(960, 330, 'Pour les tout-petits', 70, PUR),
        *[card(260 + j * 480, 420, 420, 380, col, sw=7) + text(470 + j * 480, 560, t1, 44, PUR, 'nx') + text(470 + j * 480, 620, t2, 44, PUR, 'nx') + (text(470 + j * 480, 740, ic, 90, col, 'fr') if j == 1 else item(['ballon', None, 'étoile'][j], 470 + j * 480, 710, .3))
          for j, (t1, t2, ic, col) in enumerate((('Asseyez-vous', 'à ses côtés', '♥', RED), ('Répétez les sons', 'ensemble', 'a a a', TEALT), ('Montrez', 'les images', '☝', GOLD)))]),
    "Petit mot aux parents : asseyez-vous à côté de votre enfant, répétez les sons ensemble, et montrez les images du doigt. Pas besoin de tout voir d'un coup !")

# ============ LES LETTRES ============
def faire(i):
    L, nom, nt, snd, st, *_ = ABC[i]
    if L == 'E': snd = st = 'é'      # tout-petits : le son « é », comme dans éléphant et étoile
    S(L)
    say(ecran(i, 0), f'{L} !' + (f' ({nom})' if L in 'WYQ' else ''), f'{nt} !', sfx_name='whoosh')
    if snd == 'chut':
        say(ecran(i, 1), "Chut ! Le H ne fait pas de bruit.", sfx_name='pop')
    else:
        q = f'« {snd} »'
        say(ecran(i, 1), f'{q}, {q}, {q} !', f'{st}, {st}, {st} !', sfx_name='pop')
    for k, w in enumerate(EX[L]):
        say(ecran(i, 2, k), w[0].upper() + w[1:] + ' !', sfx_name='ding' if k == 0 else 'pop', pad=0.5)
    hold(ecran(i, 3), 1.8, 'tada')

def danse(hop=False, t=None):
    return svg(bg('ON DANSE !', TEAL), confetti(7, 40), text(700, 470, t or 'Tape dans tes mains !', 90, PUR),
               f'<ellipse cx="1400" cy="975" rx="150" ry="20" fill="#000" opacity=".12"/>', f'<g [[HOP {110 if hop else 0}]]>' + amara(1400, 460, 1.1, L='up', R='up') + '</g>')
for i in range(13): faire(i)
S('danse')
say(danse(), "On danse ! Tape dans tes mains !", sfx_name='tada')
for _ in range(4): hold(danse(True), 0.55, 'boing')
say(danse(t='Bravo ! On continue'), "Bravo ! On continue.")
for i in range(13, 26): faire(i)

# ============ FIN ============
S('fin')
def grille():
    o = []
    for k, (L, *_) in enumerate(ABC):
        x = 260 + (k % 9) * 175; y = 420 + (k // 9) * 200
        o.append(f'<circle cx="{x}" cy="{y - 40}" r="78" fill="{COLS[k % 4]}"/>' + text(x, y, L, 110, '#fff', 'fr'))
    return svg(bg('BRAVO !', RED), confetti(9, 60), *o)
say(grille(), "Bravo ! Tu as vu toutes les lettres, de A à Z !", sfx_name='tada')
fin = svg(bg('AU REVOIR', TEAL), confetti(12), amara(560, 420, 1.0, L='down', R='up'), kofi(860, 450, .92, L='up', R='down'), item('ballon', 1400, 520, .9), text(960, 970, 'À bientôt chez les Mounas !', 80, PUR))
say(fin, "À bientôt chez les Mounas !")
hold(fin, 2.0)

if __name__ == '__main__':
    mode = sys.argv[1] if len(sys.argv) > 1 else 'video'
    if mode == 'lines':
        for i, (k, l) in enumerate(LINES, 1): print(f'{i}. {l}')
    elif mode == 'frames':
        import os, engine
        d = os.path.join(os.environ.get('MOUNAS_OUT', 'out'), 'frames'); os.makedirs(d, exist_ok=True)
        for i in range(len(T)): engine.still(i, path=os.path.join(d, f'{i:03d}.png'))
        print(len(T), 'écrans', round(total()), 's')
    else:
        print(render('mon-premier-alphabet'), round(total()), 's')
