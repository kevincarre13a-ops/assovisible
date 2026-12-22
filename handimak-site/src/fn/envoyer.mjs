// Formulaire de contact : message rangé dans l'espace administrateur + copie dans Netlify Forms (alerte e-mail possible).
import { randomUUID } from 'node:crypto';
import { messagesStore } from './base.mjs';
import { rateState, registerFail, clientIp } from './auth.mjs';

const page = (t, x) => new Response(`<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${t}</title><link rel="stylesheet" href="/assets/style.css"><body><main class="wrap" style="padding:60px 0"><h1 style="font-size:2rem">${t}</h1><p>${x}</p><p><a class="btn" href="/contact.html#contact">Revenir au formulaire</a></p></main>`, { status: 400, headers: { 'Content-Type': 'text/html; charset=utf-8' } });

export default async (req, context) => {
  const origin = new URL(req.url).origin, done = () => new Response(null, { status: 303, headers: { Location: '/merci.html' } });
  if (req.method !== 'POST') return new Response(null, { status: 303, headers: { Location: '/contact.html' } });
  let f; try { f = await req.formData(); } catch { return page('Message non envoyé', 'Le formulaire est illisible. Merci de réessayer.'); }
  const g = (k, n) => String(f.get(k) || '').trim().slice(0, n);
  if (g('bot-field', 10)) return done(); // piège à robots
  const m = { nom: g('nom', 120), email: g('email', 160), sujet: g('sujet', 80), message: g('message', 5000) };
  if (!m.nom || !m.message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m.email)) return page('Il manque une information', 'Merci d’indiquer votre nom, une adresse e-mail valable et votre message.');
  const rate = await rateState(clientIp(req, context), 'msg');
  if (rate.blocked) return page('Trop de messages', 'Vous avez envoyé plusieurs messages de suite. Merci de patienter un quart d’heure.');
  await registerFail(rate);
  const at = new Date().toISOString();
  await messagesStore().setJSON(`${at}-${randomUUID().slice(0, 8)}`, { ...m, at, lu: false });
  const copie = fetch(origin + '/formulaires.html', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ 'form-name': 'contact', ...m, consentement: 'oui' }).toString() }).catch((e) => console.error('Copie Netlify Forms :', e && e.message));
  if (context && typeof context.waitUntil === 'function') context.waitUntil(copie); else await copie;
  return done();
};
