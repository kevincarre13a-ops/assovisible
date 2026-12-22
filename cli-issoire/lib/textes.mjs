// Textes et photos des pages générales du site, modifiables dans l'espace administrateur.
// Chaque champ : [clé, libellé, valeur d'origine, options]. type : court (par défaut), long ou photo.
// Écriture enrichie : *gras*, adresses e-mail, sites et téléphones cliquables, {mots} remplacés par les coordonnées.
const T = (cle, libelle, valeur, o = {}) => ({ cle, libelle, valeur, type: 'court', ...o });
const L = (cle, libelle, valeur, o = {}) => ({ cle, libelle, valeur, type: 'long', ...o });
const P = (cle, libelle, valeur) => ({ cle, libelle, valeur, type: 'photo' });
const G = (titre) => ({ groupe: titre });

export const PAGES_TEXTES = [
  {
    id: 'accueil', page: 'index.html', titre: 'Accueil', icone: '🏠',
    champs: [
      G('Haut de la page'),
      T('accueil.lieu', 'Petite étiquette sous le logo', 'Issoire · Puy-de-Dôme'),
      L('accueil.accroche', "Phrase d'accueil", 'Des loisirs, de la culture et des amis à Issoire, si vous aimez bouger, créer et partager.'),
      P('accueil.fond', 'Grande photo de fond (accueil et haut des pages)', 'fond/chaine-des-puys'),
      G('Les activités'),
      T('accueil.activites.titre', 'Titre', 'Nos activités'),
      L('accueil.activites.texte', 'Texte', 'Cliquez sur une activité pour voir les jours, les horaires et le lieu.'),
      G('Les thèmes'),
      T('accueil.themes.surtitre', 'Petit titre', 'Nos 5 thèmes'),
      T('accueil.themes.titre', 'Titre', 'Cinq univers aux couleurs du club'),
      G('Les actualités'),
      T('accueil.actus.surtitre', 'Petit titre', 'Dernières actualités'),
      T('accueil.actus.titre', 'Titre', 'Ça se passe au club'),
      G("Le cadre « Espace adhérent »"),
      T('accueil.adherent.titre', 'Titre', 'Vous êtes adhérent ?'),
      L('accueil.adherent.texte', 'Texte', 'Retrouvez votre espace personnel : il est géré à part de ce site.')
    ]
  },
  {
    id: 'club', page: 'le-club.html', titre: 'Le club', icone: '🏛️',
    champs: [
      G('Haut de la page'),
      T('club.titre', 'Titre', "Un club chaleureux, au cœur d'Issoire"),
      L('club.intro', 'Phrase de présentation', 'Le Club Culture et Loisirs Issoirien réunit chaque semaine des adhérents venus partager des activités, des sorties et de bons moments.'),
      P('club.bandeau1', 'Photo du haut n° 1', 'club/der24-06'),
      P('club.bandeau2', 'Photo du haut n° 2', 'club/der24-14'),
      P('club.bandeau3', 'Photo du haut n° 3', 'club/dole-29'),
      P('club.bandeau4', 'Photo du haut n° 4', 'club/yvo-22'),
      G('Qui sommes-nous ?'),
      T('club.presentation.titre', 'Titre', 'Qui sommes-nous ?'),
      L('club.presentation.texte', 'Texte', "Le *Club Culture et Loisirs Issoirien (CLI)* est une association bien connue des Issoiriens. Elle a pour but d'organiser, dans un esprit convivial et solidaire, des activités culturelles et de loisirs.\n\nResponsables et animateurs se donnent pour mission d'assurer un rôle d'acteur social au cœur de la cité.\n\nLe club est installé à la *{lieu}*, {adresse}."),
      P('club.photo1', 'Grande photo', 'club/der24-06'),
      T('club.photo1.alt', 'Ce que montre la grande photo', 'Les randonneurs du CLI réunis pour une photo de groupe, voyage 2024'),
      P('club.photo2', 'Petite photo n° 1', 'club/der24-14'),
      T('club.photo2.alt', 'Ce que montre la petite photo n° 1', 'Déjeuner en terrasse pendant le voyage 2024'),
      P('club.photo3', 'Petite photo n° 2', 'club/der24-16'),
      T('club.photo3.alt', 'Ce que montre la petite photo n° 2', 'Pause conviviale en terrasse, voyage 2024'),
      G('Nos valeurs'),
      T('club.valeurs.titre', 'Titre', 'Ce qui nous rassemble'),
      T('club.valeur1.titre', 'Valeur n° 1 : titre', 'Convivialité'),
      L('club.valeur1.texte', 'Valeur n° 1 : texte', "Le club est animé dans un esprit convivial : on vient pour s'amuser, apprendre et rencontrer du monde."),
      T('club.valeur2.titre', 'Valeur n° 2 : titre', 'Solidarité'),
      L('club.valeur2.texte', 'Valeur n° 2 : texte', "Un esprit solidaire, jusque dans l'activité Les Voix d'Yss qui prête sa voix aux personnes empêchées de lire."),
      T('club.valeur3.titre', 'Valeur n° 3 : titre', 'Culture et loisirs'),
      L('club.valeur3.texte', 'Valeur n° 3 : texte', "Le but de l'association : organiser des activités culturelles et de loisirs pour tous."),
      T('club.valeur4.titre', 'Valeur n° 4 : titre', 'Entraide'),
      L('club.valeur4.texte', 'Valeur n° 4 : texte', 'Dans les ateliers, les plus expérimentés aident les débutants : on avance ensemble, sans compétition.')
    ]
  },
  {
    id: 'histoire', page: 'le-club.html', titre: "L'histoire du club", icone: '📜',
    champs: [
      G('Le récit'),
      T('histoire.titre', 'Titre', "L'histoire du CLI"),
      T('histoire.partie1.titre', 'Partie 1 : titre', "L'idée de randonneurs"),
      L('histoire.partie1.texte', 'Partie 1 : texte', "L'association a été fondée en 1999 par un groupe d'amateurs de randonnée souhaitant organiser des activités culturelles et de loisirs pour adultes dans un esprit de convivialité et de solidarité."),
      L('histoire.partie1.citation', 'Partie 1 : témoignage', "« Tout a commencé pendant une randonnée. On était un groupe de marcheurs qui se retrouvait pour des balades sur la journée et qui voulait élargir leurs horizons en organisant des sorties de trois à cinq jours dans nos montagnes. Le CLI est né. »"),
      T('histoire.partie1.auteur', 'Partie 1 : qui parle ?', 'Michel Denoux, membre fondateur'),
      T('histoire.partie2.titre', 'Partie 2 : titre', 'Premiers ateliers chez des particuliers'),
      L('histoire.partie2.texte', 'Partie 2 : texte', "Avant de s'installer à la Maison des associations en 2003, le CLI a navigué entre le Centre Pomel et la Maison des jeunes."),
      L('histoire.partie2.citation', 'Partie 2 : témoignage', "« On a même fait de la ferronnerie, mais cela n'a pas tenu car cela demandait trop de moyens. Le théâtre a aussi fait une brève apparition. »\n\n« Au début, les cours d'informatique se faisaient chez un particulier qui avait un bureau équipé. Et le premier livre audio a été enregistré chez Michel, c'était un sketch dans un bar. »"),
      T('histoire.partie2.auteur', 'Partie 2 : qui parle ?', 'Jean Gay'),
      T('histoire.partie3.titre', 'Partie 3 : titre', 'Un bêtisier en préparation…'),
      L('histoire.partie3.texte', 'Partie 3 : texte', "Deux fois par semaine, l'atelier Les Voix d'Yss se retrouve pour enregistrer des livres audio. Ceux-ci sont ensuite prêtés à des personnes empêchées de lire."),
      L('histoire.partie3.citation', 'Partie 3 : témoignage', "« On a enregistré un livre de 600 pages. Un an de travail pour 10-12 heures d'écoute. Forcément, il y a eu des loupés, et donc des fous rires. J'avais d'ailleurs commencé à faire un bêtisier avec tous ces enregistrements ! »"),
      T('histoire.partie3.auteur', 'Partie 3 : qui parle ?', 'Jean Chappe'),
      L('histoire.conclusion', 'Conclusion', 'Le club multi-activités Culture et Loisirs Issoirien est devenu un acteur incontournable de la vie associative issoirienne.'),
      G('La photo souvenir'),
      P('histoire.photo', 'Photo', 'club/veterans-1999'),
      T('histoire.photo.alt', 'Ce que montre la photo', 'Photo de groupe des membres du club en 1999'),
      L('histoire.photo.legende', 'Légende sous la photo', 'Photo souvenir des « vétérans » de 1999. Merci à Stan Surowka.'),
      G('Les grandes dates'),
      L('histoire.dates', 'Les dates du club', "1999 : Fondation du Club Culture et Loisirs Issoirien par un groupe de randonneurs.\n2003 : Installation à la Maison des associations, après le Centre Pomel et la Maison des jeunes.\nMars 2004 : Naissance des Voix d'Yss, à l'initiative d'Andrée Malet, avec l'aide logistique de Michel Denoux.\nAujourd'hui : {adherents} adhérents, {activites} activités et des bénévoles qui animent le club toute la semaine.", { aide: 'Une ligne par date : la date, puis deux points, puis le texte. Exemple : 2003 : Installation à la Maison des associations.' }),
      G('Les fondateurs'),
      T('histoire.fondateurs.titre', 'Titre n° 1', 'Les membres fondateurs (le bureau)'),
      L('histoire.fondateurs.noms', 'Noms', 'Michel Denoux · Paul Dumas · Madeleine Fouihloux · Monique Toribio · Guy Vignal'),
      T('histoire.conseil.titre', 'Titre n° 2', "Avec ceux du premier conseil d'administration"),
      L('histoire.conseil.noms', 'Noms', 'Henry Cambon · Michèle Chaumés · Hélène Cornand · Nicole Gergois · René Langlois · François Lemoine · Gisèle Rieuf')
    ]
  },
  {
    id: 'equipe', page: 'le-club.html', titre: "Présentation de l'équipe", icone: '🤝',
    champs: [
      T('equipe.titre', 'Titre', 'Ceux qui font vivre le club'),
      L('equipe.texte', 'Texte', "Le club fonctionne grâce à ses bénévoles : le bureau, le comité d'administration et les responsables d'activités.")
    ]
  },
  {
    id: 'actualites', page: 'actualites.html', titre: 'Page Actualités', icone: '📰',
    champs: [
      T('actualites.titre', 'Titre', 'Les nouvelles du club'),
      L('actualites.intro', 'Phrase de présentation', 'Chaque activité a ses propres publications. Filtrez par activité pour ne voir que ce qui vous intéresse.')
    ]
  },
  {
    id: 'galerie', page: 'galerie.html', titre: 'Page Galerie', icone: '📷',
    champs: [
      T('galerie.titre', 'Titre', 'Le club en images'),
      L('galerie.intro', 'Phrase de présentation', 'Voyages, randonnées et moments partagés : les photos de nos adhérents, classées par activité.'),
      P('galerie.bandeau1', 'Photo du haut n° 1', 'club/der24-25'),
      P('galerie.bandeau2', 'Photo du haut n° 2', 'club/dole-10'),
      P('galerie.bandeau3', 'Photo du haut n° 3', 'galerie/dessin-peinture-02'),
      P('galerie.bandeau4', 'Photo du haut n° 4', 'illustrations/jeux-de-societe'),
      T('galerie.albums.titre', 'Albums : titre', 'Albums photo des voyages'),
      L('galerie.albums.texte', 'Albums : texte', 'Les albums complets des voyages des randonneurs, jour après jour.')
    ]
  },
  {
    id: 'contact', page: 'contact.html', titre: 'Page Contact', icone: '✉️',
    champs: [
      G('Haut de la page'),
      T('contact.titre', 'Titre', 'Nous contacter, nous rejoindre'),
      L('contact.intro', 'Phrase de présentation', 'Une question ? Une envie de venir essayer ? Écrivez-nous, appelez-nous ou passez le samedi matin.'),
      P('contact.bandeau1', 'Photo du haut n° 1', 'club/der24-29'),
      P('contact.bandeau2', 'Photo du haut n° 2', 'club/dole-25'),
      G('Pour rejoindre le club'),
      L('contact.etape1', 'Étape 1', '*Venez nous rencontrer* à la permanence {permanence}.'),
      L('contact.etape2', 'Étape 2', '*Essayez une activité* : indiquez celle qui vous tente, nous vous orienterons.'),
      L('contact.etape3', 'Étape 3', '*Inscrivez-vous* : les inscriptions ont lieu à la rentrée, fin août et début septembre.'),
      L('contact.pieces', "Pièces à fournir et modalités d'inscription", '', { aide: "Tant que cette case est vide, le site affiche « À compléter par le bureau »." }),
      G('Le formulaire'),
      T('contact.formulaire.titre', 'Titre', 'Écrivez-nous'),
      L('contact.formulaire.texte', 'Texte', "Remplissez le formulaire : votre message est transmis directement au responsable de l'activité choisie (ou au secrétariat pour une question générale).")
    ]
  },
  {
    id: 'bandeau', page: 'index.html', titre: 'Bas de toutes les pages', icone: '⬇️',
    champs: [
      G('Le bandeau jaune'),
      T('essai.titre', 'Titre', "Envie d'essayer ? Venez nous rencontrer !"),
      T('essai.titreClub', 'Titre sur la page « Le club »', 'Envie de nous rejoindre ?'),
      L('essai.texte', 'Texte', '*Passez à la permanence {permanence}, ou appelez-nous au {telephonePermanence} durant les horaires de la permanence.* On vous présente les activités, vous choisissez celle qui vous plaît.'),
      G('Le pied de page'),
      L('pied.texte', 'Phrase sous le logo', "Culture et loisirs à Issoire. Une association pour personnes actives, au cœur d'Issoire.")
    ]
  },
  {
    id: 'mentions', page: 'mentions-legales.html', titre: 'Mentions légales', icone: '⚖️',
    champs: [
      T('mentions.directeur', 'Directeur ou directrice de la publication', '', { aide: "En général, le nom du président ou de la présidente. Tant que la case est vide, le site affiche « À compléter »." }),
      T('mentions.numero', "Numéro de l'association (RNA ou SIRET)", '', { aide: "Tant que la case est vide, le site affiche « À compléter »." }),
      L('mentions.donnees', 'Données personnelles', "Le formulaire de contact recueille votre nom, votre adresse e-mail, votre téléphone (facultatif) et votre message. Ces données servent uniquement à répondre à votre demande. Elles ne sont ni vendues ni cédées, et sont conservées le temps nécessaire au traitement de votre demande. Le formulaire est traité par le service Netlify Forms.\n\nConformément au règlement général sur la protection des données (RGPD) et à la loi « Informatique et libertés », vous disposez d'un droit d'accès, de rectification, d'effacement, d'opposition et de portabilité. Pour l'exercer, écrivez à {email}. Vous pouvez aussi saisir la CNIL (https://www.cnil.fr/fr/plaintes)."),
      L('mentions.cookies', 'Cookies et suivi', "Ce site n'utilise aucun cookie de suivi ni outil de mesure d'audience. L'espace administrateur, réservé au club, utilise uniquement un cookie technique de connexion. Les polices et les photos sont hébergées avec le site. Seul le plan de la page Contact est fourni par OpenStreetMap, qui peut recevoir votre adresse IP lors de son affichage."),
      L('mentions.photos', 'Photographies', "Les photos de sorties, de voyages et de la vie du club proviennent des albums des adhérents du club (voyages 2024 et 2025). L'image de fond de la Chaîne des Puys, les photos de danse (dont celle de l'équipe de Dansons Ensemble), de modelage, de vannerie et de marqueterie, les illustrations des Nouvelles technologies et des Voix d'Yss, le logo du club et celui de la Ville d'Issoire ont été fournis par le club. La photo souvenir des « vétérans » de 1999 (page Le club) est due à Stan Surowka. L'illustration du peloton cycliste est une image créée par intelligence artificielle par le responsable de la section, avec l'accord des adhérents dont elle s'inspire.\n\nLes autres photos marquées « Photo d'illustration » (gymnastique, pilates, jeux de société et ateliers) proviennent de la banque d'images libre Unsplash (licence Unsplash) : elles ne montrent pas les adhérents du club et pourront être remplacées par des photos des séances.\n\nToute personne reconnaissable qui souhaite le retrait d'une image peut écrire à {email} : elle sera retirée rapidement."),
      L('mentions.propriete', 'Propriété intellectuelle', "Les textes et images du site appartiennent au {nom} ou à leurs auteurs. Le logo et les contenus proviennent de l'ancien site www.cli63.com du club. Polices : Nunito et Atkinson Hyperlegible (licence SIL OFL).")
    ]
  }
];

export const TEXTES_ORIGINE = Object.fromEntries(PAGES_TEXTES.flatMap((p) => p.champs.filter((c) => c.cle).map((c) => [c.cle, c.valeur])));
export const CHAMPS_TEXTES = PAGES_TEXTES.flatMap((p) => p.champs.filter((c) => c.cle));
