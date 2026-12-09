"""Reel 9:16 du grand quiz : questions 2, 7 et 12 avec un minuteur de 3 secondes, dans un habillage vertical, puis la carte de fin.

SR=48000 VOICE_WAV=pam_clean.wav VOICE_ORDER=voix-pam-quiz-order.json python3 reel_quiz.py
→ public/promo/fetes/reel-quiz.mp4
"""
import os, io, subprocess
import engine
import script_quiz as Q              # construit d'abord la vidéo complète : on repart de zéro
import cairosvg, anim
from draw import *
from draw_fetes import *

engine.T.clear(); engine.LINES.clear(); engine._prev[0] = ''
for nq, m in ((10, 1), (27, 2), (38, 3)):
    Q._m[0] = m
    num, country, q, ans = Q.parse_q(Q.R[nq]); g = Q.good_of(Q.R[nq + 1])
    Q.say(nq, Q.question(num, country, q, ans), pad=0.3)
    engine.countdown(lambda k: Q.question(num, country, q, ans, k=k), 3)
    Q.say(nq + 1, Q.question(num, country, q, ans, good=g), 'ding')
mid = engine.render('reel-quiz-16x9')

OUT = engine.OUT; PUB = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../public/promo/fetes/')
def png(body, path):
    s = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1920" width="1080" height="1920">{body}</svg>'
    cairosvg.svg2png(bytestring=anim.resolve(s, 9, 10, 1.0, 0, 0).encode(), write_to=path, output_width=1080, output_height=1920)
def base():
    return (f'<rect width="1080" height="1920" fill="{CREAM}"/><circle cx="1040" cy="40" r="120" fill="{TEAL}" opacity=".45"/>'
            f'<circle cx="60" cy="1870" r="130" fill="{YEL}" opacity=".8"/><circle cx="1000" cy="1850" r="42" fill="{RED}" opacity=".6"/>')
def biglogo(cx, y, size):
    o = ''; x = cx - width('MOUNAS', size) / 2
    for ch, col in zip('MOUNAS', [YEL, TEAL, YEL, RED, PUR, RED]):
        o += text(x, y, ch, size, col, 'black', 'start'); x += width(ch, size) + 1
    return o
bg = os.path.join(OUT, 'reel_quiz_bg.png'); fin = os.path.join(OUT, 'reel_quiz_fin.png')
png(base() + garland(110) + biglogo(540, 260, 90) + text(540, 430, 'Le quiz des fêtes', 96, PUR) + pill(540, 470, 'Ta famille trouve les 3 réponses ?', RED, 40)
    + ''.join(shape(i, 340 + i * 200, 1480, 62) for i in range(3)) + pill(540, 1640, '28 questions sur YouTube · lien en bio', PUR, 42), bg)
png(base() + garland(110) + biglogo(540, 330, 110) + amara(540, 640, 1.0, L='up', R='up') + text(540, 1220, 'Le grand quiz', 110, PUR)
    + text(540, 1340, 'des fêtes', 110, RED) + text(540, 1440, '28 questions à jouer en famille sur YouTube', 42, PUR, 'nx')
    + pill(540, 1540, '14 jours gratuits · lesmounas.school/connect', RED, 40), fin)
dst = os.path.join(PUB, 'reel-quiz.mp4')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-loop', '1', '-i', bg, '-i', mid, '-loop', '1', '-t', '3.5', '-i', fin,
                '-filter_complex',
                '[1:v]scale=1080:608[v];[0:v][v]overlay=0:700:shortest=1,format=yuv420p,setsar=1[a];'
                '[2:v]format=yuv420p,setsar=1,fade=in:st=0:d=0.3[b];[a][b]concat=n=2:v=1:a=0[out];'
                '[1:a]apad=pad_dur=3.5[au]',
                '-map', '[out]', '-map', '[au]', '-r', '24', '-c:v', 'libx264', '-crf', '20', '-preset', 'medium', '-c:a', 'aac', '-b:a', '160k',
                '-shortest', '-movflags', '+faststart', dst], check=True)
print(dst)
