// POST /api/publier : met en ligne TOUTES les modifications en une seule fois
// POST /api/annuler : abandonne les modifications qui ne sont pas encore en ligne
import { purgeCache } from '@netlify/cache';
import { DEPART, ORIGINE } from '../../lib/contenu.mjs';
import { verifier } from '../../lib/schema.mjs';
import { exigerAdmin, json } from '../lib/auth.mjs';
import { cleBrouillon, contenu, fichiers, lireBrouillons, lirePublie } from '../lib/stockage.mjs';

const RE_MEDIA = /\/media\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})/g;
const utilises = (...objets) => new Set(objets.flatMap((o) => [...JSON.stringify(o ?? null).matchAll(RE_MEDIA)].map((m) => m[1])));
// Une rubrique remise exactement comme à l'origine n'a pas besoin d'être stockée
const commeAuDepart = (s, v) => JSON.stringify(v) === JSON.stringify(verifier(s, DEPART[s], { origine: ORIGINE, themes: ORIGINE.themes.map((t) => t.slug) }));
const UNE_HEURE = 60 * 60 * 1000;

// Supprime les photos et documents qui ne servent plus. Un fichier envoyé il y a moins d'une heure
// et jamais mis en ligne est gardé : il appartient peut-être à un formulaire encore ouvert.
async function nettoyer(avant) {
  const [publie, brouillons] = await Promise.all([lirePublie(), lireBrouillons()]);
  const garder = utilises(publie.sections, brouillons);
  const { blobs } = await fichiers().list();
  for (const { key } of blobs) {
    const id = key.replace(/-m$/, '');
    if (garder.has(id)) continue;
    const meta = await fichiers().getMetadata(key);
    if (avant.has(id) || !(Date.now() - Date.parse(meta?.metadata?.date || 0) < UNE_HEURE)) await fichiers().delete(key);
  }
}

export default async (req) => {
  if (req.method !== 'POST') return json({ erreur: 'Méthode non autorisée.' }, 405);
  const refus = exigerAdmin(req);
  if (refus) return refus;
  const store = contenu();
  try {
    const brouillons = await lireBrouillons();
    if (/annuler\/?$/.test(new URL(req.url).pathname)) {
      for (const [s] of brouillons) await store.delete(cleBrouillon(s));
      return json({ ok: true });
    }
    const avant = await lirePublie();
    if (brouillons.length) {
      const date = new Date().toISOString();
      const sections = { ...avant.sections };
      const versions = { ...avant.versions };
      for (const [s, b] of brouillons) {
        if (commeAuDepart(s, b.valeur)) { delete sections[s]; delete versions[s]; } else { sections[s] = b.valeur; versions[s] = b.version; }
      }
      // Copie de secours de la version précédente (pour l'agence), puis écriture en un seul bloc :
      // les visiteurs ne voient jamais un site à moitié modifié.
      if (avant.date) await store.setJSON('precedent', avant);
      await store.setJSON('publie', { sections, versions, date });
      for (const [s, b] of brouillons) {
        const encore = await store.get(cleBrouillon(s), { type: 'json' });
        if (encore && encore.version === b.version) await store.delete(cleBrouillon(s));
      }
      try { await nettoyer(utilises(avant.sections)); } catch (e) { console.error('nettoyage :', e); }
    }
    let immediat = true;
    try { await (globalThis.__PURGE_TEST__ || purgeCache)({ tags: ['pages', 'medias'] }); } catch (e) { immediat = false; console.error('purge :', e); }
    return json({ ok: true, immediat });
  } catch (e) {
    console.error('publication :', e);
    return json({ erreur: "La mise en ligne n'a pas pu se faire. Vos modifications sont toujours gardées : réessayez dans un instant." }, 500);
  }
};

export const config = { path: ['/api/publier', '/api/annuler'] };
