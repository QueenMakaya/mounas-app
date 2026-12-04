# Abidjan Week-end Expo (28 et 29 novembre 2026) · Bilan et relance

## 1. Les chiffres

Sources : Airtable (LES MOUNAS — App : Parcours d'inscription, Démos, Accès offerts, Familles, Signups), relevés le 4 décembre 2026.
Le nombre de visiteurs au stand n'est compté nulle part : seule Aida (ou l'hôtesse) peut le donner.
Les visites de la page /abidjan ne sont pas comptées non plus : Vercel Web Analytics n'est pas activé sur le projet.

| | Samedi 28 | Dimanche 29 | Total |
|---|---|---|---|
| Questionnaires commencés (QR du flyer) | 4 | 0 | 4 |
| Questionnaires terminés | 3 | 0 | 3 |
| Âges des enfants | 7–8 ans, 5–6 ans, 0–2 ans | – | |
| Demandes d'essai gratuit (Mobile Money) | 0 | 0 | 0 |
| Familles Fondatrices payées (30 000 FCFA) | 0 | 0 | 0 |
| Comptes créés dans l'app | 0 | 0 | 0 |
| Démos lancées depuis la Côte d'Ivoire | 0 | 0 | 0 |
| Inscriptions newsletter / guide | 0 | 0 | 0 |

- Les 4 parcours viennent tous du **flyer** (utm abidjan / flyer), sur téléphone, en Côte d'Ivoire, le samedi entre 13 h 20 et 15 h.
  Aucun parcours n'est arrivé par le **roll-up** ni par le **grand écran**.
- **Rien le dimanche**, aucune trace.
- Les messages WhatsApp « MOUNAS ABIDJAN » ne sont pas dans Airtable : à compter dans le WhatsApp de Pam.
- La seule ligne « Essai Mobile Money » d'Abidjan est la ligne de test (« Test test 1 », 27 nov.).

## 2. Ce qui explique les 3 questionnaires sans essai

Pendant tout le salon, la fin du questionnaire proposait la **démo**, pas le formulaire d'essai gratuit.
La correction (fin du questionnaire = essai de 14 jours qui ouvre l'app tout de suite, PR 57) a été fusionnée
le **30 novembre à 1 h 53 UTC**, après le salon. Les 3 parents arrivés au bout ne voyaient donc pas l'essai
à cet endroit : il fallait redescendre en bas de la page /abidjan pour le trouver.

## 3. À demander à Aida

- Combien de familles sont passées au stand, à son avis, le samedi et le dimanche ?
- Le roll-up et l'écran étaient-ils visibles des familles ? Le QR du roll-up a-t-il été scanné devant elle ?
- Ce que les parents ont demandé ou dit (prix, Mobile Money, âge des enfants, plusieurs enfants…).
- Le dimanche : le stand était-il ouvert, et y avait-il du monde ?

## 4. La relance WhatsApp (via Aida)

Vidéo à envoyer : `public/promo/abidjan/comment-commencer-abidjan-musique.mp4` (9:16, 1 min 44, 11 Mo : passe sur WhatsApp),
les mêmes images et textes à l'écran que `comment-commencer-abidjan.mp4`, avec le groove afro original des Mounas
(112 BPM, grosse caisse, shaker, congas, basse, balafon ; synthétisé par `tools/video-educative/engine.py`, libre de droits).

Lien à partager (compte à part, pour voir ce que la relance rapporte) :
https://www.lesmounas.school/abidjan?utm_source=abidjan&utm_campaign=whatsapp-aida

Avant l'envoi : le haut de la page /abidjan affichait encore « Abidjan Week-end Expo · 28 et 29 novembre ».
Il est vidé dans `src/lib/config.ts` (EXPO.event et EXPO.dates) : à mettre en ligne avant qu'Aida partage.

### Message de Pam à Aida

> Bonjour Aida,
>
> Merci encore pour l'Abidjan Week-end Expo et pour ton aide sur place, ça compte beaucoup pour moi.
>
> J'aimerais faire une petite relance auprès des familles de ton réseau. Je t'envoie une courte vidéo qui montre comment commencer avec Les Mounas, et un message prêt à transférer juste en dessous. Est-ce que tu pourrais le partager sur WhatsApp (statut, groupes de parents, contacts) ?
>
> Et si tu as deux minutes : à ton avis, combien de familles sont passées au stand samedi et dimanche ? Qu'est-ce que les parents t'ont demandé ? Ça m'aide beaucoup pour la suite.
>
> Merci mille fois,
> Pamela

### Message à transférer (avec la vidéo)

> 📚 **Votre enfant apprend à lire, en 10 minutes par jour.**
>
> Vous avez croisé **Les Mounas** à l'Abidjan Week-end Expo, ou vous en entendez parler pour la première fois ? L'application aide les enfants de 3 à 8 ans à lire, écrire et compter, avec les mots de chez nous : alloco, attiéké, balafon. 🇨🇮
>
> ✅ **14 jours d'essai gratuit**, sans carte bancaire
> 📲 Rien à télécharger : tout s'ouvre sur votre téléphone
> 🎁 **Offre Familles Fondatrices d'Abidjan** : ensuite 30 000 FCFA pour un an (soit 2 500 FCFA par mois), par Wave, Orange Money ou MTN MoMo. Places limitées.
>
> 👉 Commencez ce soir avec votre enfant : https://www.lesmounas.school/abidjan?utm_source=abidjan&utm_campaign=whatsapp-aida
>
> La vidéo ci-dessus montre comment faire, étape par étape.
> Une question ? Écrivez « MOUNAS ABIDJAN » sur WhatsApp au +1 514 552 8184.
