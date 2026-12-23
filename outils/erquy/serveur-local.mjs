// Serveur de test : vrai code des fonctions, stockage en mémoire. Aucune donnée réelle n'est touchée.
//   node outils/erquy/serveur-local.mjs [port]
import http from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL, fileURLToPath } from "node:url";
import { randomBytes, scryptSync } from "node:crypto";

const RACINE = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..", "erquy-enscene");
const PUBLIC = path.join(RACINE, "public");
const magasins = new Map();

class Magasin {
  constructor() { this.m = new Map(); }
  async get(k, o = {}) {
    const e = this.m.get(k);
    if (!e) return null;
    if (o.type === "json") return JSON.parse(e.d.toString());
    if (o.type === "arrayBuffer") return new Uint8Array(e.d).buffer;
    return e.d.toString();
  }
  async getWithMetadata(k, o) { const e = this.m.get(k); return e ? { data: await this.get(k, o), metadata: e.meta } : null; }
  async getMetadata(k) { const e = this.m.get(k); return e ? { metadata: e.meta } : null; }
  async set(k, v, o = {}) { this.m.set(k, { d: Buffer.from(v instanceof ArrayBuffer ? new Uint8Array(v) : v), meta: o.metadata || {} }); }
  async setJSON(k, v) { await this.set(k, JSON.stringify(v)); }
  async delete(k) { this.m.delete(k); }
  async list({ prefix = "", directories = false } = {}) {
    const cles = [...this.m.keys()].filter((k) => k.startsWith(prefix));
    if (!directories) return { blobs: cles.map((key) => ({ key })), directories: [] };
    return { blobs: [], directories: [...new Set(cles.map((k) => prefix + k.slice(prefix.length).split("/")[0]))] };
  }
}
globalThis.__EES_MAGASIN__ = (n) => { if (!magasins.has(n)) magasins.set(n, new Magasin()); return magasins.get(n); };

// Équivalent simplifié des chemins de Netlify : « /api/contenu/:section », « /:page.html »
function motif(chemin) {
  const noms = [];
  const re = chemin.replace(/\./g, "\\.").replace(/:([a-z]+)/gi, (_, n) => { noms.push(n); return "([^/]+?)"; });
  return (p) => { const m = p.match(new RegExp(`^${re}$`)); return m && Object.fromEntries(noms.map((n, i) => [n, decodeURIComponent(m[i + 1])])); };
}

const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".jpg": "image/jpeg", ".png": "image/png", ".txt": "text/plain" };

export async function demarrer(port = 0, { identifiant = "erquy", mdp = "test-local-1234" } = {}) {
  const sel = randomBytes(16);
  process.env.EES_ADMIN_IDENTIFIANT = identifiant;
  process.env.EES_ADMIN_MDP_HASH = `scrypt$${sel.toString("base64")}$${scryptSync(mdp, sel, 32, { N: 16384, r: 8, p: 1 }).toString("base64")}`;
  process.env.EES_SESSION_SECRET = randomBytes(32).toString("hex");
  const routes = [];
  for (const nom of ["connexion", "session", "contenu", "fichiers", "publication", "visites", "page"]) {
    const f = await import(pathToFileURL(path.join(RACINE, "netlify/functions", nom + ".mjs")));
    for (const p of [].concat(f.config.path)) routes.push({ lire: motif(p), f: f.default });
  }
  const serveur = http.createServer(async (q, r) => {
    try {
      const url = new URL(q.url, `http://localhost:${serveur.address().port}`);
      let fichier = path.normalize(path.join(PUBLIC, decodeURIComponent(url.pathname)));
      if (url.pathname.startsWith("/admin") && url.pathname.endsWith("/")) fichier += "index.html";
      if (fichier.startsWith(PUBLIC) && path.extname(fichier)) {
        const d = await readFile(fichier).catch(() => null);
        if (d) { r.writeHead(200, { "content-type": TYPES[path.extname(fichier)] || "application/octet-stream" }); return r.end(d); }
      }
      const morceaux = [];
      for await (const c of q) morceaux.push(c);
      for (const { lire, f } of routes) {
        const params = lire(url.pathname);
        if (!params) continue;
        const corps = ["GET", "HEAD"].includes(q.method) ? undefined : Buffer.concat(morceaux);
        const rep = await f(new Request(url, { method: q.method, headers: q.headers, body: corps }), { ip: "127.0.0.1", params });
        r.writeHead(rep.status, Object.fromEntries(rep.headers));
        return r.end(Buffer.from(await rep.arrayBuffer()));
      }
      r.writeHead(404, { "content-type": TYPES[".html"] });
      r.end(await readFile(path.join(PUBLIC, "404.html")));
    } catch (e) { console.error(e); r.writeHead(500); r.end("erreur"); }
  });
  await new Promise((ok) => serveur.listen(port, ok));
  return { url: `http://localhost:${serveur.address().port}`, identifiant, mdp, magasins, fermer: () => serveur.close() };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) demarrer(+process.argv[2] || 8888).then((s) => console.log(s.url, s.identifiant, s.mdp));
