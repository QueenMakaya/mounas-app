"""Épisode « L'alphabet des sons » : 26 lettres, leur nom, leur son, la bouche qui le fait, et un mot."""
import sys
from engine import say as _say, hold, countdown, render, total, T, LINES
from draw_abc import *
from draw_afro import baobab, note
_sec = ['x']; _n = [0]
def S(name): _sec[0] = name; _n[0] = 0
def say(*a, **k):
    key = f'{_sec[0]}{_n[0]}'; _n[0] += 1
    return _say(*a, key=key, **k)
def scr(title, col, *parts, extra=''):
    return svg(bg(title, col) + extra, *parts)
def h1(s, y=230, col=RED, size=64): return text(960, y, s, size, col)
def toi(x=900, y=740): return pill(x, y, 'À toi !', RED, 60) + f'[[RING {x + 240} {y + 52} 40]]'

# ============ 0. PAGE TITRE ============
def ouverture():
    big = ''; cx = 960 - width('MOUNAS', 150) / 2
    for ch, col in zip('MOUNAS', [YEL, TEAL, YEL, RED, PUR, RED]):
        big += text(cx, 240, ch, 150, col, 'black', 'start'); cx += width(ch, 150) + 2
    floating = ''.join(f'<g [[BOB {k*.37} 10]]>' + text(x, y, l, sz, c, 'fr') + '</g>'
                       for k, (x, y, l, sz, c) in enumerate([(170, 470, 'A', 150, RED), (330, 780, 'b', 130, TEALT), (180, 980, 'M', 120, PUR),
                                                             (1180, 980, 's', 110, GOLD), (1820, 470, 'Z', 120, TEALT), (1840, 860, 'o', 130, RED)]))
    return svg(bg(None, prog=False).replace(logo(), ''), confetti(41, 60), big, floating,
               text(800, 450, "L'alphabet", 150, PUR), text(800, 600, 'des sons', 150, RED),
               pill(800, 660, 'de A à Z, chaque lettre a sa musique', TEAL, 44),
               mouth(800, 880, 'open', 'tt', .7), amara(1520, 640, 1.05, L='up', R='up'))
S('titre')
hold(ouverture(), 1.0, 'tada')
say(ouverture(), "L'alphabet des sons !")
hold(ouverture(), 0.8)

# ============ 1. ACCROCHE ============
S('intro')
say(svg(bg(None), confetti(4), text(760, 330, 'Coucou !', 140, PUR), text(760, 470, "C'est Amara", 110, RED),
        baobab(300, 1010, .8), amara(1450, 520, 1.15)),
    "Coucou ! C'est Amara. Aujourd'hui, on fait le tour de l'alphabet... avec les sons !")
def nom_son(step):
    o = [card(160, 300, 760, 560, PUR, sw=8), text(540, 380, 'son nom', 56, PUR, 'nx'), text(540, 650, 'M', 300, PUR, 'fr'),
         pill(540, 720, 'èm', PUR, 64, h=104, font='fr')]
    if step >= 1:
        o += [card(1000, 300, 760, 560, RED, sw=8), text(1380, 380, 'son son', 56, RED, 'nx'), mouth(1380, 560, 'closed', 'ns', .9),
              pill(1380, 720, '« mmm »', RED, 64, h=104, font='fr')]
    if step >= 2:
        o += [pill(960, 900, 'pour lire, on dit le son !', TEAL, 50)]
    return scr('LE SECRET DES LETTRES', PUR, *o)
say(nom_son(0), "Chaque lettre a un nom. Celle-là, elle s'appelle « èm ».")
say(nom_son(1), "Et elle a un son, la musique qu'elle fait dans les mots : « mmm ».", sfx_name='pop')
say(nom_son(2), "Pour lire, c'est le son qui compte !", sfx_name='ding')
say(svg(bg('RÈGLE DU JEU', TEAL), mouth(700, 560, 'open', 'rg', 1.2), text(700, 830, 'regarde ma bouche', 64, PUR),
        amara(1450, 520, 1.0, R='out')),
    "Regarde bien ma bouche, et répète avec moi. Prêt ? Prête ? C'est parti !")

