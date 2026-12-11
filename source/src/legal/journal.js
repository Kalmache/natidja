// ============================================================================
// Journal de bord : l'historique des versions du site (le plus récent d'abord).
// Pour ajouter une version : copier un bloc, changer le texte, et mettre à jour
// "version" dans package.json (le pied de page l'affiche automatiquement).
// ============================================================================
export const JOURNAL = [
  {
    version: '3.18.0',
    date: '11/12/2026',
    titre: 'Menu du bas en loupe de verre',
    points: [
      'La pastille devient une loupe de verre qui grossit et s’étire quand elle change d’onglet',
      'On peut la faire glisser du doigt d’un onglet à l’autre',
    ],
  },
  {
    version: '3.17.0',
    date: '11/12/2026',
    titre: 'Menu du bas plus vivant',
    points: [
      'Sur téléphone, une pastille glisse jusqu’à l’onglet choisi ; la page, elle, s’affiche toujours tout de suite',
    ],
  },
  {
    version: '3.16.0',
    date: '11/12/2026',
    titre: 'Nouvelle ambiance',
    points: [
      'Fond profond avec des lueurs douces, cartes en verre, titres et chiffres plus fins, sur tous les écrans, en clair comme en sombre',
    ],
  },
  {
    version: '3.15.0',
    date: '11/11/2026',
    titre: 'Prête pour une démonstration',
    points: [
      'Sur téléphone, les boutons de l’attestation (Imprimer, Partager, Partager ma réussite) ne sortent plus de l’écran',
      'Sans connexion, un résultat jamais consulté sur l’appareil affiche tout de suite un message clair (au lieu d’attendre 7 secondes), puis s’affiche seul dès le retour du réseau',
      'Console des responsables : « Mot de passe oublié ? » envoie un lien par e-mail, valable 30 minutes et une seule fois ; le code à 6 chiffres reste demandé et le mot de passe doit faire 12 caractères minimum',
      'En arabe, le mois de la session s’écrit en arabe ; les liens du bas de page sont plus faciles à toucher ; le petit guide se referme si l’on change de page ; la signature s’écrit désormais MMBT',
    ],
  },
  {
    version: '3.14.4',
    date: '11/11/2026',
    titre: 'Navigation plus douce',
    points: [
      'Les pages arrivent plus lentement, en fondu, et les fiches (candidat, établissement) s’effacent en douceur quand on les ferme, au lieu de disparaître d’un coup',
    ],
  },
  {
    version: '3.14.3',
    date: '06/11/2026',
    titre: 'Thème clair « Ivoire et émeraude »',
    points: [
      'Le thème clair abandonne le blanc pur et les gris froids pour des tons ivoire (fond crème, cartes ivoire clair, bordures légèrement dorées, textes vert très foncé), les mêmes que sur mmbt.fr. Le vert de l’application et le thème sombre ne changent pas. L’attestation reste une feuille blanche pour l’impression',
    ],
  },
  {
    version: '3.14.1',
    date: '05/11/2026',
    titre: 'Les autres applis de MMBT',
    points: [
      'En bas de page, un petit lien mène aux autres applis utiles pour les Comores (colis, artisans, pêcheurs) sur mmbt.fr',
    ],
  },
  {
    version: '3.14.0',
    date: '03/11/2026',
    titre: 'Les noms avec apostrophe se trouvent enfin',
    points: [
      'Les noms comme « M’madi », « M’colo » ou « N’tsoudjou » se trouvent maintenant, qu’on les tape avec l’apostrophe, avec un espace ou tout attachés (« mmadi »)',
      'Quand on scanne le QR code d’une attestation, le résultat s’affiche tout de suite, sans l’écran d’ouverture',
      'Sur téléphone, les boutons de filtre (îles, établissements, centres) sont plus grands et plus faciles à toucher',
      'Quand une recherche ne trouve rien, le bouton propose d’« Effacer la recherche » (et non de réinitialiser des filtres qui ne sont pas utilisés)',
    ],
  },
  {
    version: '3.13.3',
    date: '03/11/2026',
    titre: 'Un bel aperçu quand on partage le lien',
    points: [
      'Quand on partage le lien de Ndeze Natidja (WhatsApp, Telegram, Facebook, SMS…), une carte apparaît avec le drapeau, le titre, une courte phrase et une image de l’application sur téléphone',
    ],
  },
  {
    version: '3.13.2',
    date: '03/11/2026',
    titre: 'Le drapeau reste à l’endroit en arabe',
    points: [
      'En arabe, le drapeau des Comores s’affichait brouillé (morceaux dans le désordre, triangle vert au mauvais endroit) : il garde désormais le même sens dans toutes les langues, triangle vert côté mât.',
    ],
  },
  {
    version: '3.13.1',
    date: '01/11/2026',
    titre: 'Maore, avec son nom comorien',
    points: [
      'Sur la carte, dans le filtre des îles et dans les statistiques, Mayotte s’écrit désormais « Maore », comme Ngazidja, Mwali et Ndzuwani (toujours en grisé, à titre symbolique).',
    ],
  },
  {
    version: '3.13.0',
    date: '01/11/2026',
    titre: 'Un comparateur refait : le duel',
    points: [
      'Plus de listes déroulantes : le comparateur affiche deux grandes cartes (verte et orange) avec le taux de réussite ; toucher une carte ouvre une liste avec recherche pour changer d’élément',
      'Les barres deviennent des « papillons » : le premier élément part du centre vers la gauche, le second vers la droite, avec les valeurs collées aux barres ; lisible sur grand écran comme sur téléphone',
      'Toujours possible d’arriver depuis la fiche d’un établissement (« Comparer avec… ») : le duel s’ouvre avec un adversaire proche en taux de réussite',
    ],
  },
  {
    version: '3.12.0',
    date: '01/11/2026',
    titre: 'L’accueil retrouve l’effet de la page Découvrir',
    points: [
      'La bande d’ouverture sombre pleine largeur revient sur l’accueil (titre en dégradé, barre de recherche qui rayonne doucement, chiffres clés lumineux, trois points forts), cette fois aux couleurs de la palette choisie',
      'Le podium des meilleurs établissements (le premier, le deuxième et le troisième) reste affiché sous les chiffres tant que le classement est visible (exams.json, champ visible)',
    ],
  },
  {
    version: '3.11.0',
    date: '01/11/2026',
    titre: 'Retour à l’ancien accueil',
    points: [
      'L’accueil retrouve son apparence d’avant (carte d’en-tête colorée, chiffres clés, podium des meilleurs établissements avec le premier, le deuxième et le troisième) ; la bande d’ouverture sombre pleine largeur est abandonnée',
      'Tout le reste est conservé : drapeau qui flotte, Mayotte en grisé, mentions interactives, comparer et se situer, mode sans classement',
    ],
  },
  {
    version: '3.10.1',
    date: '01/11/2026',
    titre: 'L’accueil respecte la palette choisie',
    points: [
      'La bande d’ouverture de l’accueil suit désormais la couleur choisie (émeraude, saphir, ambre ou rubis) : fond, titre, icônes, chiffres et lueur ; elle restait verte quelle que soit la palette',
      'Le halo autour de la barre de recherche est plus discret',
      'Quand le classement est masqué, la bande rejoint directement le pied de page : plus de grand vide sombre',
    ],
  },
  {
    version: '3.10.0',
    date: '01/11/2026',
    titre: 'Un drapeau qui flotte, des mentions vivantes, se situer et comparer',
    points: [
      'Le drapeau flotte au vent : sur l’écran d’ouverture (accroché à un mât) et, plus discrètement, en haut à gauche dans l’application. L’ondulation voyage le long du tissu, avec ombre et lumière ; elle s’arrête si l’appareil demande moins d’animations',
      '« Mentions décernées » devient interactive : choix de l’île, passage du nombre au pourcentage (les barres se redessinent en s’animant), phrase de synthèse écrite automatiquement, et fiche détaillée en touchant une barre (par île et établissements où la mention est la plus fréquente)',
      'Dans la fiche d’un établissement, d’un centre ou d’une île : bouton « Comparer avec… » (le duel s’ouvre avec le premier élément déjà choisi et un adversaire proche en taux de réussite) et bouton « Me situer »',
      'Nouveau « Où se situe mon établissement ? » : un établissement (ou un centre) est comparé à la moyenne de son île et à la moyenne nationale, avec son rang et un verdict',
      'Les liens du pied de page ne sont plus cachés derrière la barre de navigation du téléphone',
      'Le réglage « classement » du ministère (exams.json, champ visible) masque désormais tout ce qui classe ou compare des établissements : podium, listes des statistiques, onglet « Établissements » du comparateur, « Me situer » pour un établissement, établissements cités dans le détail d’une mention et tableau des établissements du rapport PDF. Laissé à « true », rien ne change',
      'Mayotte figure désormais parmi les îles, en grisé et à titre symbolique : sur la carte des statistiques, dans le filtre des îles de la recherche et dans la réussite par île. Elle n’est pas cliquable et ne porte aucun chiffre (aucun résultat publié pour cette session)',
      '148 tests automatiques',
    ],
  },
  {
    version: '3.9.0',
    date: '01/11/2026',
    titre: 'Un accueil à la hauteur de la présentation',
    points: [
      'L’accueil prend l’esprit de la page « Découvrir » : bande d’ouverture sombre sur toute la largeur, titre en dégradé, barre de recherche qui rayonne doucement, chiffres clés lumineux, fine ligne aux couleurs du drapeau',
      'Trois points forts sous la recherche : instantané, fonctionne hors-ligne, vos données restent privées (en arabe aussi)',
      'Pendant une recherche, la bande se réduit pour que les résultats apparaissent tout de suite ; rien ne change dans le fonctionnement de la recherche',
      'Les animations se calment si l’appareil demande moins de mouvement',
    ],
  },
  {
    version: '3.8.0',
    date: '01/11/2026',
    titre: 'Comparer, et des attestations accordées',
    points: [
      'Nouvelle section « Comparer » dans les statistiques : deux établissements, deux îles ou deux centres côte à côte (taux de réussite et écart, répartition des résultats, mentions, réussite par série) ; un avertissement s’affiche quand un groupe est trop petit pour être fiable',
      'Onglet « Années » : dès que deux années d’un même examen sont publiées, on peut les comparer',
      'Les statistiques comptent désormais les mentions par établissement, par île et par centre',
      'L’attestation s’accorde : « Déclarée admise » pour une fille, « Déclaré admis » pour un garçon (en arabe aussi), et l’image de réussite partagée suit la même règle',
      'Nouvelle colonne facultative « Sexe » (F ou M) dans le fichier Excel ; sans elle, l’attestation garde la forme neutre « admis(e) ». Le sexe fait partie des informations réservées à l’attestation',
      '146 tests automatiques',
    ],
  },
  {
    version: '3.7.1',
    date: '01/11/2026',
    titre: 'Mode démonstration : voir l’attestation sans connaître les données',
    points: [
      'Dans la version de démonstration (résultats fictifs), la fenêtre « Confirmez votre identité » propose un bouton « Démonstration : remplir pour moi » qui saisit le numéro de table et la date de naissance du candidat',
      'Ce bouton n’existe que tant que les données sont déclarées fictives : avec de vraies données, il disparaît',
    ],
  },
  {
    version: '3.7.0',
    date: '01/11/2026',
    titre: 'Des félicitations qui se voient',
    points: [
      'Quand une recherche ne donne qu’un seul résultat admis (typiquement : son propre numéro de table), la carte se dore et un 🎉 s’ajoute au badge « Admis » ; les listes de noms restent sobres',
      'Dans l’attestation d’un admis : des ballons aux couleurs du drapeau montent en plus des confettis (plus nombreux pour une mention « Très bien »), et le liseré de la feuille passe du vert à l’or',
      'Rien ne s’anime si l’appareil demande moins d’animations',
    ],
  },
  {
    version: '3.6.0',
    date: '01/11/2026',
    titre: 'Service d’attestation : la protection réelle est prête',
    points: [
      'Un petit service séparé garde la moyenne, la date et le lieu de naissance, la mention et les notes hors des fichiers publics, et ne les remet qu’avec le bon numéro de table et la bonne date de naissance',
      'Les essais sont limités (5 par numéro puis pause de 15 minutes, 30 échecs par adresse) et la réponse est identique que le numéro existe ou non',
      'La commande « npm run separer » prépare les deux jeux de fichiers (public et privé) sans toucher aux originaux',
      'Désactivé tant qu’il n’est pas hébergé : le site fonctionne comme avant. 144 tests automatiques',
    ],
  },
  {
    version: '3.5.0',
    date: '01/11/2026',
    titre: 'La page Découvrir en arabe',
    points: [
      'La page de présentation « Découvrir » suit la langue choisie : français ou arabe (lecture de droite à gauche)',
      'Tous les textes, chiffres, légendes et boutons sont traduits ; le téléphone d’exemple affiche l’application dans la langue choisie',
    ],
  },
  {
    version: '3.4.2',
    date: '01/11/2026',
    titre: 'La carte des îles devient cliquable',
    points: [
      'Toucher une île sur la page Statistiques ouvre sa fiche : taux de réussite, écart avec la moyenne nationale, répartition des résultats et réussite par série',
      '134 tests automatiques',
    ],
  },
  {
    version: '3.4.1',
    date: '01/11/2026',
    titre: 'Page Découvrir : plus compacte sur téléphone',
    points: [
      'Le petit bouton de défilement reste visible sur téléphone',
      'Moins de vide autour du téléphone d’exemple et entre les sections',
      'Le téléphone d’exemple ne chevauche plus le texte au défilement',
    ],
  },
  {
    version: '3.4.0',
    date: '01/11/2026',
    titre: 'Rapport des statistiques en PDF',
    points: [
      'Nouveau bouton « Télécharger le rapport (PDF) » sur la page Statistiques : synthèse nationale, réussite par île, par série, mentions, centres d’examen et établissements, mise en page pour A4',
      'Le rapport ne contient que des totaux et des taux : aucun nom de candidat, aucune date de naissance',
      'Sur Android, le bouton ouvre l’impression d’où l’on choisit « Enregistrer au format PDF »',
    ],
  },
  {
    version: '3.3.0',
    date: '01/11/2026',
    titre: 'Centres d’examen et mises à jour fiables',
    points: [
      'Nouveau filtre « Centre d’examen » dans la recherche : on ne voit que les candidats d’un centre',
      'Nouvelle section « Centres d’examen » dans les statistiques : taux de réussite de chaque centre, avec sa fiche détaillée',
      'Dans l’application Android, les mises à jour s’affichent dès le premier lancement (l’ancienne version ne reste plus en mémoire)',
      '133 tests automatiques',
    ],
  },
  {
    version: '3.2.0',
    date: '01/11/2026',
    titre: 'La page « Découvrir »',
    points: [
      'Nouvelle page de présentation plein écran (À propos → Découvrir la présentation, ou lien « Découvrir » en bas de page) : chiffres animés, démonstration de la recherche sur un téléphone, hors-ligne, sécurité, vie privée, palettes, circuit de publication',
      'Chargée à la demande : elle n’alourdit pas l’ouverture de l’application, et les animations se calment si l’appareil demande moins de mouvement',
      'Un bouton « Demander une démonstration » prépare directement l’e-mail',
    ],
  },
  {
    version: '3.1.1',
    date: '01/11/2026',
    titre: 'Des statistiques qui apportent du nouveau',
    points: [
      'Le podium reste sur l’accueil ; la page Statistiques ne le répète plus. Elle montre chaque établissement comparé à la moyenne nationale (de combien il la dépasse) et le meilleur établissement de chaque île',
      'Toucher un établissement ouvre sa fiche : taux de réussite, écart avec la moyenne nationale, répartition des résultats, réussite par série et place dans le classement (chiffres agrégés, aucun nom de candidat)',
      'Les blocs flottent doucement de haut en bas, et les chiffres clés de la page Statistiques mènent au graphique qui les détaille',
      '128 tests automatiques',
    ],
  },
  {
    version: '3.1.0',
    date: '01/11/2026',
    titre: 'Le podium des établissements',
    points: [
      'Le classement des établissements prend la forme d’un podium : le premier au centre sur la marche la plus haute, le deuxième et le troisième de chaque côté, les suivants listés dessous',
      'Même podium sur l’accueil (5 établissements) et sur la page Statistiques (10) ; les marches montent à l’ouverture (désactivé si l’appareil demande moins d’animations)',
    ],
  },
  {
    version: '3.0.0',
    date: '01/11/2026',
    titre: 'Vie privée : un accueil sans liste de noms',
    points: [
      'L’accueil ne montre plus aucun nom : des statistiques et le classement des meilleurs établissements (par taux de réussite, candidats libres exclus, réglable par l’autorité organisatrice)',
      'La recherche affiche le résultat juste sous la barre ; la carte du candidat se limite au nom, au résultat et à l’établissement',
      'L’attestation (numéro de table, mention, moyenne, date de naissance) s’ouvre après vérification de l’identité : numéro de table et date de naissance',
      'Nouveau bouton « Partager ma réussite » : une image sobre, sans numéro ni date de naissance, à la place d’une capture de l’attestation',
      'Les cartes de chiffres mènent aux statistiques ; il n’est plus possible de parcourir une liste de candidats sans avoir cherché',
      'Recherche : message d’aide en arabe pour écrire le nom en lettres latines ; bouton « Actualiser les résultats » dans les Réglages ; lieu de naissance sur la page de vérification',
      '121 tests automatiques',
    ],
  },
  {
    version: '2.8.1',
    date: '01/11/2026',
    titre: 'E-mail prêt à envoyer',
    points: [
      'Réglages, Espace responsable : le bouton « Demander des informations » ouvre un e-mail déjà rédigé (objet, texte officiel, questions posées) ; il ne reste qu’à compléter son nom et son organisme',
    ],
  },
  {
    version: '2.8.0',
    date: '01/11/2026',
    titre: 'Choisir l’année et la session',
    points: [
      'Le visiteur choisit l’examen, l’année et la session (principale ou rattrapage) ; les années précédentes restent consultables',
      'La console permet de créer la session d’une nouvelle année : elle reste cachée du public jusqu’à la première publication de résultats, puis devient la session affichée par défaut',
      '109 tests automatiques',
    ],
  },
  {
    version: '2.7.0',
    date: '01/11/2026',
    titre: 'Date de naissance',
    points: [
      'La date de naissance complète figure sur la fiche du candidat, sur l’attestation et sur la page de vérification : elle permet de distinguer les homonymes',
      'Elle est obligatoire dans le fichier Excel de publication, avec contrôle (date réelle, âge vraisemblable) et numéro de ligne en cas d’erreur ; le modèle Excel a été mis à jour',
      'Elle fait partie de ce que garantit le code de vérification de l’attestation',
      '90 tests automatiques',
    ],
  },
  {
    version: '2.6.0',
    date: '31/10/2026',
    titre: 'Console de publication prête à être mise en ligne',
    points: [
      'Envoi automatique des résultats publiés vers le site public : un seul envoi par publication, déploiement automatique chez l’hébergeur, plus aucun transfert à la main',
      'En cas d’échec de l’envoi, la publication reste valide et un bouton permet de réessayer ; chaque envoi est inscrit au journal d’audit',
      'Kit d’installation sur serveur avec HTTPS automatique et guide pas à pas',
      'Page Licence : formulaire « Demander une autorisation » dont l’e-mail se rédige automatiquement, au ton officiel, et s’ouvre dans la messagerie',
      '83 tests automatiques',
    ],
  },
  {
    version: '2.5.4',
    date: '31/10/2026',
    titre: 'Saisie plus confortable avec le clavier',
    points: [
      'Quand le clavier du téléphone s’ouvre, la barre de navigation du bas se cache au lieu de recouvrir le champ de saisie',
      'La barre de recherche se place juste sous l’en-tête, bien visible, au lieu de disparaître derrière lui',
    ],
  },
  {
    version: '2.5.3',
    date: '31/10/2026',
    titre: 'Cartes cliquables et chiffres qui flottent',
    points: [
      'Toucher une carte de chiffres (Admis, Second groupe…) ou un élément des statistiques (mention, île, série, légende) mène directement à la liste des résultats concernés, déjà filtrée',
      'Nouveau filtre par mention ; les filtres actifs s’affichent en pastilles qu’on retire d’un toucher',
      'La liste filtrée parcourt tous les résultats, par petits fichiers, et ne se limite plus aux 120 premiers candidats',
      'Les cartes de chiffres flottent doucement, comme sur l’eau (désactivé si l’appareil demande moins d’animations)',
    ],
  },
  {
    version: '2.5.2',
    date: '31/10/2026',
    titre: 'Navigation au bouton retour et glissement plus fluide',
    points: [
      'Le bouton retour du téléphone ferme la fiche ouverte, ramène à l’accueil depuis toute autre page, et ne quitte l’application que depuis l’accueil',
      'Glisser d’une page à l’autre est plus facile : geste plus court accepté et coup de doigt rapide reconnu',
      'Drapeau : quatre vraies étoiles alignées sur le croissant ; adresse mmbt.fr cliquable à côté de la signature à l’ouverture',
    ],
  },
  {
    version: '2.5.1',
    date: '31/10/2026',
    titre: 'Bouton retour et nouvelle icône',
    points: [
      'Le bouton retour du téléphone referme maintenant la fiche d’un candidat au lieu de quitter l’application',
      'Dans l’application, le bouton Partager ouvre la vraie boîte de partage du téléphone (WhatsApp, SMS…) et le bouton Imprimer / PDF est de retour',
      'Nouvelle icône : croissant et quatre étoiles dorés sur fond vert, aux couleurs de l’archipel',
    ],
  },
  {
    version: '2.5.0',
    date: '31/10/2026',
    titre: 'Console de publication et préparation du jour J',
    points: [
      'Console de publication sécurisée, séparée du site public : connexion, double authentification, validation par deux personnes, publication programmée, journal d’audit à chaîne',
      'Test de charge réaliste, modèle de capacité et comparaison des options d’hébergement pour le jour des résultats',
      'Tests de sécurité automatiques (66 tests au total)',
      'Dossier de présentation à destination des autorités organisatrices (10 pages) et déroulé de démonstration',
    ],
  },
  {
    version: '2.4.1',
    date: '31/10/2026',
    titre: 'Écran d’ouverture plus lisible',
    points: [
      'L’écran d’ouverture reste affiché plus longtemps (environ 6 secondes) pour laisser le temps de lire',
      'Le bouton « Passer », plus visible, permet d’aller directement à l’accueil ; un simple toucher ailleurs ne le coupe plus',
    ],
  },
  {
    version: '2.4.0',
    date: '31/10/2026',
    titre: 'Navigation par glissement',
    points: [
      'Glisser le doigt vers la gauche ou la droite pour passer d’un onglet à l’autre (Résultats, Statistiques, À propos, Réglages)',
      'Même geste entre les pages légales (Mentions, Confidentialité, Conditions, Licence, Journal de bord)',
      'Animation de transition entre les pages ; sens du geste inversé en arabe',
    ],
  },
  {
    version: '2.3.1',
    date: '31/10/2026',
    titre: 'Application Android : affichage et mises à jour',
    points: [
      'L’application respecte la barre d’état et la barre de gestes : plus aucun bouton masqué par les notifications',
      'Icônes de la barre d’état adaptées au thème clair ou sombre',
      'Nouvelle page Réglages : thème, couleur, langue, état de la connexion, version, effacement des données de l’appareil',
      'Les nouvelles versions de l’application s’installent par-dessus la précédente',
    ],
  },
  {
    version: '2.3.0',
    date: '31/10/2026',
    titre: 'Import des résultats depuis Excel',
    points: [
      'Modèle Excel à remplir (listes déroulantes, mode d’emploi) pour le Bac et le BEPC',
      'Vérification automatique du fichier : doublons, champs manquants, moyennes impossibles, avec numéro de ligne',
      'Publication sécurisée avec sauvegarde automatique et retour en arrière en une commande',
      'Guide de publication pas à pas et check-list du jour des résultats',
    ],
  },
  {
    version: '2.2.0',
    date: '31/10/2026',
    titre: 'Application Android',
    points: [
      'Application Android (fichier APK) emballant le site avec toutes les données : fonctionne sans connexion',
      'Les QR codes générés dans l’application pointent vers le site public natidja.mmbt.fr',
      'Licence : l’adoption par une institution ne vaut jamais cession des droits d’auteur',
    ],
  },
  {
    version: '2.1.0',
    date: '31/10/2026',
    titre: 'Signature, licence et pages légales',
    points: [
      'Pied de page signé MMBT avec contact, TikTok, Instagram et liens vers les pages légales',
      'Pages Mentions légales, Confidentialité, Conditions d’utilisation, Licence et Journal de bord',
      'Textes juridiques rédigés selon le droit français (propriété intellectuelle, LCEN, RGPD)',
      'Textes alignés sur ceux de mmbt.fr (éditeur à titre personnel, statistiques anonymes de l’hébergeur)',
      'Licence « Tous droits réservés » et licences des composants libres utilisés',
    ],
  },
  {
    version: '2.0.1',
    date: '31/10/2026',
    titre: 'Réparation du déploiement OVH',
    points: [
      'La racine du dépôt redevient le site publié ; le code source est rangé dans source/',
      'Nouvelle commande de publication : npm run publish-site',
    ],
  },
  {
    version: '2.0.0',
    date: '31/10/2026',
    titre: 'Refonte complète',
    points: [
      'Écran d’ouverture animé, compteurs animés, confettis pour les admis',
      'Statistiques nationales et schéma interactif des îles',
      'Attestation avec QR code et page de vérification',
      'Français et arabe (écriture de droite à gauche)',
      'Sécurité renforcée (CSP, HSTS, suppression du faux espace administrateur)',
      'Application installable et utilisable hors-ligne',
    ],
  },
  {
    version: '1.3.0',
    date: '31/10/2026',
    titre: 'Palettes et confort de recherche',
    points: [
      'Quatre palettes de couleurs, grille à trois colonnes sur ordinateur',
      'Candidats affichés instantanément au démarrage, navigation clavier entre les îles',
      'Villages et centres d’examen affichés',
    ],
  },
  {
    version: '1.2.0',
    date: '31/10/2026',
    titre: 'Écoles et centres d’examen officiels',
    points: ['Ajout des établissements et des centres d’examen aux candidats'],
  },
  {
    version: '1.1.0',
    date: '31/10/2026',
    titre: 'Recherche par micro-fichiers',
    points: [
      'Données découpées en petits fichiers (recherche rapide même en 3G)',
      'Recherche insensible aux accents, jeu de 7 000 candidats',
    ],
  },
  {
    version: '1.0.0',
    date: 'Fin octobre 2026',
    titre: 'Première mise en ligne',
    points: [
      'Mise en place de l’hébergement OVH et du dépôt de code Git',
      'Première version publique de Ndeze Natidja, issue du travail de conception et de développement mené en amont',
    ],
  },
  {
    version: 'Genèse',
    date: '2025 – 2026',
    titre: 'Conception et développement',
    points: [
      'Conception et développement de l’application, hors dépôt de code, jusqu’à sa première mise en ligne',
      'Priorités : retrouver un candidat en quelques secondes, tenir la charge le jour des résultats, fonctionner même avec un réseau fragile',
    ],
  },
  {
    version: 'Origine',
    date: '2025',
    titre: 'Le point de départ',
    points: [
      'Un dysfonctionnement de l’outil officiel de consultation empêche des élèves de retrouver leur résultat',
      'Ce constat est à l’origine du projet : créer un service simple, rapide et fiable pour que chaque élève retrouve le sien',
    ],
  },
]
