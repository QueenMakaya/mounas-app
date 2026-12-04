# Retours de Pam sur l'app Les Mounas

Liste vivante des améliorations demandées. On coche quand c'est fait (avec la PR).

## 16 octobre 2026

- [x] **Écriture (la partie préférée !)** : proposer plusieurs options
  - [x] écrire en CAPITALES
  - [x] écrire en minuscules (cursive actuelle)
  - [x] feuille blanche (dessiner/écrire librement, sans modèle)
- [x] **Bug écriture** : la lettre « l » est coupée (le haut de la boucle sort du cadre).
- [x] **Lire les sons ensemble** : ajouter un *slider* sous les sons, comme dans Reading.com
  (l'enfant fait glisser le doigt sous le mot, chaque son s'allume et se lit au passage).
- [x] **Autonomie de l'enfant** : il doit pouvoir enchaîner les mots seul (mode enfant, branche feat/mode-enfant).
  - trop de texte pour l'instant ;
  - remplacer les consignes par des **symboles / pictos** (écouter, toucher, glisser, écrire, suivant) ;
  - le parent ne doit pas être obligé d'être là.
- [x] **Le flow** : Pam l'aime beaucoup, mais il paraît parfois répétitif → varier les étapes / l'ordre / les jeux
  (branche feat/jeux-mounaville : 1 ou 2 mini-jeux différents chaque jour, « Les mots qui reviennent » en échauffement, Mounaville sur la page des progrès).
- [x] **Étudier Reading.com** (reverse engineering des meilleures fonctionnalités) et implémenter les meilleures idées
  (étude : docs/plan-mode-enfant.md ; glisse-sons en deux temps : l'app dit les sons, puis l'enfant les dit seul).

## 26 octobre 2026

- [x] **Révision = une option, pas le début de la journée** : le parcours commence toujours par le mot mystère.
  « Revoir des mots d'avant » est proposé sous la première étape et à la fin (à côté d'« Un autre mot ? »).
  Les jours sans mot à revoir, l'option propose quelques mots déjà appris.
- [x] **Écriture** : l'écran s'ouvre toujours sur le mot en pointillés (Minuscules) ; le dernier choix n'est plus mémorisé.
- [x] **« 👀 Je lis / 👂 J'écoute »** : de nouveau sur le premier écran (à partir du niveau 2, comme avant).
- [ ] **Mini-jeux du jour / mise à jour du 19 octobre** : on ne touche à rien pour l'instant, Pam veut d'abord bien comprendre.
- [x] **Calcul façon Kumon** (/app/calcul) : additions, soustractions, puis tables une par une ; sans limite par jour.
  Le parent choisit le niveau du cahier ; l'app avance quand 18 des 20 derniers calculs sont justes du premier coup
  et faits sans trop chercher, revient au niveau d'avant si beaucoup d'erreurs, et refait passer les calculs ratés.

## 26 octobre 2026 (suite)

- [x] **Chaque rubrique a sa place, sans chercher** : une rangée d'icônes en haut de chaque écran de l'app
  (✨ Mot du jour · 📒 Dictée · 1+2 Calcul · 🧩 Missions · 📊 Progrès). Masquée pendant le mot lui-même
  (le mode enfant ne doit pas pouvoir partir ailleurs). Les cartes « Encore plus » de l'accueil restent.
- [x] **Suivi du calcul dans Airtable** (LES MOUNAS — App → Familles) : nouvelles colonnes « Niveau calcul »,
  « Calculs faits » et « Calcul · derniers jours ».

## 26 octobre 2026 (retours sur le lien de test)

