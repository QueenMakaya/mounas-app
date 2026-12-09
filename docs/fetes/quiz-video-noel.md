# Vidéo · « Le grand quiz des fêtes de Mounaville »

Un quiz à regarder **sur la télé, en famille**, pendant les fêtes. Les familles se mettent en équipes (de 2 à 4 équipes, les 4 tissus de Mounaville : **Bogolan, Kuba, Ndop, Kanga**). Amara pose les questions avec la voix de Pam, laisse 10 secondes pour répondre, puis donne la réponse et une petite info.

- **Format** : 16:9, 1920×1080, environ 17 minutes, en français
- **Pour qui** : toute la famille. Les questions sont faites pour que les petits (3 à 6 ans) répondent en montrant une couleur avec le doigt, et que les grands aient aussi de quoi réfléchir.
- **5 manches, 28 questions** : Noël ici et là-bas · Kwanzaa (avec une explication de la fête et du kinara avant les questions) · Les sons de Mounaville · L'Afrique et la diaspora · Le tour des pays (8 questions plus difficiles, une par pays, à 2 points)
- **Lien avec le carnet** : [activites-noel-en-famille.md](activites-noel-en-famille.md)

## Comment ça se présente à l'écran

- Chaque question a **3 réponses**, toujours avec la même couleur et la même forme, pour que les enfants qui ne lisent pas encore puissent répondre en montrant l'écran : **A = rond rouge**, **B = carré vert**, **C = triangle jaune**. Chaque réponse a aussi un dessin.
- Après la question : un **minuteur de 10 secondes** (un tambour qui accélère), puis la bonne réponse s'allume et les autres deviennent grises.
- Les points : chaque équipe qui trouve marque 1 point. Une **feuille de points** à imprimer (4 colonnes, 28 lignes) peut être donnée en lien dans la description.
- Musique : groove Mounas doux sous la voix, plus fort pendant les minuteurs.

## Les visuels (prêts)

- Écrans de la vidéo : `tools/video-educative/script_quiz.py` (aperçu sans voix : `DRY=1 python3 script_quiz.py frames`). La vidéo se monte dès que l'enregistrement de Pam est là : `SR=48000 VOICE_WAV=… VOICE_ORDER=voix-pam-quiz-order.json python3 script_quiz.py video`.
- Dans `public/promo/fetes/` : `miniature-quiz.jpg`, `story-quiz.jpg`, `story-quiz-ce-soir.jpg` (24 déc. et 1er janv.), `feuille-de-points.pdf`.
- **Vidéo montée avec la voix de Pam** (enregistrement du 9 décembre) : `public/promo/fetes/quiz.mp4`, 17 min 22. Repères des répliques : `tools/video-educative/voix-pam-quiz-order.json` (premières prises et consigne de la manche 5 retirées).
- **Reel 9:16** : `public/promo/fetes/reel-quiz.mp4`, 1 min 11 (questions 2, 7 et 12, minuteur de 3 s), monté avec `reel_quiz.py`.

## Le déroulé

