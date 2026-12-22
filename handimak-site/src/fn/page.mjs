// Affiche une page du site avec le contenu à jour. En cas de panne du stockage, le contenu d'origine s'affiche.
import pages from '../.pages/templates.json' with { type: 'json' };
import { readDoc, resolve } from './contenu.mjs';
import { renderPage } from './rendu.mjs';
import { readSession, clientIp } from './auth.mjs';
import { isHuman, recordView } from './stats.mjs';

export const pageKey = (path) => path.replace(/\/+$/, '').replace(/^\//, '').replace(/\.html$/, '') || 'index';

export default async (req, context) => {
  const u = new URL(req.url), key = pageKey(u.pathname), tpl = Object.prototype.hasOwnProperty.call(pages, key) ? pages[key] : null;
  if (!tpl) return new Response('Page introuvable', { status: 404, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  const admin = !!readSession(req), edit = admin && u.searchParams.get('edit') === '1';
  let doc = { sections: {}, textes: {} };
  try { doc = await readDoc(); } catch (e) { console.error('Contenu illisible, version d’origine affichée :', e && e.message); }
  const html = renderPage(tpl, resolve(doc), doc.textes[key] || {}, { edit });
  if (!admin && isHuman(req)) {
    const job = recordView({ req, ip: clientIp(req, context), page: key }).catch((e) => console.error('Comptage impossible :', e && e.message));
    if (context && typeof context.waitUntil === 'function') context.waitUntil(job); else await job;
  }
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': edit ? 'no-store' : 'public, max-age=0, must-revalidate', 'X-Content-Type-Options': 'nosniff', 'X-Frame-Options': 'SAMEORIGIN', 'Referrer-Policy': 'strict-origin-when-cross-origin' } });
};