- [x] **« 👀 Je lis / 👂 J'écoute »** : le choix était caché au niveau 1 depuis le 9 octobre ; il est maintenant proposé à tous les niveaux.
- [x] **Calcul en « Mélange » par défaut** : séries de 10 calculs comme une page Kumon, surtout le niveau de l'enfant
  avec environ un calcul sur trois déjà vu (même opération d'abord). Le parent peut choisir « Seulement son niveau » et le niveau.
- [x] **Nouveau design du calcul** : fini le pavé de calculatrice. Le calcul en très gros, la réponse sur une ligne en pointillés,
  des jetons ronds 1 à 0, vérification dès que la réponse a le bon nombre de chiffres, puis calcul suivant.
  Brouillon à côté (sous le calcul sur téléphone) pour faire des ronds, des bâtons…

## 26 octobre 2026 (syllabes, Trouve le mot, Ma phrase)

- [x] **Syllabes** : le nombre de syllabes reste un « ? » ; il n'apparaît qu'une fois toutes les syllabes tapées.
- [x] **« Trouve le mot » remplace « Le mot qui manque »** dans les mini-jeux du jour. L'app dit le mot, l'enfant le touche
  parmi des mots qui lui ressemblent, avec des pièges : lettres miroir (b/d, p/q, m/n, n/u, f/t, a/o, i/l), deux lettres
  inversées (lapin → lpain), une lettre en plus ou en moins (lapins), un vrai mot proche (sapin).
  Niveau 1 : 3 mots et le modèle affiché ; niveau 2 : 4 ; niveau 3 : 5 ; niveau 4 : 6, à l'oreille seulement.
  Base pédagogique : identification rapide des mots du CP (exercices « comparer des suites de lettres »), confusions
  visuelles classiques du lecteur débutant, « orthographic mapping » (L. Ehri) : regarder chaque lettre dans l'ordre.
  Airtable : nouvelle colonne « Mots pièges » (Activités App), facultative ; vide = l'app fabrique les pièges.
  Le code de « Le mot qui manque » est gardé, il peut revenir.
- [x] **« Chanson » devient « Ma phrase et ma poésie »** (pour tous les mots) : l'enfant invente sa phrase avec le mot,
  le parent l'écrit (gardée sur l'appareil), l'enfant la dit en chanson ou en récitant. La poésie du mot (champ
  « Song lyrics ») se lit, se chante, se récite ; dès le niveau 3, « Par cœur » cache les mots petit à petit.

## 26 octobre 2026 (calcul sans défiler)

- [x] **Plus besoin de défiler pendant une série** : la série prend tout l'écran et le calcul s'ajuste à la place
  disponible (en ligne ou en colonnes, avec les jetons, le clavier ou le brouillon ouvert). Vérifié sur iPhone SE,
  iPhone récent, iPad portrait et paysage.
- [x] **Répondre avec les jetons ou le clavier** : bouton 🔢 Jetons / ⌨️ Clavier en haut. Le clavier ouvre le pavé
  chiffré du téléphone ou de la tablette (un clavier physique marchait déjà). Le choix est retenu sur l'appareil.

## 27 octobre 2026

- [x] **Syllabes en trois temps** : l'enfant écrit d'abord combien de syllabes il entend (case « ? », jetons 1 à 6
  ou clavier), puis on vérifie en tapant dans les mains, puis le nombre est dévoilé à côté de sa réponse.
