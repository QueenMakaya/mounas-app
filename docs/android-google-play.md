# Les Mounas sur Google Play : préparation du paquet Android

*État au 8 décembre 2026 (mise à jour : la partie site est faite, voir « Fait le 8 décembre »). Les règles de Google changent souvent : chaque point « à vérifier » doit être relu sur la page officielle au moment de publier (liens en bas).*

## Fait le 8 décembre 2026

Décision de Pam : on fait l'app **pour avoir plus de familles**, et le plus simplement possible. Donc la voie A (rien ne se vend dans l'app), mais avec une porte d'entrée qui recrute : **un essai gratuit de 14 jours sans carte, ouvert dans l'app**. Pam écrit ensuite à la famille en dehors de l'app (email, WhatsApp) pour l'abonnement.

Construit dans le dépôt :

| Quoi | Où |
|---|---|
| Mode « app Android » : l'app démarre sur `/app?source=android` (ou est reconnue par le référent `android-app://school.lesmounas.app`) ; un cookie `mounas_android` le retient | `src/lib/android.ts`, `src/proxy.ts` |
| Dans l'app, toute page avec des prix (accueil du site, /abonnement, /demo, /abidjan, /mobile-money, blog…) renvoie vers `/app/rejoindre`. `/commencer` reste ouvert aux familles connectées (ajouter un enfant) | `src/proxy.ts` |
| Les boutons d'achat, prix, lien Stripe, portail « Gérer mon abonnement », menu du site et pied de page sont masqués dans l'app (`.buy-only`), remplacés par « Essai gratuit » (`.android-only`). Rien ne change dans un navigateur | `globals.css`, `SiteHeader`, `LoginForm`, `ActivityFlow`, `DemoBanner`, `compte`, `progres` |
| `/app/rejoindre` : essai gratuit 14 jours (prénom, email, âge, WhatsApp facultatif) qui ouvre l'app tout de suite, ou « J'ai déjà un compte ». Une ligne « Accès offerts » (Offre : « Essai app Android ») et un email à Pam | `src/app/app/rejoindre`, `src/app/android-actions.ts`, `src/lib/mobile-money.ts` |
| Suppression de compte : dans Mon compte, et sur `/supprimer-mon-compte` (sans être connecté). Envoie la demande à Pam, qui supprime sous 30 jours | `DeleteAccount.tsx`, `android-actions.ts` |
| Politique de confidentialité : `/confidentialite` (**à relire par Pam**) | `src/app/(marketing)/confidentialite` |
| Configuration Bubblewrap prête : `android/twa-manifest.json` (hôte **www**.lesmounas.school, car lesmounas.school redirige vers www) | `android/` |

**Attention, prénom de l'enfant** : depuis « Plusieurs enfants », le prénom (ou surnom) de chaque enfant est enregistré dans Airtable (table Enfants). Dans « Sécurité des données », déclarer aussi « Nom » (prénom de l'enfant, fonctionnement de l'app), contrairement à ce que dit la partie 5 plus bas.

**Relance automatique** : chaque jour à 14 h UTC (`vercel.json`, `/api/cron/fin-essais`), les familles dont l'essai de l'app finit dans 3 jours reçoivent un email « comment continuer » : carte (lien buy.stripe.com) ou Mobile Money (WhatsApp vers Pam). Les liens ne pointent jamais vers lesmounas.school, qui rouvrirait l'app (sans prix). Pam reçoit la liste. **À régler dans Vercel : la variable `CRON_SECRET`** (n'importe quelle longue phrase secrète), sinon la tâche ne fait rien. À noter : le lien Stripe donne lui-même 14 jours gratuits, donc une famille qui passe par la carte a en tout 28 jours avant le premier prélèvement.

**Ce qu'il reste à Pam** (rien d'autre ne bloque) : partie 7, points 1, 3, 4, 5, 6. **Ce qu'il me reste** : générer le `.aab` (partie 8, point 4) une fois le compte Play créé.

## En bref

- **La méthode** : une « Trusted Web Activity » (TWA). L'app Android ouvre lesmounas.school/app en plein écran, sans barre d'adresse. Pas de deuxième app à maintenir : tout ce qu'on change sur le site arrive dans l'app sans republier.
- **Fait dans ce dépôt** : le manifeste du site (icônes 192 et 512, icône « maskable ») et l'adresse `/.well-known/assetlinks.json`.
- **À décider par Pam avant d'aller plus loin** : le paiement (proposition plus bas), le public déclaré (enfants + parents), et le nom de paquet `school.lesmounas.app` (définitif une fois publié).
- **Bloquant aujourd'hui** : pas de compte développeur Google Play, pas de page « Politique de confidentialité » sur le site, pas de moyen de supprimer son compte, et les boutons d'abonnement Stripe ne peuvent pas rester tels quels dans l'app Android.

