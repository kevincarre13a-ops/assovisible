// Serveur local qui imite Netlify : fichiers de public/ + fonctions, stockage en mémoire.
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { hashPassword } from '../fn/auth.mjs';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..'), pub = path.join(root, 'public');
const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png', '.webp': 'image/webp', '.pdf': 'application/pdf', '.xml': 'application/xml', '.txt': 'text/plain' };
export function memory() {
  const all = new Map();
  return (name) => { if (!all.has(name)) all.set(name, new Map()); const m = all.get(name);
    const dec = (e, t) => (t === 'json' ? JSON.parse(e.d.toString()) : t === 'arrayBuffer' ? e.d.buffer.slice(e.d.byteOffset, e.d.byteOffset + e.d.byteLength) : e.d.toString());
    return { get: async (k, o = {}) => (m.has(k) ? dec(m.get(k), o.type) : null), getWithMetadata: async (k, o = {}) => (m.has(k) ? { data: dec(m.get(k), o.type), metadata: m.get(k).meta } : null), set: async (k, d, o = {}) => { m.set(k, { d: Buffer.from(typeof d === 'string' ? d : new Uint8Array(d)), meta: o.metadata || {} }); }, setJSON: async (k, v) => { m.set(k, { d: Buffer.from(JSON.stringify(v)), meta: {} }); }, delete: async (k) => { m.delete(k); }, list: async ({ prefix = '' } = {}) => ({ blobs: [...m.keys()].filter((k) => k.startsWith(prefix)).map((key) => ({ key })) }) }; };
}
export async function start({ password = 'test-local', port = 0 } = {}) {
  globalThis.__STORE_FACTORY__ = memory();
  Object.assign(process.env, { SESSION_SECRET: 'x'.repeat(40), ADMIN_USER: 'handimak', ADMIN_PASSWORD_HASH: await hashPassword(password) });
  const routes = [], forms = [];
  for (const n of fs.readdirSync(path.join(root, 'netlify', 'functions'))) { const m = await import(path.join(root, 'netlify', 'functions', n)); for (const p of m.config.path) routes.push([p, m.default]); }
  const srv = http.createServer(async (q, r) => {
    try {
      const u = new URL(q.url, 'http://' + q.headers.host), chunks = []; for await (const c of q) chunks.push(c);
      const hit = routes.find(([p]) => (p.endsWith('/*') ? u.pathname.startsWith(p.slice(0, -1)) : p === u.pathname));
      if (hit) {
        const x = await hit[1](new Request(u, { method: q.method, headers: q.headers, body: ['GET', 'HEAD'].includes(q.method) ? undefined : Buffer.concat(chunks) }), { ip: '127.0.0.1' });
        const h = {}; x.headers.forEach((v, k) => { if (k !== 'set-cookie') h[k] = v; }); const c = x.headers.getSetCookie(); if (c.length) h['set-cookie'] = c; r.writeHead(x.status, h); return r.end(Buffer.from(await x.arrayBuffer()));
      }
      if (q.method === 'POST') { forms.push(Buffer.concat(chunks).toString()); return r.end('ok'); }
      let f = path.join(pub, decodeURIComponent(u.pathname)); if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
      if (!f.startsWith(pub) || !fs.existsSync(f)) { r.writeHead(404, { 'content-type': 'text/html' }); return r.end(fs.readFileSync(path.join(pub, '404.html'))); }
      r.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' }); r.end(fs.readFileSync(f));
    } catch (e) { console.error('SERVEUR', e); r.writeHead(500); r.end(); }
  });
  await new Promise((ok) => srv.listen(port, '127.0.0.1', ok));
  return { url: 'http://localhost:' + srv.address().port, forms, stop: () => srv.close() };
}
if (process.argv[1] === fileURLToPath(import.meta.url)) { const s = await start({ port: 8899 }); console.log(s.url); }
