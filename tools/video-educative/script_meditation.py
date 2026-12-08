"""Méditation du soir « Le fleuve du soir » : respirer, laisser le fleuve emporter ce qui est lourd,
penser à ses efforts, faire entrer les bonnes énergies, s'endormir. Musique très douce (sanza et nappes)."""
import sys, os
import numpy as np
import engine
from engine import say as _say, hold, render, total, T, LINES, SR
from draw_nuit import *

engine.TTS_SPEED = 0.74                 # voix brouillon lente et posée
engine.MUSIC_LEVEL, engine.MUSIC_DUCK = 0.24, 0.09   # la musique reste présente, baisse à peine sous la voix

_sec = ['x']; _n = [0]
def S(name): _sec[0] = name; _n[0] = 0
def say(svg_, text_, tts_text=None, pad=1.3):
    key = f'{_sec[0]}{_n[0]}'; _n[0] += 1
    return _say(svg_, text_, tts_text, pad=pad, key=key)
def silence(svg_, s, note):
    hold(svg_, s)
    LINES.append((None, f'⏱ ({note}, {s:g} secondes)'))

def respire(st, els, n=3, gold=False, inn=4.0, out=5.0, words=True):
    """n respirations guidées par le rond qui respire, sans voix."""
    for i in range(n):
        hold(scene(st, *els, souffle('in', gold, word='Inspire...' if words else None)), inn)
        hold(scene(st, *els, souffle('out', gold, word='Souffle...' if words else None)), out)
    LINES.append((None, f'⏱ (silence : {n} respiration{"s" if n > 1 else ""} avec le rond à l\'écran, {n * (inn + out):g} secondes)'))

# ---------- musique très douce : nappes lentes, sanza (kalimba), note grave tenue ----------
def music(tot):
    n = int(SR * tot); t = np.arange(n) / SR; out = np.zeros(n)
    D, E, Fs, G, A, B = 146.83, 164.81, 185.0, 196.0, 220.0, 246.94
    chords = [(D, Fs * 2, A * 2, E * 4), (B / 2, D * 2, Fs * 2, A * 2), (G / 2, B, D * 2, Fs * 2), (A / 2, D * 2, E * 2, A * 2)]
    L = 10.0                                    # un accord toutes les 10 s, fondus enchaînés
    for k in range(int(tot / L) + 2):
        o0 = int(SR * (k * L - 2)); m = int(SR * (L + 4))
        tt = np.arange(m) / SR
        env = np.minimum(1, tt / 3.5) * np.minimum(1, (L + 4 - tt) / 3.5) * (0.9 + 0.1 * np.sin(2 * np.pi * 0.15 * tt))
        sig = np.zeros(m)
        for f in chords[k % 4]:
            for det in (-0.6, 0.6):
                sig += np.sin(2 * np.pi * (f + det) * tt) + 0.12 * np.sin(4 * np.pi * (f + det) * tt)
        a, b = max(0, o0), min(n, o0 + m)
        if b > a: out[a:b] += 0.05 * (sig * env)[a - o0:b - o0]
    out += 0.06 * np.sin(2 * np.pi * D / 2 * t) * (0.8 + 0.2 * np.sin(2 * np.pi * 0.05 * t))
    rng = np.random.default_rng(11)
    pent = [D * 2, E * 2, Fs * 2, A * 2, B * 2, D * 4, E * 4, Fs * 4]
    tk = 1.5
    while tk < tot - 4:
        f = pent[rng.integers(len(pent))]; m = int(SR * 2.4); tt = np.arange(m) / SR
        note = (np.sin(2 * np.pi * f * tt) + 0.25 * np.sin(2 * np.pi * f * 5.4 * tt) * np.exp(-9 * tt)) * np.exp(-2.4 * tt) * np.minimum(tt / 0.004, 1)
        o = int(SR * tk); e = min(n, o + m); out[o:e] += 0.10 * note[:e - o]
        if rng.random() < 0.35:                # parfois une deuxième note, comme un écho
            o2 = int(SR * (tk + 0.45)); e2 = min(n, o2 + m); f2 = pent[rng.integers(len(pent))]
            note2 = np.sin(2 * np.pi * f2 * tt) * np.exp(-2.6 * tt) * np.minimum(tt / 0.004, 1)
            out[o2:e2] += 0.06 * note2[:e2 - o2]
        tk += rng.uniform(1.8, 3.6)
    out = out / (np.abs(out).max() + 1e-9) * 0.6
    fin = np.clip((tot - t) / 25.0, 0, 1)      # longue extinction sur les 25 dernières secondes
    return out * np.minimum(1, t / 4.0) * fin
engine.music = music

# ============ 0. TITRE ============
S('titre')
A0 = [elephant(0), baobab(0)]
hold(scene(0, *A0, fade(text(960, 330, 'Le fleuve du soir', 120, '#FFF6D8', 'black'), 0.3, 2.5),
           fade(text(960, 420, 'méditation avant le dodo', 52, '#FFE3A0', 'semi'), 1.5, 2.5)), 4.0)
