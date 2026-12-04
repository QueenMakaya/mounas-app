# Plusieurs enfants par famille

*Construit le 1er décembre 2026, d'après la décision de Pam du 19 novembre : UN prix par famille, jusqu'à 4 enfants, sans supplément par enfant.*

## Ce que voit la famille

- **« Qui joue ? »** : à l'ouverture de l'app, un gros bouton par enfant (un animal sur sa couleur, le prénom). L'enfant touche le sien. Avec un seul enfant, l'écran n'apparaît jamais.
- **Sur l'accueil** : une pastille « 🦁 Awa · changer » pour passer la tablette à un frère ou une sœur.
- **Chaque enfant a les siens** : mots appris, jours et série, mots à revoir, calcul (niveau et records), missions, chapitres des échecs, dictée, phrases inventées, programme du questionnaire, nombre de mots par jour.
- **Ajouter un enfant** : Mon compte → « 🔒 Ajouter ou modifier un enfant » → « touche le nombre sept » → « + Ajouter un enfant » → le questionnaire court (/commencer) pour cet enfant → son premier mot. On peut aussi changer un prénom ou un animal. Maximum : 4.
- **Les familles d'avant ne perdent rien** : leurs progrès deviennent ceux du premier enfant, sur l'appareil comme dans le compte. Rien à faire, et le faire deux fois ne change rien.

Pas encore possible : **retirer un enfant** (pour ne jamais effacer des progrès par erreur). À ajouter si une famille le demande.

## Comment c'est rangé

- **Sur l'appareil** : les clés habituelles (`mounas_learned`, `mounas_calcul`…) contiennent toujours l'enfant qui joue. Changer d'enfant range ces clés sous `mounas_kid:<id>:…` et ressort celles de l'autre (`src/lib/children.ts`). Le reste de l'app n'a pas changé.
- **Dans le compte** : le premier enfant reste dans la ligne « Familles », comme avant. La liste des enfants (prénom, animal) est gardée dans le champ « Progression » de cette ligne. Chaque autre enfant a sa ligne dans une nouvelle table « Enfants » (`src/lib/family-progress.ts`).
- **Journal** : quand la famille a plusieurs enfants, « Quoi » devient « LUNE · Koffi ».

## Airtable : ce qui a été ajouté

Le 1er décembre 2026, avec l'accord de Pam : une **nouvelle table « Enfants »** (`tbltILkTYp5LtGt2o`) dans la base *LES MOUNAS — App*. Pourquoi : voir les progrès de chaque enfant, et garder ceux du 2e, 3e et 4e enfant d'un appareil à l'autre. Le lien « Famille » a fait apparaître, automatiquement, une colonne de lien retour dans « Familles » (les enfants de la famille). Rien d'autre n'a changé dans la base.

| Champ | Type | Sert à |
|---|---|---|
| Enfant | Texte (champ principal) | « Koffi · parent@email » |
| Prénom | Texte | |
| Famille | Lien vers « Familles » | Retrouver les enfants d'une famille |
| Email | Email | L'email du parent |
| ID enfant | Texte | Identifiant interne (`c1` = le premier enfant) |
| Animal | Texte | Son animal |
| Dernière visite | Date et heure | |
| Jours actifs | Nombre | |
| Série | Nombre | |
| Mots appris | Nombre | |
| Lus seul | Nombre | |
| Missions réussies | Nombre | |
| Derniers mots | Texte long | |
| Niveau calcul | Texte | |
| Calculs faits | Nombre | |
| Calcul · derniers jours | Texte long | |
| Progression | Texte long | Sauvegarde lue par l'app. Ne pas modifier. |

Ne pas renommer ces champs : l'app écrit exactement ces noms. Aucune colonne nouvelle dans « Journal ».

**Si la table manque ou qu'un champ est renommé**, l'app marche quand même : le premier enfant se synchronise comme aujourd'hui, la liste des enfants suit le compte, et les progrès des autres enfants restent sur l'appareil où ils jouent.

À noter pour les rapports : dans « Familles », les colonnes « Mots appris », « Série »… restent celles du **premier enfant**. Avec plusieurs enfants, le détail de chacun (le premier aussi) se lit dans « Enfants ».

## Vérifié

Dans un vrai navigateur (largeur téléphone), avec un faux Airtable local à la place de la base :

- une famille d'avant ouvre l'app : pas de « Qui joue ? », prénom et progrès intacts, le compte reçoit ses progrès ;
- ajout d'un 2e enfant depuis Mon compte (verrou parent, questionnaire) : il commence à zéro, les progrès du premier sont rangés intacts ;
- le 2e enfant fait un mot : sa ligne « Enfants », le Journal « LUNE · Koffi », la ligne « Familles » inchangée ;
- réouverture : « Qui joue ? » avec deux boutons ; passage de l'un à l'autre, chacun retrouve seulement les siens ; un autre onglet ouvert se recharge sur le bon enfant ;
- un deuxième appareil vide : apprend les deux enfants, et reçoit les progrès de chacun ;
- visiteur sans compte en mode enfant ; deux enfants en mode enfant ;
- côté serveur : un ancien appareil (sans notion d'enfant) continue de marcher, un 5e enfant est refusé, deux envois identiques ne créent pas de doublon, une autre famille ne lit rien, et tout marche sans la table « Enfants ».

## Pas vérifié

- **Avec le vrai Airtable** (pas de clé ici) : la table « Enfants » existe, mais l'app n'y a encore rien écrit ; le format des champs n'a été testé que contre le faux. À regarder dès qu'une première famille ajoute un enfant.
- **« L'enfant fait un mot »** a été simulé en écrivant ce que l'app écrit à la fin d'un mot, parce que le serveur de test n'avait pas les mots. Le parcours du mot lui-même n'a pas changé.
- **La démo** : le code de la démo n'est pas touché et « Mon compte » en démo ne propose pas d'ajouter un enfant, mais je n'ai pas lancé une démo dans le navigateur.
- **Sur un vrai téléphone ou une vraie tablette.**
- **Calcul, échecs, dictée par enfant** : rangés par la même mécanique que les mots (vérifiée sur les mots, le programme et les phrases), pas joués un par un dans le test.
