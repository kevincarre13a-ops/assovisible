/* ============================================================
   DIAGONALE SPORTS 89 — CONTENUS DU SITE
   Ce fichier est le seul à modifier pour mettre à jour le site :
   activités, agenda, résultats, actualités, galerie, bureau, chiffres, histoire.
   Les entrées marquées  placeholder: true  sont des textes d'attente
   à remplacer par les vraies informations du club.
   ============================================================ */
window.DS89 = {
  club: {
    nom: "Diagonale Sports 89",
    creation: 2012,                       /* année de déclaration en préfecture (RNA) */
    /* Siège : le Journal officiel indique un transfert à Auxerre en juillet 2024.
       Adresse postale exacte à confirmer avec le club avant publication. */
    adresse: "Auxerre (89000) — adresse postale à confirmer",
    tel: "06 67 56 00 50",
    email: "jc.charles89@orange.fr",
    rna: "W891003707",
    siren: "819 579 913",
    footeo: "https://diagonale-sports-89.footeo.com"
  },

  /* Photo plein écran du héro de l'accueil (laisser vide = fond graphique) */
  hero: "img/hero.jpg",

  /* Chiffres clés : value = nombre ; null = à compléter (affiche « — »).
     calc: "anciennete" = nombre d'années depuis club.creation (se met à jour tout seul). */
  chiffres: [
    { calc: "anciennete", label: "Ans d'existence (depuis 2012)" },
    { value: 89, label: "Yonne, Bourgogne-Franche-Comté" },
    { calc: "savoirFaire", label: "Animations prévues par nos statuts (loto goal, stages, tournois…)" },
    { value: 10000, prefix: "+", label: "Visites sur le site Footeo du club (trophée Footeo)" },
    { value: null, label: "Adhérents — à compléter" }
  ],

  /* Frise : d'après le Journal officiel des associations et le site Footeo du club */
  histoire: [
    { annee: "2012", titre: "Naissance du club", texte: "Le 4 mai 2012, l'association est déclarée en préfecture de l'Yonne sous le nom « Foot Événementiel 89 », à Joigny. Son idée : faire vivre le football autrement, par l'événement." },
    { annee: "2014", titre: "Direction Migennes", texte: "L'association déclare le transfert de son siège à Migennes et continue d'organiser des rendez-vous autour du football." },
    { annee: "2017", titre: "Diagonale Sports 89", texte: "Le club change de nom et devient Diagonale Sports 89." },
    { annee: "2021", titre: "Tournoi vétérans en hommage à Antoine Cephas", texte: "Le 27 juin 2021, le club organise un tournoi de foot vétérans (plus de 35 ans) au complexe sportif de Brienon-sur-Armançon, avec la participation de la mairie." },
    { annee: "2024", titre: "Sport et culture, siège à Auxerre", texte: "Nouvel objet déclaré : « animer et organiser des évènements sportifs et culturels ». Le siège est transféré à Auxerre. À la Toussaint, stage de foot U13 avec l'ESF-FC Saint-Florentin." },
    { annee: "2025", titre: "Le foot qui rassemble", texte: "Le 26 février 2025, après-midi sports, jeux et échanges avec les enfants hébergés au CADA Coallia de Vergigny, organisé par Jean-Claude avec l'ESF-FC Saint-Florentin." }
  ],

  /* Ce que le club a prévu de proposer (objet déclaré à sa création, 2012) */
  savoirFaire: [
    "Loto goal", "Soirées foot", "Stages de football", "Voyages sportifs",
    "Tournois en salle", "Tournois adultes et jeunes", "Rencontres de football",
    "Location de matériel de foot", "Location de mini-bus", "Web TV foot", "Journal sportif"
  ],

  /* Activités : textes tirés des actualités publiées par le club. Les infos pratiques restent à confirmer. */
  activites: [
    {
      id: "stages",
      titre: "Stages de foot",
      sous: "Jeunes · U13",
      img: "img/photos/entrainement-atelier.jpg",
      texte: "Pendant les vacances de la Toussaint 2024, stage U13 au club ESF-FC Saint-Florentin : perfectionnement, tests, règles du foot, initiation cécifoot et foot-pétanque. Pour finir : tournoi en salle et goûter.",
      public: "U13 (stage Toussaint 2024) — autres catégories à confirmer",
      jours: "Vacances scolaires — prochaines dates à confirmer",
      horaires: "14h – 17h lors du stage 2024",
      lieu: "Saint-Florentin (89)",
      tarif: "À confirmer",
      placeholder: true
    },
    {
      id: "tournois",
      titre: "Tournois",
      sous: "Vétérans · foot à 7",
      img: "img/photos/tournoi-veterans-coupe.jpg",
      texte: "Le club organise des tournois, comme le tournoi de foot vétérans (plus de 35 ans) du 27 juin 2021 à Brienon-sur-Armançon : matchs de 9h à 17h, buvette et repas sur place, musique.",
      public: "Vétérans de plus de 35 ans (édition 2021)",
      jours: "Selon l'agenda",
      horaires: "Selon l'agenda",
      lieu: "Yonne (89)",
      tarif: "À confirmer",
      placeholder: true
    },
    {
      id: "initiations",
      titre: "Initiations & découvertes",
      sous: "Jouer autrement",
      img: "img/photos/stage-cecifoot.jpg",
      texte: "Cécifoot les yeux bandés, foot-pétanque, « Foot and the Basket — un jeu, deux sports », séance de stretching avec une joueuse de l'AJA : le club aime faire découvrir le foot sous d'autres angles.",
      public: "À confirmer",
      jours: "Selon l'agenda",
      horaires: "Selon l'agenda",
      lieu: "Yonne (89)",
      tarif: "À confirmer",
      placeholder: true
    },
    {
      id: "solidaire",
      titre: "Le foot qui rassemble",
      sous: "Partage",
      img: "img/photos/affiche-cada-2025.jpg",
      texte: "Sports, jeux, partages et échanges : le 26 février 2025, un après-midi pour les 6-13 ans avec les enfants hébergés au CADA Coallia de Vergigny, clôturé par un goûter.",
      public: "Enfants de 6 à 13 ans (édition 2025)",
      jours: "Selon l'agenda",
      horaires: "14h – 17h lors de l'édition 2025",
      lieu: "Vergigny (89)",
      tarif: "À confirmer",
      placeholder: true
    },
    {
      id: "walking-football",
      titre: "Walking football",
      sous: "Le football en marchant",
      texte: "Le jeu du football, sans course : on marche, on touche le ballon, on marque. Diagonale Sports 89 figure sur la liste des clubs de l'association française de football en marchant.",
      public: "À confirmer avec le club",
      jours: "À confirmer",
      horaires: "À confirmer",
      lieu: "À confirmer",
      tarif: "À confirmer",
      placeholder: true
    }
  ],

  /* Agenda : date au format AAAA-MM-JJ (ou null si à confirmer). dateTexte remplace l'affichage de la date.
     archive: true => « Archives » */
  agenda: [
    {
      titre: "Prochain rendez-vous du club",
      date: null,
      lieu: "Yonne (89)",
      texte: "Date, horaire et lieu à confirmer par le club. Remplacez cette entrée dans data/data.js.",
      archive: false,
      placeholder: true
    },
    { titre: "Foot and the Basket — un jeu, deux sports", date: "2025-03-05", lieu: "Saint-Florentin (89)", texte: "« Save the date » annoncé par le club : Foot and the Basket débarque à Saint-Florentin.", archive: true },
    { titre: "Après-midi sports et jeux au CADA Coallia", date: "2025-02-26", lieu: "Vergigny (89)", texte: "De 14h à 17h, pour les 6-13 ans : sports, jeux, partages, échanges, et un goûter à la fin. Avec l'ESF-FC Saint-Florentin.", archive: true },
    { titre: "Stage de foot U13 — vacances de la Toussaint", date: "2024-10-29", dateTexte: "Du 29 oct. au 2 nov. 2024", lieu: "Saint-Florentin (89)", texte: "Perfectionnement, tests, règles du foot, initiation cécifoot et foot-pétanque. Tournoi en salle au gymnase et pot de l'amitié le dernier jour.", archive: true },
    { titre: "Tournoi foot vétérans — hommage à Antoine Cephas", date: "2021-06-27", lieu: "Complexe sportif de Brienon-sur-Armançon (89)", texte: "De 9h à 17h, pour les plus de 35 ans. Buvette et repas sur place, avec la participation de la mairie de Brienon-sur-Armançon.", archive: true }
  ],

  resultats: [
    /* exemple :
    { date: "2026-03-14", competition: "Tournoi amical", score: "Diagonale 4 – 3 Adversaire", texte: "Compte rendu…" } */
  ],

  /* Actualités reprises du site Footeo du club (titres et contenus publiés par le club) */
  actus: [
    {
      titre: "Le club ESF de Saint-Florentin au CADA Coallia de Vergigny",
      date: "2025-02-24",
      img: "img/photos/affiche-cada-2025.jpg",
      texte: "Mercredi 26 février, moment de partage pour les 6-13 ans : le club va à la rencontre des enfants hébergés au CADA Coallia de Vergigny. Au rendez-vous : partages, sports, jeux, échanges, et un goûter pour finir.",
      lien: "https://diagonale-sports-89.footeo.com/actualite/2025/02/24/mercredi-26-fevrier-le-football-club-esf-de-saint-florentin-au-.html",
      lienTexte: "Lire sur le site Footeo du club"
    },
    {
      titre: "Séance de stretching avec une joueuse de l'AJA",
      date: "2025-02-23",
      img: "img/photos/stretching-aja.jpg",
      texte: "Préparation physique : une séance de stretching réalisée par Aboubakar, stagiaire BPJEPS, avec une joueuse de l'AJA.",
      lien: "https://diagonale-sports-89.footeo.com/actualite/2025/02/23/seance-de-stretching-avec-une-joueuse-de-l-aja.html",
      lienTexte: "Lire sur le site Footeo du club"
    },
    {
      titre: "Stage de foot U13 de la Toussaint 2024 à l'ESF-FC Saint-Florentin",
      date: "2025-02-22",
      img: "img/photos/affiche-stage-toussaint-2024.jpg",
      texte: "Au programme pour les U13 : perfectionnement, tests, règles du foot, initiation cécifoot et initiation foot-pétanque. Le stage s'est terminé par un tournoi en salle et un goûter.",
      lien: "https://diagonale-sports-89.footeo.com/actualite/2025/02/22/stage-de-foot-u13-toussaint-2024-au-club-esf-fc-saint-florentin.html",
      lienTexte: "Lire sur le site Footeo du club"
    },
    {
      titre: "Foot and the Basket : un jeu, deux sports",
      date: "2025-02-24",
      img: "img/photos/affiche-foot-and-the-basket.jpg",
      texte: "Venez découvrir Foot and the Basket. Save the date : le jeu débarque à Saint-Florentin le mercredi 5 mars 2025.",
      lien: "https://diagonale-sports-89.footeo.com/",
      lienTexte: "Voir le site Footeo du club"
    },
    {
      titre: "Diagonale Sports 89 référencé parmi les clubs de walking football",
      date: null,
      texte: "Le club figure sur la liste des clubs de l'association française de football en marchant. Jean-Claude en est le référent.",
      lien: "https://www.walkingfootballfrance.com/club/association-diagonale-sport-89",
      lienTexte: "Voir la fiche du club"
    }
  ],

  /* Galerie : photos publiées par le club sur son site Footeo.
     Accord du club (et droit à l'image des personnes) à confirmer avant mise en ligne définitive. */
  galerie: [
    { categorie: "Tournoi vétérans", titre: "Les équipes du tournoi vétérans à 7", src: "img/photos/tournoi-veterans-equipes.jpg" },
    { categorie: "Tournoi vétérans", titre: "La coupe du tournoi", src: "img/photos/tournoi-veterans-coupe.jpg" },
    { categorie: "Stage Toussaint 2024", titre: "Initiation cécifoot", src: "img/photos/stage-cecifoot.jpg" },
    { categorie: "Entraînements", titre: "Atelier technique avec Aboubakar, stagiaire BPJEPS APT", src: "img/photos/entrainement-atelier.jpg" },
    { categorie: "Tournoi vétérans", titre: "Remise de coupe", src: "img/photos/tournoi-veterans-remise.jpg" },
    { categorie: "Entraînements", titre: "Séance de stretching avec une joueuse de l'AJA", src: "img/photos/stretching-aja.jpg" },
    { categorie: "Tournoi vétérans", titre: "À la buvette du tournoi", src: "img/photos/tournoi-veterans-buvette.jpg" },
    { categorie: "Entraînements", titre: "Conduite de balle", src: "img/photos/entrainement-conduite.jpg" },
    { categorie: "Stage Toussaint 2024", titre: "Cécifoot : jouer les yeux bandés", src: "img/photos/stage-cecifoot-2.jpg" },
    { categorie: "Tournoi vétérans", titre: "Les vainqueurs et leur trophée", src: "img/photos/tournoi-veterans-vainqueurs.jpg" },
    { categorie: "Entraînements", titre: "Consignes avant l'exercice", src: "img/photos/entrainement-consignes.jpg" },
    { categorie: "Entraînements", titre: "Parcours entre les plots", src: "img/photos/entrainement-plots.jpg" },
    { categorie: "Le club", titre: "Entraîneur adjoint en Régional 3, club de Saint-Florentin", src: "img/photos/equipe-saint-florentin.jpg" },
    { categorie: "Affiches", titre: "Affiche du tournoi vétérans, 27 juin 2021", src: "img/photos/affiche-tournoi-veterans-2021.jpg" },
    { categorie: "Affiches", titre: "Affiche du stage U13, Toussaint 2024", src: "img/photos/affiche-stage-toussaint-2024.jpg" },
    { categorie: "Affiches", titre: "Affiche de l'après-midi au CADA Coallia, 26 février 2025", src: "img/photos/affiche-cada-2025.jpg" }
  ],

  /* Vidéos publiées par le club (hébergées sur Dailymotion) */
  videos: [
    { titre: "Initiation cécifoot", img: "img/photos/video-x9f17ig.jpg", lien: "https://www.dailymotion.com/video/x9f17ig" },
    { titre: "Séance de stretching avec une joueuse de l'AJA, réalisée par Aboubakar", img: "img/photos/video-x9f16ls.jpg", lien: "https://www.dailymotion.com/video/x9f16ls" }
  ],

  /* Organigramme publié par le club sur son site Footeo (février 2025) */
  bureau: [
    { nom: "Jean-Claude Charles-Félicité", role: "Président · entraîneur" },
    { nom: "Anne Charles-Félicité", role: "Secrétaire" },
    { nom: "Sophie Montagne", role: "Membre du bureau · bénévole" },
    { nom: "Nohaly Charles-Félicité", role: "Membre du bureau · bénévole · référente BPJEPS" },
    { nom: "Aboubakar Sidinho Njutap-Mvoui Potoutou", role: "Stagiaire BPJEPS APT" }
  ]
};
