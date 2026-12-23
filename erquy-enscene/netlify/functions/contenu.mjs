import { exigerAdmin, json } from "../lib/auth.mjs";
import { ErreurValidation, SECTIONS, valider } from "../lib/schemas.mjs";
import { cleBrouillon, empreinte, empreintes, lirePublie, lireTravail, magasinContenu } from "../lib/stockage.mjs";

// GET /api/contenu            : contenu de travail (en ligne + brouillons), réservé à l'administrateur
// PUT /api/contenu/:section   : enregistre une section en BROUILLON ; le site public ne change pas
export default async (req, context) => {
  const refus = exigerAdmin(req);
  if (refus) return refus;
  const section = context.params?.section;
  try {
    const store = magasinContenu();
    if (req.method === "GET" && !section) {
      const { sections, enAttente } = await lireTravail(store);
      return json({ sections, enAttente, empreintes: empreintes(sections) });
    }
    if (req.method !== "PUT" || !section) return json({ erreur: "Méthode non autorisée." }, 405);
    if (!SECTIONS.includes(section)) return json({ erreur: "Rubrique inconnue." }, 404);

    let corps;
    try { corps = await req.json(); } catch { return json({ erreur: "Les données envoyées sont illisibles." }, 400); }
    let propre;
    try { propre = valider(section, corps?.valeur); } catch (e) {
      if (e instanceof ErreurValidation) return json({ erreur: e.message }, 400);
      throw e;
    }
    // Deux personnes connectées en même temps : on n'écrase jamais le travail de l'autre sans le dire.
    const { sections } = await lireTravail(store);
    if (corps.base && corps.base !== empreinte(sections[section])) {
      return json({ erreur: "Cette rubrique vient d'être modifiée par une autre personne. Rechargez la page, puis refaites votre changement.", conflit: true }, 409);
    }
    // Identique au site en ligne : il n'y a plus rien à mettre en ligne pour cette rubrique.
    const identique = empreinte((await lirePublie(store))[section]) === empreinte(propre);
    if (identique) await store.delete(cleBrouillon(section));
    else await store.setJSON(cleBrouillon(section), { valeur: propre, date: new Date().toISOString() });
    return json({ ok: true, valeur: propre, empreinte: empreinte(propre), enAttente: !identique });
  } catch (e) {
    console.error("contenu:", e);
    return json({ erreur: "Le serveur n'a pas pu traiter la demande. Réessayez dans un instant." }, 500);
  }
};

export const config = { path: ["/api/contenu", "/api/contenu/:section"] };
