// GET  /api/contenu            : version de travail (en ligne + brouillons) et description des formulaires
// PUT  /api/contenu/<rubrique> : enregistre une rubrique en BROUILLON (rien ne change sur le site)
import { DEPART, ORIGINE } from '../../lib/contenu.mjs';
import { ACTIVITE, ACTUALITE, COORDONNEES, EQUIPE, ErreurSaisie, EVENEMENT, ICONES, PHOTO_GALERIE, SECTIONS, THEME, verifier } from '../../lib/schema.mjs';
import { PAGES_TEXTES } from '../../lib/textes.mjs';
import { ICONS } from '../../lib/rendu.mjs';
import { exigerAdmin, json } from '../lib/auth.mjs';
import { cleBrouillon, contenu, lireTravail, NOMS } from '../lib/stockage.mjs';

export default async (req) => {
  const refus = exigerAdmin(req);
  if (refus) return refus;
  const section = (new URL(req.url).pathname.match(/^\/api\/contenu\/([a-z]+)\/?$/) || [])[1];
  try {
    if (req.method === 'GET' && !section) {
      const t = await lireTravail();
      return json({
        sections: Object.fromEntries(NOMS.map((n) => [n, t.sections[n] ?? DEPART[n]])),
        versions: t.versions,
        enAttente: t.brouillons.map(([s]) => s),
        misEnLigne: t.publie.date || null,
        schema: { ACTIVITE, ACTUALITE, EVENEMENT, PHOTO_GALERIE, THEME, EQUIPE, COORDONNEES, SECTIONS, PAGES_TEXTES, ICONES: ICONES.map(([k, l]) => [k, l, ICONS[k]]) }
      });
    }
    if (req.method === 'PUT' && NOMS.includes(section)) {
      let corps;
      try { corps = await req.json(); } catch { return json({ erreur: 'Les données envoyées sont illisibles.' }, 400); }
      const t = await lireTravail();
      // Quelqu'un d'autre a enregistré entre-temps (autre ordinateur, autre onglet) : ne rien écraser.
      if ((t.versions[section] || '') !== String(corps?.version || '')) {
        return json({ erreur: "Cette rubrique vient d'être modifiée ailleurs (autre appareil ou autre onglet). Rechargez la page pour voir la dernière version, puis refaites votre changement.", conflit: true }, 409);
      }
      let valeur;
      try {
        valeur = verifier(section, corps?.valeur, { origine: ORIGINE, themes: ORIGINE.themes.map((x) => x.slug) });
      } catch (e) {
        if (e instanceof ErreurSaisie) return json({ erreur: e.message }, 400);
        throw e;
      }
      const version = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
      await contenu().setJSON(cleBrouillon(section), { valeur, version, date: new Date().toISOString() });
      return json({ ok: true, valeur, version });
    }
    return json({ erreur: 'Rubrique inconnue.' }, 404);
  } catch (e) {
    console.error('contenu :', e);
    return json({ erreur: "Le serveur n'a pas répondu correctement. Réessayez dans un instant." }, 500);
  }
};

export const config = { path: ['/api/contenu', '/api/contenu/:section'] };
