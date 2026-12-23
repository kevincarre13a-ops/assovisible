// Contrôle des données envoyées par l'espace administrateur, section par section.
// Tout champ inconnu est ignoré ; tout champ invalide provoque un refus avec un message clair.

export class ErreurValidation extends Error {}

const RE_DATE = /^\d{4}-\d{2}-\d{2}$/;
const RE_ID = /^[a-z0-9-]{2,80}$/;
const RE_IMAGE = /^(img\/[a-z0-9._-]{1,80}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/;

function refus(chemin, message) {
  throw new ErreurValidation(chemin ? `${chemin} : ${message}` : message);
}

function texte(max, { requis = false } = {}) {
  return (v, chemin) => {
    if (v === undefined || v === null) v = "";
    if (typeof v === "number") v = String(v);
    if (typeof v !== "string") refus(chemin, "un texte est attendu.");
    v = v.replace(/\r\n?/g, "\n").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim();
    if (v.length > max) refus(chemin, `le texte est trop long (${max} caractères au maximum).`);
    if (requis && !v) refus(chemin, "ce champ est obligatoire.");
    return v;
  };
}

function dateIso({ requis = false } = {}) {
  return (v, chemin) => {
    if (v === undefined || v === null || v === "") {
      if (requis) refus(chemin, "la date est obligatoire.");
      return "";
    }
    if (typeof v !== "string" || !RE_DATE.test(v)) refus(chemin, "la date n'est pas valide.");
    const [a, m, j] = v.split("-").map(Number);
    const d = new Date(Date.UTC(a, m - 1, j));
    if (d.getUTCFullYear() !== a || d.getUTCMonth() !== m - 1 || d.getUTCDate() !== j) refus(chemin, "la date n'existe pas.");
    if (a < 1950 || a > 2100) refus(chemin, "l'année n'est pas valide.");
    return v;
  };
}

function booleen() {
  return (v) => v === true || v === "true" || v === 1;
}

function entier(min, max) {
  return (v, chemin) => {
    const n = typeof v === "string" && v.trim() !== "" ? Number(v) : v;
    if (typeof n !== "number" || !Number.isInteger(n) || n < min || n > max) {
      refus(chemin, `un nombre entier entre ${min} et ${max} est attendu.`);
    }
    return n;
  };
}

function choix(valeurs) {
  return (v, chemin) => {
    if (v === undefined || v === null) v = valeurs[0];
    if (!valeurs.includes(v)) refus(chemin, "valeur non autorisée.");
    return v;
  };
}

function identifiant({ requis = false } = {}) {
  return (v, chemin) => {
    if (v === undefined || v === null || v === "") {
      if (requis) refus(chemin, "identifiant manquant.");
      return "";
    }
    if (typeof v !== "string" || !RE_ID.test(v)) refus(chemin, "identifiant invalide.");
    return v;
  };
}

function objet(champs, controle) {
  return (v, chemin) => {
    if (!v || typeof v !== "object" || Array.isArray(v)) refus(chemin, "données invalides.");
    const r = {};
    for (const [cle, valider] of Object.entries(champs)) r[cle] = valider(v[cle], chemin ? `${chemin}, ${cle}` : cle);
    if (controle) controle(r, chemin);
    return r;
  };
}

function listeDe(element, max) {
  return (v, chemin) => {
    if (!Array.isArray(v)) refus(chemin, "une liste est attendue.");
    if (v.length > max) refus(chemin, `trop d'éléments (${max} au maximum).`);
    return v.map((x, i) => element(x, `Élément n°${i + 1}`));
  };
}

/** Image d'origine du site (« img/… ») ou photo envoyée depuis l'espace administrateur (identifiant). */
function image({ requis = false } = {}) {
  return (v, chemin) => {
    if (v === undefined || v === null || v === "") {
      if (requis) refus(chemin, "une image est nécessaire.");
      return "";
    }
    if (typeof v !== "string" || !RE_IMAGE.test(v)) refus(chemin, "cette image n'est pas valide.");
    return v;
  };
}

function lien({ requis = false } = {}) {
  return (v, chemin) => {
    v = texte(500, { requis })(v, chemin);
    if (!v) return "";
    if (!/^https?:\/\//i.test(v)) v = "https://" + v;
    let u;
    try { u = new URL(v); } catch { refus(chemin, "cette adresse internet n'est pas correcte."); }
    if (!["http:", "https:"].includes(u.protocol) || !u.hostname.includes(".") || /\s/.test(v)) refus(chemin, "cette adresse internet n'est pas correcte.");
    return u.href;
  };
}

function email({ requis = false } = {}) {
  return (v, chemin) => {
    v = texte(120, { requis })(v, chemin);
    if (v && !/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(v)) refus(chemin, "cette adresse e-mail n'est pas correcte.");
    return v;
  };
}

/** Accepte un lien YouTube (toutes les formes) ou l'identifiant de la vidéo ; garde l'identifiant. */
export function idYoutube(v) {
  v = String(v || "").trim();
  if (!v) return "";
  if (/^[A-Za-z0-9_-]{11}$/.test(v)) return v;
  let u;
  try { u = new URL(/^https?:\/\//i.test(v) ? v : "https://" + v); } catch { return null; }
  const hote = u.hostname.toLowerCase().replace(/^(www|m|music)\./, "");
  let id = null;
  if (hote === "youtu.be") id = u.pathname.split("/")[1];
  else if (hote === "youtube.com" || hote === "youtube-nocookie.com") {
    id = u.searchParams.get("v") || (u.pathname.match(/^\/(?:embed|shorts|live|v)\/([^/]+)/) || [])[1];
  }
  return /^[A-Za-z0-9_-]{11}$/.test(id || "") ? id : null;
}
function teaser() {
  return (v, chemin) => {
    const id = idYoutube(v);
    if (id === null) refus(chemin, "ce lien n'est pas un lien de vidéo YouTube.");
    return id;
  };
}

/** « 20 » devient « 20 € » ; tout autre texte est gardé tel quel. */
function tarif() {
  return (v, chemin) => {
    v = texte(80)(v, chemin);
    return /^\d+([.,]\d{1,2})?$/.test(v) ? v + " €" : v;
  };
}

function sansDoublon(cle, message) {
  return (r) => {
    const vus = new Set();
    for (const x of r) { if (vus.has(x[cle])) refus("", message); vus.add(x[cle]); }
    return r;
  };
}
const puis = (a, b) => (v, chemin) => b(a(v, chemin));

export const STATUTS = ["normal", "complet", "reporte", "annule"];

export const SCHEMAS = {
  saison: objet({ nom: texte(30, { requis: true }) }),
  annonce: objet({ actif: booleen(), texte: texte(400) }, (r) => {
    if (r.actif && !r.texte) refus("", "écrivez le message à afficher, ou choisissez « Ne pas afficher ».");
  }),
  spectacles: puis(listeDe(objet({
    id: identifiant({ requis: true }),
    type: choix(["spectacle", "evenement"]),
    titre: texte(120, { requis: true }),
    genre: texte(120),
    date: dateIso({ requis: true }),
    dateFin: dateIso(),
    heure: texte(60),
    lieu: texte(120),
    tarifPlein: tarif(),
    tarifReduit: tarif(),
    duree: texte(30),
    statut: choix(STATUTS),
    affiche: image({ requis: true }),
    photo: image(),
    accroche: texte(200),
    texte: texte(4000),
    distribution: texte(2000),
    teaser: teaser(),
    critiques: listeDe(objet({ texte: texte(400, { requis: true }), source: texte(80) }), 4)
  }, (r, chemin) => {
    if (r.dateFin && r.dateFin < r.date) refus(chemin, "la date de fin est avant la date de début.");
    if (r.dateFin === r.date) r.dateFin = "";
  }), 60), sansDoublon("id", "deux spectacles portent le même identifiant.")),
  association: objet({
    titre: texte(120, { requis: true }),
    texte: texte(8000, { requis: true }),
    photo: image(),
    photoDescription: texte(200),
    valeur1Titre: texte(80), valeur1Texte: texte(1500),
    valeur2Titre: texte(80), valeur2Texte: texte(1500),
    benevolesPhoto: image(),
    benevolesTexte: texte(1500)
  }),
  salle: objet({ texte: texte(8000, { requis: true }), photo1: image(), photo2: image() }),
  archives: puis(listeDe(objet({ id: identifiant({ requis: true }), photo: image({ requis: true }), legende: texte(120) }), 40), sansDoublon("id", "deux images portent le même identifiant.")),
  pratique: objet({
    infos: listeDe(objet({ id: identifiant({ requis: true }), titre: texte(80, { requis: true }), texte: texte(600, { requis: true }) }), 20),
    tarifReduit: texte(800), tarifReduitPlus: texte(800), abonnement: texte(800),
    reservationPlus: texte(600), verre: texte(500)
  }),
  coordonnees: objet({
    adresse: texte(200, { requis: true }), telephone: texte(30), email: email({ requis: true }),
    resaTelephone: texte(30, { requis: true }), resaAdresse: texte(200), resaEmail: email(),
    helloasso: lien({ requis: true }), facebook: lien(), instagram: lien(), directeur: texte(100)
  }),
  fonds: objet({ accueil: image(), saison: image() }),
  partenaires: puis(listeDe(objet({ id: identifiant({ requis: true }), nom: texte(100, { requis: true }), logo: image({ requis: true }), lien: lien() }), 20), sansDoublon("id", "deux partenaires portent le même identifiant."))
};

export const SECTIONS = Object.keys(SCHEMAS);
export const valider = (section, valeur) => SCHEMAS[section](valeur, "");
