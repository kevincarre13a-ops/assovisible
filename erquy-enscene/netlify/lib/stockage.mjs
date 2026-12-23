import { createHash } from "node:crypto";
import { getStore } from "@netlify/blobs";
import INITIAL from "./contenu-initial.mjs";
import { SECTIONS } from "./schemas.mjs";

// Les tests locaux remplacent Netlify Blobs par une mémoire (globalThis.__EES_MAGASIN__).
export const ouvrir = (nom) => globalThis.__EES_MAGASIN__
  ? globalThis.__EES_MAGASIN__(nom)
  : getStore({ name: nom, consistency: "strong" });

export const magasinContenu = () => ouvrir("ees-contenu");
export const magasinFichiers = () => ouvrir("ees-fichiers");
export const magasinVisites = () => ouvrir("ees-visites");

// « publie »                : tout le contenu en ligne, en un seul document (la mise en ligne est ainsi instantanée et complète)
// « brouillon/<section> »   : modifications enregistrées, pas encore en ligne
// « historique/<date> »     : les versions précédentes du site
export const CLE_PUBLIE = "publie";
export const cleBrouillon = (s) => "brouillon/" + s;
export const PREFIXE_HISTORIQUE = "historique/";

export const complet = (sections) => {
  const r = {};
  for (const s of SECTIONS) r[s] = sections?.[s] ?? INITIAL[s];
  return r;
};

export async function lirePublie(store = magasinContenu()) {
  return complet(await store.get(CLE_PUBLIE, { type: "json" }));
}

export async function lireBrouillons(store = magasinContenu()) {
  const lus = await Promise.all(SECTIONS.map(async (s) => [s, await store.get(cleBrouillon(s), { type: "json" })]));
  return lus.filter(([, b]) => b !== null);
}

/** Version de travail : ce qui est en ligne + les brouillons. */
export async function lireTravail(store = magasinContenu()) {
  const [sections, brouillons] = await Promise.all([lirePublie(store), lireBrouillons(store)]);
  for (const [s, b] of brouillons) sections[s] = b.valeur;
  return { sections, enAttente: brouillons.map(([s]) => s) };
}

/** Empreinte d'une section : permet de repérer que quelqu'un d'autre l'a modifiée entre-temps. */
export const empreinte = (valeur) => createHash("sha256").update(JSON.stringify(valeur)).digest("hex").slice(0, 16);
export const empreintes = (sections) => Object.fromEntries(Object.entries(sections).map(([s, v]) => [s, empreinte(v)]));