# ============ 2. MOT AUX PARENTS ============
S('parents')
def conseil(i, titre_, l1, l2, col):
    x = 150 + i * 560
    return (card(x, 300, 500, 520, col, sw=7) + badge(x + 250, 400, i + 1, col, 60)
            + text(x + 250, 540, titre_, 46, PUR, 'black') + text(x + 250, 640, l1, 34, '#5A4A60', 'nb') + text(x + 250, 690, l2, 34, '#5A4A60', 'nb'))
say(scr('MOT AUX PARENTS', PUR, h1('Aucun matériel aujourd\'hui', 230, PUR, 56),
        conseil(0, 'Face à face', 'votre enfant regarde', 'votre bouche', TEAL),
        conseil(1, 'Le son, pas le nom', 'on dit « b »,', 'pas « bé »', RED),
        conseil(2, 'Pas à pas', 'une ou deux lettres', 'par jour : pause !', GOLD)),
    "Petit mot aux parents : aucun matériel aujourd'hui. Asseyez-vous face à face : votre enfant doit bien voir votre bouche. "
    "Dites le son court, « b », et pas « bé ». Et une ou deux lettres par jour, c'est très bien aussi : mettez sur pause.",
    "Petit mot aux parents : aucun matériel aujourd'hui. Asseyez-vous face à face : votre enfant doit bien voir votre bouche. "
    "Dites le son court, beu, et pas bé. Et une ou deux lettres par jour, c'est très bien aussi : mettez sur pause.")

# ============ 3. LES LETTRES ============
# {L} = la lettre (Pam), {s} = le son. La voix brouillon reçoit le nom et le son épelés pour la synthèse.
SON = {
 'A': ("Le A fait {s}. Ouvre grand la bouche : {s}, {s}, {s} ! À toi !", "A, comme ananas !"),
 'B': ("Le B fait {s}. Tes lèvres se collent, puis s'ouvrent d'un coup : {s}, {s}, {s} ! À toi !", "B, comme banane !"),
 'C': ("Le C fait souvent {s} : {s}, {s}, {s} ! À toi !", "C, comme calebasse ! Mais devant le E et le I, il fait « s », comme citron."),
 'D': ("Le D fait {s}. Ta langue tape derrière tes dents : {s}, {s}, {s} ! À toi !", "D, comme dent !"),
 'E': ("Le E fait {s} : {s}, {s}, {s} ! À toi !", "Avec un petit accent, il fait « é ». É, comme éléphant !"),
 'F': ("Le F fait {s}. Tes dents touchent ta lèvre, et tu souffles : {s} ! À toi !", "F, comme foufou !"),
 'G': ("Le G fait souvent {s} : {s}, {s}, {s} ! À toi !", "G, comme gorille ! Mais devant le E et le I, il fait « j », comme girafe."),
 'H': ("Le H, lui... chut ! Il ne fait aucun bruit. Fais chut avec moi !", "H, comme hibou. On entend « ibou » : le H se tait !"),
 'I': ("Le I fait {s}. Fais un grand sourire : {s}, {s}, {s} ! À toi !", "I, comme igname !"),
 'J': ("Le J fait {s}. Avance tes lèvres : {s}, {s}, {s} ! À toi !", "J, comme jus ! Un bon jus de bissap."),
 'K': ("Le K fait {s}, comme le C : {s}, {s}, {s} ! À toi !", "K, comme kora ! La kora, c'est une harpe d'Afrique de l'Ouest."),
 'L': ("Le L fait {s}. Ta langue monte derrière tes dents : {s} ! À toi !", "L, comme lion !"),
 'M': ("Le M fait {s}. Ferme la bouche, comme quand c'est bon : {s} ! À toi !", "M, comme mangue ! Mmm, une mangue bien sucrée."),
 'N': ("Le N fait {s}. Ta langue monte, et le son passe par ton nez : {s} ! À toi !", "N, comme noix de coco !"),
 'O': ("Le O fait {s}. Ta bouche devient toute ronde : {s}, {s}, {s} ! À toi !", "O, comme orange !"),
 'P': ("Le P fait {s}. Tes lèvres font un petit pop : {s}, {s}, {s} ! À toi !", "P, comme pirogue !"),
 'Q': ("Le Q est presque toujours avec son ami le U. Ensemble, ils font {s} : {s}, {s} ! À toi !", "Q, comme quatre !"),
 'R': ("Le R fait {s}. Ça gratte au fond de la gorge : {s} ! À toi !", "R, comme riz !"),
 'S': ("Le S fait {s}, comme un serpent : {s} ! À toi !", "S, comme soleil !"),
 'T': ("Le T fait {s}. Ta langue tape derrière tes dents : {s}, {s}, {s} ! À toi !", "T, comme tortue !"),
 'U': ("Le U fait {s}. Fais un petit bisou avec tes lèvres : {s}, {s}, {s} ! À toi !", "U, comme univers !"),
 'V': ("Le V fait {s}. Tes dents touchent ta lèvre, et ça chatouille : {s} ! À toi !", "V, comme vélo !"),
 'W': ("Le W, c'est le double vé. Il fait souvent {s} : {s}, {s} ! À toi !", "W, comme wax, le tissu aux mille couleurs !"),
 'X': ("Le X fait {s} : {s}, {s} ! À toi !", "X, comme xylophone !"),
 'Y': ("Le Y, c'est le i grec. Il fait souvent {s} : {s}, {s} ! À toi !", "Écoute-le dans stylo : sty... lo !"),
 'Z': ("Le Z fait {s}, comme une abeille : {s} ! À toi !", "Z, comme zèbre !"),
}
NOMS = ['Voici le {L} !', '{L} !', 'La lettre {L} !']
TTS_NAME = {L: n for L, _, n, *_r in ABC}

