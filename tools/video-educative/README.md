# Vidéo éducative : mini moteur

Moteur léger pour les vidéos éducatives Les Mounas (écrans SVG, voix brouillon, bruitages, musique, rendu MP4).

- `engine.py` : timeline (`say`, `hold`, `countdown`), voix brouillon Kokoro, bruitages et musique synthétisés, rendu ffmpeg.
- `draw.py` : palette, fond, Amara, Kofi, cartes, pastilles.
- `script_sons.py` : épisode « Un, deux, trois : les trois sons ».
- `script_voyelles.py` + `draw_afro.py` : épisode « Voyelles et consonnes » (djembé, tata Awa la griotte, baobab, main aux voyelles).
- `script_nez.py` + `draw_nez.py` : épisode « Les sons du nez » (Samba l'éléphant, balafon, carte d'Afrique).
- `script_abc.py` + `draw_abc.py` : épisode « L'alphabet des sons » (26 lettres sur lignes d'écriture, grande bouche qui montre le son, un mot illustré par lettre ; texte à enregistrer dans `docs/voix/alphabet-des-sons.md`). `python3 script_abc.py frames [n...]` rend les écrans dans `dry/`.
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