- [x] **Bug « c » de arc-en-ciel** : dans le « Rappel des sons » et la pêche, l'app surlignait le premier « c »
  du mot (celui d'*arc*, qui fait « k ») au lieu de celui de *ciel*. Elle surligne maintenant le son là où on l'entend.
- [x] **Mots en double** : ARC-EN-CIEL existe deux fois dans Airtable (rec1XDVKJyFDIDGdj, Couleurs, sans comptine,
  et reccCMFTkAkkrDUuG, Nature, avec comptine). L'app n'affiche plus qu'une fois chaque mot dans les jeux et rappels.
  La fiche en trop reste dans Airtable : à Pam de choisir laquelle garder.
- [x] **« Le dire » (dire le mot 3 fois) retiré**, à la demande de Pam.
- [x] **« Ma phrase et ma comptine »** : la phrase de l'enfant et la comptine sur le même écran ; on fait sa phrase
  et on récite (ou chante) la comptine ; « Par cœur » dès le niveau 3. Les mots sans comptine dans Airtable
  (28 sur 183, dont CERVEAU) proposent « Dis ta phrase » à la place.

## 2 novembre 2026

- [x] **On voit qu'on est connecté** : en haut de l'app, « Mon compte » a maintenant un rond violet avec l'initiale
  du compte et un point vert. Déconnecté : un petit bonhomme en pointillés à côté de « Se connecter ».
  (Le mot du jour s'ouvre aussi sans compte, d'où le besoin de le voir d'un coup d'œil.)
- [x] **Le dessin à tous les niveaux** : ARBRE (niveau 1) n'avait pas d'étape dessin, car « Écrire » ne commençait
  qu'au niveau 2. Au niveau 1, il y a maintenant l'étape « 🎨 Dessiner » : la même ardoise, ouverte sur la feuille
  blanche (les minuscules / CAPITALES en pointillés restent à un tap). « Épeler » reste à partir du niveau 2.

## 9 novembre 2026

- [x] **Les échecs de Mounaville** (/app/echecs, en bêta ; promo la semaine du 23 novembre) : les échecs plutôt que les dames, mais rendus faciles et inspirés de l'Afrique.
  Le camp du Soleil (commence) contre le camp de la Lune. Le Roi (Mansa), la Reine (Nzinga), la Gazelle (cavalier),
  l'Éléphant (fou, comme dans le tout premier jeu d'échecs), le Rhinocéros (tour, il fonce tout droit) et les Mounas (pions :
  « mouna » = enfant ; celui qui traverse la savane devient Reine). Cinq chapitres : 1. La famille royale (chaque pièce, son
  histoire, on la fait bouger) · 2. La cueillette des mangues (12 défis, une pièce seule, 1 à 3 étoiles) · 3. La course des Mounas
  (que des pions) · 4. Attrape le Roi ! (8 mats en un coup) · 5. La grande partie (contre Mounaville « tout doux » / « malin »
  ou contre un ami sur le même écran, bouton « Oups, je reviens »). Les coups possibles s'allument toujours ; toutes les vraies règles.
  Nouvelle icône « Échecs » dans la rangée des rubriques, carte sur l'accueil et dans la démo.

## 14 novembre 2026

- [x] **Échecs, la partie contre l'ordinateur** : il ne joue plus trop vite. Il attend que le conteur ait fini de raconter
  le coup de l'enfant, puis 1 à 2 secondes. Chaque pièce **glisse** de sa case de départ à sa case d'arrivée, et la case de départ
  reste marquée en orange : on voit toujours ce que l'ordinateur vient de jouer.
