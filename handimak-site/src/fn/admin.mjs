// API de l'espace administrateur.
import { randomUUID } from 'node:crypto';
import sanitizeHtml from 'sanitize-html';
import pages from '../.pages/templates.json' with { type: 'json' };
import { json, contentStore, mediaStore, messagesStore } from './base.mjs';
import { SECTIONS, readDoc, resolve, clean } from './contenu.mjs';
import { getCredentials, verifyPassword, makeSession, readSession, sessionCookie, clearCookie, sameOriginWrite, rateState, registerFail, clearFails, clientIp } from './auth.mjs';
import { summary } from './stats.mjs';

const KEEP = 20, MAX_IMG = 3.5 * 1024 * 1024, MAX_PDF = 4 * 1024 * 1024;
const bad = (error, status = 400) => json({ ok: false, error }, status);
const MAGIC = { jpg: (b) => b[0] === 0xff && b[1] === 0xd8, png: (b) => b[0] === 0x89 && b[1] === 0x50, webp: (b) => b.subarray(0, 4).toString() === 'RIFF' && b.subarray(8, 12).toString() === 'WEBP', pdf: (b) => b.subarray(0, 5).toString() === '%PDF-' };

const cleanText = (h) => sanitizeHtml(String(h || '').slice(0, 20000), {
  allowedTags: ['b', 'strong', 'i', 'em', 'br', 'a', 'code'], allowedAttributes: { a: ['href', 'target', 'rel'] }, allowedSchemes: ['http', 'https', 'mailto', 'tel'], allowProtocolRelative: false,
}).trim();

async function archive(name, value, at) {
  const st = contentStore(), prefix = `hist:${name}:`;
  await st.setJSON(`${prefix}${new Date().toISOString()}-${randomUUID().slice(0, 4)}`, { v: value, at });
  const { blobs } = await st.list({ prefix });
  for (const k of blobs.map((b) => b.key).sort().reverse().slice(KEEP)) await st.delete(k);
}
async function writeSection(name, v) {
  const doc = await readDoc(), prev = doc.sections[name];
  await archive(name, resolve(doc)[name], prev ? prev.at : null);
  const rec = { v, rev: (prev ? prev.rev : 0) + 1, at: new Date().toISOString() };
  doc.sections[name] = rec;
  await contentStore().setJSON('site', doc);
  return rec;
}
const isSection = (s) => SECTIONS.includes(s);
const isPage = (p) => Object.prototype.hasOwnProperty.call(pages, p);
const unread = async () => { const { blobs } = await messagesStore().list(); let n = 0; for (const b of blobs) { const m = await messagesStore().get(b.key, { type: 'json' }); if (m && !m.lu) n++; } return n; };

