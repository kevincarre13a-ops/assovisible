// Description de tout ce qui se modifie dans l'espace administrateur.
// Le serveur s'en sert pour vérifier ce qu'il reçoit ; l'écran s'en sert pour fabriquer les formulaires.
import { CHAMPS_TEXTES } from './textes.mjs';
import { ICONS } from './rendu.mjs';

const c = (nom, type, libelle, o = {}) => ({ nom, type, libelle, ...o });
const LIEN = [
  c('texte', 'court', 'Texte du lien', { requis: true, exemple: 'Voir le programme' }),
  c('url', 'lien', 'Adresse ou document', { requis: true })
];
export const PHOTO_ACTIVITE = [
  c('src', 'photo', 'Photo', { requis: true }),
  c('alt', 'court', 'Ce que montre la photo', { aide: "Quelques mots, lus à voix haute aux personnes malvoyantes. Exemple : Atelier vannerie, tressage d'un panier." }),
  c('illustration', 'case', "Cette photo est une image d'illustration (pas une photo du club)")
];

export const ICONES = [
  ['sparkle', 'Étoile'], ['people', 'Groupe'], ['dumbbell', 'Sport'], ['leaf', 'Nature, bien-être'], ['music', 'Musique, danse'], ['dice', 'Jeux'], ['mic', 'Voix, chant'],
  ['mountain', 'Montagne, marche'], ['bike', 'Vélo'], ['basket', 'Panier'], ['vase', 'Poterie'], ['palette', 'Peinture'], ['brush', 'Pinceau'], ['bulb', 'Idée, mémoire'], ['ruler', 'Travaux manuels'], ['laptop', 'Ordinateur'], ['book', 'Lecture'], ['camera', 'Photo'], ['heart', 'Cœur'], ['smile', 'Sourire']
].filter(([k]) => ICONS[k]);

export const ACTIVITE = [
  c('slug', 'fixe'), c('ordre', 'fixe'),
  c('masquee', 'case', "Masquer cette activité sur le site"),
  c('titre', 'court', "Nom de l'activité", { requis: true, max: 80 }),
  c('theme', 'theme', 'Thème', { requis: true }),
  c('icone', 'icone', 'Petit dessin'),
  c('resume', 'long', 'Phrase de présentation', { requis: true, max: 400, lignes: 3 }),
  c('descriptionTitre', 'court', 'Titre au-dessus du texte (facultatif)'),
  c('description', 'paragraphes', 'Texte de présentation'),
  c('pointsTitre', 'court', 'Titre de la liste « À savoir » (facultatif)'),
  c('points', 'lignes', 'Liste « À savoir »', { aide: "Une information par ligne. Laissez vide s'il n'y en a pas." }),
  c('source', 'long', "D'où viennent ces informations ? (facultatif)", { lignes: 2 }),
  c('seances', 'liste', 'Séances', { un: 'séance', champs: [
    c('intitule', 'court', 'Nom de la séance', { requis: true }),
    c('description', 'long', 'Précision (facultatif)', { lignes: 2 }),
    c('jours', 'court', 'Jours', { exemple: 'Mardi et jeudi' }),
    c('horaires', 'court', 'Horaires', { exemple: '9h30 à 10h30' }),
    c('lieu', 'court', 'Lieu'),
    c('animateurLabel', 'court', 'Fonction de la personne', { exemple: 'Animateur' }),
    c('animateur', 'court', 'Nom de la personne'),
    c('tarif', 'long', 'Tarif', { lignes: 2 }),
    c('note', 'long', 'Remarque (facultatif)', { lignes: 2 })
  ] }),
  c('photos', 'liste', 'Photos', { un: 'photo', champs: PHOTO_ACTIVITE }),
  c('liens', 'liste', 'Liens et documents', { un: 'lien ou document', champs: LIEN }),
  c('niveauxTitre', 'court', 'Titre'),
  c('niveauxIntro', 'long', 'Texte', { lignes: 3 }),
  c('niveaux', 'liste', 'Niveaux', { un: 'niveau', champs: [
    c('nom', 'court', 'Nom court', { requis: true, exemple: 'R1', max: 12 }),
    c('titre', 'court', 'Description courte'),
    c('details', 'lignes', 'Détails', { aide: 'Une information par ligne.' }),
    c('rang', 'nombre', 'Difficulté, de 1 à 4', { min: 1, maxi: 4 })
  ] }),
  c('tableauTitre', 'court', 'Titre du tableau'),
  c('tableau', 'tableau', 'Tableau des cours'),
  c('faits', 'liste', 'Chiffres clés', { un: 'chiffre', champs: [
    c('valeur', 'nombre', 'Chiffre', { requis: true, min: 0, maxi: 999999 }), c('label', 'court', 'Ce que compte ce chiffre', { requis: true }), c('format', 'fixe')
  ] }),
  c('participer', 'objet', 'Comment participer ?', { champs: [
    c('titre', 'court', 'Titre'), c('participer', 'long', 'Texte « Participer »'), c('beneficier', 'long', 'Texte « En bénéficier » (facultatif)')
  ] })
];

