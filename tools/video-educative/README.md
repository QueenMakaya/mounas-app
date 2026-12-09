# Vidéo éducative : mini moteur

Moteur léger pour les vidéos éducatives Les Mounas (écrans SVG, voix brouillon, bruitages, musique, rendu MP4).

- `engine.py` : timeline (`say`, `hold`, `countdown`), voix brouillon Kokoro, bruitages et musique synthétisés, rendu ffmpeg.
- `draw.py` : palette, fond, Amara, Kofi, cartes, pastilles.
- `script_sons.py` : épisode « Un, deux, trois : les trois sons ».
- `script_voyelles.py` + `draw_afro.py` : épisode « Voyelles et consonnes » (djembé, tata Awa la griotte, baobab, main aux voyelles).
- `script_nez.py` + `draw_nez.py` : épisode « Les sons du nez » (Samba l'éléphant, balafon, carte d'Afrique).
- `script_meditation.py` + `draw_nuit.py` : « Le fleuve du soir », méditation avant le dodo (fleuve au coucher du soleil puis la nuit, rond qui respire, musique douce de sanza). Tokens `BREATH`, `FLOW`, `FLOAT`, `TW`, `SWAY`, `GLOW`, `FADEIN` dans `anim.py`.
- `script_quiz.py` + `draw_fetes.py` : « Le grand quiz des fêtes » (5 manches, 28 questions). Les répliques et les questions sont lues dans `docs/fetes/quiz-video-noel.md` : modifier le document suffit. Clés de l'enregistrement : `r1` à `r77` (le numéro de la réplique).
- `promo_kwanzaa.py` : carrousel Kwanzaa (11 images) et 7 Stories, une par jour (`story-kwanzaa-1` à `7`).
- `promo_fetes.py` : carrousel « 14 jeux pour une maison pleine », miniature et Stories du quiz, Story « La boîte des fêtes » (dans `public/promo/fetes/`). `feuille-points-quiz.html` → `feuille-de-points.pdf` avec `fiche-pdf.js`.
- `fiche-sons.html` + `fiche-pdf.js` : la fiche Skool, exportée en PDF avec Playwright (`node fiche-pdf.js <html> <pdf>`).

## Lancer

```bash
pip install kokoro-onnx soundfile cairosvg fonttools pillow numpy
# modèles de voix dans tools/video-educative/models/ (non versionnés)
#   https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx
#   https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin
# polices dans ~/.fonts : « Fraunces Black », « Fraunces Semi », « Nunito XB », « Nunito B », « Fredoka SB »
python3 script_sons.py video    # rend out/sons-un-deux-trois.mp4
python3 script_sons.py lines    # liste des répliques à enregistrer
DRY=1 python3 script_sons.py frames   # écrans seuls, sans voix
```

## Avec la voix de Pam

```bash
# pam_clean.wav : l'enregistrement nettoyé, mono 48 kHz
SR=48000 VOICE_WAV=pam_clean.wav VOICE_ORDER=voix-pam-sons-order.json python3 script_sons.py video
# musique fournie (sinon groove synthétisé) : ajouter MUSIC_FILE=ma-musique.mp3
```

`voix-pam-sons-order.json` donne, pour chaque réplique (par clé), le passage [début, fin] en secondes dans l'enregistrement (`null` : pas de voix).

Nettoyage de la voix (dans cet ordre) : `adeclip` pour réparer la saturation, passe-haut 100 Hz contre le ronflement grave, `noisereduce` avec le bruit de la pièce prélevé entre les répliques, puis porte de bruit douce, dé-esseur, compression 2,5:1 sans gain de rattrapage. Ne pas compresser avec un gros gain : cela remonte le bruit de fond.

`anim.py` : les écrans portent des jetons `[[NOM args]]` (entrée des éléments, bouche et yeux d'Amara, sauts, minuteur, confettis, barre d'avancement) résolus image par image. Le rendu complet prend environ 8 minutes sur 4 cœurs.