## 1. Ce qui est prêt sur le site

| Élément | État |
|---|---|
| `src/app/manifest.ts` : nom, `start_url` /app, `display` standalone, couleurs | déjà là |
| Icônes 192 × 192 et 512 × 512 (`public/icon-192.png`, `public/icon-512.png`) | ajoutées |
| Icône « maskable » 512 (`public/icon-maskable-512.png`), logo dans la zone sûre | ajoutée |
| `id`, `scope`, `categories` dans le manifeste | ajoutés |
| `/.well-known/assetlinks.json` (`src/app/.well-known/assetlinks.json/route.ts`) | ajoutée, liste vide tant que l'empreinte n'est pas renseignée |

L'empreinte se règle dans Vercel, sans toucher au code :

- `ANDROID_SHA256_FINGERPRINTS` : l'empreinte SHA-256 du certificat de signature (Play Console → Tester et publier → Intégrité de l'app → Signature d'app). Plusieurs empreintes : séparées par des virgules.
- `ANDROID_PACKAGE_NAME` : seulement si on ne garde pas `school.lesmounas.app`.

**Remarque sur l'icône** : le logo MOUNAS est un mot large ; dans un rond d'icône Android il devient petit. Une icône carrée dédiée (un seul symbole, ou un « M ») serait plus lisible. À voir avec Pam, ce n'est pas bloquant.

## 2. Les règles Google Play qui nous concernent

