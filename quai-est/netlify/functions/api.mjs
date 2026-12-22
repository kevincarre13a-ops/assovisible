// Espace administration Quai Est — Biennale Koltès
// Connexion, contenus, médias, messages et historique. Données dans Netlify Blobs (région UE).
import { getStore } from "@netlify/blobs";
import { scryptSync, timingSafeEqual, randomBytes, createHmac, createHash } from "node:crypto";

const store = (name) => (globalThis.__qeStore || getStore)({ name, consistency: "strong", region: "eu-central-1" });
const env = (k) => (globalThis.Netlify?.env?.get(k) ?? process.env[k] ?? "");

const SECTIONS = ["settings", "news", "events", "photos", "pages"];
const HISTORY_MAX = 40;
const MEDIA_MAX = 4.2 * 1024 * 1024;
const TYPES = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/gif": "gif", "application/pdf": "pdf" };

const json = (data, status = 200, headers = {}) =>
  new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers } });
const fail = (error, status = 400) => json({ error }, status);

/* ------------------------------------------------------------------ sécurité */
const hashPw = (pw, salt) => scryptSync(pw.normalize("NFKC"), salt, 32).toString("hex");
const same = (a, b) => { const x = Buffer.from(String(a)), y = Buffer.from(String(b)); return x.length === y.length && timingSafeEqual(x, y); };
const sign = (s) => createHmac("sha256", env("SESSION_SECRET")).update(s).digest("base64url");

async function account() {
  const envAcc = { login: env("ADMIN_LOGIN"), pw: env("ADMIN_PASSWORD_HASH") };
  const a = await store("compte").get("admin", { type: "json" });
  // Changer ADMIN_PASSWORD_HASH chez l'hébergeur réinitialise l'accès (mot de passe oublié).
  return a && a.envPw === envAcc.pw ? a : envAcc;
}
const version = (acc) => createHash("sha256").update(acc.login + "|" + acc.pw).digest("hex").slice(0, 16);

function sessionCookie(acc, long) {
  const age = long ? 30 * 86400 : 12 * 3600;
  const body = Buffer.from(JSON.stringify({ e: Date.now() + age * 1000, v: version(acc) })).toString("base64url");
  return `qe_admin=${body}.${sign(body)}; Path=/; HttpOnly; Secure; SameSite=Strict${long ? `; Max-Age=${age}` : ""}`;
}
async function isAdmin(req) {
  const m = /(?:^|;\s*)qe_admin=([^;]+)/.exec(req.headers.get("cookie") || "");
  if (!m || !env("SESSION_SECRET")) return null;
  const [body, sig] = m[1].split(".");
  if (!body || !sig || !same(sig, sign(body))) return null;
  try {
    const s = JSON.parse(Buffer.from(body, "base64url").toString());
    if (s.e < Date.now()) return null;
    const acc = await account();
    return same(s.v, version(acc)) ? acc : null;
  } catch { return null; }
}

/* ------------------------------------------------------------------ nettoyage */
const str = (v, max = 400) => String(v ?? "").replace(/\u0000/g, "").trim().slice(0, max);
const okUrl = (u) => { u = str(u, 600); return /^(https?:\/\/|mailto:|tel:|\/(?!\/)|#|[a-z0-9_-]+\.html|docs\/|img\/)/i.test(u) ? u : ""; };
const okDate = (d) => (/^\d{4}-\d{2}-\d{2}$/.test(d || "") ? d : "");
const id = (v) => (/^[\w-]{1,60}$/.test(v || "") ? v : randomBytes(6).toString("hex"));

// HTML autorisé dans les textes modifiés sur les pages : uniquement de la mise en forme simple.
export function cleanHtml(html) {
  const allowed = new Set(["strong", "b", "em", "i", "a", "br", "small", "span", "sup", "u"]);
  const open = [];
  let out = "";
  const re = /<\/?([a-zA-Z][a-zA-Z0-9]*)\b([^<>]*)>|<!--[\s\S]*?-->|[^<]+|</g;
  let m;
  while ((m = re.exec(String(html ?? "").slice(0, 20000)))) {
    if (m[0].startsWith("<!--")) continue;
    if (!m[1]) { out += m[0] === "<" ? "&lt;" : m[0].replace(/>/g, "&gt;"); continue; }
    const tag = m[1].toLowerCase();
    if (!allowed.has(tag)) continue;
    if (m[0][1] === "/") { const i = open.lastIndexOf(tag); if (i >= 0) { while (open.length > i) out += `</${open.pop()}>`; } continue; }
    if (tag === "br") { out += "<br>"; continue; }
    let attrs = "";
    const cls = /\bclass\s*=\s*"([\w\s-]*)"/i.exec(m[2]);
    if (cls && cls[1]) attrs += ` class="${cls[1]}"`;
    if (tag === "a") {
      const h = /\bhref\s*=\s*"([^"]*)"/i.exec(m[2]);
      const u = h ? okUrl(h[1].replace(/&amp;/g, "&")) : "";
      if (u) attrs += ` href="${u.replace(/&/g, "&amp;").replace(/"/g, "%22").replace(/</g, "%3C")}"` + (/^https?:/i.test(u) ? ' target="_blank" rel="noopener"' : "");
    }
    out += `<${tag}${attrs}>`; open.push(tag);
  }
  while (open.length) out += `</${open.pop()}>`;
  return out.trim();
}

