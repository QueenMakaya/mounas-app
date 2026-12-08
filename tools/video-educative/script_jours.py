"""Épisode « Les jours de la semaine » : sept jours, dans l'ordre, hier · aujourd'hui · demain, et la chenille des jours."""
import sys
from engine import say as _say, hold, countdown, render, total, T, LINES
from draw import *
from draw_jours import *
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
def ch_at(line, x0=190, y=620, r=100, words=None):
    """La chenille dont chaque rond entre quand le jour est dit."""
    words = words or [j.capitalize() if k == 0 else j for k, j in enumerate(JOURS)]
    gap = r * 2.05; o = []
    for i in range(7):
        cx = x0 + i * gap; cy = y + (-r * .22 if i % 2 else 0)
        o.append(at(ta(line, words[i]), rond(round(cx), round(cy), r, i)))
    o.append(at(ta(line, words[6]) + .4, tete(round(x0 + 7 * gap), y - r * .1, r * 1.05)))
    return ''.join(o)

# ============ 0. PAGE TITRE ============
def ouverture():
    big = ''; cx = 960 - width('MOUNAS', 150) / 2
    for ch, col in zip('MOUNAS', [YEL, TEAL, YEL, RED, PUR, RED]):
        big += text(cx, 240, ch, 150, col, 'black', 'start'); cx += width(ch, 150) + 2
    return svg(bg(None, prog=False).replace(logo(), ''), confetti(45, 60), big,
               text(960, 430, 'Les jours de la semaine', 120, PUR), chenille(240, 720, 82, label=False), amara(1720, 600, .7, L='up', R='down'))
S('titre')
hold(ouverture(), 1.0, 'tada')
say(ouverture(), "Les jours de la semaine !")
hold(ouverture(), 0.8)

# ============ 1. ACCROCHE ============
S('intro')
def kofi_q(k=0):
    return scr('UNE QUESTION DE KOFI', TEAL, amara(560, 560, .95, L='down', R='out' if k else 'down'), kofi(1360, 580, .9, L='up' if not k else 'down', R='down'),
               pill(1360, 250, 'On va à la plage quand ?', PUR, 44) if not k else pill(560, 230, 'Dans trois jours, samedi !', RED, 44))
say(kofi_q(0), "Coucou ! C'est Amara. Ce matin, Kofi me demande : « On va à la plage quand ? »")
say(kofi_q(1), "Je lui réponds : « Dans trois jours, samedi ! » Mais Kofi ne sait pas quand c'est, samedi. Toi, tu sais ? Prêt ? Prête ? On apprend ensemble !")
say(scr('À LA FIN DE LA VIDÉO', TEAL, h1('Tu vas fabriquer la chenille des jours', 250), chenille(220, 640, 85, today=2), amara(1700, 820, .45, R='out')),
    "Et à la fin, tu vas fabriquer la chenille des jours !")

# ============ 2. MOT AUX PARENTS ============
S('parents')
def mat(i, label, sub, icon):
    x = 160 + i * 330
    return (card(x, 330, 290, 360, [TEAL, RED, YEL, PUR, TEALT][i]) + icon(x + 145, 480) + text(x + 145, 625, label, 32, PUR, 'nx') + text(x + 145, 665, sub, 24, '#7A6A80', 'nb'))
def i_sheets(cx, cy): return ''.join(f'<rect x="{cx-60+d}" y="{cy-85-d/2}" width="110" height="145" rx="6" fill="{c}" stroke="{PUR}" stroke-width="4"/>' for d, c in ((-18, PINK), (0, YEL), (18, '#fff')))
def i_pens(cx, cy):
    return ''.join(f'<g transform="rotate({a} {cx} {cy})"><rect x="{cx-10}" y="{cy-80}" width="20" height="130" rx="8" fill="{c}"/><path d="M{cx-8} {cy+50} L{cx} {cy+76} L{cx+8} {cy+50}Z" fill="{PUR}"/></g>' for a, c in ((-24, TEALT), (-8, RED), (8, GOLD), (24, PUR)))
