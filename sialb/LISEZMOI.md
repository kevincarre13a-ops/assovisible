# Site de la SIALB — mode d'emploi pour alimenter le site

Société Internationale des Amis de La Boétie · maquette multi-pages, sans aucune page « figée » : toutes les rubriques sont des **listes de blocs** lues dans des fichiers de données (`data/`). Pour ajouter, modifier ou supprimer un bloc, on modifie **uniquement le fichier de données** de la liste concernée, de préférence depuis le **back-office** (`/admin/`, voir plus bas). On ne touche jamais à la mise en page (HTML / CSS / JS).

L'architecture suit celle du site historique (décision de l'assemblée générale de novembre 2026) : mêmes rubriques dans le menu, mêmes sections dans chaque page (La SIALB : L'association, Historique, Activités, Partenaires ; Les rencontres : Présentation, Affiches, programmes et contenu ; Études & outils : Biographie, L'œuvre en son siècle, Publications, Bibliographie).

- **Contact technique** : Thomas — thomas@jungleprod.com
- **Hébergement** : Netlify (site statique, aucune étape de build)
- **Formulaire de contact** : Netlify Forms (voir « Formulaire » plus bas)

## Règles communes à tous les fichiers `.json`

1. Un fichier = une liste, rangée sous la clé `items` : `{ "items": [ { ... }, { ... } ] }`. Chaque bloc est un objet `{ ... }` ; les blocs sont séparés par une virgule. (Ce format est celui qu'utilise le back-office.)
2. Les textes sont entre guillemets `"..."`. Une apostrophe `'` est autorisée ; pour un guillemet droit dans un texte, écrire `\"`. Pour séparer deux paragraphes dans un champ `texte`, écrire `\n\n`.
3. Les dates techniques s'écrivent `AAAA-MM-JJ` (ex. `2026-11-12`). Le champ `dateLibelle` est le texte affiché (ex. « 12 et 13 novembre 2026 »).
4. Un lien s'écrit `{ "label": "Texte du bouton", "url": "https://..." }`. Un fichier à télécharger s'écrit pareil, avec une url relative : `{ "label": "Télécharger le programme", "url": "files/programmes/mon-fichier.pdf" }`.
5. Les images et PDF se déposent dans `assets/img/...` et `files/...`, puis on indique leur chemin dans le champ voulu.
6. Un champ inutile peut être laissé vide (`""`) ou `null` (pour un lien), il n'est alors pas affiché.
7. Après modification, vérifier que le fichier reste valide (virgules, guillemets) : un éditeur comme VS Code souligne les erreurs. En cas d'erreur, la liste affiche « momentanément indisponible ».
8. Les blocs marqués `"attente": true` sont des **textes d'attente** : ils s'affichent avec une pastille « Texte d'attente » et un cadre en pointillés. Les remplacer par le contenu réel (et supprimer la ligne `"attente": true`).

## Liste par liste

### Rencontres — `data/rencontres.json`
Page **Rencontres** et mise en avant automatique sur l'**Accueil** : la rencontre dont `dateDebut` est la plus récente est affichée en tête et sur l'accueil (« Dernière rencontre », ou « Prochaine rencontre » si sa date est dans le futur). L'ordre dans le fichier n'a pas d'importance.

| Champ | Contenu |
|---|---|
| `id` | numéro de la rencontre (ex. `"12"`) |
| `numero` | « Douzièmes Rencontres La Boétie » |
| `titre`, `sousTitre` | thème de la rencontre |
| `dateDebut`, `dateFin` | `AAAA-MM-JJ` (sert au tri) |
| `dateLibelle` | date affichée |
| `lieu` | lieu |
| `organisateurs` | qui organise |
| `texte` | présentation, programme résumé |
| `affiche` | image de l'affiche (ex. `assets/img/affiches/rencontre-12.jpg`) ; vide = numéro en chiffres romains |
| `fichier` | programme PDF `{label, url}` |
| `liens` | liste de liens supplémentaires `[{label, url}]` |

### Agenda — `data/agenda.json`
Page **Agenda** : les événements à venir (ou sans date) sont en premier, les événements passés ensuite. Le classement est automatique d'après `date`.

| Champ | Contenu |
|---|---|
| `id` | identifiant libre, unique |
| `date`, `dateFin` | `AAAA-MM-JJ` (`dateFin` facultatif) ; `date` vide = « à venir » |
| `dateLibelle` | date affichée |
| `precision` | `"mois"` si seul le mois est connu |
| `titre`, `lieu`, `description` | texte de la carte |
| `lien` | bouton `{label, url}` |

### Bureau — `data/bureau.json`
Bloc « Le bureau de la SIALB » (page SIALB). Champs : `nom`, `role`, `groupe` (« Bureau », « Membre d'honneur », « Présidents d'honneur » : les groupes s'affichent dans l'ordre d'apparition), `photo` (chemin de l'image, vide = initiales), `texte` (présentation), `lien` (facultatif).

### Histoire — `data/histoire.json`
Bloc « Histoire de la SIALB » (texte simple, du plus récent au plus ancien). Champs : `annee`, `texte`.

### Partenaires — `data/partenaires.json`
Grille « Les partenaires de la SIALB » (page SIALB ; les universités sont aussi reprises sur l'Accueil). Champs : `nom`, `groupe` (« À Sarlat », « Organismes universitaires »… un nouveau nom crée un nouveau groupe), `logo` (déposer le fichier dans `assets/img/partenaires/`), `url`.

### La SIALB — `data/sialb-blocs.json`
Blocs « Présentation de la SIALB » (section L'association), « Adhérer à la SIALB » (section L'association) et « Avec le Lycée Pré de Cordy » (section Activités). Champs : `id` (`presentation`, `adherer`, `lycee` : c'est lui qui place le bloc dans la bonne section, ne pas le modifier), `titre`, `texte`, `image` (facultatif), `lien`.

### Frise chronologique — `data/frise.json`
Affichée sur l'**Accueil** et rappelée dans **Études & outils > Biographie**. Elle ne contient que la vie de La Boétie, l'histoire de l'œuvre et les découvertes de manuscrits. Champs : `annee`, `categorie` (`"vie"` = vie de La Boétie 1530-1563 ; `"oeuvre"` = œuvre et éditions ; `"reception"` = réception et manuscrits retrouvés), `titre`, `texte`. Les repères s'affichent dans l'ordre du fichier : pour signaler une nouvelle découverte, ajouter un repère à la bonne place.

### Études & outils — `data/etudes/`
Chaque liste est un fichier distinct, géré séparément.

| Section de la page | Fichier | Champs principaux |
|---|---|---|
| Biographie | `biographie.json` (suivie de la frise) | `titre`, `auteur`, `categorie`, `texte`, `image`, `lien` |
| L'œuvre en son siècle | `manuscrits.json` (manuscrits du Discours) | `numero`, `categorie`, `titre`, `cote`, `texte`, `image`, `lien`, `mention` (ex. « Non consultable en ligne ») |
| L'œuvre en son siècle | `imprimes.json` (éditions imprimées du XVIe siècle) | mêmes champs que `manuscrits.json` |
| L'œuvre en son siècle | `montaigne-editeur.json` | mêmes champs que `biographie.json` |
| Publications | `publications.json` | `collection` (regroupe les volumes), `numero`, `date`, `titre`, `auteur`, `texte`, `lien` |
| Bibliographie | `bibliographie.json` | `titre`, `auteur`, `texte`, `lien` |
| Bibliographie | `sitographie.json` | `titre`, `categorie`, `texte`, `lien` |

### Carnets — `data/carnets.json`
Une seule liste, comme sur le site historique. Champs : `titre`, `auteur`, `dateLibelle`, `texte`, `fichier`, `lien`. Pour ajouter un texte : déposer le PDF dans `files/carnets/` (ou le téléverser depuis le back-office), puis ajouter un bloc avec `fichier` : `{ "label": "Télécharger l'article (PDF)", "url": "files/carnets/mon-article.pdf" }`.

### Mentions légales — `data/mentions.json`
Champs : `titre`, `texte`. Chaque bloc est une section de la page.

### Titres, introductions et coordonnées
- `data/pages.json` : titre, accroche (`lead`), image d'en-tête et titres de sections de chaque page, texte du héro de l'Accueil (dont la citation).
- `data/site.json` : nom, adresse, courriel, téléphone (laisser vide tant qu'il n'est pas connu), lien d'adhésion HelloAsso, entrées du menu et du pied de page.

## Formulaire de contact (Netlify Forms)
Le formulaire `contact` est détecté automatiquement par Netlify au déploiement (anti-spam « honeypot » intégré). À faire dans l'interface Netlify : *Project configuration → Forms → Form notifications → Add notification → Email* et renseigner l'adresse qui doit recevoir les messages (ex. contact@sialb.fr). Les messages sont aussi consultables dans l'onglet *Forms*.

## Back-office (`/admin/`)

Le back-office (Decap CMS) donne un formulaire en français pour chaque liste : frise, bureau, histoire, partenaires, rencontres, listes d'Études & outils, Carnets, agenda, coordonnées et mentions légales. Il enregistre directement dans les fichiers `data/` du dépôt GitHub, et Netlify republie le site automatiquement. Images et PDF se téléversent depuis le formulaire. Configuration : `admin/config.yml`.

**Mise en service (à faire une fois, par l'agence)**
1. **Branche** : fusionner le travail dans la branche `main`. C'est la branche où le back-office enregistre (`branch` dans `admin/config.yml`).
2. **Déploiement continu** : dans Netlify, relier le projet `sialb-maquette` au dépôt GitHub (*Project configuration → Build & deploy → Link repository*), avec le dossier de base `sialb` et la branche `main`. Chaque enregistrement depuis le back-office republiera alors le site.
3. **Connexion GitHub** : créer une application OAuth GitHub (*GitHub → Settings → Developer settings → OAuth Apps*) avec l'URL de rappel `https://api.netlify.com/auth/done`, puis l'enregistrer dans Netlify (*Project configuration → Access & security → OAuth → Install provider → GitHub*, identifiant et secret de l'application).
4. **Accès des éditeurs** : chaque personne de la SIALB qui modifie le site a besoin d'un compte GitHub avec un accès en écriture au dépôt. Pour la mise en production, prévoir un dépôt dédié au site de la SIALB plutôt que le dépôt de l'agence.
5. **Domaine** : une fois sialb.fr branché, remplacer `sialb-maquette.netlify.app` par `www.sialb.fr` dans `site_domain`, `site_url` et `display_url` de `admin/config.yml`.

Pour essayer le back-office sur un poste sans connexion GitHub : lancer `npx decap-server` à la racine du dépôt, servir le dossier `sialb/` en local et ouvrir `http://localhost:…/admin/`.

## Mettre à jour le site sans back-office
Tout dossier `sialb/` modifié se redéploie tel quel sur Netlify (glisser-déposer du dossier ou déploiement en ligne de commande). Aucune compilation n'est nécessaire.

## Reprise du contenu du site actuel (sialb.fr) : choix et points à valider

Une archive complète du site Wix (pages, captures, images originales, documents) a été réalisée le 18 novembre 2026, avant la résiliation du forfait Wix : voir `archives/sialb-wix-2026-11-18/LISEZMOI.md` à la racine du dépôt.

Contenus repris du site Wix actuel : bureau, histoire, partenaires, Rencontres (programmes PDF, affiches), manuscrits et imprimés, publications, biographie, Carnets, coordonnées. Les logos, dessins du bureau, scans du manuscrit Mériadeck et affiches viennent du site actuel ; les gravures (bandeau, lettrine) de l'édition Bonnefon de 1892 (domaine public) ; la statue et la maison natale proviennent de Wikimedia Commons (licence CC BY-SA 4.0, crédits dans les mentions légales).

**Non repris, volontairement**
- L'ancien « Agenda » ne contenait que des articles de démonstration du modèle Wix (faux titres, « lorem ipsum »). Il a été remplacé par de vraies dates issues des Rencontres.
- Le téléphone « 06 00 00 00 00 » et l'adresse « 14 rue de la SIALB » du site actuel sont des valeurs de démonstration : seule l'adresse de l'Hôtel de Ville de Sarlat et contact@sialb.fr sont utilisés.

**À valider par le bureau**
- *Date de fondation* : le texte de présentation (conservé tel quel) dit « fondée en 2003 », alors que l'historique indique une création en 2001 (enregistrée au Journal officiel le 29 décembre 2001) et une première assemblée générale en 2002.
- *Date de la mort de La Boétie* : le texte d'origine disait « le 18 janvier 1563 » après avoir indiqué qu'il tombe malade en juillet 1563. La date retenue est **le 18 août 1563** (date historique usuelle) ; à confirmer par l'auteur de la biographie.
- *3es Rencontres* : le site actuel les intitule « Servitude volontaire et psychiatrie », le programme PDF « Servitude volontaire et psychanalyse » (titre retenu).
- *Lieu des 11es Rencontres* : non précisé sur le site actuel ; « Bordeaux » est repris du programme PDF.
- *Mentions légales* : le SIREN et le directeur de la publication sont des textes d'attente à confirmer.
- *Portraits du bureau* : les dessins d'origine sont attribués comme sur le site Wix (vérifié sur les captures de l'archive du 18 novembre 2026).
- *Affiche des 9es Rencontres* : aucun visuel exploitable ; une carte typographique la remplace.
- Quelques coquilles du site actuel ont été corrigées (ex. « éditins », « manucrit », « Sécrétaire », « Vejdova » → Vejvoda, « Nicolà » → Nicola Panichi).
- *Sitographie* : vide sur le site historique ; elle reprend les ressources en ligne citées ailleurs sur ce site (Gallica, Bibliothèques Virtuelles Humanistes, British Library, Biblioteca Ambrosiana, Canal-U). La *Bibliographie* reprend les cinq références du site historique.
- Le menu comporte 7 entrées ; **Mentions légales** est accessible depuis le pied de page de toutes les pages.
