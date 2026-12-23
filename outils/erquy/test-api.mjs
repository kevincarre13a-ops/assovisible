// Tests de l'API et du rendu, sur le serveur local (stockage en mémoire).  node outils/erquy/test-api.mjs
import { demarrer } from "./serveur-local.mjs";
const s = await demarrer();
let n = 0, ko = 0, cookie = "";
const ok = (nom, v, info = "") => { n++; if (!v) { ko++; console.log("ÉCHEC", nom, info); } };
const req = (m, u, corps, h = {}) => fetch(s.url + u, { method: m, redirect: "manual", headers: { "x-ees": "1", cookie, ...(corps && !(corps instanceof Uint8Array) ? { "content-type": "application/json" } : {}), ...h }, body: corps === undefined ? undefined : corps instanceof Uint8Array ? corps : JSON.stringify(corps) });
const js = async (r) => ({ st: r.status, ...(await r.json().catch(() => ({}))) });
const html = async (u) => (await req("GET", u)).text();
const put = async (sec, valeur, base) => js(await req("PUT", "/api/contenu/" + sec, { valeur, base }));

// --- accès refusé sans connexion
for (const [m, u] of [["GET", "/api/contenu"], ["PUT", "/api/contenu/saison"], ["POST", "/api/publier"], ["POST", "/api/annuler"], ["GET", "/api/versions"], ["POST", "/api/restaurer"], ["GET", "/api/visites"], ["POST", "/api/fichiers"]])
  ok("401 " + u, (await req(m, u, m === "GET" ? undefined : {})).status === 401);
let r = await req("GET", "/apercu/index.html"); ok("aperçu privé", r.status === 302 && r.headers.get("location") === "/admin/");

// --- connexion
ok("mauvais mdp", (await req("POST", "/api/connexion", { identifiant: "erquy", motdepasse: "non" })).status === 401);
r = await req("POST", "/api/connexion", { identifiant: " ERQUY ", motdepasse: " " + s.mdp + " " });
const sc = r.headers.get("set-cookie") || ""; ok("connexion", r.status === 200); ok("cookie protégé", /HttpOnly/i.test(sc) && /Secure/i.test(sc) && /SameSite=Strict/i.test(sc), sc);
cookie = sc.split(";")[0];
ok("cookie falsifié", (await req("GET", "/api/contenu", undefined, { cookie: cookie.slice(0, -3) + "abc" })).status === 401);
ok("sans en-tête anti-CSRF", (await fetch(s.url + "/api/publier", { method: "POST", headers: { cookie } })).status >= 400);

