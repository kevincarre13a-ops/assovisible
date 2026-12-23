import { purgeCache } from "@netlify/functions";
import { exigerAdmin, json } from "../lib/auth.mjs";
import { SECTIONS } from "../lib/schemas.mjs";
import INITIAL from "../lib/contenu-initial.mjs";
import {
  CLE_PUBLIE, PREFIXE_HISTORIQUE, cleBrouillon, complet, lireBrouillons, lirePublie, magasinContenu, magasinFichiers
} from "../lib/stockage.mjs";

// POST /api/publier      : met en ligne, en une seule fois, tous les brouillons
// POST /api/annuler      : abandonne les brouillons
// GET  /api/versions     : liste des versions précédentes
// POST /api/restaurer    : remet une version précédente EN BROUILLON (à relire, puis à mettre en ligne)
const RE_FICHIER = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/g;
const DELAI_ORPHELIN = 24 * 60 * 60 * 1000; // une photo inutilisée n'est supprimée qu'après un jour
const VERSIONS_GARDEES = 15;

const lireVersions = async (store) => (await store.list({ prefix: PREFIXE_HISTORIQUE })).blobs.map((b) => b.key).sort().reverse();

async function nettoyer(store) {
  const versions = await lireVersions(store);
  for (const cle of versions.slice(VERSIONS_GARDEES)) await store.delete(cle);
  const gardees = await Promise.all(versions.slice(0, VERSIONS_GARDEES).map((c) => store.get(c, { type: "text" })));
  const utilises = new Set();
  for (const t of [JSON.stringify(await lirePublie(store)), JSON.stringify(await lireBrouillons(store)), ...gardees]) {
    for (const id of (t || "").match(RE_FICHIER) || []) utilises.add(id);
  }
  const fichiers = magasinFichiers();
  for (const { key } of (await fichiers.list()).blobs) {
    if (utilises.has(key)) continue;
    const date = Date.parse((await fichiers.getMetadata(key))?.metadata?.date || "");
    if (!date || Date.now() - date > DELAI_ORPHELIN) await fichiers.delete(key);
  }
}

export default async (req) => {
  const refus = exigerAdmin(req);
  if (refus) return refus;
  const action = new URL(req.url).pathname.replace(/\/+$/, "").split("/").pop();
  if (req.method !== (action === "versions" ? "GET" : "POST")) return json({ erreur: "Méthode non autorisée." }, 405);
  const store = magasinContenu();

  try {
    if (action === "versions") {
      return json({ versions: (await lireVersions(store)).slice(0, VERSIONS_GARDEES).map((c) => c.slice(PREFIXE_HISTORIQUE.length)) });
    }

    const brouillons = await lireBrouillons(store);

    if (action === "publier") {
      if (!brouillons.length) return json({ ok: true, publies: [] });
      const avant = await lirePublie(store);
      const apres = { ...avant };
      for (const [s, b] of brouillons) apres[s] = b.valeur;
      await store.setJSON(PREFIXE_HISTORIQUE + new Date().toISOString(), avant);
      await store.setJSON(CLE_PUBLIE, apres);
      for (const [s] of brouillons) await store.delete(cleBrouillon(s));
      try { if (!globalThis.__EES_MAGASIN__) await purgeCache({ tags: ["site"] }); } catch (e) { console.error("purge du cache:", e); }
      try { await nettoyer(store); } catch (e) { console.error("nettoyage:", e); }
      return json({ ok: true, publies: brouillons.map(([s]) => s) });
    }

    if (action === "annuler") {
      for (const [s] of brouillons) await store.delete(cleBrouillon(s));
      return json({ ok: true });
    }

    if (action === "restaurer") {
      const { version } = await req.json().catch(() => ({}));
      let contenu = null;
      if (version === "origine") contenu = INITIAL;
      else if (/^\d{4}-\d{2}-\d{2}T[\d:.]+Z$/.test(String(version))) contenu = await store.get(PREFIXE_HISTORIQUE + version, { type: "json" });
      if (!contenu) return json({ erreur: "Cette version n'existe plus." }, 404);
      const cible = complet(contenu), enLigne = await lirePublie(store);
      for (const s of SECTIONS) {
        if (JSON.stringify(cible[s]) === JSON.stringify(enLigne[s])) await store.delete(cleBrouillon(s));
        else await store.setJSON(cleBrouillon(s), { valeur: cible[s], date: new Date().toISOString() });
      }
      return json({ ok: true });
    }
    return json({ erreur: "Action inconnue." }, 404);
  } catch (e) {
    console.error("publication:", e);
    return json({ erreur: "L'opération n'a pas pu se faire. Réessayez dans un instant : vos modifications sont toujours gardées." }, 500);
  }
};

export const config = { path: ["/api/publier", "/api/annuler", "/api/versions", "/api/restaurer"] };