def i_cis(cx, cy):
    return (f'<circle cx="{cx-28}" cy="{cy+45}" r="26" fill="none" stroke="{RED}" stroke-width="10"/><circle cx="{cx+28}" cy="{cy+45}" r="26" fill="none" stroke="{RED}" stroke-width="10"/>'
            f'<path d="M{cx-18} {cy+22} L{cx+26} {cy-88} M{cx+18} {cy+22} L{cx-26} {cy-88}" stroke="#9AA" stroke-width="10" stroke-linecap="round"/>')
def i_glue(cx, cy): return f'<rect x="{cx-34}" y="{cy-50}" width="68" height="120" rx="14" fill="{TEAL}"/><rect x="{cx-26}" y="{cy-90}" width="52" height="44" rx="10" fill="{PUR}"/>'
def i_clip(cx, cy): return f'<g transform="translate({cx} {cy})"><path d="M-14 40 V-50 a18 18 0 0 1 36 0 V50 a26 26 0 0 1 -52 0 V-24" stroke="#8A96A8" stroke-width="10" fill="none" stroke-linecap="round"/></g>'
materiel = scr('MOT AUX PARENTS', PUR, h1('Matériel de l\'atelier', 240, PUR),
               mat(0, 'des feuilles', 'blanches ou de couleur', i_sheets), mat(1, 'des feutres', 'de couleur', i_pens), mat(2, 'des ciseaux', 'pour un adulte', i_cis),
               mat(3, 'de la colle', '', i_glue), mat(4, 'un trombone', 'ou une pince à linge', i_clip),
               pill(960, 800, 'Les ronds de la chenille à imprimer : dans la communauté Skool', PUR, 34))
say(materiel, "Bonjour les parents ! Pour l'atelier, préparez des feuilles, des feutres de couleur, de la colle, un trombone, et des ciseaux pour un adulte.")
say(materiel, "Les ronds de la chenille, prêts à imprimer, vous attendent dans la communauté Les Mounas, sur Skool.")

# ============ 3. SEPT JOURS ============
S('sept')
l = "Une semaine, c'est sept jours. Les voici, dans l'ordre : lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche."
say(scr('LES SEPT JOURS', PUR, h1('Une semaine = sept jours', 250, PUR), ch_at(l, words=JOURS)), l, sfx_name='tada')
say(scr('LES SEPT JOURS', PUR, h1('Une semaine = sept jours', 250, PUR), chenille(190, 620, 100),
        *[badge(190 + i * 205, 800, i + 1, JCOL[i], 34) for i in range(7)]),
    "Compte avec moi les ronds de la chenille : un, deux, trois, quatre, cinq, six, sept. Sept jours !")
def repete(i, t=False):
    return scr('RÉPÈTE AVEC MOI', JCOL[i], rond(620, 560, 220, i, size=80), amara(1400, 480, 1.1, L='down', R='down', mouth='o' if t else 'smile'), toi(620, 840) if t else '')
say(scr('RÉPÈTE AVEC MOI', PUR, h1('Un jour à la fois', 250, PUR), chenille(190, 620, 100)), "Maintenant, répète chaque jour après moi.")
for i, j in enumerate(JOURS):
    say(repete(i), j.capitalize() + ' !', pad=0.25)
    hold(repete(i, True), 1.7, 'pop')

