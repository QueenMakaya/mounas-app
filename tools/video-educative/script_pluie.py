"""Méditation du soir « La pluie sur le toit » : écouter la pluie, respirer, détendre le corps avec une pluie douce,
penser à ce qu'on fait grandir chez les autres, s'endormir quand la pluie s'arrête. Musique très douce et gouttes en notes."""
import sys, os
import numpy as np
import engine
from engine import say as _say, hold, render, total, T, LINES, SR
from draw import text
from draw_pluie import *

engine.TTS_SPEED = 0.74
engine.MUSIC_LEVEL, engine.MUSIC_DUCK = 0.24, 0.09

_sec = ['x']; _n = [0]
def S(name): _sec[0] = name; _n[0] = 0
def say(svg_, text_, tts_text=None, pad=1.3):
    key = f'{_sec[0]}{_n[0]}'; _n[0] += 1
    return _say(svg_, text_, tts_text, pad=pad, key=key)
def silence(svg_, s, note):
    hold(svg_, s)
    LINES.append((None, f'⏱ ({note}, {s:g} secondes)'))
RAIN = [(0.0, 1.0)]                    # (moment, force de la pluie en notes) : suit l'image
def pluie(level): RAIN.append((total(), level))

def respire(make, n=3, gold=False, inn=4.0, out=5.0, words=True):
    for i in range(n):
        hold(make(souffle('in', gold, word='Inspire...' if words else None)), inn)
        hold(make(souffle('out', gold, word='Souffle...' if words else None)), out)
    LINES.append((None, f'⏱ (silence : {n} respiration{"s" if n > 1 else ""} avec le rond à l\'écran, {n * (inn + out):g} secondes)'))

# ---------- musique : nappes lentes + gouttes de pluie jouées comme de petites notes ----------
def music(tot):
    n = int(SR * tot); t = np.arange(n) / SR; out = np.zeros(n)
    D, E, Fs, G, A, B = 146.83, 164.81, 185.0, 196.0, 220.0, 246.94
    chords = [(D, Fs * 2, A * 2, E * 4), (B / 2, D * 2, Fs * 2, A * 2), (G / 2, B, D * 2, Fs * 2), (A / 2, D * 2, E * 2, A * 2)]
    L = 10.0
    for k in range(int(tot / L) + 2):
        o0 = int(SR * (k * L - 2)); m = int(SR * (L + 4)); tt = np.arange(m) / SR
        env = np.minimum(1, tt / 3.5) * np.minimum(1, (L + 4 - tt) / 3.5)
        sig = np.zeros(m)
        for f in chords[k % 4]:
            for det in (-0.6, 0.6):
                sig += np.sin(2 * np.pi * (f + det) * tt) + 0.12 * np.sin(4 * np.pi * (f + det) * tt)
        a, b = max(0, o0), min(n, o0 + m)
        if b > a: out[a:b] += 0.05 * (sig * env)[a - o0:b - o0]
    out += 0.06 * np.sin(2 * np.pi * D / 2 * t)
    # la pluie : de petites gouttes aiguës et douces, plus ou moins nombreuses selon RAIN
    def level(x):
        lv = RAIN[0][1]
        for t0, l in RAIN:
            if x >= t0: lv = l
        return lv
    rng = np.random.default_rng(5)
    drops = [D * 8, E * 8, Fs * 8, A * 8, B * 8, D * 16, Fs * 4 * 2, A * 4]
    m = int(SR * 0.5); tt = np.arange(m) / SR
    tk = 0.5
    while tk < tot - 2:
        lv = level(tk)
        if lv > 0 and rng.random() < lv:
            f = drops[rng.integers(len(drops))]
            note = np.sin(2 * np.pi * f * tt) * np.exp(-14 * tt) * np.minimum(tt / 0.002, 1)
            o = int(SR * tk); e = min(n, o + m); out[o:e] += 0.035 * rng.uniform(.5, 1) * note[:e - o]
        tk += rng.uniform(0.12, 0.42)
    out = out / (np.abs(out).max() + 1e-9) * 0.6
    fin = np.clip((tot - t) / 25.0, 0, 1)
    return out * np.minimum(1, t / 4.0) * fin