const actions = {
  async etat({ session }) {
    const doc = await readDoc();
    return json({ ok: true, user: session.u, contenu: resolve(doc), rev: Object.fromEntries(SECTIONS.map((s) => [s, doc.sections[s] ? doc.sections[s].rev : 0])), modif: Object.fromEntries(SECTIONS.map((s) => [s, doc.sections[s] ? doc.sections[s].at : null])), messages: await unread() });
  },
  async enregistrer({ body }) {
    const { section, valeur, rev } = body;
    if (!isSection(section)) return bad('Rubrique inconnue.');
    const doc = await readDoc(), cur = doc.sections[section] ? doc.sections[section].rev : 0;
    if (rev !== cur) return json({ ok: false, conflit: true, error: 'Cette rubrique a été modifiée entre-temps sur un autre appareil.' }, 409);
    let v; try { v = clean(section, valeur); } catch (e) { return bad(e instanceof TypeError ? 'Contenu illisible.' : e.message); }
    const rec = await writeSection(section, v);
    return json({ ok: true, valeur: rec.v, rev: rec.rev, at: rec.at });
  },
  async historique({ body }) {
    if (!isSection(body.section) && !isPage(String(body.section).replace(/^textes-/, ''))) return bad('Rubrique inconnue.');
    const st = contentStore(), prefix = `hist:${body.section}:`, { blobs } = await st.list({ prefix }), out = [];
    for (const k of blobs.map((b) => b.key).sort().reverse()) out.push({ id: k.slice(prefix.length), jusque: k.slice(prefix.length, prefix.length + 24) });
    return json({ ok: true, versions: out });
  },
  async retablir({ body }) {
    const { section, id } = body;
    if (!/^[\w:.-]{10,60}$/.test(String(id))) return bad('Demande invalide.');
    const old = await contentStore().get(`hist:${section}:${id}`, { type: 'json' });
    if (!old) return bad('Version introuvable.', 404);
    if (isSection(section)) { const r = await writeSection(section, clean(section, old.v)); return json({ ok: true, valeur: r.v, rev: r.rev, at: r.at }); }
    const p = String(section).replace(/^textes-/, '');
    if (!isPage(p)) return bad('Rubrique inconnue.');
    const doc = await readDoc();
    await archive(section, doc.textes[p] || {}, null);
    doc.textes[p] = old.v; await contentStore().setJSON('site', doc);
    return json({ ok: true });
  },
  async textes({ body }) {
    const { page, textes } = body;
    if (!isPage(page) || !textes || typeof textes !== 'object') return bad('Page inconnue.');
    const keys = new Map(pages[page].filter((t) => t.k).map((t) => [t.k, t.h])), doc = await readDoc(), before = doc.textes[page] || {}, next = { ...before };
    let n = 0;
    for (const [k, h] of Object.entries(textes)) {
      if (!keys.has(k)) continue;
      const t = cleanText(h);
      if (!t.replace(/<[^>]*>/g, '').trim()) return bad('Un texte est vide. Écrivez au moins un mot, ou annulez ce changement.');
      if (t === keys.get(k)) delete next[k]; else next[k] = t;
      n++;
    }
    if (!n) return bad('Aucun changement à enregistrer.');
    await archive(`textes-${page}`, before, null);
    doc.textes[page] = next; await contentStore().setJSON('site', doc);
    return json({ ok: true, n });
  },
  async fichier({ body }) {
    const raw = Buffer.from(String(body.data || ''), 'base64'), ext = Object.keys(MAGIC).find((k) => MAGIC[k](raw));
    if (body.type === 'pdf' ? ext !== 'pdf' : !ext || ext === 'pdf') return bad(body.type === 'pdf' ? 'Choisissez un document PDF.' : 'Choisissez une photo (JPG, PNG ou WEBP).');
    if (raw.length > (ext === 'pdf' ? MAX_PDF : MAX_IMG)) return bad(ext === 'pdf' ? 'Ce document est trop lourd (4 Mo maximum).' : 'Cette photo est trop lourde.');
    const id = randomUUID().replace(/-/g, '').slice(0, 14);
    await mediaStore().set(`f/${id}.${ext}`, raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.byteLength), { metadata: { name: String(body.nom || 'fichier').slice(0, 100) } });
    return json({ ok: true, url: `/media/${id}.${ext}` });
  },
  async messages() {
    const st = messagesStore(), { blobs } = await st.list(), out = [], limit = new Date(Date.now() - 365 * 864e5).toISOString();
    for (const k of blobs.map((b) => b.key).sort().reverse()) {
      if (k < limit) { await st.delete(k); continue; } // effacement automatique après 12 mois
      const m = await st.get(k, { type: 'json' }); if (m) out.push({ id: k, ...m });
    }
    return json({ ok: true, messages: out });
  },
  async 'message-lu'({ body }) {
    const st = messagesStore(), m = await st.get(String(body.id), { type: 'json' });
    if (!m) return bad('Message introuvable.', 404);
    await st.setJSON(String(body.id), { ...m, lu: !!body.lu }); return json({ ok: true });
  },
  async 'message-supprimer'({ body }) { await messagesStore().delete(String(body.id)); return json({ ok: true }); },
  async visites() { return json({ ok: true, ...(await summary()) }); },
};

export default async (req, context) => {
  const a = new URL(req.url).searchParams.get('a') || '';
  if (req.method === 'POST' && !sameOriginWrite(req)) return bad('Requête refusée.', 403);
  let body = {};
  if (req.method === 'POST') { try { body = await req.json(); } catch { return bad('Requête illisible.'); } }
  try {
    if (a === 'connexion') {
      if (req.method !== 'POST') return bad('Requête refusée.', 405);
      const rate = await rateState(clientIp(req, context));
      if (rate.blocked) return bad(`Trop d’essais. Réessayez dans ${rate.retryMin} minute${rate.retryMin > 1 ? 's' : ''}.`, 429);
      const cred = await getCredentials();
      const okU = !!cred.user && String(body.user || '').trim().toLowerCase() === cred.user.toLowerCase(), okP = await verifyPassword(String(body.password || '').trim(), cred.hash);
      if (!okU || !okP) { await registerFail(rate); await new Promise((r) => setTimeout(r, 500)); return bad('Identifiant ou mot de passe incorrect.', 401); }
      await clearFails(rate);
      return json({ ok: true }, 200, { 'Set-Cookie': sessionCookie(makeSession(cred.user)) });
    }
    if (a === 'deconnexion') return json({ ok: true }, 200, { 'Set-Cookie': clearCookie() });
    const session = readSession(req);
    if (!session) return bad('Veuillez vous connecter.', 401);
    const fn = Object.prototype.hasOwnProperty.call(actions, a) ? actions[a] : null;
    if (!fn) return bad('Action inconnue.', 404);
    if (!['etat', 'messages', 'visites'].includes(a) && req.method !== 'POST') return bad('Requête refusée.', 405);
    const res = await fn({ session, body });
    res.headers.append('Set-Cookie', sessionCookie(makeSession(session.u)));
    return res;
  } catch (e) {
    console.error(`admin ${a} :`, (e && e.stack) || e);
    return bad('Une erreur est survenue. Rien n’a été perdu : réessayez dans un instant.', 500);
  }
};