# ============ 4. LA CHANSON DES JOURS ============
S('chanson')
l = "Voici la chanson des jours. On tape dans les mains à chaque jour : lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche !"
mains = f'<g transform="translate(1700 300)"><g [[BOB 0.25 8]]><ellipse cx="-30" cy="0" rx="40" ry="60" fill="{SKIN}" transform="rotate(-20 -30 0)"/><ellipse cx="30" cy="0" rx="40" ry="60" fill="{SKIN}" transform="rotate(20 30 0)"/></g></g>'
say(scr('LA CHANSON DES JOURS', YEL, h1('On tape dans les mains à chaque jour', 250, PUR), ch_at(l, words=['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche !'])), l, sfx_name='tada')
say(scr('LA CHANSON DES JOURS', YEL, h1('Et après dimanche ?', 250, PUR), chenille(190, 620, 100, hl=0), pill(960, 860, 'ça recommence !', RED, 50)),
    "Et après dimanche ? Ça recommence : lundi ! La semaine tourne, comme une ronde.")
say(scr('LA CHANSON DES JOURS', YEL, h1('À toi ! Chante et tape dans les mains', 250, PUR), chenille(190, 620, 100), toi(960, 860)),
    "À toi ! Chante la chanson des jours, et tape dans les mains.")
hold(scr('LA CHANSON DES JOURS', YEL, h1('À toi ! Chante et tape dans les mains', 250, PUR), chenille(190, 620, 100), toi(960, 860)), 7.0, 'pop')

# ============ 5. LE WEEK-END ============
S('weekend')
say(scr('LE WEEK-END', ORANGE, h1('Samedi et dimanche : le week-end', 250, ORANGE),
        chenille(190, 620, 100), f'<rect x="1095" y="470" width="445" height="290" rx="40" fill="none" stroke="{ORANGE}" stroke-width="8" stroke-dasharray="18 12"/>',
        pill(1317, 820, 'le week-end', ORANGE, 40)),
    "Les deux derniers jours, samedi et dimanche, on les appelle le week-end. Souvent, on reste à la maison, on joue, on va voir la famille.")
say(kofi_q(1), "Alors Kofi, on va à la plage samedi : le premier jour du week-end !")

# ============ 6. HIER, AUJOURD'HUI, DEMAIN ============
S('hier')
def had(c, k=0):
    """hier · aujourd'hui · demain, autour du jour c."""
    o = []
    for d, lab, col in ((-1, 'hier', '#7A6A80'), (0, "aujourd'hui", RED), (1, 'demain', TEALT)):
        i = (c + d) % 7; x = 960 + d * 520
        if k >= {-1: 2, 0: 1, 1: 3}[d]:
            o.append(rond(x, 560, 150 if d == 0 else 120, i, size=60 if d == 0 else 48, hl=(d == 0)) + pill(x, 760, lab, col, 44))
    return scr("HIER · AUJOURD'HUI · DEMAIN", RED, *o)
say(had(1, 1), "Le jour où nous sommes, c'est aujourd'hui. Imagine qu'aujourd'hui, c'est mardi.", sfx_name='whoosh')
say(had(1, 2), "Le jour d'avant, c'était hier. Hier, c'était lundi.")
say(had(1, 3), "Et le jour d'après, ce sera demain. Demain, ce sera mercredi.")
say(had(4, 3), "Et si aujourd'hui, c'est vendredi ? Hier, c'était jeudi. Et demain, ce sera samedi !")
say(scr('ATTENTION, UN PIÈGE !', RED, h1('Le jour change à chaque réveil', 250, RED), lune(640, 560, 120), '<path d="M850 560 H1060 M1010 510 L1070 560 L1010 610" stroke="#7A6A80" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/>', soleil(1280, 560, 110),
        pill(960, 800, 'chaque matin, demain devient aujourd\'hui !', PUR, 42)),
    "Attention, un piège ! Aujourd'hui ne reste pas aujourd'hui. Quand tu dors et que tu te réveilles, c'est un nouveau jour : demain devient aujourd'hui !", sfx_name='oops')