say(scene(0, *A0, text(960, 330, 'Le fleuve du soir', 120, '#FFF6D8', 'black'), text(960, 420, 'méditation avant le dodo', 52, '#FFE3A0', 'semi')),
    "Le fleuve du soir. Une méditation pour bien dormir.")

# ============ 1. INSTALLATION ============
S('parents')
say(scene(0, *A0, text(960, 250, 'Petit mot aux parents', 64, '#FFF6D8', 'black'),
          text(960, 340, 'lumière douce · près de votre enfant · rien à réussir', 44, '#FFE3A0', 'semi')),
    "Petit mot aux parents : baissez la lumière, et installez-vous près de votre enfant. "
    "Il n'y a rien à réussir. On respire ensemble, c'est tout.")
S('intro')
A1 = [elephant(0), baobab(0), amara_calme()]
say(scene(0, *A0, fade(amara_calme(), 0, 2)), "Bonsoir, mon trésor. La journée est finie. C'est l'heure de se poser... tout doucement.")
say(scene(0, *A1), "Allonge-toi dans ton lit, ou assieds-toi bien confortablement. Pose tes mains sur ton ventre.")
say(scene(0, *A1), "Si tu veux, ferme les yeux. Tu peux aussi les garder ouverts, et regarder le fleuve avec moi.")

# ============ 2. LA RESPIRATION DE L'ÉLÉPHANT ============
S('elephant')
say(scene(0, *A1), "Ce soir, on va au bord du grand fleuve. Le soleil se couche, et l'eau devient toute dorée.")
say(scene(0, *A1), "Regarde : maman éléphant vient boire. Elle respire très lentement, avec sa grande trompe.")
say(scene(0, *A1, souffle('in', word='Inspire...')),
    "On respire comme l'éléphant. On inspire par le nez, tout doucement... Ton ventre se gonfle, comme une calebasse.")
say(scene(0, *A1, souffle('out', word='Souffle...')),
    "Et on souffle par la bouche, tout doucement... comme le vent du soir dans les feuilles du baobab.")
say(scene(0, *A1, souffle('still')), "Encore, avec moi.")
respire(0, A1, 3)
say(scene(1, *A1), "Très bien. Ton corps devient tout calme, comme l'eau du fleuve.")

# ============ 3. LE FLEUVE EMPORTE CE QUI EST LOURD ============
S('fleuve')
B = [baobab(1)]
say(scene(1, *B), "Maintenant, on va donner au fleuve tout ce qui est lourd.")
say(scene(1, *B), "Peut-être qu'aujourd'hui, tu as été fâché. Ou triste. Ou fatigué. Ce n'est pas grave : tout le monde a des journées comme ça.",
    "Peut-être qu'aujourd'hui, tu as été fâché. Ou triste. Ou fatigué. Ce n'est pas grave : tout le monde a des journées comme ça.")
leaf = back(feuille(760, 720, 0.85))
say(scene(1, *B, back(fade(feuille(760, 720, 0.85), 0, 1.5))),
    "Imagine une grande feuille de bananier, posée au bord de l'eau. Tu poses dessus la colère... la tristesse... la fatigue...")
say(scene(1, *B, leaf), "Et tout doucement, tu poses la feuille sur le fleuve.")
silence(scene(1, *B, back(feuille(760, 720, 0.85, moving=True, vx=110, k=0.045))), 9.0,
        "silence : la feuille part sur le fleuve et disparaît au loin")
say(scene(1, *B), "Regarde : le fleuve l'emporte. Elle s'en va, loin... loin... jusqu'à la mer.")
say(scene(1, *B), "Le fleuve est très fort. Il porte tout ce qui est lourd. Toi, tu restes là, léger, légère, comme une plume.")
say(scene(1, *B), "Secoue doucement tes mains... puis tes pieds... Tout ce qui reste glisse dans l'eau.")
silence(scene(1, *B), 4.0, "silence : on secoue les mains et les pieds")
respire(1, B, 1, words=True)

# ============ 4. L'EFFORT : LE TISSERIN, LA TORTUE, LE BAOBAB ============
S('effort')
C = [baobab(1), palm(1, nest=True)]
say(scene(1, *C, fade(tisserin(1450, 420, 0.9), 0, 1.2)), "Maintenant, regarde ce petit oiseau jaune, dans le palmier. C'est le tisserin.")
C2 = C + [tisserin(1450, 420, 0.9)]
say(scene(1, *C2), "Pour construire son nid, il tresse un brin d'herbe, puis un autre, puis encore un autre. Des centaines de fois.")
say(scene(1, *C2), "Parfois, le vent fait tomber son nid. Alors le tisserin... recommence. Il ne se fâche pas. Il continue.")
say(scene(1, *C2), "Toi aussi, aujourd'hui, tu as fait des efforts. Des grands, et des petits.")
say(scene(1, *C2), "Peut-être que tu as lu un mot difficile. Que tu as compté jusqu'au bout. Que tu as aidé à la maison. "
    "Ou que tu as réessayé, même quand c'était dur.")