def lettre(i, phase):
    L, nom, _nt, snd, _st, shape, word, said, note_ = ABC[i]
    parts = [ruled(), big_upper(L), big_lower(L.lower())]
    if phase >= 1:
        parts += [mouth_card(L, shape), sound_pill(snd, 578)]
    if phase == 2:
        parts.append(toi())
    if phase >= 3:
        sz = fit(word, 1080, 150)
        band = (card(110, 690, 1700, 345, PUR, sw=7) + icon(said, 420, 862, .88)
                + text(1180, 790, f'{L} comme' if L != 'Y' else 'on l\'entend dans', 44, '#7A6A80', 'nx')
                + rich(1180, 935, word, sz, RED, PUR, 'fr')
                + (text(1180, 1003, note_, 34, TEALT, 'nx') if note_ else ''))
        parts.append(band)
    return svg(bg("L'ALPHABET DES SONS", RED) + frise(i), *parts)

def faire(i):
    L, nom, nt, snd, st, *_r = ABC[i]
    S(L)
    l1 = NOMS[i % 3].format(L=L)
    say(lettre(i, 0), l1 if L not in 'WY' else l1 + f' ({nom})', l1.replace(L, nt, 1).replace('le ' + nt, 'le ' + nt), sfx_name='whoosh')
    tpl, w = SON[L]
    q = lambda x: '« ' + x + ' »'
    pam = tpl.replace('{s}', q(snd)).replace('{L}', L)
    draft = tpl.replace('{s}', st).replace('Le ' + L + ' ', 'Le ' + nt + ' ')
    say(lettre(i, 1), pam, draft, sfx_name='pop')
    hold(lettre(i, 2), 2.6)
    LINES.append((None, '⏱ (silence : « À toi ! » et minuteur à l\'écran, 2 à 3 secondes)'))
    say(lettre(i, 3), w, w.replace(L + ',', nt + ',', 1), sfx_name='ding')

