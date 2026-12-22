import { getStore } from '@netlify/blobs';
import { SECTIONS } from '../../lib/schema.mjs';

// Contenu : clé « publie » (ce que voient les visiteurs, en un seul bloc) et « brouillon/<rubrique> ».
// Fichiers : photos (<id> et <id>-m) et documents envoyés depuis l'espace administrateur.
const magasin = (nom) => (globalThis.__MAGASIN_TEST__ ? globalThis.__MAGASIN_TEST__(nom) : getStore({ name: nom, consistency: 'strong' }));
export const contenu = () => magasin('cli-contenu');
export const fichiers = () => magasin('cli-fichiers');
export const securite = () => magasin('cli-securite');

export const NOMS = Object.keys(SECTIONS);
export const cleBrouillon = (s) => `brouillon/${s}`;

export async function lirePublie() {
  const p = await contenu().get('publie', { type: 'json' });
  return p && p.sections ? p : { sections: {}, versions: {} };
}
export async function lireBrouillons() {
  const store = contenu();
  const lus = await Promise.all(NOMS.map(async (s) => [s, await store.get(cleBrouillon(s), { type: 'json' })]));
  return lus.filter(([, b]) => b !== null);
}
// Version de travail : ce qui est en ligne + les brouillons
export async function lireTravail() {
  const [publie, brouillons] = await Promise.all([lirePublie(), lireBrouillons()]);
  const sections = { ...publie.sections };
  const versions = { ...publie.versions };
  for (const [s, b] of brouillons) { sections[s] = b.valeur; versions[s] = b.version; }
  return { publie, brouillons, sections, versions };
}