# ============ 7. LE SAVAIS-TU ============
S('savais')
def akan(k):
    rows = [('lundi', 'Kodjo', 'Adjoa'), ('vendredi', 'Kofi', 'Afua'), ('samedi', 'Kwame', 'Ama')]
    o = [bebe(400, 640, 1.6), f'<g transform="translate(400 330)">{pill(0, 0, "Ghana", PUR, 34)}</g>']
    for j, (d, g_, f_) in enumerate(rows[:k]):
        i = JOURS.index(d); y = 360 + j * 170
        o.append(rond(820, y + 60, 70, i, size=30) + text(1080, y + 50, f'garçon : {g_}', 46, PUR, 'black', 'start') + text(1080, y + 110, f'fille : {f_}', 46, RED, 'black', 'start'))
    return scr('LE SAVAIS-TU ?', YEL, h1('Un prénom selon le jour de naissance', 230, PUR), *o)
say(akan(0), "Le savais-tu ? Au Ghana, chez les Akans, on donne souvent aux bébés un prénom qui dit le jour de leur naissance.", sfx_name='ding')
say(akan(2), "Un garçon né un lundi peut s'appeler Kodjo. Et Kofi... veut dire : né un vendredi !")
say(akan(3), "Une fille née un samedi peut s'appeler Ama. Demande à tes parents quel jour tu es né, ou née !")

# ============ 8. LE TRAIN DES JOURS (on bouge) ============
S('danse')
say(scr('DEBOUT ! LE TRAIN DES JOURS', TEAL, h1('On joue avec tout le corps', 260, TEALT), amara(760, 520, 1.1, L='out', R='out'), kofi(1250, 540, 1.0, L='up', R='up')),
    "Debout ! C'est le train des jours.", sfx_name='tada')
say(scr('DEBOUT ! LE TRAIN DES JOURS', TEAL, h1('Écoute bien la consigne', 240, TEALT),
        card(250, 330, 640, 440, TEALT, sw=8) + text(570, 480, 'du lundi au vendredi', 50, TEALT) + text(570, 580, 'marche sur place', 54, PUR),
        card(1030, 330, 640, 440, ORANGE, sw=8) + text(1350, 480, 'samedi et dimanche', 50, ORANGE) + text(1350, 580, 'saute, bras en l\'air !', 54, PUR)),
    "Quand je dis un jour, du lundi au vendredi, tu marches sur place. Et pour samedi et dimanche, le week-end, tu sautes, les bras en l'air !")
def train(i, hop=False):
    we = i >= 5
    return scr('DEBOUT ! LE TRAIN DES JOURS', TEAL, rond(640, 540, 200, i, size=72), text(640, 840, 'saute, bras en l\'air !' if we else 'marche sur place !', 60, ORANGE if we else TEALT),
               f'<ellipse cx="1420" cy="975" rx="150" ry="20" fill="#000" opacity=".12"/>',
               f'<g [[HOP {110 if hop else 30}]]>' + amara(1420, 460, 1.1, L='up' if we else 'hip', R='up' if we else 'hip') + '</g>')
for i in range(7):
    say(train(i), JOURS[i].capitalize() + ' !', pad=0.15, sfx_name='ding' if i >= 5 else None)
    for _ in range(2 if i < 5 else 3): hold(train(i, hop=i >= 5), 0.5, 'boing' if i >= 5 else 'tic')
say(train(0), "Lundi ! Et le train repart. Bravo !", sfx_name='tada')

# ============ 9. QUIZ ============
S('quiz')
def quiz(q, opts, good=None, c=None):
    o = []
    for k, j in enumerate(opts):
        x = 480 + k * 480; i = JOURS.index(j)
        o.append(f'<g opacity="{1 if good in (None, k) else .3}">' + badge(x - 120, 470, k + 1, PUR, 44) + rond(x + 40, 600, 120, i, size=46) + '</g>')
    if good is not None: o.append(check(480 + good * 480 + 150, 500, 50))
    return scr('PETIT QUIZ', RED, h1(q, 250), *o, cdn(c, 1760, 300) if c else '', pill(960, 860, 'montre le bon nombre de doigts', PUR, 36))
