// Contenu du site : valeurs d'origine + modifications de l'espace administrateur, avec contrôle de chaque champ.
import origine from '../contenu.json' with { type: 'json' };
import { contentStore } from './base.mjs';

export const SECTIONS = Object.keys(origine);
export const PICTOS = ['atelier', 'fete', 'ble', 'sport', 'flashmob', 'animal', 'femme', 'arbre', 'note', 'cafe', 'mains', 'coeur'];

/** Document unique : { sections: { nom: { v, rev, at } }, textes: { page: { cle: html } } } */
export async function readDoc() { return (await contentStore().get('site', { type: 'json' })) || { sections: {}, textes: {} }; }
export function resolve(doc) {
  const out = {};
  for (const s of SECTIONS) out[s] = doc.sections[s] ? doc.sections[s].v : origine[s];
  return out;
}

const str = (v, max = 300) => String(v ?? '').replace(/\r/g, '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').trim().slice(0, max);
/** Adresse acceptée : fichier du site, https, http. « www.exemple.fr » est complété. */
export function url(v) {
  let s = str(v, 500);
  if (!s) return '';
  if (/^\/(media|assets)\/[\w./-]+$/.test(s) && !s.includes('..')) return s;
  if (!/^[a-z][a-z0-9+.-]*:/i.test(s)) s = 'https://' + s;
  try { const u = new URL(s); return /^https?:$/.test(u.protocol) && u.hostname.includes('.') ? u.href : ''; } catch { return ''; }
}
const file = (v) => { const u = url(v); return u.startsWith('/') ? u : ''; };
const id = (v) => (/^[\w-]{1,40}$/.test(v) ? v : 'e' + Math.random().toString(36).slice(2, 10));
const day = (v) => (/^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v)) ? v : '');
const list = (v, max, f) => { if (!Array.isArray(v)) throw new Error('Liste attendue'); return v.slice(0, max).map(f); };
const need = (v, msg) => { if (!v) throw new Error(msg); return v; };
const link = (v, what) => { const u = url(v); if (str(v) && !u) throw new Error(`${what} : cette adresse n’est pas valable. Elle doit commencer par https://`); return u; };
const num = (v) => { const s = str(v, 20).replace(/[\s€]/g, '').replace(',', '.'); if (!s) return ''; if (!/^\d+(\.\d+)?$/.test(s)) throw new Error('Montant : écrivez seulement un nombre, par exemple 1500.'); return String(Math.round(+s)); };

const CLEAN = {
  evenements: (v) => list(v, 200, (e) => ({ id: id(e.id), titre: need(str(e.titre, 160), 'Il manque le titre de l’événement.'), date: day(e.date), heure: /^\d{2}:\d{2}$/.test(e.heure) ? e.heure : '', quand: str(e.quand, 120), lieu: str(e.lieu, 200), texte: str(e.texte, 3000), picto: PICTOS.includes(e.picto) ? e.picto : 'coeur', image: file(e.image), lien: link(e.lien, 'Lien d’inscription'), passe: !!e.passe })),
  actualites: (v) => list(v, 200, (n) => ({ id: id(n.id), titre: need(str(n.titre, 160), 'Il manque le titre de l’actualité.'), date: need(day(n.date), 'Il manque la date de l’actualité.'), texte: str(n.texte, 5000), image: file(n.image), lien: link(n.lien, 'Lien') })),
  galerie: (v) => list(v, 60, (g) => ({ id: id(g.id), titre: need(str(g.titre, 120), 'Il manque le nom de l’album.'), texte: str(g.texte, 400), photos: list(g.photos || [], 80, (p) => ({ src: need(file(p.src), 'Photo non valable.'), alt: str(p.alt, 200) })) })),
  affiche: (v) => ({ visible: !!v.visible, surtitre: str(v.surtitre, 60), titre: need(str(v.titre, 160), 'Il manque le titre.'), texte: str(v.texte, 3000), phrase: str(v.phrase, 200), image: file(v.image), alt: str(v.alt, 400) }),
  partenaires: (v) => list(v, 100, (p) => ({ id: id(p.id), nom: need(str(p.nom, 120), 'Il manque le nom du partenaire.'), type: str(p.type, 60), texte: str(p.texte, 600), image: file(p.image), lien: link(p.lien, 'Site internet') })),
  chiffres: (v) => list(v, 8, (c) => ({ id: id(c.id), valeur: c.valeur === 'auto' ? 'auto' : need(str(c.valeur, 12), 'Il manque un chiffre.'), libelle: str(c.libelle, 80), note: str(c.note, 120) })),
  infos: (v) => {
    const email = str(v.email, 120); if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error('L’adresse e-mail n’est pas valable.');
    return { email, local: str(v.local, 200), postale: str(v.postale, 200), contacts: list(v.contacts || [], 6, (c) => ({ nom: need(str(c.nom, 80), 'Il manque le nom d’un contact.'), role: str(c.role, 60), tel: str(c.tel, 30) })), facebook: link(v.facebook, 'Page Facebook'), lienDon: link(v.lienDon, 'Lien HelloAsso pour les dons'), lienAdhesion: link(v.lienAdhesion, 'Lien HelloAsso pour les adhésions'), cheque: str(v.cheque, 120), collecteMontant: num(v.collecteMontant), collecteObjectif: num(v.collecteObjectif) };
  },
  documents: (v) => ({ adhesion: need(file(v.adhesion), 'Bulletin d’adhésion manquant.'), don: need(file(v.don), 'Bulletin de don manquant.') }),
};
export const clean = (section, value) => CLEAN[section](value);