export const ACTUALITE = [
  c('id', 'fixe'),
  c('activite', 'activite', 'Activité concernée', { requis: true }),
  c('date', 'date', 'Date', { requis: true, aide: "Elle sert à ranger les actualités : la plus récente s'affiche en premier." }),
  c('dateLabel', 'court', 'Texte à afficher à la place de la date (facultatif)', { exemple: '18 au 22 mai 2026', max: 60 }),
  c('titre', 'court', 'Titre', { requis: true, max: 140 }),
  c('texte', 'long', 'Texte', { requis: true, max: 4000, lignes: 7 }),
  c('photo', 'photo', 'Photo (facultatif)', { retirable: true }),
  c('photoAlt', 'court', 'Ce que montre la photo'),
  c('lien', 'objet', 'Bouton (facultatif)', { champs: LIEN, facultatif: true, aide: 'Un bouton bien visible sous le texte, par exemple « Voir la vidéo ».' }),
  c('liens', 'liste', 'Autres liens et documents (facultatif)', { un: 'lien ou document', champs: LIEN, aide: 'Les liens vers un album Google Photos apparaissent aussi dans la page Galerie.' }),
  c('masquee', 'case', 'Masquer cette actualité sur le site')
];

export const EVENEMENT = [
  c('id', 'fixe'),
  c('activite', 'activite', 'Activité concernée', { requis: true }),
  c('titre', 'court', 'Titre de la sortie', { requis: true, max: 140 }),
  c('date', 'date', 'Date de début', { requis: true }),
  c('fin', 'date', 'Date de fin', { aide: "Laissez vide si la sortie dure une seule journée.", apres: 'date' }),
  c('lieu', 'court', 'Lieu', { exemple: 'Morzine (Haute-Savoie)' }),
  c('texte', 'long', 'Précisions (facultatif)', { lignes: 3 }),
  c('lien', 'objet', 'Lien ou document (facultatif)', { champs: LIEN, facultatif: true, aide: 'Par exemple le programme en PDF.' })
];

export const PHOTO_GALERIE = [
  c('id', 'fixe'),
  c('src', 'photo', 'Photo', { requis: true }),
  c('activite', 'activite', 'Activité concernée', { requis: true, aide: 'Elle sert à classer la photo dans la galerie.' }),
  c('libelle', 'court', 'Étiquette sur la photo (facultatif)', { max: 60, aide: "Si vous laissez vide, c'est le nom de l'activité qui s'affiche." }),
  c('alt', 'court', 'Ce que montre la photo', { requis: true, aide: "S'affiche sous la photo agrandie. Exemple : Randonnée au lac Chambon, mai 2026." })
];