const clean = {
  settings: (s) => ({
    next: { num: str(s?.next?.num, 12), start: okDate(s?.next?.start), end: okDate(s?.next?.end), text: str(s?.next?.text, 900) },
    banner: { on: !!s?.banner?.on, text: str(s?.banner?.text, 220), btn: str(s?.banner?.btn, 40), href: okUrl(s?.banner?.href) },
    contact: { email: str(s?.contact?.email, 120), address: str(s?.contact?.address, 300), facebook: okUrl(s?.contact?.facebook) },
  }),
  news: (l) => (Array.isArray(l) ? l : []).slice(0, 500).map((n) => ({
    id: id(n.id), date: okDate(n.date), label: str(n.label, 40), tag: str(n.tag, 40), title: str(n.title, 180), text: str(n.text, 600),
    body: str(n.body, 12000), image: okUrl(n.image), logo: !!n.logo, href: okUrl(n.href),
  })).filter((n) => n.title),
  events: (l) => (Array.isArray(l) ? l : []).slice(0, 300).map((e) => ({
    id: id(e.id), date: okDate(e.date), time: str(e.time, 40), title: str(e.title, 180), place: str(e.place, 160), text: str(e.text, 1200),
    image: okUrl(e.image), href: okUrl(e.href),
  })).filter((e) => e.title && e.date),
  photos: (l) => (Array.isArray(l) ? l : []).slice(0, 2000).map((p) => ({
    id: id(p.id), src: okUrl(p.src), thumb: okUrl(p.thumb), ed: str(p.ed, 12), cat: ["spec", "pub", "jury", "aff"].includes(p.cat) ? p.cat : "pub",
    alt: str(p.alt, 240), credit: str(p.credit, 120),
  })).filter((p) => p.src),
  pages: (o) => {
    const out = {};
    for (const [page, v] of Object.entries(o || {}).slice(0, 80)) {
      if (!/^[\w-]{1,60}$/.test(page)) continue;
      const t = {}, i = {}, h = {};
      for (const [k, x] of Object.entries(v?.t || {})) if (/^[\w:-]{1,60}$/.test(k)) t[k] = cleanHtml(x);
      for (const [k, x] of Object.entries(v?.i || {})) if (/^[\w:-]{1,60}$/.test(k) && okUrl(x)) i[k] = okUrl(x);
      for (const [k, x] of Object.entries(v?.h || {})) if (/^[\w:-]{1,60}$/.test(k) && okUrl(x)) h[k] = okUrl(x);
      if (Object.keys(t).length || Object.keys(i).length || Object.keys(h).length) out[page] = { t, i, h };
    }
    return out;
  },
};

/* ------------------------------------------------------------------ contenu et historique */
const getContent = async () => (await store("contenu").get("actuel", { type: "json" })) || { rev: 0 };

async function saveContent(prev, next, label) {
  const s = store("contenu");
  const now = Date.now();
  next.rev = (prev.rev || 0) + 1;
  next.at = new Date(now).toISOString();
  // On garde la version d'avant, pour pouvoir y revenir.
  await s.setJSON(`versions/${now}`, { label, at: next.at, content: prev });
  await s.setJSON("actuel", next);
  const { blobs } = await s.list({ prefix: "versions/" });
  const old = blobs.map((b) => b.key).sort().slice(0, -HISTORY_MAX);
  await Promise.all(old.map((k) => s.delete(k)));
  return next;
}

