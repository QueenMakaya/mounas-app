# App Android (Google Play)

L'app est une Trusted Web Activity : elle ouvre https://www.lesmounas.school/app?source=android en plein écran.
Tout est expliqué dans `docs/android-google-play.md`.

Construire le paquet (Node 18+, JDK 17 et Android SDK, que Bubblewrap propose d'installer) :

```bash
npm i -g @bubblewrap/cli
cd android
bubblewrap update
bubblewrap build
```

Seul `twa-manifest.json` est gardé dans git. La clé `mounas-upload.keystore` ne doit jamais y entrer.