export const THEME = [
  c('slug', 'fixe'), c('page', 'fixe'), c('couleur', 'fixe'), c('teinte', 'fixe'), c('fonce', 'fixe'), c('icone', 'fixe'), c('heroUneParActivite', 'fixe'),
  c('nom', 'court', 'Nom complet', { requis: true, max: 60 }),
  c('court', 'court', 'Nom court (menu)', { requis: true, max: 30 }),
  c('accroche', 'long', "Phrase sur la page d'accueil", { lignes: 2 }),
  c('intro', 'long', 'Phrase en haut de la page du thème', { lignes: 3 }),
  c('image', 'photo', 'Photo principale du thème', { requis: true }),
  c('heroPhotos', 'photos', 'Photos du haut de la page', { maxi: 4, aide: "4 photos au maximum. Si vous n'en mettez aucune, le site prend les photos des activités du thème." })
];

export const EQUIPE = {
  bureau: c('bureau', 'liste', 'Le bureau', { un: 'personne', champs: [c('role', 'court', 'Fonction', { requis: true, exemple: 'Trésorière' }), c('nom', 'court', 'Prénom et nom', { requis: true })] }),
  comite: c('comite', 'lignes', "Le comité d'administration", { aide: 'Une personne par ligne : prénom et nom.' }),
  responsables: c('responsables', 'liste', "Les responsables d'activités", { un: 'responsable', champs: [c('activite', 'activite', 'Activité', { requis: true }), c('libelle', 'court', "Nom de l'activité à afficher", { requis: true }), c('nom', 'court', 'Prénom et nom', { requis: true })] }),
  photos: c('photos', 'liste', 'Les photos des personnes', { un: 'photo', champs: [c('nom', 'personne', 'Personne', { requis: true }), c('photo', 'photo', 'Photo', { requis: true })] })
};

export const COORDONNEES = [
  { groupe: 'Adresse' },
  c('lieu', 'court', 'Nom du lieu', { requis: true, dans: 'adresse' }),
  c('rue', 'court', 'Numéro et rue', { requis: true, dans: 'adresse' }),
  c('codePostal', 'court', 'Code postal', { requis: true, dans: 'adresse', max: 5 }),
  c('ville', 'court', 'Ville', { requis: true, dans: 'adresse' }),
  { groupe: 'Téléphone et e-mail' },
  c('telephone', 'tel', 'Téléphone de la Maison des associations', { requis: true }),
  c('telephonePermanence', 'tel', 'Téléphone de la permanence', { requis: true }),
  c('email', 'email', 'Adresse e-mail', { requis: true }),
  { groupe: 'Permanence' },
  c('permanence', 'long', 'Permanence : jour, heures et salle', { requis: true, lignes: 2, aide: 'Commencez sans majuscule, car ce texte se place au milieu de phrases. Exemple : le samedi de 10h à 11h30, salle Tournesol.' }),
  c('permanenceCourte', 'court', 'Permanence en version courte (tout en haut du site)', { requis: true, max: 60, aide: 'Exemple : le samedi, 10h–11h30.' }),
  c('permanenceContact', 'long', 'Rappel de la permanence à côté du téléphone (page Contact)', { requis: true, lignes: 2 }),
  { groupe: 'Adhésion' },
  c('cotisation', 'long', 'Cotisation', { requis: true, lignes: 2 }),
  c('espaceAdherentUrl', 'web', "Adresse de l'espace adhérent", { requis: true }),
  { groupe: "Chiffres de la page d'accueil" },
  c('adherents', 'nombre', "Nombre d'adhérents", { requis: true, dans: 'chiffres', min: 0, maxi: 99999 }),
  c('activites', 'nombre', "Nombre d'activités", { requis: true, dans: 'chiffres', min: 0, maxi: 999 }),
  c('themes', 'nombre', 'Nombre de thèmes', { requis: true, dans: 'chiffres', min: 0, maxi: 99 })
];

// Nom des rubriques, affiché dans la barre « Mettre en ligne »
export const SECTIONS = {
  actualites: 'Actualités', calendrier: 'Calendrier des sorties', activites: 'Activités', galerie: 'Galerie photos',
  equipe: 'Équipe', coordonnees: 'Coordonnées', textes: 'Textes des pages', themes: 'Thèmes'
};