for i in range(13): faire(i)

# ============ 4. JEU DU CORPS ============
S('corps')
def corps(titre_, sous, hop=False, k=None, extra=''):
    return scr('DEBOUT !', TEAL, h1(titre_, 250, PUR, 70), (pill(700, 300, sous, RED, 44) if sous else ''),
               f'<g [[HOP {140 if hop else 0}]]>' + amara(1450, 470, 1.05, L='up' if hop else 'out', R='up' if hop else 'out') + '</g>',
               extra, (f'<circle cx="420" cy="860" r="90" fill="{YEL}"/>' + text(420, 902, str(k), 120, PUR, 'fr') + '[[RING 420 860 104]]') if k else '')
say(corps('Pause ! Lève-toi', 'on fait les sons avec tout le corps', hop=True), "Pause ! Lève-toi. On fait les sons avec tout le corps !", sfx_name='boing')
for titre_, sous, phrase, ic in (('Le serpent : « sss »', 'fais onduler tes bras', "Le serpent : sss ! Fais onduler tes bras.", 'S'),
                                  ('L\'abeille : « zzz »', 'vole partout', "L'abeille : zzz ! Vole partout dans la pièce.", 'Z'),
                                  ('Le lion : « rrr »', 'sors tes griffes', "Le lion : rrr ! Sors tes griffes.", 'R')):
    ex = text(700, 640, ic + ic.lower(), 260, RED, 'fr')
    say(corps(titre_, sous, extra=ex), phrase, sfx_name='pop')
    countdown(lambda k: corps(titre_, sous, extra=ex, k=k), 3)
say(corps('Et on saute : « a, a, a » !', None, hop=True, extra=text(700, 640, 'Aa', 260, RED, 'fr')), "Et on saute en ouvrant grand la bouche : a ! a ! a !", sfx_name='boing')
say(corps('Bravo ! On s\'assoit', 'et on continue', extra=confetti(8)), "Bravo ! On s'assoit, et on continue.", sfx_name='tada')

for i in range(13, 26): faire(i)

# ============ 5. PETIT QUIZ ============
S('quiz')
def quiz(word, opts, good, k=None, show=False):
    cd = (f'<circle cx="1700" cy="470" r="90" fill="{YEL}"/>' + text(1700, 512, str(k), 120, PUR, 'fr') + '[[RING 1700 470 104]]') if k else ''
    ch = ''
    for j, o in enumerate(opts):
        x = 560 + j * 400; ok = show and o == good
        ch += card(x - 150, 700, 300, 260, TEALT if ok else PUR, sw=10 if ok else 6) + text(x, 900, o.upper() + o, 170, TEALT if ok else PUR, 'fr')
        if ok: ch += check(x + 140, 710, 50)
    return scr('PETIT QUIZ', RED, h1('Par quel son commence ce mot ?', 230), icon(word, 960, 460, .8),
               (text(960, 660, word, 64, PUR, 'fr') if show else ''), ch, cd)
say(scr('PETIT QUIZ', RED, h1('Par quel son commence ce mot ?', 260), amara(960, 560, 1.0, R='up')),
    "Petit quiz ! Je te montre une image. Par quel son commence le mot ? Montre la bonne lettre avec ton doigt.", sfx_name='tada')
for word, opts, good, q_, r_ in (('mangue', 'bmp', 'm', "C'est une mangue. Mangue... ça commence par quel son ?", "Mmm... mangue ! C'est le M !"),
                                  ('soleil', 'zsf', 's', "C'est le soleil. Soleil... quel son entends-tu au début ?", "Sss... soleil ! C'est le S !"),
                                  ('tortue', 'dtp', 't', "Et là, une tortue. Tortue... ça commence comment ?", "T... tortue ! C'est le T !")):
    say(quiz(word, opts, good), q_)
    countdown(lambda k: quiz(word, opts, good, k), 5)
    say(quiz(word, opts, good, show=True), r_, sfx_name='ding')