| Temps | Partie |
|---|---|
| 0:00 – 1:00 | Ouverture : Amara, les équipes, les règles |
| 1:00 – 3:45 | Manche 1 · Noël ici et là-bas |
| 3:45 – 7:30 | Manche 2 · Kwanzaa (1 min d'explication : la fête, le kinara, les couleurs, puis 5 questions) |
| 7:30 – 10:15 | Manche 3 · Les sons de Mounaville |
| 10:15 – 13:00 | Manche 4 · L'Afrique et la diaspora |
| 13:00 – 16:15 | Manche 5 · Le tour des pays (la manche des grands, 2 points par réponse) |
| 16:15 – 17:00 | Danse de la victoire et fin |

## Répliques à enregistrer (voix de Pam)

Comme pour les autres vidéos : une réplique par prise, avec un petit silence avant et après. Les réponses et les infos sont enregistrées à part, pour pouvoir placer le minuteur entre les deux.

### Ouverture

1. Coucou la famille ! C'est Amara, et bienvenue au grand quiz des fêtes de Mounaville !
2. Aujourd'hui, toute la maison joue : les petits, les grands, les tontons, les tatas, et même les mamies et les papis !
3. Faites des équipes. Il y a l'équipe Bogolan, l'équipe Kuba, l'équipe Ndop et l'équipe Kanga. Choisissez votre tissu !
4. Les règles sont simples. Je pose une question, et je montre trois réponses : le rond rouge, le carré vert et le triangle jaune.
5. Vous avez dix secondes pour discuter avec votre équipe. Les petits, vous pouvez montrer la bonne couleur avec votre doigt !
6. Chaque bonne réponse, c'est un point. Prêts ? C'est parti !

### Manche 1 · Noël ici et là-bas

7. Première manche : Noël ici et là-bas !
8. **Question 1.** En Côte d'Ivoire, à Noël, il fait comment ? Rond rouge : très froid, avec de la neige. Carré vert : chaud et plein de soleil. Triangle jaune : il pleut des bonbons.
9. **Réponse.** Carré vert ! À Noël, en Côte d'Ivoire, il fait chaud. Le Père Noël doit avoir bien chaud dans son gros manteau !
10. **Question 2.** Comment beaucoup d'enfants en Afrique de l'Ouest appellent-ils le Père Noël ? Rond rouge : Papa Noël. Carré vert : Tonton Neige. Triangle jaune : Monsieur Cadeau.
11. **Réponse.** Rond rouge, Papa Noël ! Et toi, comment tu l'appelles ?
12. **Question 3.** Dans les pays où il fait chaud, il n'y a pas toujours de sapin. Quel arbre décore-t-on parfois à la place ? Rond rouge : un cactus. Carré vert : un palmier. Triangle jaune : une carotte géante.
13. **Réponse.** Carré vert, un palmier ! Avec des guirlandes et des lumières, il est magnifique.
14. **Question 4.** Aux Antilles, en Martinique et en Guadeloupe, avant Noël, les familles se retrouvent pour… Rond rouge : chanter ensemble des chants de Noël en créole. Carré vert : faire un bonhomme de neige. Triangle jaune : dormir tout le mois.
15. **Réponse.** Rond rouge ! Ça s'appelle les chanté Nwel : on chante, on danse et on mange ensemble.
16. **Question 5.** À Noël, dans beaucoup de familles africaines, on aime porter… Rond rouge : un pyjama. Carré vert : un maillot de bain. Triangle jaune : de beaux habits neufs, souvent en pagne.
17. **Réponse.** Triangle jaune ! Des habits neufs, en wax ou en pagne, pour être beaux pour la fête.

### Manche 2 · Kwanzaa

18. Deuxième manche : Kwanzaa ! Mais d'abord, je vous explique.
19. Kwanzaa, c'est une fête de famille. Elle a été inventée en 1966, aux États-Unis, par un professeur qui s'appelle Maulana Karenga, pour que les familles noires américaines célèbrent leurs racines africaines.
20. Le mot Kwanzaa vient du swahili, une langue d'Afrique de l'Est. Il veut dire « les premiers fruits », les premiers fruits de la récolte, qu'on fête ensemble.
21. Kwanzaa dure du 26 décembre au 1er janvier. Chaque jour, on parle d'une valeur importante : être ensemble, s'aider, partager, avoir un rêve, inventer, croire en soi.
22. Et chaque soir, on allume une bougie sur le kinara. Le kinara, c'est le chandelier de Kwanzaa, avec sept bougies : une pour chaque jour.
23. Les couleurs aussi ont un sens : le noir pour le peuple, le rouge pour les luttes et le courage, et le vert pour l'espoir et l'Afrique.
24. Beaucoup de familles fêtent Noël et Kwanzaa. Aujourd'hui, on la découvre ensemble. Prêts pour les questions ?
25. **Question 6.** Pendant Kwanzaa, on allume les bougies du kinara. Combien y a-t-il de bougies ? Rond rouge : trois. Carré vert : sept. Triangle jaune : cent.
26. **Réponse.** Carré vert, sept bougies ! Une pour chaque jour de Kwanzaa.
27. **Question 7.** De quelles couleurs sont les bougies du kinara ? Rond rouge : rouge, noir et vert. Carré vert : rose, bleu et blanc. Triangle jaune : toutes jaunes.
28. **Réponse.** Rond rouge ! Trois bougies rouges, une noire au milieu, et trois vertes.
29. **Question 8.** Combien de jours dure Kwanzaa ? Rond rouge : un jour. Carré vert : un mois. Triangle jaune : sept jours.
30. **Réponse.** Triangle jaune, sept jours ! Comme les sept bougies.
31. **Question 9.** Le premier jour de Kwanzaa, c'est Umoja. Umoja, ça veut dire… Rond rouge : l'unité, être tous ensemble. Carré vert : le gâteau. Triangle jaune : la sieste.
32. **Réponse.** Rond rouge ! Umoja, c'est l'unité. Allez, tout le monde se prend la main !
33. **Question 10.** Les mots de Kwanzaa, comme Umoja et kinara, viennent d'une langue parlée en Afrique de l'Est. Laquelle ? Rond rouge : le japonais. Carré vert : le swahili. Triangle jaune : l'anglais.
34. **Réponse.** Carré vert, le swahili ! On le parle en Tanzanie, au Kenya et dans plusieurs pays d'Afrique de l'Est.

### Manche 3 · Les sons de Mounaville

35. Troisième manche : les sons de Mounaville ! Préparez vos mains, on va taper les syllabes.
36. **Question 11.** Tapez dans vos mains : ca-deau. Combien de syllabes ? Rond rouge : une. Carré vert : deux. Triangle jaune : trois.
37. **Réponse.** Carré vert, deux ! Ca… deau.
38. **Question 12.** Et maintenant : é-toi-le. Combien de syllabes ? Rond rouge : deux. Carré vert : cinq. Triangle jaune : trois.
39. **Réponse.** Triangle jaune, trois ! É… toi… le.
40. **Question 13.** Sapin. Par quel son commence le mot sapin ? Rond rouge : sss, comme un serpent. Carré vert : mmm, comme quand c'est bon. Triangle jaune : p, comme une bulle qui éclate.
41. **Réponse.** Rond rouge ! Sss… sapin. C'est la lettre S.
42. **Question 14.** Quel mot rime avec Noël ? Rond rouge : gâteau. Carré vert : lion. Triangle jaune : ciel.
43. **Réponse.** Triangle jaune ! Noël, ciel. Ça finit pareil.
44. **Question 15, la question des grands !** Combien de syllabes dans : bonne année ? Rond rouge : deux. Carré vert : quatre. Triangle jaune : six.
45. **Réponse.** Carré vert, quatre ! Bon… ne… an… née. Et bonne année à toute la famille !

### Manche 4 · L'Afrique et la diaspora

46. Quatrième manche : l'Afrique et la diaspora ! Ouvrez grand les oreilles.
47. **Question 16.** Quel arbre géant d'Afrique peut vivre plus de mille ans ? Rond rouge : le baobab. Carré vert : le sapin. Triangle jaune : le pommier.
48. **Réponse.** Rond rouge, le baobab ! Son tronc est si gros qu'il faut parfois toute une famille pour en faire le tour.
49. **Question 17.** Le kente, ce tissu aux bandes de toutes les couleurs, vient de quel pays ? Rond rouge : le Canada. Carré vert : le Ghana. Triangle jaune : la Norvège.
50. **Réponse.** Carré vert, le Ghana ! Le kente est tissé à la main, bande par bande.
51. **Question 18.** Comment s'appelle cet instrument à cordes d'Afrique de l'Ouest, fait avec une grande calebasse ? Rond rouge : le piano. Carré vert : la trompette. Triangle jaune : la kora.
52. **Réponse.** Triangle jaune, la kora ! Elle a vingt et une cordes, et un son très doux.
53. **Question 19.** Quel est le plus long fleuve d'Afrique ? Rond rouge : le Nil. Carré vert : la Seine. Triangle jaune : le fleuve Chocolat.
54. **Réponse.** Rond rouge, le Nil ! Il traverse plusieurs pays, jusqu'en Égypte.
55. **Question 20.** Le bogolan, comme l'équipe Bogolan, c'est un tissu du Mali décoré avec… Rond rouge : de la terre mouillée, de la boue. Carré vert : du chocolat. Triangle jaune : de la neige.
56. **Réponse.** Rond rouge ! Le bogolan est décoré avec de la boue, et ses dessins racontent des histoires.

### Manche 5 · Le tour des pays (la manche des grands)

À l'écran : une carte d'Afrique et des Antilles, le pays de la question s'allume. Dans cette manche, **chaque bonne réponse vaut 2 points** ; les capitaines peuvent aider les petits.

57. Cinquième manche : le tour des pays ! Attention, c'est la manche des grands : chaque bonne réponse rapporte deux points. On voyage !
58. **Question 21 · Sénégal.** Quel est le plat le plus célèbre du Sénégal, du riz cuit avec du poisson et des légumes ? Rond rouge : le thiéboudienne. Carré vert : le ndolé. Triangle jaune : le foutou.
59. **Réponse.** Rond rouge, le thiéboudienne ! En wolof, ça veut dire « riz au poisson ». Il est même inscrit au patrimoine de l'UNESCO.
60. **Question 22 · Côte d'Ivoire.** Avec quoi fait-on l'attiéké, la graine qu'on mange avec le poisson braisé ? Rond rouge : le riz. Carré vert : le maïs. Triangle jaune : le manioc.
61. **Réponse.** Triangle jaune, le manioc ! On le râpe, on le fait fermenter, puis on le cuit à la vapeur.
62. **Question 23 · Cameroun.** Le ndolé, un plat avec des feuilles un peu amères, des arachides et de la viande ou des crevettes, vient de quel pays ? Rond rouge : le Cameroun. Carré vert : Haïti. Triangle jaune : le Maroc.
63. **Réponse.** Rond rouge, le Cameroun ! C'est un des plats préférés des grandes fêtes camerounaises.
64. **Question 24 · Haïti.** En Haïti, le 1er janvier, toutes les familles mangent une soupe spéciale pour fêter l'indépendance du pays. Comment s'appelle-t-elle ? Rond rouge : la soupe à l'oignon. Carré vert : la soupe joumou. Triangle jaune : la soupe de Noël.
65. **Réponse.** Carré vert, la soupe joumou ! Une soupe au giraumon, une sorte de potiron. Le 1er janvier 1804, Haïti est devenu le premier pays libre fondé par d'anciens esclaves, et on fête ça avec cette soupe.
66. **Question 25 · Éthiopie.** En Éthiopie, Noël s'appelle Genna. Quel jour le fête-t-on ? Rond rouge : le 25 décembre. Carré vert : le 1er janvier. Triangle jaune : le 7 janvier.
67. **Réponse.** Triangle jaune, le 7 janvier ! L'Éthiopie suit un autre calendrier, alors Noël arrive un peu plus tard.
68. **Question 26 · Les deux Congo.** Quelle musique de Kinshasa et de Brazzaville a été inscrite au patrimoine mondial de l'UNESCO en 2021 ? Rond rouge : la samba. Carré vert : la rumba congolaise. Triangle jaune : le rock.
69. **Réponse.** Carré vert, la rumba congolaise ! Une musique qui fait danser toute l'Afrique… et toutes les fêtes de famille !
70. **Question 27 · Mali.** La grande mosquée de Djenné, au Mali, est le plus grand bâtiment du monde construit en… Rond rouge : terre crue. Carré vert : verre. Triangle jaune : glace.
71. **Réponse.** Rond rouge, en terre crue, le banco ! Chaque année, tous les habitants de la ville se retrouvent pour la recouvrir d'une nouvelle couche de terre : c'est une grande fête.
72. **Question 28 · Burkina Faso.** Le FESPACO, le plus grand festival de cinéma africain, a lieu dans quelle ville ? Rond rouge : Dakar. Carré vert : Ouagadougou. Triangle jaune : Paris.
73. **Réponse.** Carré vert, Ouagadougou, la capitale du Burkina Faso ! Les films de toute l'Afrique s'y retrouvent.

### Fin

74. Et voilà, c'est fini ! Comptez vos points… Quelle équipe a gagné ?
75. Bravo à l'équipe gagnante ! Et bravo à tout le monde, parce qu'à Mounaville, quand on joue ensemble, toute la famille gagne.
76. Maintenant, tout le monde debout pour la danse de la victoire ! Les mains en l'air, on tourne, et on danse !
77. Joyeuses fêtes, la famille ! Et à très vite à Mounaville !

## Version courte pour les réseaux (Reel / TikTok / Short, 9:16, 1 min 11)

Reprendre trois questions de la vidéo, avec les mêmes répliques et un minuteur de 3 secondes :

1. Question 2 (Papa Noël) → réplique 10, minuteur, réplique 11
2. Question 7 (couleurs du kinara) → répliques 27 et 28
3. Question 12 (é-toi-le) → répliques 38 et 39

Carte de fin : « Le grand quiz des fêtes · 28 questions à jouer en famille sur YouTube ». Pas besoin de nouvelles prises : tout est dans la liste ci-dessus.

## À vérifier avant de publier

- Les dessins des réponses montrent des familles noires et métissées, et des décors d'Afrique et de la diaspora, comme les autres vidéos Mounas.
- Kwanzaa est présentée comme une découverte (une fête née aux États-Unis en 1966 pour les familles de la diaspora), pas comme une fête que tout le monde doit faire.
- Manche 5 : les réponses viennent de faits établis (thiéboudienne et rumba congolaise inscrits à l'UNESCO, soupe joumou du 1er janvier, Genna le 7 janvier, mosquée de Djenné en banco, FESPACO à Ouagadougou). Faire relire par une personne de chaque pays si possible, pour le ton et la prononciation (thiéboudienne, joumou, Genna).
- La question 4 (chanté Nwel) et la question 3 (palmier) disent « avant Noël » et « parfois » : garder ces mots, ce ne sont pas des traditions de toutes les familles.