/* ---------- vérification ---------- */
export class ErreurSaisie extends Error {}
const refuser = (m) => { throw new ErreurSaisie(m); };
const RE_PHOTO = /^(\/media\/[0-9a-f-]{36}|[a-z0-9][a-z0-9/_-]{1,100})$/i;
const RE_URL = /^(https?:\/\/[^\s"<>]+\.[^\s"<>]+|\/(media|documents)\/[^\s"<>]+|[a-z0-9-]+\.html([?#][^\s"<>]*)?|mailto:[^\s"<>]+@[^\s"<>]+|tel:[+\d]+)$/i;
export const dateOk = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s + 'T12:00:00Z')) && new Date(s + 'T12:00:00Z').toISOString().slice(0, 10) === s;
// eslint-disable-next-line no-control-regex
const texte = (v, max) => String(v ?? '').replace(/\r\n?/g, '\n').replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, '').trim().slice(0, max);
const uneLigne = (v, max) => texte(v, max).replace(/\s*\n\s*/g, ' ');

function champ(d, v, ctx, ou) {
  const manque = () => d.requis && refuser(`${ou} : merci de remplir « ${d.libelle} ».`);
  switch (d.type) {
    case 'fixe': return v === undefined ? undefined : (typeof v === 'string' ? uneLigne(v, 80) : typeof v === 'number' || typeof v === 'boolean' ? v : undefined);
    case 'court': case 'personne': { const t = uneLigne(v, d.max || 300); if (!t) manque(); return t || null; }
    case 'long': { const t = texte(v, d.max || 8000); if (!t) manque(); return t || null; }
    case 'tel': { const t = uneLigne(v, 30); if (!t) manque(); if (t && !/^\+?[\d .]{8,20}$/.test(t)) refuser(`« ${d.libelle} » : ce numéro n'est pas correct. Exemple : 04 73 96 33 53.`); return t; }
    case 'email': { const t = uneLigne(v, 120); if (!t) manque(); if (t && !/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(t)) refuser("Cette adresse e-mail n'est pas correcte."); return t; }
    case 'web': { const t = uneLigne(v, 500); if (!/^https?:\/\/[^\s"<>]+\.[^\s"<>]+$/i.test(t)) refuser(`« ${d.libelle} » : l'adresse doit commencer par https://`); return t; }
    case 'lien': { const t = uneLigne(v, 800); if (!t) manque(); if (t && !RE_URL.test(t)) refuser(`${ou} : l'adresse du lien n'est pas correcte. Elle doit commencer par https://`); return t; }
    case 'date': { const t = uneLigne(v, 10); if (!t) { manque(); return null; } if (!dateOk(t)) refuser(`${ou} : « ${d.libelle} » n'est pas une date correcte.`); return t; }
    case 'nombre': { if (v === '' || v === null || v === undefined) { manque(); return null; } const n = Number(v); if (!Number.isInteger(n) || n < (d.min ?? 0) || n > (d.maxi ?? 1e6)) refuser(`« ${d.libelle} » : merci d'indiquer un nombre entier entre ${d.min ?? 0} et ${d.maxi ?? 1e6}.`); return n; }
    case 'case': return v === true;
    case 'photo': { const t = uneLigne(v, 120); if (!t) { if (d.requis) refuser(`${ou} : merci de choisir une photo.`); return null; } if (!RE_PHOTO.test(t)) refuser(`${ou} : cette photo n'est pas reconnue.`); return t; }
    case 'photos': return (Array.isArray(v) ? v : []).slice(0, d.maxi || 6).map((x) => champ({ type: 'photo', requis: true }, x, ctx, ou));
    case 'lignes': return texte(Array.isArray(v) ? v.join('\n') : v, 12000).split('\n').map((x) => x.trim()).filter(Boolean);
    case 'paragraphes': return texte(Array.isArray(v) ? v.join('\n\n') : v, 20000).split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean);
    case 'theme': if (!ctx.themes.includes(v)) refuser(`${ou} : merci de choisir un thème.`); return v;
    case 'icone': return ICONS[v] ? v : 'sparkle';
    case 'activite': { const t = uneLigne(v, 80); if (!/^[a-z0-9-]+$/.test(t)) refuser(`${ou} : merci de choisir une activité.`); return t; }
    case 'liste': return liste(d.champs, v, ctx, `${ou}, ${d.un}`);
    case 'objet': {
      if (!v || typeof v !== 'object') return null;
      if (d.champs.every((x) => !String(v[x.nom] ?? '').trim())) return null;
      return objet(d.champs, v, ctx, ou);
    }
    case 'tableau': {
      if (!v || !Array.isArray(v.colonnes)) return null;
      const colonnes = v.colonnes.slice(0, 6).map((x) => uneLigne(x, 80));
      const groupes = (Array.isArray(v.groupes) ? v.groupes : []).slice(0, 20).map((g) => ({
        titre: uneLigne(g?.titre, 120),
        lignes: (Array.isArray(g?.lignes) ? g.lignes : []).slice(0, 60).map((l) => colonnes.map((_, i) => uneLigne(l?.[i], 600))).filter((l) => l.some(Boolean))
      })).filter((g) => g.lignes.length);
      return { colonnes, groupes };
    }
    default: return undefined;
  }
}
function objet(champs, v, ctx, ou) {
  if (!v || typeof v !== 'object') refuser(`${ou} : contenu illisible.`);
  const o = {};
  for (const d of champs) {
    if (!d.nom) continue;
    const r = champ(d, v[d.nom], ctx, ou);
    if (r !== undefined) o[d.nom] = r;
    if (d.apres && r && o[d.apres] && r < o[d.apres]) refuser(`${ou} : la date de fin doit être après la date de début.`);
  }
  return o;
}
function liste(champs, v, ctx, ou, max = 600) {
  if (!Array.isArray(v)) return [];
  if (v.length > max) refuser('Il y a trop d’éléments dans cette liste.');
  return v.map((x, i) => objet(champs, x, ctx, `${ou} n° ${i + 1}`));
}
const uniques = (l, cle, m) => { if (new Set(l.map((x) => x[cle])).size !== l.length) refuser(m); return l; };