engine.music = music

TITLE = text(960, 330, 'La pluie sur le toit', 120, '#FFF6D8', 'black')
SUB = text(960, 420, 'méditation avant le dodo', 52, '#FFE3A0', 'semi')
# ============ 0. TITRE ============
S('titre')
hold(dehors(2, fade(TITLE, .3, 2.5), fade(SUB, 1.5, 2.5)), 4.0)
say(dehors(2, TITLE, SUB), "La pluie sur le toit. Une méditation pour bien dormir.")

# ============ 1. INSTALLATION ============
S('parents')
say(dehors(2, text(960, 250, 'Petit mot aux parents', 64, '#FFF6D8', 'black'), text(960, 340, 'lumière douce · près de votre enfant · rien à réussir', 44, '#FFE3A0', 'semi')),
    "Petit mot aux parents : baissez la lumière, et installez-vous près de votre enfant. Il n'y a rien à réussir. On écoute, on respire, c'est tout.")
S('intro')
A = amara_ecoute(600, 640)
say(chambre(2, fade(A, 0, 2)), "Bonsoir, mon trésor. La journée est finie. Dehors, il pleut sur Mounaville.")
say(chambre(2, A), "Toi, tu es bien à l'abri, dans ta maison. Allonge-toi dans ton lit, ou assieds-toi confortablement.")
say(chambre(2, A), "Si tu veux, ferme les yeux. Tu peux aussi les garder ouverts, et regarder la pluie par la fenêtre avec moi.")

# ============ 2. ÉCOUTER LA PLUIE ============
S('ecoute')
say(dehors(2), "Écoute... La pluie tombe sur le toit de la maison. Tic, tic, tic... tic, tic.")
silence(dehors(2), 8.0, "silence : on écoute la pluie (les gouttes jouent dans la musique)")
say(dehors(2), "Chaque goutte fait sa petite musique. Certaines tombent sur le toit, d'autres sur les grandes feuilles du bananier, d'autres dans les flaques.")
say(chambre(2, A), "Maintenant, écoute bien autour de toi. Essaie de trouver trois bruits. La pluie... peut-être le vent... et ta propre respiration.")
silence(chambre(2, A), 10.0, "silence : l'enfant cherche trois bruits")
say(chambre(2, A), "Très bien. Tu as des oreilles de petit chat : elles entendent tout.")

# ============ 3. LA RESPIRATION DE LA PLUIE ============
S('souffle')
mk = lambda *e: chambre(2, A, *e)
say(mk(souffle('still')), "Maintenant, on respire avec la pluie.")
say(mk(souffle('in', word='Inspire...')), "On inspire par le nez, tout doucement, comme pour sentir la bonne odeur de la terre mouillée... Ton ventre se gonfle.")
say(mk(souffle('out', word='Souffle...')), "Et on souffle tout doucement par la bouche, en faisant le bruit de la pluie : chhhhh...", "Et on souffle tout doucement par la bouche, en faisant le bruit de la pluie : chut...")
say(mk(souffle('still')), "Encore, avec moi.")
respire(mk, 3)
say(chambre(2, A), "Très bien. Ton corps devient tout calme.")

# ============ 4. LA PLUIE TOUTE DOUCE (le corps se détend) ============
S('corps')
pluie(0.6)
B_ = chambre(1, A)
say(B_, "Maintenant, imagine une pluie magique. Une pluie toute douce, toute tiède, qui ne mouille pas. Elle tombe sur toi, goutte après goutte.")
say(B_, "Elle tombe sur ta tête... Ton front se détend. Tes yeux se reposent.")
silence(B_, 4.0, "silence")
say(B_, "Elle coule sur tes épaules... Tes épaules descendent, toutes molles.")
silence(B_, 4.0, "silence")
say(B_, "Elle glisse sur tes bras, jusqu'au bout de tes doigts... Tes bras deviennent lourds, lourds.")
silence(B_, 4.0, "silence")
say(B_, "Elle tombe sur ton ventre... Ton ventre monte et descend, tranquillement.")
silence(B_, 4.0, "silence")
say(B_, "Et elle coule sur tes jambes, jusqu'à tes pieds... Tes jambes sont lourdes et toutes chaudes.")
silence(B_, 5.0, "silence")
say(B_, "Tout ton corps est détendu, de la tête jusqu'aux pieds.")