| Sujet | Règle | Conséquence pour nous |
|---|---|---|
| Niveau d'API cible | Depuis le 31 août 2026, une nouvelle app doit cibler Android 16 (API 36). | Vérifier au moment du build que Bubblewrap produit bien `targetSdkVersion 36`. Pas encore vérifié. |
| Compte développeur | 25 $ US, une seule fois. Pièce d'identité officielle, vérification d'un appareil Android avec l'app Play Console. Environ 3 jours ouvrés. | Pam seule peut le faire. |
| Compte personnel | Test fermé obligatoire avant la production : au moins 12 testeurs inscrits pendant 14 jours d'affilée. | Compter au moins 3 semaines entre la création du compte et la mise en ligne. Un compte « organisation » n'a pas cette obligation mais demande un numéro D-U-N-S. |
| Paiement | Pas de bouton, de lien ni de phrase qui pousse à acheter un abonnement numérique en dehors de Google Play. Exception : une app peut être « consommation seule » (on se connecte pour utiliser ce qu'on a payé ailleurs), à condition que rien ne s'achète dans l'app. | Voir la proposition, partie 3. |
| Familles | Si des enfants font partie du public : public déclaré, politique de confidentialité exacte, pas d'identifiant publicitaire, pas de publicité ciblée, contenu adapté. | L'app a un mode enfant : il faut déclarer les enfants dans le public. Pas de pub dans l'app, donc peu de contraintes de ce côté. |
| Familles et sites emballés | La règle dit qu'une app ne doit pas « seulement emballer un site dans une WebView ». | Une TWA n'est pas une WebView (c'est Chrome en plein écran), mais c'est le point le plus risqué à l'examen. À vérifier, et à couvrir en montrant que l'app est une vraie app (mode enfant, jeux, hors du site vitrine). |
| Suppression de compte | Une app avec des comptes doit permettre de demander la suppression du compte, dans l'app et par une adresse web. | À construire : aujourd'hui « Mon compte » ne le propose pas. |
| Confidentialité | Politique de confidentialité obligatoire, sur une adresse publique. | À écrire et publier : le site n'en a pas. |

## 3. Paiement : proposition (rien n'est construit)

**Direction convenue** : les familles abonnées se connectent ; les nouvelles familles s'abonnent sur le site.

**Proposition : une app Android « consommation seule », dans tous les pays.**

Dans l'app Android (et seulement là) :

- le mot du jour gratuit et la démo restent ouverts ;
- « J'ai déjà un compte : me connecter » (code par email, comme aujourd'hui) ;
- **aucun** bouton « Essai gratuit », aucun prix, aucun lien vers Stripe, `/abonnement`, `/commencer` ou la page Mobile Money ;
- sur une partie réservée (dictée, calcul, échecs, missions, progrès), un message neutre : « Cette partie est réservée aux familles abonnées. Connecte-toi avec ton compte. » Sans dire où s'abonner.

Les familles découvrent l'abonnement en dehors de l'app : site, WhatsApp, email, réseaux. C'est permis.

Ce que cela demande : reconnaître que le site est ouvert depuis l'app Android (adresse de départ `/app?source=android` retenue dans un cookie), puis masquer les boutons d'achat dans une quinzaine de fichiers (dont `ActivityFlow`, `HomeGreeting`, `DemoBanner`, `compte`, `abonnement`). Le site dans un navigateur ne change pas.

**Pourquoi pas les autres voies**

| Voie | Pour | Contre |
|---|---|---|
| A. Consommation seule (proposée) | Aucune commission Google, aucun programme à rejoindre, mêmes règles partout. | Une famille qui découvre l'app sur Play ne peut pas s'abonner dedans : il faut qu'elle trouve le site. |
| B. Facturation Google Play dans l'app | S'abonner en deux taps, meilleur taux de conversion. | Commission Google (10 à 15 % selon les cas, à vérifier), un deuxième système d'abonnement à faire vivre à côté de Stripe, plus de travail. |
| C. Liens externes autorisés aux États-Unis | Garde Stripe. | Seulement pour les utilisateurs américains, avec inscription à un programme, frais et déclarations. Le public des Mounas est surtout au Canada, en France et en Afrique de l'Ouest. |

On peut commencer par A et ajouter B plus tard si Play devient une vraie source de nouvelles familles.

## 4. Fiche Play Store (français)

**Nom de l'app** (30 caractères max) : `Les Mounas : apprendre à lire`

**Description courte** (80 max) : `Un mot par jour, 10 minutes : lire, écrire et compter avec la culture afro.`

**Description complète**

> Les Mounas, c'est dix minutes par jour pour apprendre à lire en français, avec son enfant, en gardant la culture afro au cœur de chaque mot.
>
> UN MOT PAR JOUR
> Chaque jour, un nouveau mot : ALLOCO, BALAFON, ARAIGNÉE, SOLEIL… L'enfant le découvre, compte ses syllabes en tapant dans les mains, lit ses sons un par un, l'écrit avec le doigt, invente sa phrase et récite sa comptine.
>
> DES SONS, PAS DES LETTRES
> On dit « mmm », pas « èm ». L'enfant fait glisser son doigt sous le mot : chaque son s'allume et se fait entendre. C'est la méthode syllabique, celle qui apprend vraiment à lire.
>
> IL ÉCRIT À L'ÉCRAN
> En minuscules cursives comme à l'école, en CAPITALES ou sur une feuille blanche. D'abord sur les pointillés, puis de mémoire.
>
> DES JEUX QUI CHANGENT CHAQUE JOUR
> La pêche aux sons, Trouve l'image, Trouve le mot, Nourris le Mounas.
>
> ET AUSSI
> • La dictée, sur un vrai cahier à lignes
> • Le calcul, pas à pas : additions, soustractions, tables
> • Les missions : petits problèmes à résoudre ensemble
> • Les échecs de Mounaville : la Gazelle, l'Éléphant, le Rhinocéros, et des équipes en kente, bogolan, kuba, ndop et kanga
> • Les progrès de l'enfant, jour après jour
>
> UN MODE ENFANT
> Des pictos et une voix à la place des consignes écrites : l'enfant enchaîne ses mots tout seul, le parent garde la main.
>
> SANS PUBLICITÉ
> Aucune publicité, aucun achat dans l'app.
>
> Pour les enfants de 3 à 8 ans et leurs parents. En français.
>
> Les familles déjà abonnées se connectent avec leur adresse email.

*À relire par Pam : le ton, les mots cités, et la dernière ligne (elle doit rester une simple information, sans inviter à s'abonner ailleurs).*

**Catégorie** : Éducation. **Tags** à choisir dans la console : éducation, lecture.

**Captures d'écran** (téléphone, portrait, 1080 × 1920, 4 à 8 ; ajouter 2 captures tablette 10 pouces)

1. Le mot mystère : les cartes retournées
2. On lit les sons : le doigt qui glisse sous le mot
3. On écrit le mot : la cursive en pointillés
4. La pêche aux sons
5. Ma phrase et ma comptine
6. Le calcul
7. Les échecs de Mounaville (plateau et tissus)
8. Nos progrès / Mounaville

**Aussi demandés** : icône 512 × 512 (prête : `public/icon-512.png`), image de présentation 1024 × 500 (à créer), adresse email de contact, adresse de la politique de confidentialité.

## 5. Confidentialité et « Sécurité des données »

Ce que l'app enregistre aujourd'hui, d'après le code :

| Donnée | Où | Pourquoi | Partagée |
|---|---|---|---|
| Email du parent | Airtable (Familles), Stripe, Resend (envoi du code de connexion) | Compte, connexion, abonnement | Non vendue. Sous-traitants : Stripe, Resend, Airtable, Vercel |
| Progrès (mots faits, lus seul, missions, niveau de calcul, jours actifs) | Airtable, rattachés à l'email du parent ; et sur l'appareil | Suivre l'enfant d'un appareil à l'autre | Non |
| Phrase inventée par l'enfant, dessins, écriture | Sur l'appareil seulement | Fonctionnement de l'app | Non |
| Paiement | Stripe uniquement (l'app ne voit pas la carte) | Abonnement, hors de l'app Android | Stripe |
| Mesure d'audience | Vercel Analytics, sans cookie publicitaire | Savoir quelles pages servent | Vercel |
| Démo et questionnaire | Airtable : âge choisi, appareil, pays, provenance ; ni email ni adresse IP | Statistiques | Non |

Réponses à donner dans la console (à confirmer par Pam) :

- L'app collecte-t-elle des données ? **Oui** : adresse email (gestion du compte), activité dans l'app (fonctionnement, statistiques).
- Données chiffrées en transit : **oui** (HTTPS). Suppression possible sur demande : **oui, une fois la suppression de compte en place**.
- Pas de prénom d'enfant, pas de photo, pas de micro, pas de localisation précise, pas de contacts, pas d'identifiant publicitaire, pas de publicité.

**Politique de confidentialité** : à rédiger à partir de ce tableau et à publier (par exemple `lesmounas.school/confidentialite`). C'est un texte qui engage Pam : je peux en préparer le brouillon, elle le valide.

## 6. Classification du contenu et public

- Questionnaire IARC : pas de violence, pas de contenu sexuel, pas de langage grossier, pas de jeux d'argent, pas d'échanges entre utilisateurs, pas de partage de position. Résultat attendu : « Tout public » (PEGI 3).
- Public cible : **5 ans et moins, 6 à 8 ans, et adultes (parents)**. Le mode enfant existe : on ne peut pas déclarer « adultes seulement ».
- Publicité : **non**.
- Programme « Approuvé par les enseignants » : Google l'attribue lui-même après examen, rien à demander.

## 7. Ce que Pam doit faire elle-même

1. Créer le compte développeur sur play.google.com/console : choisir personnel ou organisation, payer 25 $ US, vérifier son identité et un appareil Android.
2. Confirmer : le nom de paquet `school.lesmounas.app`, la proposition de paiement (partie 3), le public déclaré.
3. Créer l'app dans la console (langue par défaut : français), puis me donner l'empreinte SHA-256 de la « clé de signature d'app » pour la mettre dans Vercel.
4. Relire la fiche (partie 4) et valider la politique de confidentialité.
5. Recruter 12 testeurs avec une adresse Google (familles fondatrices, proches) pour le test fermé de 14 jours, si le compte est personnel.
6. Téléverser le fichier `.aab` que je prépare, remplir les questionnaires avec les réponses des parties 5 et 6, envoyer en examen.

## 8. Ce qu'il me reste à faire, dans l'ordre

1. ~~Masquer les boutons d'achat dans l'app Android~~ (fait le 8 décembre).
2. ~~Suppression de compte~~ (fait).
3. ~~Page de politique de confidentialité~~ (faite, à valider par Pam).
4. Générer le paquet avec Bubblewrap : dans `android/`, `bubblewrap update` (fabrique le projet depuis `twa-manifest.json`), puis `bubblewrap build`. La première fois, Bubblewrap crée la clé d'envoi `mounas-upload.keystore` : **la garder hors du dépôt, avec son mot de passe, en lieu sûr** (sans elle, plus de mise à jour). Vérifier l'API cible 36, et tester sur un appareil que l'app s'ouvre sans barre d'adresse.
5. Changer « Rien à télécharger » sur le site : **seulement quand l'app est en ligne**.

## Sources

- [Understanding Google Play's Payments policy](https://support.google.com/googleplay/android-developer/answer/10281818?hl=en)
- [Payments policy](https://support.google.com/googleplay/android-developer/answer/9858738?hl=en)
- [Google Play policies for developers serving users in the US](https://support.google.com/googleplay/android-developer/answer/15582165?hl=en)
- [Google Play Families Policies](https://support.google.com/googleplay/android-developer/answer/9893335?hl=en)
- [Data practices in Families apps](https://support.google.com/googleplay/android-developer/answer/11043825?hl=en)
- [Manage target audience and app content settings](https://support.google.com/googleplay/android-developer/answer/9867159?hl=en)
- [Play Console account registration](https://support.google.com/googleplay/android-developer/answer/6112435?hl=en)
- [App testing requirements for new personal developer accounts](https://support.google.com/googleplay/android-developer/answer/14151465?hl=en)
- [Trusted Web Activities quick start](https://developer.chrome.com/docs/android/trusted-web-activity/quick-start)
- Niveau d'API cible : date et niveau lus dans des articles tiers ([median.co](https://median.co/blog/google-plays-target-api-level-requirement-for-android-apps), [primetestlab.com](https://primetestlab.com/blog/google-play-target-api-level-2026)), pas sur la page officielle de Google.