say(scr('PETIT QUIZ', RED, h1('Quel jour vient après ?', 260), chenille(190, 620, 100)),
    "Petit quiz ! Je dis un jour, et tu me montres avec tes doigts le jour qui vient juste après : un, deux ou trois doigts.", sfx_name='tada')
for q, opts, good, plain, ans in [
        ('Après lundi ?', ['jeudi', 'mardi', 'dimanche'], 1, 'Quel jour vient après lundi ?', 'Mardi ! Deux doigts.'),
        ('Après jeudi ?', ['vendredi', 'mercredi', 'samedi'], 0, 'Quel jour vient après jeudi ?', 'Vendredi ! Un doigt.'),
        ('Après samedi ?', ['lundi', 'vendredi', 'dimanche'], 2, 'Quel jour vient après samedi ?', 'Dimanche ! Trois doigts.')]:
    say(quiz(q, opts), plain, pad=0.2)
    countdown(lambda c: quiz(q, opts, c=c), 3)
    say(quiz(q, opts, good), ans, sfx_name='ding')
q, opts = 'Après dimanche ?', ['samedi', 'lundi', 'mardi']
say(quiz(q, opts), "Attention, le dernier est un piège : quel jour vient après dimanche ?", pad=0.2)
countdown(lambda c: quiz(q, opts, c=c), 3)
say(quiz(q, opts, 1), "Lundi ! Deux doigts. La semaine recommence. Bien joué !", sfx_name='ding')

# ============ 10. L'ATELIER ============
S('atelier')
AT = 'L\'ATELIER : LA CHENILLE DES JOURS'
def etape(n, *parts, sub=None):
    return scr(AT, TEAL, pill(960, 130, f'ÉTAPE {n}', RED, 34), text(960, 290, sub, 50, PUR) if sub else '', *parts)
def pause(msg):
    return scr(AT, TEAL, f'<rect x="860" y="330" width="70" height="230" rx="16" fill="{RED}"/><rect x="990" y="330" width="70" height="230" rx="16" fill="{RED}"/>',
               text(960, 700, 'METS SUR PAUSE', 100, RED), text(960, 790, msg, 46, PUR, 'nx'))
