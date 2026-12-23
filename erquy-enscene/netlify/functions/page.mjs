import { lireSession } from "../lib/auth.mjs";
import { rendre } from "../lib/gabarits.mjs";
import INITIAL from "../lib/contenu-initial.mjs";
import { lirePublie, lireTravail } from "../lib/stockage.mjs";

// Toutes les pages du site.   /saison.html : version en ligne   /apercu/saison.html : version avec les brouillons (administrateur)
export default async (req) => {
  const url = new URL(req.url);
  const apercu = url.pathname.startsWith("/apercu");
  const page = (url.pathname.split("/").pop() || "index").replace(/\.html$/, "") || "index";
  const entetes = { "content-type": "text/html; charset=utf-8", "x-content-type-options": "nosniff", "referrer-policy": "strict-origin-when-cross-origin" };
  // L'adresse provisoire ne doit pas apparaître dans Google ; la vraie adresse, si.
  if (apercu || url.hostname.endsWith(".netlify.app")) entetes["x-robots-tag"] = "noindex";

  if (apercu) {
    entetes["cache-control"] = "private, no-store";
    if (!lireSession(req)) return new Response(null, { status: 302, headers: { location: "/admin/", "cache-control": "no-store" } });
    const { statut, html } = rendre((await lireTravail()).sections, page === "apercu" ? "index" : page, { apercu: true });
    return new Response(html, { status: statut, headers: entetes });
  }

  let contenu, secours = false;
  try { contenu = await lirePublie(); } catch (e) {
    // Le site reste toujours visible, même si le stockage est momentanément indisponible.
    console.error("page:", e); contenu = INITIAL; secours = true;
  }
  const { statut, html } = rendre(contenu, page);
  entetes["cache-control"] = "public, max-age=0, must-revalidate";
  if (statut === 200 && !secours) {
    entetes["netlify-cdn-cache-control"] = "public, max-age=300";
    entetes["netlify-cache-tag"] = "site";
  }
  return new Response(html, { status: statut, headers: entetes });
};

export const config = {
  path: ["/", "/:page.html", "/apercu", "/apercu/", "/apercu/:page.html"],
  method: ["GET", "HEAD"],
  preferStatic: true
};
