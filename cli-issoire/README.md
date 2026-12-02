# Site du CLI — Club Culture et Loisirs Issoirien

Site vitrine statique (HTML/CSS/JS, sans backend), généré à partir de fichiers de données.

## Où modifier quoi ?

| Je veux… | Fichier à modifier |
|---|---|
| Changer les horaires, le lieu, l'animateur ou le texte d'une activité | `data/activites/<activite>.json` (un fichier par activité) |
| Publier une actualité | `data/actualites/<activite>.json` (un fichier par activité, plus `club.json`) |
| Ajouter une sortie au calendrier | `data/calendrier.json` |
| Ajouter une photo à la galerie | `data/galerie.json` |
| Changer adresse, téléphone, e-mail, lien « Espace adhérent », chiffres clés | `data/site.json` |
| Compléter le bureau et les responsables | `data/equipe.json` |

Les champs `null` ou vides s'affichent « À compléter » sur le site.

### Publier une actualité (exemple)
Ouvrir `data/actualites/informatique.json` et ajouter, en tête de liste :

```json
{
  "id": "info-nouveau-module",
  "date": "2026-11-05",
  "titre": "Titre de l'actualité",
  "texte": "Quelques lignes de texte.",
  "lien": { "texte": "En savoir plus", "url": "https://..." }
}
```
Champs facultatifs : `dateLabel` (texte libre à la place de la date), `lien` (un bouton), `liens` (une liste de liens).
Pour une activité sans fichier d'actualités, créer `data/actualites/<slug-de-l-activite>.json` contenant `[ ... ]`.

## Photos et logo
Toutes les images sont hébergées avec le site, dans `public/img/` :
- `club/` : photos des albums du club (voyages 2024 et 2025) ;
- `activites/` : images issues des contenus du club (vidéo informatique, séjour vélo) ;
- `illustrations/` : photos libres de droits (Unsplash) affichées avec la mention « Photo d'illustration », à remplacer par des photos des séances dès qu'elles existent ;
- `fond/chaine-des-puys.jpg` : image de fond (plein écran sur l'accueil, en dégradé dans les coins des autres pages). Photo provisoire : la remplacer par celle du club en gardant le même nom (versions `-m.jpg` et `.jpg`) ;
- `logo-cli.png` et `logo-cli@2x.png` : le logo officiel du club ;
- `logo-ville-issoire.png` : le logo de la Ville d'Issoire (pied de page, sans lien).

Chaque photo existe en deux tailles : `nom-m.jpg` (720 px) et `nom.jpg` (1600 px). Dans les données, on écrit le chemin sans extension, par exemple `"club/der24-25"`.
Pour remplacer une illustration par une vraie photo : déposer les deux fichiers dans `public/img/…`, mettre le chemin dans `photos` de l'activité et passer `"illustration"` à `false`.

## Couleurs
Couleurs de la charte officielle du logo (Créambulle, 2017) — 4 couleurs, dans `data/themes.json` : rouge `#DA4725` (R218 V71 B37, Convivialité), bleu `#0095DA` (R0 V149 B218, Solidarité et Nouvelles technologies), vert `#50B848` (R80 V184 B72, Sorties), jaune `#FFC20E` (R255 V194 B14, Ateliers). Chaque thème a une couleur vive (`couleur`), une version foncée lisible pour le texte (`fonce`) et une teinte claire (`teinte`).

## Fabriquer le site
```
node build.mjs
```
Écrit les pages dans `dist/`. Netlify exécute cette commande à chaque déploiement (`netlify.toml`).

## Formulaire de contact
Le formulaire utilise Netlify Forms. Chaque choix de la liste « Activité concernée » correspond à un formulaire distinct, `contact-<clé>` (liste dans `data/contacts.json`) : « Une question générale » → `contact-secretariat`, Gymnastique → `contact-gymnastique`, etc.
Pour que chaque message arrive chez le bon responsable : Netlify → Forms → `contact-<clé>` → Settings & usage → Form notifications → Email notification, avec l'adresse du responsable (adresses o2switch à venir). Noter l'adresse dans le champ `email` de `data/contacts.json` pour garder la trace.
Pour ajouter ou modifier un choix : éditer `data/contacts.json` (la clé d'une activité doit être son slug pour que le bouton « Venir essayer » la présélectionne).

## Équipe (page Le club)
`data/equipe.json` : `bureau` (rôle + nom), `comite` (liste de noms), `responsables` (activité, libellé, nom). Aucune photo de visage n'est affichée sans accord écrit : une silhouette est utilisée par défaut.

## Liens PDF des activités
Le nombre de liens (`liens` / documents) par activité n'est pas limité : on peut en mettre 4, 5 ou plus.