// --- toutes les pages
const pages = ["/", "/index.html", "/saison.html", "/qui-sommes-nous.html", "/en-pratique.html", "/contact.html", "/mentions-legales.html"];
let c = await js(await req("GET", "/api/contenu"));
for (const x of c.sections.spectacles) if (x.type === "spectacle") pages.push(`/spectacle-${x.id}.html`);
const liens = new Set();
for (const p of pages) {
  const rep = await req("GET", p), t = await rep.text();
  ok("page " + p, rep.status === 200 && !/undefined|\[object|NaN/.test(t));
  ok("lien admin " + p, t.includes('href="/admin/"') && t.includes("Espace administrateur"));
  for (const m of t.matchAll(/(?:href|src|data-zoom)="([^"#]+)(?:#[^"]*)?"/g)) if (!/^(https?:|mailto:|tel:|data:)/.test(m[1])) liens.add(new URL(m[1].replace(/&amp;/g, "&"), s.url + p).pathname);
}
for (const l of liens) ok("lien " + l, (await req("GET", l)).status === 200);
ok("404", (await req("GET", "/nimporte.html")).status === 404);

// --- brouillon / publication / annulation
let S = c.sections.spectacles;
const essai = { ...S[1], id: "essai", titre: 'Le <script>alert(1)</script> "test" & l\'été', date: "2099-01-02", tarifPlein: "20", teaser: "https://youtu.be/RhcZb2Bvr2s?t=3", dateFin: "" };
r = await put("spectacles", [...S, essai], c.empreintes.spectacles); ok("enregistrer", r.st === 200, r.erreur);
const e = r.valeur?.at(-1); ok("normalisation", e?.tarifPlein === "20 €" && e?.teaser === "RhcZb2Bvr2s");
ok("invisible en ligne", (await req("GET", "/spectacle-essai.html")).status === 404 && !(await html("/saison.html")).includes("essai"));
ok("visible en aperçu", (await html("/apercu/spectacle-essai.html")).includes("Aperçu privé"));
ok("conflit détecté", (await put("spectacles", S, c.empreintes.spectacles)).st === 409);
ok("publier", (await js(await req("POST", "/api/publier"))).publies?.[0] === "spectacles");
const t = await html("/spectacle-essai.html"); ok("en ligne", t.includes("&lt;script&gt;") && !t.includes("<script>alert"));
await put("annonce", { actif: true, texte: "Attention" }); ok("annuler", (await req("POST", "/api/annuler")).status === 200 && !(await html("/apercu/index.html")).includes("Attention"));
let v = await js(await req("GET", "/api/versions")); ok("une version gardée", v.versions?.length === 1);
ok("restaurer", (await req("POST", "/api/restaurer", { version: v.versions[0] })).status === 200);
ok("restaurer = brouillon", (await req("GET", "/spectacle-essai.html")).status === 200 && (await req("GET", "/apercu/spectacle-essai.html")).status === 404);
await req("POST", "/api/publier"); ok("retour en ligne", (await req("GET", "/spectacle-essai.html")).status === 404);
ok("version inconnue", (await req("POST", "/api/restaurer", { version: "../x" })).status === 404);

// --- saisies refusées
const refus = [["annonce", { actif: true, texte: "" }], ["saison", { nom: "" }], ["inconnue", {}], ["coordonnees", { ...c.sections.coordonnees, helloasso: "javascript:alert(1)" }], ["coordonnees", { ...c.sections.coordonnees, email: "x" }],
  ["fonds", { accueil: "x');background:url(//mal", saison: "" }], ["spectacles", [{ ...S[1], date: "2027-02-31" }]], ["spectacles", [{ ...S[1], date: "" }]], ["spectacles", [{ ...S[1], affiche: "" }]], ["spectacles", [{ ...S[1], teaser: "https://vimeo.com/1" }]],
  ["spectacles", [{ ...S[1], dateFin: "2020-01-01" }]], ["spectacles", [S[1], S[1]]], ["spectacles", [{ ...S[1], id: "../x" }]], ["spectacles", "texte"], ["partenaires", [{ id: "aa", nom: "A", logo: "/etc/passwd" }]]];
for (const [sec, val] of refus) { const x = await put(sec, val); ok("refus " + sec + " " + JSON.stringify(val).slice(0, 60), [400, 404].includes(x.st) && x.erreur, x.st); }

// --- photos
const jpg = new Uint8Array(await (await fetch(s.url + "/img/logo-hd.jpg")).arrayBuffer());
r = await js(await req("POST", "/api/fichiers", jpg, { "content-type": "image/jpeg", "x-ees-nom": "a.jpg" })); ok("envoi photo", r.id, JSON.stringify(r));
const im = await req("GET", "/api/fichiers/" + r.id); ok("photo servie", im.status === 200 && im.headers.get("content-type") === "image/jpeg" && (await im.arrayBuffer()).byteLength === jpg.length);
ok("faux jpg refusé", (await req("POST", "/api/fichiers", new TextEncoder().encode("<script>alert(1)</script>"), { "content-type": "image/jpeg" })).status >= 400);

// --- saison vide, tout passé, statuts
const { rendre } = await import("../../erquy-enscene/netlify/lib/gabarits.mjs");
const I = structuredClone(c.sections), pr = (j) => rendre(I, "index", { jour: j }).html.match(/<h1>(.*?)<\/h1>/)[1];
ok("prochain le jour J", pr("2027-01-30").includes("Et si")); ok("prochain le lendemain", pr("2027-01-31") === "Rose Royal", pr("2027-01-31")); ok("saison finie", pr("2027-06-01").includes("Merci"));
for (const p of ["index", "saison", "en-pratique", "qui-sommes-nous"]) { const x = rendre({ ...I, spectacles: [], archives: [], partenaires: [] }, p); ok("vide " + p, x.statut === 200 && !/undefined|NaN/.test(x.html)); }
for (const st of ["complet", "reporte", "annule"]) { const x = rendre({ ...I, spectacles: I.spectacles.map((y) => ({ ...y, statut: st })) }, "spectacle-rose-royal", { jour: "2026-12-22" }); ok("statut " + st, /pastille">(Complet|Reporté|Annulé)/.test(x.html)); }

// --- fréquentation
const UA = "Mozilla/5.0 (X11; Linux) Chrome/120";
const visite = (corps, ua, ck = "") => fetch(s.url + "/api/visites", { method: "POST", headers: { "user-agent": ua, cookie: ck }, body: corps });
await visite('{"page":"index","type":"vue"}', UA); await visite('{"page":"saison","type":"vue"}', UA); await visite('{"page":"index","type":"reservation"}', UA);
await visite('{"page":"index"}', "Googlebot"); await visite('{"page":"index"}', UA + "x", cookie); await visite("nimporte", UA); await visite('{"page":"../../x"}', UA);
r = await js(await req("GET", "/api/visites")); const j = r.jours?.at(-1); ok("visites", j?.visiteurs === 1 && j?.pages === 2 && j?.reservations === 1, JSON.stringify(j));

// --- déconnexion, essais répétés
ok("déconnexion", /Max-Age=0/i.test((await req("POST", "/api/deconnexion")).headers.get("set-cookie") || ""));
let bloque = false; for (let i = 0; i < 25 && !bloque; i++) bloque = (await req("POST", "/api/connexion", { identifiant: "erquy", motdepasse: "x" + i })).status === 429;
ok("essais répétés bloqués", bloque);
console.log(`${n - ko}/${n} contrôles réussis`); s.fermer(); process.exit(ko ? 1 : 0);
