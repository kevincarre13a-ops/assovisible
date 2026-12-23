import { createHash } from "node:crypto";
import { env, exigerAdmin, json, lireSession } from "../lib/auth.mjs";
import { magasinVisites } from "../lib/stockage.mjs";

// Mesure d'audience simple et sans cookie. Aucune adresse IP n'est conservée : une empreinte courte, salée et
// différente chaque jour sert seulement à ne pas compter deux fois la même personne.
// Une clé par (jour, visiteur, page) : pas de compteur partagé, donc aucun risque de visites perdues.
const ROBOTS = /bot|crawl|spider|slurp|curl|wget|python|headless|phantom|preview|monitor|lighthouse|semrush|ahrefs/i;
const RE_PAGE = /^[a-z0-9-]{1,90}$/;
const jourParis = (d = new Date()) => new Intl.DateTimeFormat("fr-CA", { timeZone: "Europe/Paris", year: "numeric", month: "2-digit", day: "2-digit" }).format(d);

export default async (req, context) => {
  const store = magasinVisites();
  if (req.method === "POST") {
    const vide = new Response(null, { status: 204 });
    try {
      const ua = req.headers.get("user-agent") || "";
      if (ROBOTS.test(ua) || !/^Mozilla\//.test(ua) || lireSession(req)) return vide;
      const { page, type } = JSON.parse((await req.text()).slice(0, 300));
      if (!RE_PAGE.test(page)) return vide;
      const jour = jourParis();
      const visiteur = createHash("sha256").update([jour, context.ip, ua, env("EES_SESSION_SECRET")].join("|")).digest("hex").slice(0, 12);
      await store.set(`${type === "reservation" ? "r" : "v"}/${jour}/${visiteur}/${page}`, "1");
    } catch (e) { console.error("visite:", e.message); }
    return vide;
  }

  const refus = exigerAdmin(req);
  if (refus) return refus;
  try {
    const jours = Array.from({ length: 30 }, (_, i) => jourParis(new Date(Date.now() - (29 - i) * 86400000)));
    const lire = async (sorte) => {
      const mois = [...new Set(jours.map((j) => j.slice(0, 7)))];
      const cles = (await Promise.all(mois.map((m) => store.list({ prefix: `${sorte}/${m}` })))).flatMap((r) => r.blobs.map((b) => b.key.split("/")));
      return cles.filter((c) => c[1] >= jours[0]);
    };
    const [vues, clics] = await Promise.all([lire("v"), lire("r")]);
    const parJour = jours.map((jour) => {
      const v = vues.filter((c) => c[1] === jour);
      return { jour, visiteurs: new Set(v.map((c) => c[2])).size, pages: v.length, reservations: clics.filter((c) => c[1] === jour).length };
    });
    const pages = {};
    for (const c of vues) pages[c[3]] = (pages[c[3]] || 0) + 1;
    // Rien n'est gardé au-delà de trois mois environ.
    const limite = jourParis(new Date(Date.now() - 92 * 86400000));
    for (const s of ["v", "r"]) {
      const { directories } = await store.list({ prefix: `${s}/`, directories: true });
      const vieux = directories.filter((d) => d.split("/")[1] < limite).slice(0, 5);
      for (const d of vieux) await Promise.all((await store.list({ prefix: d.replace(/\/?$/, "/") })).blobs.slice(0, 300).map((x) => store.delete(x.key)));
    }
    return json({ jours: parJour, pages: Object.entries(pages).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([page, vues]) => ({ page, vues })) });
  } catch (e) {
    console.error("visites:", e);
    return json({ erreur: "Les statistiques n'ont pas pu être lues. Réessayez dans un instant." }, 500);
  }
};

export const config = { path: "/api/visites", rateLimit: { action: "rate_limit", aggregateBy: ["ip", "domain"], windowSize: 60, windowLimit: 60 } };