say(scene(1, *C2), "Pense à un effort que tu as fait aujourd'hui. Un seul. Garde-le bien au chaud, dans ton cœur.")
silence(scene(1, *C2), 7.0, "silence : l'enfant pense à son effort")
say(scene(1, *C2), "Bravo. Chaque effort, c'est un brin d'herbe de plus dans ton nid.")
D_ = [baobab(1), palm(1, nest=True), tisserin(1450, 420, 0.9)]
say(scene(1, *D_, fade(tortue(1, 900, 880), 0, 1.5)),
    "Et regarde la tortue, au bord de l'eau. Elle avance lentement, pas après pas. Elle ne court pas... mais elle arrive toujours.")
say(scene(1, *D_, tortue(1, 900, 880)),
    "Le grand baobab, lui, a commencé tout petit, comme une graine. Il a grandi un peu chaque jour, pendant des centaines d'années.")
say(scene(1, *D_, tortue(1, 900, 880)),
    "Toi aussi, tu grandis un peu chaque jour. Et demain, tu continueras. Un pas, puis un autre. Comme la tortue. Comme le tisserin.")

# ============ 5. LES BONNES ÉNERGIES ============
S('energie')
E_ = [baobab(2)]
say(scene(2, *E_), "Maintenant, on fait entrer les bonnes énergies.")
say(scene(2, *E_, souffle('still', True)), "Imagine une douce lumière dorée, chaude comme le soleil du soir sur le fleuve.")
say(scene(2, *E_, souffle('in', True, word='Inspire...')), "Quand tu inspires, la lumière entre dans ton ventre. Elle est chaude, toute douce.")
say(scene(2, *E_, souffle('out', True, word='Souffle...')),
    "Quand tu souffles, elle se répand partout : dans tes bras, dans tes jambes, jusqu'au bout de tes doigts.")
respire(2, E_, 2, gold=True)
say(scene(2, *E_), "Maintenant, répète dans ta tête, avec moi.")
for i, (txt, tts_) in enumerate([("Je suis calme.", None), ("Je suis fort. Je suis forte.", None),
                                 ("J'ai fait de mon mieux aujourd'hui.", None), ("Demain, je continue.", None),
                                 ("Je suis aimé. Je suis aimée.", None)]):
    w = txt.rstrip('.').replace('. ', ' · ')
    say(scene(2, *E_, text(960, 330, w, 76, '#FFF6D8', 'black')), txt, tts_, pad=0.6)
    silence(scene(2, *E_, text(960, 330, w, 76, '#FFF6D8', 'black')), 3.0, "silence : l'enfant le répète dans sa tête")

# ============ 6. LA NUIT TOMBE ============
S('nuit')
N = [baobab(3), back(pirogue(3, 1250, 700))]
say(scene(3, *N, fire=12), "La nuit est tombée sur le fleuve. Les lucioles s'allument, une par une.")
say(scene(3, *N, fire=12), "La pirogue du pêcheur rentre doucement au village. Le tam-tam s'est tu.")
N2 = N + [back(hippo(3)), hibou(3)]
say(scene(3, *[baobab(3), back(pirogue(3, 1250, 700))], back(fade(hippo(3), 0, 2)), fade(hibou(3), 2.5, 2), fire=12),
    "Dans l'eau, l'hippopotame ferme les yeux. Et dans le baobab, le hibou veille sur toi.")
say(scene(3, *N2, fire=12), "Le fleuve coule tout bas, toute la nuit. Il garde tes soucis bien loin.")
say(scene(3, *N2, fire=12), "Ton corps est lourd et tout chaud. Tes yeux sont tout lourds.")
respire(3, N2, 2, words=False)
say(scene(3, *N2, fade(amara_dort(), 0, 2.5), fire=14),
    "Merci pour tous tes efforts d'aujourd'hui. Demain est un nouveau jour... et tu seras prêt, prête.")
FIN = N2 + [amara_dort()]
say(scene(3, *FIN, fire=14), "Bonne nuit, mon trésor. Fais de beaux rêves. À demain, chez les Mounas.")

# ============ 7. MUSIQUE SEULE ============
S('fin')
silence(scene(3, *FIN, fire=16), 40.0, "musique seule, la vidéo s'éteint doucement")

if __name__ == '__main__':
    cmd = sys.argv[1] if len(sys.argv) > 1 else 'lines'
    if cmd == 'lines':
        k = 0
        for key, l in LINES:
            if key is None: print('   ' + l)
            else: k += 1; print(f'{k}. {l}')
        print(f'\n{len(T)} écrans, {total():.0f} s')
    elif cmd == 'frames':
        os.makedirs(os.path.join(engine.OUT, 'frames'), exist_ok=True)
        for i in range(0, len(T), max(1, len(T) // 14)):
            engine.still(i, path=os.path.join(engine.OUT, 'frames', f'{i:03d}.png'))
    elif cmd == 'video':
        print(render('meditation-du-soir'))
