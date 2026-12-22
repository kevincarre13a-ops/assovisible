// Assemble le contenu d'origine (dossier data/) et celui enregistré dans l'espace administrateur.
import { ORIGINE } from './origine.genere.mjs';

export { ORIGINE, VERSION } from './origine.genere.mjs';

const avecId = (l, prefixe) => l.map((x, i) => (x.id ? x : { ...x, id: `${prefixe}-${i + 1}` }));
const s = ORIGINE.site;

// Valeur de départ de chaque rubrique, telle que l'espace administrateur la présente
export const DEPART = {
  actualites: ORIGINE.actualites,
  calendrier: avecId(ORIGINE.calendrier.evenements, 'sortie'),
  activites: ORIGINE.activites,
  galerie: avecId(ORIGINE.galerie, 'photo'),
  equipe: { bureau: ORIGINE.equipe.bureau, comite: ORIGINE.equipe.comite, responsables: ORIGINE.equipe.responsables, photos: ORIGINE.equipe.photos },
  coordonnees: {
    lieu: s.adresse.lieu, rue: s.adresse.rue, codePostal: s.adresse.codePostal, ville: s.adresse.ville,
    telephone: s.telephone, telephonePermanence: s.telephonePermanence, email: s.email,
    permanence: s.permanence, permanenceCourte: s.permanenceCourte, permanenceContact: s.permanenceContact,
    cotisation: s.cotisation, espaceAdherentUrl: s.espaceAdherent.url,
    adherents: s.chiffres.adherents, activites: s.chiffres.activites, themes: s.chiffres.themes
  },
  textes: {},
  themes: ORIGINE.themes
};

// sections : rubriques modifiées ({ actualites: [...], ... }) -> données complètes pour rendre()
export function assembler(sections = {}) {
  const v = (k) => sections[k] ?? DEPART[k];
  const k = { ...DEPART.coordonnees, ...(sections.coordonnees || {}) };
  const e = { ...DEPART.equipe, ...(sections.equipe || {}) };
  return {
    ...ORIGINE,
    site: {
      ...s,
      adresse: { ...s.adresse, lieu: k.lieu, rue: k.rue, codePostal: k.codePostal, ville: k.ville },
      telephone: k.telephone, telephonePermanence: k.telephonePermanence, email: k.email,
      permanence: k.permanence, permanenceCourte: k.permanenceCourte, permanenceContact: k.permanenceContact,
      cotisation: k.cotisation, espaceAdherent: { url: k.espaceAdherentUrl },
      chiffres: { ...s.chiffres, adherents: k.adherents, activites: k.activites, themes: k.themes }
    },
    themes: v('themes'),
    activites: v('activites'),
    actualites: v('actualites'),
    calendrier: { ...ORIGINE.calendrier, evenements: v('calendrier') },
    equipe: e,
    galerie: v('galerie'),
    textes: { ...ORIGINE.textes, ...(sections.textes || {}) }
  };
}
