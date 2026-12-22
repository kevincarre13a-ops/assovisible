// Serveur d'essai : reproduit Netlify (fichiers, fonctions, base de contenu) sur cet ordinateur, en mémoire.
// node outils/serveur-local.mjs   ->  http://localhost:8899/admin/   (identifiant : essai, mot de passe : essai)
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const RACINE = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png', '.jpg': 'image/jpeg', '.pdf': 'application/pdf', '.xml': 'application/xml', '.txt': 'text/plain', '.woff2': 'font/woff2' };

export const magasins = new Map();
globalThis.__MAGASIN_TEST__ = (nom) => {
  if (!magasins.has(nom)) magasins.set(nom, new Map());
  const m = magasins.get(nom);
  const lire = (e, type) => (type === 'json' ? JSON.parse(e.d) : type === 'arrayBuffer' ? new Uint8Array(e.d).buffer : e.d.toString());
  return {
    async get(k, o = {}) { const e = m.get(k); return e ? lire(e, o.type) : null; },
    async getWithMetadata(k, o = {}) { const e = m.get(k); return e ? { data: lire(e, o.type), metadata: e.meta } : null; },
    async getMetadata(k) { const e = m.get(k); return e ? { metadata: e.meta } : null; },
    async set(k, d, o = {}) { m.set(k, { d: Buffer.from(d), meta: o.metadata || {} }); },
    async setJSON(k, v) { m.set(k, { d: Buffer.from(JSON.stringify(v)), meta: {} }); },
    async delete(k) { m.delete(k); },
    async list() { return { blobs: [...m.keys()].map((key) => ({ key })) }; }
  };
};
globalThis.__PURGE_TEST__ = async () => {};

export async function demarrer({ port = 0, identifiant = 'essai', motdepasse = 'essai' } = {}) {
  const auth = await import('../netlify/lib/auth.mjs');
  process.env.CLI_ADMIN_IDENTIFIANT = identifiant;
  process.env.CLI_ADMIN_MDP_HASH = auth.empreinte(motdepasse);
  process.env.CLI_SESSION_SECRET = 'secret-local-'.repeat(4);
  const csp = /Content-Security-Policy = "([^"]+)"/.exec(fs.readFileSync(path.join(RACINE, 'netlify.toml'), 'utf8'))[1];
  const routes = [];
  for (const f of fs.readdirSync(path.join(RACINE, 'netlify/functions'))) {
    const m = await import(pathToFileURL(path.join(RACINE, 'netlify/functions', f)).href);
    for (const p of m.config.path) routes.push({ p: new RegExp('^' + p.replace(/\./g, '\\.').replace(/:\w+/g, '[^/]+').replace(/\*/g, '.*') + '/?$'), fn: m.default, methodes: m.config.method });
  }
  const formulaires = [];
  const serveur = http.createServer(async (req, res) => {
    try {
      const u = new URL(req.url, `http://${req.headers.host}`);
      const morceaux = []; for await (const c of req) morceaux.push(c);
      const corps = Buffer.concat(morceaux);
      const r = routes.find((x) => x.p.test(u.pathname) && (!x.methodes || x.methodes.includes(req.method)));
      if (r) {
        const rep = await r.fn(new Request(u, { method: req.method, headers: req.headers, body: /GET|HEAD/.test(req.method) ? undefined : corps }), { ip: req.headers['x-ip-test'] || '127.0.0.1' });
        res.statusCode = rep.status; rep.headers.forEach((v, k) => res.setHeader(k, v));
        return res.end(Buffer.from(await rep.arrayBuffer()));
      }
      if (req.method === 'POST') formulaires.push(corps.toString());
      let f = path.join(RACINE, 'dist', decodeURIComponent(u.pathname));
      if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
      if (!fs.existsSync(f)) { res.statusCode = 404; f = path.join(RACINE, 'dist', '404.html'); }
      if (u.pathname.startsWith('/admin')) res.setHeader('content-security-policy', csp);
      res.setHeader('content-type', TYPES[path.extname(f)] || 'application/octet-stream');
      res.end(fs.readFileSync(f));
    } catch (e) { console.error(e); res.statusCode = 500; res.end(String(e)); }
  });
  await new Promise((ok) => serveur.listen(port, '127.0.0.1', ok));
  return { url: `http://localhost:${serveur.address().port}`, formulaires, fermer: () => serveur.close() };
}
if (process.argv[1] === fileURLToPath(import.meta.url)) console.log((await demarrer({ port: 8899 })).url + '/admin/');