# ============ 6. DÉFI DES 10 SECONDES ============
S('defi')
def defi(k=None, found=False):
    o = [h1('Défi des 10 secondes !', 230, RED, 72), pill(960, 270, 'trouve chez toi un objet qui commence par', PUR, 44),
         card(760, 400, 400, 330, RED, sw=9) + text(960, 610, 'Pp', 220, RED, 'fr') + text(960, 700, '« p »', 60, RED, 'fr')]
    if k: o.append(f'<circle cx="1500" cy="560" r="110" fill="{YEL}"/>' + text(1500, 610, str(k), 140, PUR, 'fr') + '[[RING 1500 560 126]]')
    if found:
        o.append(confetti(15, 50))
        o += [pill(x, 820, w, c, 46) for x, w, c in ((420, 'une pomme', TEAL), (800, 'un pot', GOLD), (1150, 'une poupée', RED), (1520, 'un pull', PUR))]
    return scr('À TOI DE CHERCHER', YEL, *o)
say(defi(), "Défi des dix secondes ! Trouve dans ta maison un objet qui commence par le son « p ». Prêt ? Prête ? Cours !",
    "Défi des dix secondes ! Trouve dans ta maison un objet qui commence par le son peu. Prêt ? Prête ? Cours !", sfx_name='boing')
countdown(lambda k: defi(k), 10)
say(defi(found=True), "Tu as trouvé ? Une pomme, un pot, une poupée, un pull... Bravo !", sfx_name='tada')

# ============ 7. RÉCAP ============
S('recap')
def recap(hl=None):
    o = ''
    for k, (L, *_r) in enumerate(ABC):
        r, c = divmod(k, 9); x = 230 + c * 182 + (91 if r == 2 else 0); y = 330 + r * 210
        col = [TEALT, RED, GOLD, PUR][k % 4]
        o += card(x - 80, y - 75, 160, 170, col, sw=6) + text(x, y + 60, L + L.lower(), 92, col, 'fr')
    return scr('BRAVO !', RED, confetti(9, 50), h1('Tu connais les sons des 26 lettres', 210, PUR, 60), o)
say(recap(), "Bravo ! Tu as fait le tour des vingt-six lettres, et de leurs sons.", sfx_name='tada')
say(recap(), "Avec ces sons, tu vas pouvoir lire. Un son, puis un autre... et hop, ça fait un mot !")
say(scr('LA DERNIÈRE ASTUCE', YEL, h1('Montre à ta famille ta lettre préférée', 230, PUR, 60), pill(960, 270, 'et le son qu\'elle fait', PUR, 44),
        amara(700, 600, .95, L='down', R='out'), mouth(1250, 620, 'smile', 'fa', .9)),
    "Dernière astuce : ce soir, montre à ta famille ta lettre préférée, et le son qu'elle fait !")
fin = svg(bg('AU REVOIR', TEAL), confetti(12), amara(700, 420, 1.0, L='down', R='up'), kofi(1000, 450, .92, L='up', R='down'),
          text(1450, 600, 'Aa', 200, RED, 'fr'), text(960, 970, 'À bientôt chez les Mounas !', 80, PUR))
say(fin, "À bientôt chez les Mounas !")
hold(fin, 2.0)

if __name__ == '__main__':
    mode = sys.argv[1] if len(sys.argv) > 1 else 'video'
    if mode == 'lines':
        for i, (k, l) in enumerate([x for x in LINES], 1): print(f'{i}. {l}')
    elif mode == 'frames':
        import os
        d = os.path.join(os.path.dirname(__file__), 'dry'); os.makedirs(d, exist_ok=True)
        idx = [int(x) for x in sys.argv[2:]] or range(len(T))
        for j in idx: __import__('engine').still(j, path=os.path.join(d, f'{j:03d}.png'))
        print(len(T), 'écrans', round(total()), 's')
    else:
        print(render('alphabet-des-sons'), round(total()), 's')
