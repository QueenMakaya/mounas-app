/**
 * Pam's recordings of the 80 missions (« Partie 1.1 » and « Partie 1.2 », 8 déc. 2026),
 * in `public/voix/missions/`. Keyed by the exact Airtable text: « Énoncé enfant »,
 * and « Variante plus difficile » without its trailing answer « (8) » (see splitHarder).
 * A mission whose text changes in Airtable falls back to the browser's voice.
 */
export const MISSION_CLIPS: Record<string, string> = {
  // 1. Attiéké · mission chiffres
  'Un bol à moitié plein d\'attiéké, plus un autre bol à moitié plein, ça remplit un bol entier. Combien de moitiés faut-il pour remplir 2 bols ?': 'missions/01-enonce.mp3',
  'Et pour remplir 3 bols, combien de moitiés ?': 'missions/01-variante.mp3',
  // 2. Balafon · mission chiffres
  'Ton balafon a 5 verres. Tu en as tapé 3. Combien de verres n\'ont pas encore chanté ?': 'missions/02-enonce.mp3',
  'Tu ajoutes 2 verres. Combien de verres maintenant ?': 'missions/02-variante.mp3',
  // 3. Balafon · mission chiffres + rappel
  'Tu tapes 3 coups sur le balafon. Ton parent tape 5 coups. Combien de coups ton parent a-t-il tapés de plus que toi ?': 'missions/03-enonce.mp3',
  'Tu tapes 4 coups et ton parent 9 coups. Combien de plus ?': 'missions/03-variante.mp3',
  // 4. Bissap · mission chiffres
  'Tu as 3 verres de bissap. Tu en bois 1. Combien de verres restent ?': 'missions/04-enonce.mp3',
  'Il faut 2 verres par personne. Pour 3 personnes, combien de verres ?': 'missions/04-variante.mp3',
  // 5. Blanc · mission chiffres
  'Tu ranges 2 objets blancs, 3 objets gris et 1 objet noir. Combien d\'objets dans ta file ?': 'missions/05-enonce.mp3',
  'Combien d\'objets ne sont pas blancs ?': 'missions/05-variante.mp3',
  // 6. Bouche · mission famille
  'Ta phrase secrète fait le tour des 4 personnes de la famille. Puis elle refait un tour complet. Combien de fois a-t-elle été chuchotée ?': 'missions/06-enonce.mp3',
  'Ta phrase a 3 mots. Combien de mots pour 2 phrases ?': 'missions/06-variante.mp3',
  // 7. Bébé · mission chiffres
  'Le bébé a 1 an. Sa grande sœur a 4 ans de plus que lui. Quel âge a la grande sœur ?': 'missions/07-enonce.mp3',
  'Le cousin a 3 ans de plus que la grande sœur. Quel âge a-t-il ?': 'missions/07-variante.mp3',
  // 8. Calme · mission famille
  'Tu inspires sur 3 temps et tu souffles sur 3 temps. Combien de temps dure une respiration complète ?': 'missions/08-enonce.mp3',
  'Et pour 2 respirations complètes ?': 'missions/08-variante.mp3',
  // 9. Chanter · mission chiffres
  'Ton rythme : un coup fort, deux coups doux. Tu le fais 3 fois. Combien de coups doux en tout ?': 'missions/09-enonce.mp3',
  'Combien de coups en tout, forts et doux ?': 'missions/09-variante.mp3',
  // 10. Cheveux · mission chiffres
  'Tu as 3 tresses. Tu poses 2 perles sur chaque tresse. Combien de perles en tout ?': 'missions/10-enonce.mp3',
  '4 tresses avec 3 perles chacune ?': 'missions/10-variante.mp3',
  // 11. Classer / associer les émotions
  'Tu dessines 3 visages : content, timide, fâché. Ton ami en dessine 3 aussi. Combien de visages en tout ?': 'missions/11-enonce.mp3',
  '4 personnes dessinent chacune 3 visages. Combien en tout ?': 'missions/11-variante.mp3',
  // 12. Collecter, trier, dénombrer
  'Tu trouves 4 objets verts dans le salon et 3 dans la cuisine. Combien d\'objets verts en tout ?': 'missions/12-enonce.mp3',
  'Tu donnes 2 objets à ta sœur. Combien t\'en reste-t-il ?': 'missions/12-variante.mp3',
  // 13. Compter jusqu'à 10 + complément
  'Tu as secoué ton shékéré 5 fois. Combien de fois encore pour arriver à 10 ?': 'missions/13-enonce.mp3',
  'Tu as secoué 7 fois. Combien encore pour arriver à 10 ?': 'missions/13-variante.mp3',
  // 14. Compter la grande famille (ensembles)
  'Tu as 4 cousins et 2 frères et sœurs. Combien d\'enfants dans ta grande famille, en te comptant toi aussi ?': 'missions/14-enonce.mp3',
  'On ajoute 3 presque-cousins. Combien maintenant ?': 'missions/14-variante.mp3',
  // 15. Compter les grains de riz (défi)
  'Le petit lion compte ses grains de riz : un tas de 5 et un autre tas de 5. Combien de grains en tout ?': 'missions/15-enonce.mp3',
  'Un tas de 10 et un autre tas de 10 ?': 'missions/15-variante.mp3',
  // 16. Compter par 2 (coques d'arachide)
  'Chaque coque d\'arachide cache 2 graines. Maman ouvre 4 coques. Combien de graines y a-t-il en tout ?': 'missions/16-enonce.mp3',
  'Et si Maman ouvre 5 coques, combien de graines y a-t-il en tout ?': 'missions/16-variante.mp3',
  // 17. Curieux · mission chiffres
  'Tu poses 3 questions. Ton parent t\'en pose 3 aussi. Combien de questions en tout ?': 'missions/17-enonce.mp3',
  '4 personnes posent chacune 3 questions. Combien de questions ?': 'missions/17-variante.mp3',
  // 18. Danse · mission famille
  'Au Kenya, tu fais 5 sauts comme les Maasaï. En Afrique du Sud, tu tapes 3 fois des pieds. Combien de mouvements en tout ?': 'missions/18-enonce.mp3',
  'Tu tapes 3 fois, tu t\'arrêtes, puis encore 3 fois, et encore 3 fois. Combien de tapes ?': 'missions/18-variante.mp3',
  // 19. Danser · mission chiffres
  'Ta danse a 4 temps : pied, pied, main, tour. Tu la danses 2 fois. Combien de temps as-tu comptés en tout ?': 'missions/19-enonce.mp3',
  'Et si tu la danses 3 fois ?': 'missions/19-variante.mp3',
  // 20. Deviner grâce aux indices (raisonnement)
  'Surprise ! Un cadeau est caché dans une boîte. Il est rond, il rebondit et on joue avec au parc. Qu\'est-ce que c\'est ?': 'missions/20-enonce.mp3',
  'À ton tour : choisis un objet de la maison et donne 3 indices pour le faire deviner à ton parent.': 'missions/20-variante.mp3',
  // 21. Doudou · mission chiffres + rappel
  'Tu as 6 doudous. Tu les ranges en 2 rangées pareilles. Combien de doudous dans chaque rangée ?': 'missions/21-enonce.mp3',
  'Avec 8 doudous en 2 rangées ?': 'missions/21-variante.mp3',
  // 22. Famille · mission chiffres + rappel
  'À la maison, vous êtes 4. Mamie et tonton arrivent. Combien de personnes maintenant ?': 'missions/22-enonce.mp3',
  'Puis 3 cousins arrivent aussi. Combien en tout ?': 'missions/22-variante.mp3',
  // 23. Flotte ou coule ? (hypothèse + tri)
  'Tu testes 6 objets dans l\'eau. 4 objets flottent. Combien d\'objets coulent ?': 'missions/23-enonce.mp3',
  '8 objets, 5 flottent. Combien coulent ?': 'missions/23-variante.mp3',
  // 24. Flûte · mission chiffres
  'Ta flûte a 3 trous. Tu en bouches 1 avec ton doigt. Combien de trous restent ouverts ?': 'missions/24-enonce.mp3',
  'Une flûte a 6 trous. Tu en bouches 4. Combien restent ouverts ?': 'missions/24-variante.mp3',
  // 25. Forêt · mission chiffres
  'Tu dessines une forêt de 4 arbres. Puis tu ajoutes 4 autres arbres. Combien d\'arbres dans ta forêt ?': 'missions/25-enonce.mp3',
  'Le vent fait tomber 3 arbres. Combien en reste-t-il ?': 'missions/25-variante.mp3',
  // 26. Fourmi · mission chiffres
  'La fourmi rapporte 10 cailloux dans son nid. Elle repart avec 3 cailloux. Combien de cailloux restent dans le nid ?': 'missions/26-enonce.mp3',
  'Deux amies fourmis apportent chacune 2 cailloux. Combien dans le nid maintenant ?': 'missions/26-variante.mp3',
  // 27. Frère · mission famille
  'Ton grand frère a 7 ans. Toi, tu as 4 ans. Combien d\'années ton frère a-t-il de plus que toi ?': 'missions/27-enonce.mp3',
  'Ta cousine a 10 ans. Combien d\'années de plus que toi ?': 'missions/27-variante.mp3',
  // 28. Fâché · mission famille
  'Pour te calmer, tu comptes jusqu\'à 5. Puis encore jusqu\'à 5. Combien as-tu compté en tout ?': 'missions/28-enonce.mp3',
  'Tu as compté jusqu\'à 7. Combien manque-t-il pour arriver à 10 ?': 'missions/28-variante.mp3',
  // 29. Girafe · mission chiffres + rappel
  'Tu dessines une girafe. Tu fais 3 taches sur son cou, puis encore 3 taches. Combien de taches en tout ?': 'missions/29-enonce.mp3',
  'Deux girafes boivent à la rivière. Combien de pattes en tout ?': 'missions/29-variante.mp3',
  // 30. Gombo · mission chiffres
  'Tu coupes un gombo en 8 rondelles. Tu les partages dans 2 assiettes, pareil dans chacune. Combien de rondelles par assiette ?': 'missions/30-enonce.mp3',
  '9 rondelles dans 3 assiettes ?': 'missions/30-variante.mp3',
  // 31. Graine · mission chiffres
  'Ta graine a poussé après 5 jours. Celle de ton frère a poussé 2 jours plus tard. Après combien de jours a-t-elle poussé ?': 'missions/31-enonce.mp3',
  'Une semaine a 7 jours. La graine a mis 5 jours. Combien de jours restent dans la semaine ?': 'missions/31-variante.mp3',
  // 32. Jaune · mission chiffres
  'Tu trouves 5 objets jaunes et 3 objets rouges. Combien d\'objets jaunes de plus que de rouges ?': 'missions/32-enonce.mp3',
  'Combien d\'objets en tout ?': 'missions/32-variante.mp3',
  // 33. Joyeux · mission chiffres
  'Tu dessines 3 visages joyeux, 2 visages tristes et 1 visage surpris. Combien de visages en tout ?': 'missions/33-enonce.mp3',
  'Combien de visages joyeux de plus que de visages tristes ?': 'missions/33-variante.mp3',
  // 34. La file des générations
  'Le bébé a 1 an et l\'enfant a 5 ans. Combien d\'années de plus a l\'enfant ?': 'missions/34-enonce.mp3',
  'Dans 3 ans, quel âge aura l\'enfant ?': 'missions/34-variante.mp3',
  // 35. Le compte des cuillères (+1)
  'Tu poses 3 cuillères sur la table. On en ajoute 1. Combien de cuillères maintenant ?': 'missions/35-enonce.mp3',
  'On en ajoute encore 2. Combien maintenant ?': 'missions/35-variante.mp3',
  // 36. Le grand partage (pré-division)
  'Tu as 4 morceaux de banane. Tu les partages entre toi et maman. Combien de morceaux pour chacun ?': 'missions/36-enonce.mp3',
  '6 morceaux pour 3 personnes ?': 'missions/36-variante.mp3',
  // 37. Le tambour des chiffres (2+3)
  'Tape 2 fois sur la table. Puis tape encore 3 fois. Combien de fois as-tu tapé en tout ?': 'missions/37-enonce.mp3',
  'Tape 4 puis 3, puis 5 puis 5. Puis à l\'envers : « J\'ai tapé 7 fois. Combien de coups pour arriver à 10 ? »': 'missions/37-variante.mp3',
  // 38. Les chaussettes jumelles (2+2)
  'Tu as 2 chaussettes. J\'en ai 2 aussi. Ensemble, combien de chaussettes avons-nous ?': 'missions/38-enonce.mp3',
  'Une tortue a 4 pattes. Combien de pattes pour 2 tortues ?': 'missions/38-variante.mp3',
  // 39. Les fenêtres au soleil
  'Dans la maison, tu comptes 5 fenêtres et 3 portes. Combien de fenêtres de plus que de portes ?': 'missions/39-enonce.mp3',
  'Combien de fenêtres et de portes en tout ?': 'missions/39-variante.mp3',
  // 40. Les fruits qui disparaissent (-2)
  'Il y a 5 fruits. J\'en cache 2 derrière mon dos. Combien en reste-t-il sur la table ?': 'missions/40-enonce.mp3',
  'Cache des fruits sans montrer combien : « Il en reste 2. Combien j\'en ai caché ? » (trouver la partie manquante)': 'missions/40-variante.mp3',
  // 41. Les paires du corps (compter par 2)
  'Tu as 2 genoux, 2 mains et 2 pieds. Combien en tout ?': 'missions/41-enonce.mp3',
  'Combien de genoux pour 4 personnes ?': 'missions/41-variante.mp3',
  // 42. Mafé · mission chiffres
  'Pour le mafé, mamie met 3 tomates et 2 oignons dans la marmite. Combien de légumes en tout ?': 'missions/42-enonce.mp3',
  'Mamie ajoute 4 carottes. Combien de légumes maintenant ?': 'missions/42-variante.mp3',
  // 43. Main · mission chiffres
  'Tu ouvres tes 2 mains : 10 doigts. Tu caches 2 doigts. Combien de doigts restent levés ?': 'missions/43-enonce.mp3',
  'Cache 4 doigts. Combien restent levés ?': 'missions/43-variante.mp3',
  // 44. Mamie · mission famille
  'Tu as 2 mamies. Tu fais 2 dessins pour chacune. Combien de dessins en tout ?': 'missions/44-enonce.mp3',
  '3 dessins pour chaque mamie ?': 'missions/44-variante.mp3',
  // 45. Mangue · mission chiffres
  'Une mangue pèse autant que 2 pommes. Combien de pommes pèsent autant que 3 mangues ?': 'missions/45-enonce.mp3',
  'Et pour 5 mangues ?': 'missions/45-variante.mp3',
  // 46. Manioc · mission chiffres
  'Mamie récolte 3 racines de manioc le matin et 4 racines l\'après-midi. Combien de racines en tout ?': 'missions/46-enonce.mp3',
  'Elle en donne 2 à la voisine. Combien lui en reste-t-il ?': 'missions/46-variante.mp3',
  // 47. Marché · mission chiffres + rappel
  'Au marché, tu achètes 3 mangues et 2 bananes. Combien de fruits dans ton panier ?': 'missions/47-enonce.mp3',
  'Tu ajoutes 2 oranges. Combien de fruits maintenant ?': 'missions/47-variante.mp3',
  // 48. Marraine · mission famille
  'Les grandes personnes qui prennent soin de toi : 2 parents, 1 marraine et 2 tatas. Combien de personnes en tout ?': 'missions/48-enonce.mp3',
  'Ajoute 2 grands-parents. Combien maintenant ?': 'missions/48-variante.mp3',
  // 49. Mesurer en coudées (unité de mesure)
  'Le tapis mesure 5 coudées. Le canapé mesure 8 coudées. Combien de coudées de plus pour le canapé ?': 'missions/49-enonce.mp3',
  'On met le tapis et le canapé bout à bout. Combien de coudées ?': 'missions/49-variante.mp3',
  // 50. Motifs et suites rythmiques
  'Tu tapes sur le djembé : TA-TA, pause, TA-TA, pause, TA-TA. Combien de TA as-tu tapés en tout ?': 'missions/50-enonce.mp3',
  'TA-TA-TA, trois fois de suite. Combien de TA ?': 'missions/50-variante.mp3',
  // 51. Noir · mission chiffres
  'Dans le ciel noir, tu vois 4 étoiles. Puis 3 autres apparaissent. Combien d\'étoiles vois-tu maintenant ?': 'missions/51-enonce.mp3',
  '2 étoiles se cachent derrière un nuage. Combien en vois-tu encore ?': 'missions/51-variante.mp3',
  // 52. Nuage · mission chiffres
  'Dans le ciel, tu vois 3 nuages ronds et 4 nuages longs. Combien de nuages en tout ?': 'missions/52-enonce.mp3',
  'Le vent emporte 2 nuages. Combien en reste-t-il ?': 'missions/52-variante.mp3',
  // 53. On compte les amis !
  'Awa joue avec 2 amis. Puis 1 ami arrive pour jouer avec eux. Combien d\'amis jouent avec Awa maintenant ?': 'missions/53-enonce.mp3',
  'Et si 2 amis arrivent au lieu d\'1, combien d\'amis jouent avec Awa ?': 'missions/53-variante.mp3',
  // 54. Orange · mission chiffres
  'Tu trouves 2 oranges, 1 mangue et 3 jouets orange. Combien d\'objets orange en tout ?': 'missions/54-enonce.mp3',
  'Tu manges 1 orange. Combien d\'objets orange restent ?': 'missions/54-variante.mp3',
  // 55. Oreille · mission chiffres
  'Les yeux fermés, tu entends 2 voitures et 3 oiseaux. Combien de sons as-tu entendus ?': 'missions/55-enonce.mp3',
  'Une porte claque aussi 2 fois. Combien de sons maintenant ?': 'missions/55-variante.mp3',
  // 56. Papillon · mission chiffres
  'Ton papillon a 3 points sur l\'aile gauche. L\'aile droite est pareille. Combien de points en tout ?': 'missions/56-enonce.mp3',
  '5 points sur chaque aile ?': 'missions/56-variante.mp3',
  // 57. Partage égal 6 ÷ 3 (pré-division)
  'Il y a 6 morceaux d\'igname et 3 personnes. Chacun doit avoir pareil. Combien de morceaux pour chaque personne ?': 'missions/57-enonce.mp3',
  '9 morceaux pour 3 personnes ?': 'missions/57-variante.mp3',
  // 58. Petit, moyen, grand (sériation)
  'Tu ranges 3 lunes de la plus petite à la plus grande. Puis tu dessines 2 étoiles. Combien de dessins dans ton ciel ?': 'missions/58-enonce.mp3',
  'Une semaine a 7 nuits. La lune était ronde 3 nuits. Combien de nuits n\'était-elle pas ronde ?': 'missions/58-variante.mp3',
  // 59. Peur · mission famille
  'Le petit lion respire 3 fois avant le dodo. Puis il recommence encore 3 fois. Combien de respirations en tout ?': 'missions/59-enonce.mp3',
  'Et s\'il en fait encore 3 ?': 'missions/59-variante.mp3',
  // 60. Pied · mission chiffres
  'Du canapé à la porte, tu fais 6 pas. Ton parent en fait 4. Combien de pas de plus fais-tu ?': 'missions/60-enonce.mp3',
  'Aller et retour : combien de pas fais-tu ?': 'missions/60-variante.mp3',
  // 61. Pluie · mission chiffres
  'Dans ton bol, tu comptes 5 gouttes de pluie, puis encore 5 gouttes. Combien de gouttes en tout ?': 'missions/61-enonce.mp3',
  'Il faut 10 gouttes pour mouiller le fond du bol. Tu en as 6. Combien en manque-t-il ?': 'missions/61-variante.mp3',
  // 62. Prénom · mission famille
  'Le prénom AWA a 3 lettres. Le prénom KOFI a 4 lettres. Combien de lettres en tout ?': 'missions/62-enonce.mp3',
  'Combien de lettres de plus a KOFI que AWA ?': 'missions/62-variante.mp3',
  // 63. Riz · mission chiffres + rappel
  'Tu as 10 grains de riz. Tu fais 2 tas pareils. Combien de grains dans chaque tas ?': 'missions/63-enonce.mp3',
  '12 grains en 3 tas pareils. Combien dans chaque tas ?': 'missions/63-variante.mp3',
  // 64. Rouge · mission chiffres
  'Rouge, jaune, rouge, jaune… Tu poses 8 objets en suivant le motif. Combien d\'objets rouges ?': 'missions/64-enonce.mp3',
  'Motif rouge, rouge, jaune avec 9 objets. Combien de rouges ?': 'missions/64-variante.mp3',
  // 65. Sable · mission chiffres
  'Il faut 3 gobelets de sable pour remplir un bol. Combien de gobelets pour remplir 2 bols ?': 'missions/65-enonce.mp3',
  'Et pour 3 bols ?': 'missions/65-variante.mp3',
  // 66. Samedi léger · dessin du mot préféré
  'Ton mot préféré est LION. Il a 4 lettres. Tu l\'écris 2 fois. Combien de lettres as-tu écrites ?': 'missions/66-enonce.mp3',
  'MOUNAS a 6 lettres. Écrit 2 fois, combien de lettres ?': 'missions/66-variante.mp3',
  // 67. Samedi léger · mur de mots
  'Tu colles 4 mots sur le frigo cette semaine. La semaine prochaine, tu en colles 4 de plus. Combien de mots sur ton mur ?': 'missions/67-enonce.mp3',
  'Après 3 semaines de 4 mots ?': 'missions/67-variante.mp3',
  // 68. Sanza · mission chiffres
  'Tu pinces 3 lamelles de ta sanza, puis 4 autres. Combien de lamelles as-tu pincées en tout ?': 'missions/68-enonce.mp3',
  'Une sanza a 10 lamelles. Tu en as pincé 7. Combien restent à pincer ?': 'missions/68-variante.mp3',
  // 69. Savane · mission chiffres
  'Dans la savane, tu vois 2 zèbres. Chaque zèbre a 4 pattes. Combien de pattes en tout ?': 'missions/69-enonce.mp3',
  'Un lion arrive aussi. Combien de pattes maintenant ?': 'missions/69-variante.mp3',
  // 70. Savane · mission chiffres + rappel
  'Dans la savane, il y a le lion, l\'éléphant, la girafe et le zèbre. Une gazelle arrive. Combien d\'animaux maintenant ?': 'missions/70-enonce.mp3',
  '2 animaux partent boire à la rivière. Combien en reste-t-il ?': 'missions/70-variante.mp3',
  // 71. Sériation par nuance (clair → foncé)
  'Tu as 4 objets bleus : 1 bleu clair, 2 bleu moyen et 1 bleu foncé. Combien d\'objets ne sont pas bleu clair ?': 'missions/71-enonce.mp3',
  'Tu ajoutes 2 objets bleu foncé. Combien d\'objets bleus en tout ?': 'missions/71-variante.mp3',
  // 72. Sœur · mission chiffres
  'Dans la famille, il y a 2 frères et 2 sœurs. Combien d\'enfants en tout ?': 'missions/72-enonce.mp3',
  'On ajoute 3 cousins. Combien d\'enfants maintenant ?': 'missions/72-variante.mp3',
  // 73. Tambour · mission chiffres
  'Tu tapes 3 coups de tambour, puis 2 coups. Combien de coups en tout ?': 'missions/73-enonce.mp3',
  '4 coups, puis 4 coups. Combien en tout ?': 'missions/73-variante.mp3',
  // 74. Tata · mission famille
  'Maman a 3 sœurs et papa a 2 sœurs : ce sont tes tatas. Combien de tatas as-tu en tout ?': 'missions/74-enonce.mp3',
  'Chaque tata a 2 enfants. Combien de cousins as-tu ?': 'missions/74-variante.mp3',
  // 75. Triste · mission famille
  'Cette semaine, ton cœur a eu 3 jours de soleil et 2 jours de pluie. Combien de jours as-tu comptés ?': 'missions/75-enonce.mp3',
  'Une semaine a 7 jours. 5 jours sont passés. Combien en reste-t-il ?': 'missions/75-variante.mp3',
  // 76. Ventre · mission famille
  'La peluche monte 5 fois sur ton ventre, puis encore 3 fois. Combien de respirations en tout ?': 'missions/76-enonce.mp3',
  'Combien de respirations encore pour arriver à 10 ?': 'missions/76-variante.mp3',
  // 77. Violet · mission chiffres
  'Tu mets 3 gouttes de rouge et 3 gouttes de bleu pour faire du violet. Combien de gouttes en tout ?': 'missions/77-enonce.mp3',
  '4 gouttes de chaque couleur ?': 'missions/77-variante.mp3',
  // 78. Visage · mission chiffres + rappel
  'Sur ton visage, il y a 2 yeux, 2 oreilles, 1 nez et 1 bouche. Combien de parties en tout ?': 'missions/78-enonce.mp3',
  'Combien d\'yeux pour les 3 personnes de la maison ?': 'missions/78-variante.mp3',
  // 79. Épaule · mission chiffres
  'Tu bouges l\'épaule droite 2 fois et l\'épaule gauche 2 fois. Tu recommences une fois. Combien de mouvements en tout ?': 'missions/79-enonce.mp3',
  'Et si tu la fais 3 fois ?': 'missions/79-variante.mp3',
  // 80. Étoile · mission chiffres
  'Une étoile a 5 branches. Tu dessines 2 étoiles. Combien de branches en tout ?': 'missions/80-enonce.mp3',
  'Et pour 3 étoiles ?': 'missions/80-variante.mp3',
};