- [x] **Le conteur** : une phrase pour chaque coup, lue à voix haute et affichée dans une bulle au-dessus du plateau
  (« Hop ! La Gazelle de la Lune saute par-dessus les hautes herbes. », « Le Rhinocéros du Soleil fonce et attrape un Mouna de la Lune ! Échec ! »).
  Bouton « Conteur » pour le couper (choix gardé sur l'appareil). Aussi dans la course des Mounas.
- [x] **Les équipes portent des tissus africains** (à la place du Soleil et de la Lune) : kente (Ghana), bogolan (Mali),
  kuba (RD Congo), ndop (Cameroun), kanga (Kenya, Tanzanie). L'enfant choisit son tissu et celui de l'autre équipe
  (sur l'accueil des échecs, et avant chaque partie avec « Changer »), choix gardé sur l'appareil. Une phrase sur chaque tissu,
  à écouter. Le motif est dessiné sur le bord de chaque pièce ; le conteur dit « la Gazelle Kente », « le Roi Bogolan ».
  Pas de peuples opposés entre eux : chaque équipe porte simplement un tissu et son histoire.
  Fins de partie contre l'ordinateur : « Ton équipe a gagné ! » / « L'ordinateur a gagné. On rejoue ? » (nouvelles phrases à enregistrer,
  voir docs/voix-a-enregistrer.md, partie G).
- [ ] **Visuels de la campagne** (carrousel, reels, stories, carte WhatsApp) : ils montrent encore le Soleil et la Lune et les anciennes pièces, à refaire.

## 23 novembre 2026

- [x] **Le mot mystère, « Je lis » : on vérifie avant de répondre.** Une fois les cartes retournées, un bouton
  « 🔈 On vérifie : écouter le mot » dit le mot sans rien enregistrer ; ensuite seulement le parent choisit
  « Lu tout seul » ou « On le lit ensemble ». « On le lit ensemble » l'affiche clairement (plus de confusion avec
  « lu tout seul »), et « ↩ Changer ma réponse » permet de revenir au choix (aussi en « J'écoute »).
- [x] **« J'écoute » : l'enfant écrit le mot à l'écran.** Une ardoise (« ✍️ J'écris ici », par défaut) à côté des
  étiquettes : il écrit avec le doigt, puis « Je vérifie ». Son mot reste affiché juste sous les cartes retournées
  pour comparer ; plus besoin d'une feuille à côté du téléphone.
- [x] **La pêche sur téléphone** : les mots longs (réfrigérateur, bibliothèque…) sortaient de l'étang. Ils s'écrivent
  maintenant plus petit et ne dépassent plus. Même correction dans « Trouve le mot » (deux colonnes sur téléphone).
- [x] **ARAIGNÉE sans comptine** : ce n'était pas le téléphone, la fiche Airtable (recJyQZ0LydXB7hDn) n'avait ni
  « Song title » ni « Song lyrics ». Comptine « L'araignée tisse sa toile » ajoutée dans Airtable (avec Anansi,
  l'araignée des contes akan) ; il reste à l'enregistrer : n° 156 dans docs/voix/comptines.md.

## 1er décembre 2026

- [x] **Plusieurs enfants par famille** (décision du 19 novembre : un prix par famille, jusqu'à 4 enfants). Écran « Qui joue ? »
  à l'ouverture, progrès séparés par enfant, ajout d'un enfant depuis « Mon compte » derrière le verrou parent avec le
  questionnaire court. Les familles d'avant gardent tout : leurs progrès deviennent ceux du premier enfant.
  Détail, tests et limites : docs/plusieurs-enfants.md.
- [x] **Airtable : table « Enfants » créée** (17 champs, liste dans docs/plusieurs-enfants.md). À vérifier avec une vraie
  famille : l'app n'y a encore rien écrit.

## 4 décembre 2026

- [x] **Politique de confidentialité** : page lesmounas.school/confidentialite, écrite à partir de ce que le site et l'app
  enregistrent vraiment (email du parent, prénoms et progrès des enfants, prestataires Stripe, Airtable, Resend, Vercel).
  Lien dans le pied de page et dans « Mon compte ». À relire par Pam : elle engage Les Mounas (réponse sous 30 jours,
  familles prévenues par email d'un changement important). Si une entreprise est enregistrée, ajouter son nom et son adresse.
- [x] **Supprimer mon compte** (tout en bas de « Mon compte ») : le parent écrit SUPPRIMER. Efface dans Airtable ses lignes
  « Familles », « Enfants » et « Journal », déconnecte, et vide l'appareil. Refusé tant qu'un abonnement par carte se
  renouvelle : il faut d'abord le résilier (« Gérer mon abonnement »). Pam reçoit un email « Compte supprimé » avec ce qui
  reste à regarder à la main : la ligne « Accès offerts », l'inscription à la lettre, la fiche Stripe (gardée pour la comptabilité).
  Un autre appareil resté connecté ne peut pas faire revenir les progrès effacés.

