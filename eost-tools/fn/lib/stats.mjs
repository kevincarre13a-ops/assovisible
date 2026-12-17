// Mesure d'audience simple, sans cookie : pages vues et visiteurs (approximatifs) par jour.
// Les robots et l'administrateur connecté ne sont pas comptés. Aucune adresse IP n'est conservée :
// seule une empreinte courte, salée et changeant chaque jour, sert à compter les visiteurs distincts.
import { createHash } from 'node:crypto';
import { openStore } from './store.mjs';
import { env } from './config.mjs';

export const statsStore = () => openStore('eost-stats');
const BOT = /bot|crawl|spider|slurp|scan|curl|wget|python|java\/|go-http|axios|node-fetch|headless|phantom|preview|facebookexternalhit|embedly|monitor|uptime|lighthouse|pingdom|semrush|ahrefs|bytespider|gptbot|claude|perplexity|chatgpt|petalbot|yandex|baidu/i;

export const dayKey = (d = new Date()) => new Intl.DateTimeFormat('fr-CA', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);

/** Vrai si la requête ressemble à un vrai visiteur (navigateur, pas un robot). */
export function isHuman(req) {
  const ua = req.headers.get('user-agent') || '';
  if (!/^Mozilla\//.test(ua) || BOT.test(ua)) return false;
  if (!req.headers.get('accept-language')) return false; // les robots l'envoient rarement
  const mode = req.headers.get('sec-fetch-mode');
  if (mode && mode !== 'navigate') return false;
  return req.method === 'GET';
}

export async function recordView({ req, ip, lang, page }) {
  const day = dayKey();
  const fp = createHash('sha256').update(`${day}|${ip || ''}|${req.headers.get('user-agent') || ''}|${env('SESSION_SECRET') || 'eost'}`).digest('hex').slice(0, 10);
  const st = statsStore();
  const key = `v:${day}`;
  const rec = (await st.get(key, { type: 'json' })) || { views: 0, pages: {}, fp: [] };
  rec.views += 1;
  const k = `${lang}:${page}`;
  rec.pages[k] = (rec.pages[k] || 0) + 1;
  if (!rec.fp.includes(fp)) rec.fp.push(fp);
  await st.setJSON(key, rec);
}

/** Résumé pour l'espace administrateur. */
export async function summary() {
  const st = statsStore();
  const { blobs } = await st.list({ prefix: 'v:' });
  const keys = blobs.map((b) => b.key).sort();
  const today = dayKey();
  const since = (n) => dayKey(new Date(Date.now() - (n - 1) * 86400000));
  const days = [];
  const pages30 = {};
  let total = { views: 0, visitors: 0 };
  const sum = { today: { views: 0, visitors: 0 }, d7: { views: 0, visitors: 0 }, d30: { views: 0, visitors: 0 } };
  for (const k of keys) {
    const day = k.slice(2);
    const r = await st.get(k, { type: 'json' });
    if (!r) continue;
    const v = { views: r.views || 0, visitors: (r.fp || []).length };
    total.views += v.views; total.visitors += v.visitors;
    if (day === today) sum.today = v;
    if (day >= since(7)) { sum.d7.views += v.views; sum.d7.visitors += v.visitors; }
    if (day >= since(30)) {
      sum.d30.views += v.views; sum.d30.visitors += v.visitors;
      days.push({ day, ...v });
      for (const [p, n] of Object.entries(r.pages || {})) pages30[p] = (pages30[p] || 0) + n;
    }
  }
  const top = Object.entries(pages30).sort((a, b) => b[1] - a[1]).slice(0, 10).map(([p, n]) => ({ lang: p.split(':')[0], page: p.split(':')[1], views: n }));
  return { ...sum, total, start: keys.length ? keys[0].slice(2) : null, days, top };
}