def ronds_vides(colored=False, names=False):
    o = []
    for i in range(8):
        cx = 330 + (i % 4) * 420; cy = 470 + (i // 4) * 300
        if i < 7:
            o.append(rond(cx, cy, 120, i, label=names) if colored else f'<circle cx="{cx}" cy="{cy}" r="120" fill="#fff" stroke="{PUR}" stroke-width="5" stroke-dasharray="14 10"/>')
        else:
            o.append(tete(cx, cy, 120) if colored else f'<circle cx="{cx}" cy="{cy}" r="120" fill="#fff" stroke="{PUR}" stroke-width="5" stroke-dasharray="14 10"/>')
    return ''.join(o)
say(scr(AT, TEAL, h1('C\'est l\'heure de l\'atelier !', 250), chenille(220, 640, 85, today=2), amara(1700, 820, .45, R='out')),
    "C'est l'heure de l'atelier ! On fabrique la chenille des jours.", sfx_name='tada')
say(etape(1, ronds_vides(), pill(960, 960, 'un adulte t\'aide à découper', RED, 36), sub='Huit grands ronds'),
    "Dessine huit grands ronds sur tes feuilles. Tu peux faire le tour d'un verre ou d'un bol. Un adulte t'aide à les découper.")
say(etape(2, ronds_vides(True, False), sub='Sept ronds de sept couleurs, et une tête'),
    "Colorie sept ronds, chacun d'une couleur différente. Le huitième rond, c'est la tête : dessine-lui des yeux, un sourire et deux antennes.")
say(etape(3, ronds_vides(True, True), sub='Un jour sur chaque rond'),
    "Avec l'aide d'un adulte, écris un jour sur chaque rond : lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche.")
hold(pause('et reviens quand tes ronds sont prêts'), 0.4, 'ding')
say(pause('et reviens quand tes ronds sont prêts'), "Mets sur pause, et reviens quand tes ronds sont prêts.")
hold(pause('et reviens quand tes ronds sont prêts'), 2.5)
say(etape(4, chenille(190, 640, 100), sub='On colle les ronds dans l\'ordre'),
    "Colle les ronds les uns à côté des autres, dans l'ordre, de lundi jusqu'à dimanche. Et la tête au bout !")
say(etape(5, chenille(190, 660, 100, today=1), sub='Le trombone sur aujourd\'hui'),
    "Dernière étape : accroche le trombone sur le jour d'aujourd'hui. Ta chenille des jours est prête !", sfx_name='tada')

# ============ 11. ON JOUE ============
S('jeu')
def defi(n, titre_, *parts):
    return scr('ON JOUE !', PUR, pill(960, 130, f'DÉFI {n}' if n else 'TON DÉFI À TOI', RED, 34), lines(960, 270, titre_, 50, PUR), *parts)
say(defi(1, ['Chaque matin, avance le trombone', 'et dis : « Aujourd\'hui, c\'est... »'], chenille(190, 680, 100, today=3)),
    "Défi numéro un. Chaque matin, avance le trombone d'un rond, et dis : aujourd'hui, c'est...")
say(defi(2, ['Montre hier et demain', 'sur ta chenille'], chenille(190, 680, 100, today=3),
         pill(190 + 2 * 205, 830, 'hier', '#7A6A80', 34), pill(190 + 4 * 205, 830, 'demain', TEALT, 34)),
    "Défi numéro deux. Sur ta chenille, montre hier, et montre demain.")
say(defi(3, ['Chante les jours en partant de jeudi'], chenille(190, 680, 100, hl=3)),
    "Défi numéro trois. Chante la chanson des jours, mais en partant de jeudi : jeudi, vendredi, samedi... jusqu'à revenir à jeudi !")
say(defi(0, ['Demande quel jour tu es né, ou née,', 'et cherche ton prénom du jour'], bebe(960, 640, 1.3)),
    "Et ton défi à toi : demande à tes parents quel jour tu es né, ou née. Puis invente ton prénom du jour, comme Kofi !")

# ============ 12. RÉCAP ============
S('recap')
rec = scr('BRAVO !', RED, confetti(9, 50), h1('Tu connais les jours de la semaine', 240), chenille(190, 600, 100),
          pill(960, 800, 'sept jours · samedi et dimanche : le week-end · après dimanche : lundi', PUR, 34))
say(rec, "Bravo ! Tu connais les jours de la semaine.", sfx_name='tada')
say(rec, "Une semaine, c'est sept jours : lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche. Et après dimanche, ça recommence !")
say(scr('LA DERNIÈRE ASTUCE', YEL, h1('Chaque soir, dis le jour de demain', 230, PUR), pill(960, 270, 'demain, ce sera...', PUR, 50), amara(660, 640, .9, L='down', R='out'), lune(1250, 560, 110)),
    "Dernière astuce : ce soir, avant de dormir, dis à quelqu'un de ta famille le jour de demain. Demain, ce sera...")
fin = svg(bg('AU REVOIR', TEAL), confetti(12), amara(560, 420, 1.0, L='down', R='up'), kofi(880, 450, .92, L='up', R='down'), chenille(1150, 560, 40, label=False), text(960, 970, 'À bientôt chez les Mounas !', 80, PUR))
say(fin, "À bientôt chez les Mounas !")
hold(fin, 2.0)

if __name__ == '__main__':
    mode = sys.argv[1] if len(sys.argv) > 1 else 'video'
    if mode == 'lines':
        for i, (k, l) in enumerate(LINES, 1): print(f'{i}. {l}')
    else:
        print(render('jours-semaine'), round(total()), 's')