/* ------------------------------------------------------------------ routes */
export async function handle(req, ctx = {}) {
  const url = new URL(req.url);
  const path = url.pathname.replace(/\/+$/, "");
  const method = req.method;

  if (path.startsWith("/media/")) {
    const key = path.slice(7);
    if (!/^[\w-]+\.\w{3,4}$/.test(key)) return new Response("Introuvable", { status: 404 });
    const f = await store("medias").getWithMetadata(key, { type: "arrayBuffer" });
    if (!f) return new Response("Introuvable", { status: 404 });
    return new Response(f.data, { headers: {
      "content-type": f.metadata?.type || "application/octet-stream", "cache-control": "public, max-age=31536000, immutable",
      "x-content-type-options": "nosniff", "content-disposition": "inline" } });
  }

  if (path === "/api/content" && method === "GET") {
    const c = await getContent();
    const tag = `"r${c.rev || 0}"`;
    const headers = { etag: tag, "cache-control": "public, max-age=0, must-revalidate" };
    if (req.headers.get("if-none-match") === tag) return new Response(null, { status: 304, headers });
    return json(c, 200, headers);
  }

  // Les écritures doivent venir du site lui-même.
  if (method !== "GET") {
    const o = req.headers.get("origin");
    if (o && new URL(o).host !== url.host) return fail("Requête refusée.", 403);
  }
  const ip = createHash("sha256").update((ctx.ip || "local") + env("SESSION_SECRET")).digest("hex").slice(0, 24);

  if (path === "/api/message" && method === "POST") {
    const b = await req.json().catch(() => ({}));
    if (b["bot-field"]) return json({ ok: true });
    const kind = String(b["form-name"] || "").startsWith("newsletter") ? "newsletter" : "contact";
    const email = str(b.email, 160);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return fail("L’adresse e-mail n’est pas valide.");
    if (kind === "contact" && !str(b.message, 5000)) return fail("Le message est vide.");
    // Garde-fou anti-abus : 12 envois par heure et par visiteur.
    const lim = store("compte"), hour = Math.floor(Date.now() / 36e5), lk = `envois/${ip}`;
    const c = await lim.get(lk, { type: "json" });
    const n = c && c.hour === hour ? c.n : 0;
    if (n >= 12) return fail("Trop d’envois. Merci de réessayer dans une heure.", 429);
    await lim.setJSON(lk, { hour, n: n + 1 });
    const key = kind === "newsletter" ? `newsletter/${createHash("sha256").update(email.toLowerCase()).digest("hex").slice(0, 24)}` : `contact/${Date.now()}-${randomBytes(3).toString("hex")}`;
    await store("messages").setJSON(key, { kind, at: new Date().toISOString(), email, nom: str(b.nom, 120), objet: str(b.objet, 120), message: str(b.message, 5000), lu: false });
    return json({ ok: true });
  }

  if (path === "/api/login" && method === "POST") {
    const s = store("compte"), k = `essais/${ip}`;
    const t = (await s.get(k, { type: "json" })) || { n: 0, until: 0 };
    if (t.until > Date.now()) return fail(`Trop d’essais. Réessayez dans ${Math.ceil((t.until - Date.now()) / 60000)} min.`, 429);
    // plafond global : 100 erreurs par heure, toutes adresses confondues
    const hour = Math.floor(Date.now() / 36e5), g = (await s.get("essais-total", { type: "json" })) || {}, total = g.hour === hour ? g.n : 0;
    if (total >= 100) return fail("Trop d’essais. Réessayez dans une heure.", 429);
    const b = await req.json().catch(() => ({}));
    const acc = await account();
    const [salt, hash] = String(acc.pw).split(":");
    const ok = !!hash && !!env("SESSION_SECRET") && same(str(b.login, 80).toLowerCase(), acc.login.toLowerCase()) & same(hashPw(str(b.password, 200), salt), hash);
    if (!ok) {
      const n = t.n + 1;
      await s.setJSON("essais-total", { hour, n: total + 1 });
      await s.setJSON(k, n >= 8 ? { n: 0, until: Date.now() + 10 * 60000 } : { n, until: 0 });
      return fail("Identifiant ou mot de passe incorrect.", 401);
    }
    if (t.n) await s.delete(k);
    return json({ ok: true, login: acc.login }, 200, { "set-cookie": sessionCookie(acc, !!b.remember) });
  }
  if (path === "/api/logout" && method === "POST")
    return json({ ok: true }, 200, { "set-cookie": "qe_admin=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0" });

  /* --- à partir d'ici : réservé à l'administrateur --- */
  const me = await isAdmin(req);
  if (!me) return fail("Votre session est terminée. Reconnectez-vous.", 401);

  if (path === "/api/me") return json({ login: me.login });

  if (path === "/api/content" && method === "PUT") {
    const b = await req.json().catch(() => null);
    if (!b || !SECTIONS.includes(b.section)) return fail("Données invalides.");
    const prev = await getContent();
    if ((b.rev ?? -1) !== (prev.rev || 0)) return fail("Le site a été modifié depuis un autre appareil. Rechargez la page puis recommencez.", 409);
    const next = await saveContent(prev, { ...prev, [b.section]: clean[b.section](b.data) }, str(b.label, 160) || "Modification");
    return json(next);
  }

  if (path === "/api/history" && method === "GET") {
    const s = store("contenu");
    const { blobs } = await s.list({ prefix: "versions/" });
    const keys = blobs.map((x) => x.key).sort().reverse().slice(0, HISTORY_MAX);
    const items = await Promise.all(keys.map(async (k) => { const v = await s.get(k, { type: "json" }); return v && { id: k.slice(9), label: v.label, at: v.at }; }));
    return json({ items: items.filter(Boolean) });
  }
  if (path === "/api/history/restore" && method === "POST") {
    const b = await req.json().catch(() => ({}));
    if (!/^\d+$/.test(b.id || "")) return fail("Version introuvable.", 404);
    const v = await store("contenu").get(`versions/${b.id}`, { type: "json" });
    if (!v) return fail("Version introuvable.", 404);
    const next = await saveContent(await getContent(), { ...v.content }, `Retour en arrière (avant « ${v.label} »)`.slice(0, 160));
    return json(next);
  }

  if (path === "/api/media" && method === "POST") {
    const type = (req.headers.get("content-type") || "").split(";")[0];
    if (!TYPES[type]) return fail("Ce type de fichier n’est pas accepté. Utilisez une photo (JPG, PNG) ou un PDF.");
    const buf = await req.arrayBuffer();
    if (!buf.byteLength) return fail("Le fichier est vide.");
    if (buf.byteLength > MEDIA_MAX) return fail("Le fichier est trop lourd (4 Mo maximum).", 413);
    const h = Buffer.from(buf.slice(0, 12));
    const magic = type === "application/pdf" ? h.toString("latin1", 0, 4) === "%PDF" : type === "image/png" ? h[0] === 0x89 : type === "image/jpeg" ? h[0] === 0xff && h[1] === 0xd8 : type === "image/gif" ? h.toString("latin1", 0, 3) === "GIF" : h.toString("latin1", 8, 12) === "WEBP";
    if (!magic) return fail("Ce fichier est abîmé ou n’est pas une vraie photo.");
    const key = `${Date.now().toString(36)}-${randomBytes(4).toString("hex")}.${TYPES[type]}`;
    await store("medias").set(key, buf, { metadata: { type } });
    return json({ url: `/media/${key}` });
  }

  if (path === "/api/messages") {
    const s = store("messages");
    if (method === "GET") {
      const { blobs } = await s.list();
      const items = await Promise.all(blobs.map(async (x) => { const v = await s.get(x.key, { type: "json" }); return v && { id: x.key, ...v }; }));
      return json({ items: items.filter(Boolean).sort((a, b) => (a.at < b.at ? 1 : -1)) });
    }
    const b = await req.json().catch(() => ({}));
    const k = String(b.id || "");
    if (!/^(contact|newsletter)\/[\w-]+$/.test(k)) return fail("Message introuvable.", 404);
    if (method === "DELETE") { await s.delete(k); return json({ ok: true }); }
    if (method === "PATCH") { const v = await s.get(k, { type: "json" }); if (!v) return fail("Message introuvable.", 404); await s.setJSON(k, { ...v, lu: !!b.lu }); return json({ ok: true }); }
  }

  if (path === "/api/account" && method === "POST") {
    const b = await req.json().catch(() => ({}));
    const [salt, hash] = String(me.pw).split(":");
    if (!same(hashPw(str(b.current, 200), salt), hash)) return fail("Le mot de passe actuel est incorrect.", 403);
    const login = str(b.login, 80) || me.login;
    if (!/^[\w.@-]{3,80}$/.test(login)) return fail("L’identifiant doit contenir au moins 3 caractères, sans espace ni accent.");
    let pw = me.pw;
    if (b.password) {
      if (str(b.password, 200).length < 10) return fail("Le nouveau mot de passe doit contenir au moins 10 caractères.");
      const ns = randomBytes(16).toString("hex"); pw = `${ns}:${hashPw(str(b.password, 200), ns)}`;
    }
    const acc = { login, pw, envPw: env("ADMIN_PASSWORD_HASH") };
    await store("compte").setJSON("admin", acc);
    return json({ ok: true, login }, 200, { "set-cookie": sessionCookie(acc, true) });
  }
  return fail("Page introuvable.", 404);
}

export default async (req, ctx) => {
  try { return await handle(req, ctx); }
  catch (e) { console.error(e); return fail("Un problème technique est survenu. Réessayez dans un instant.", 500); }
};
export const config = { path: ["/api/*", "/media/*"] };