# ============ 5. CE QUE LA PLUIE FAIT GRANDIR ============
S('grandir')
pluie(1.0)
say(dehors(2), "Dehors, la pluie fait un très beau travail.")
say(dehors(2), "Elle donne à boire au grand manguier. Elle donne à boire aux bananiers, au maïs, aux fleurs du jardin.")
say(dehors(2), "Ce soir, tout boit tranquillement. Et demain matin, tout sera un peu plus vert, et un peu plus grand.")
say(chambre(2, A), "Toi aussi, comme la pluie, tu fais grandir de belles choses. Un sourire. Un câlin. Un mot gentil. Un coup de main.")
say(chambre(2, A), "Pense à une personne que tu as rendue heureuse aujourd'hui. Juste une.")
silence(chambre(2, A), 7.0, "silence : l'enfant pense à cette personne")
say(chambre(2, A), "Et maintenant, pense à une chose qui t'a fait du bien aujourd'hui. Un jeu, un repas, un câlin...")
silence(chambre(2, A), 7.0, "silence : l'enfant pense à ce moment")
say(chambre(2, A), "Garde ces deux pensées bien au chaud, dans ton cœur. Comme une petite graine qui boit la pluie.")

# ============ 6. LES PHRASES DOUCES ============
S('phrases')
say(chambre(2, A), "Maintenant, répète dans ta tête, avec moi.")
for txt in ["Je suis calme.", "Je suis bien à l'abri.", "Je suis gentil. Je suis gentille.", "Je fais grandir de belles choses.", "Je suis aimé. Je suis aimée."]:
    w = txt.rstrip('.').replace('. ', ' · ')
    say(chambre(2, A, text(960, 160, w, 70, '#FFF6D8', 'black')), txt, pad=0.6)
    silence(chambre(2, A, text(960, 160, w, 70, '#FFF6D8', 'black')), 3.0, "silence : l'enfant le répète dans sa tête")

# ============ 7. LA PLUIE S'ARRÊTE ============
S('fin')
pluie(0.45)
say(dehors(1), "Écoute... La pluie devient plus douce. Plic... ploc...")
silence(dehors(1), 6.0, "silence : la pluie ralentit")
pluie(0.12)
say(dehors(0, clear=True), "Et maintenant, elle s'arrête. Les nuages s'en vont. Les étoiles reviennent, une par une.")
G_ = [grenouille(560, 900, .6), grenouille(1250, 950, .5)]
say(dehors(0, *[fade(g, 1.0, 2) for g in G_], clear=True), "Dans les flaques, les petites grenouilles chantent une berceuse, tout bas.")
pluie(0.0)
say(chambre(0, A, clear=True), "Ton corps est lourd et tout chaud. Tes yeux sont tout lourds.")
respire(lambda *e: chambre(0, A, *e, clear=True), 2, words=False)
D_ = amara_dort(900, 905, .9)
say(chambre(0, fade(D_, 0, 2.5), clear=True, sleep=True), "Merci pour tous les sourires que tu as donnés aujourd'hui. Demain, le jardin sera plus vert... et toi aussi, tu auras grandi un petit peu.")
say(chambre(0, D_, clear=True, sleep=True), "Bonne nuit, mon trésor. Fais de beaux rêves. À demain, chez les Mounas.")
silence(chambre(0, D_, clear=True, sleep=True), 40.0, "musique seule, la vidéo s'éteint doucement")

if __name__ == '__main__':
    cmd = sys.argv[1] if len(sys.argv) > 1 else 'lines'
    if cmd == 'lines':
        k = 0
        for key, l in LINES:
            if key is None: print('   ' + l)
            else: k += 1; print(f'{k}. {l}')
        print(f'\n{len(T)} écrans, {total():.0f} s')
    elif cmd == 'video':
        print(render('pluie-sur-le-toit'))