// Renvoie une version propre de la rubrique, ou lève ErreurSaisie avec un message en français simple.
export function verifier(section, v, ctx) {
  switch (section) {
    case 'actualites': return liste(ACTUALITE, v, ctx, 'Actualité');
    case 'calendrier': return liste(EVENEMENT, v, ctx, 'Sortie');
    case 'galerie': return liste(PHOTO_GALERIE, v, ctx, 'Photo', 1500);
    case 'activites': {
      const l = liste(ACTIVITE, v, ctx, 'Activité', 80);
      if (!l.length) refuser('Il doit rester au moins une activité sur le site.');
      if (l.some((a) => !/^[a-z0-9-]{2,60}$/.test(a.slug || ''))) refuser("Le nom de l'activité doit contenir des lettres.");
      return uniques(l, 'slug', 'Deux activités portent le même nom.');
    }
    case 'themes': {
      const l = liste(THEME, v, ctx, 'Thème', 5);
      // La structure des thèmes (adresse de page, couleurs) ne change jamais
      if (l.length !== ctx.origine.themes.length) refuser('Les thèmes ne peuvent pas être ajoutés ou supprimés.');
      return ctx.origine.themes.map((o, i) => ({ ...l[i], slug: o.slug, page: o.page, couleur: o.couleur, teinte: o.teinte, fonce: o.fonce, icone: o.icone, heroUneParActivite: o.heroUneParActivite }));
    }
    case 'equipe': {
      const o = {};
      for (const [k, d] of Object.entries(EQUIPE)) o[k] = champ(d, v?.[k], ctx, d.libelle);
      return o;
    }
    case 'coordonnees': return objet(COORDONNEES, v, ctx, 'Coordonnées');
    case 'textes': {
      const o = {};
      for (const d of CHAMPS_TEXTES) {
        if (!v || !(d.cle in v)) continue;
        const t = d.type === 'photo' ? champ({ ...d, requis: true }, v[d.cle], ctx, d.libelle) : d.type === 'long' ? texte(v[d.cle], 8000) : uneLigne(v[d.cle], 300);
        if (t !== d.valeur) o[d.cle] = t;
      }
      return o;
    }
    default: return refuser('Rubrique inconnue.');
  }
}
