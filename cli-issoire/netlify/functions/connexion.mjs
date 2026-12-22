import { createHash } from 'node:crypto';
import { configurationOk, connecte, cookieEfface, cookieSession, creerJeton, env, identifiantAttendu, json, verifierMotDePasse } from '../lib/auth.mjs';
import { securite } from '../lib/stockage.mjs';

// Après 8 erreurs en 15 minutes, les essais depuis la même connexion internet sont bloqués.
const ESSAIS_MAX = 8;
const FENETRE = 15 * 60 * 1000;
const pause = (ms) => new Promise((r) => setTimeout(r, ms));

export default async (req, context) => {
  const chemin = new URL(req.url).pathname.replace(/\/+$/, '');
  if (chemin === '/api/session') return json({ connecte: connecte(req), configure: configurationOk() });
  if (req.method !== 'POST') return json({ erreur: 'Méthode non autorisée.' }, 405);
  if (req.headers.get('x-cli') !== '1') return json({ erreur: 'Requête refusée.' }, 403);
  if (chemin === '/api/deconnexion') return json({ ok: true }, 200, { 'set-cookie': cookieEfface() });
  if (!configurationOk()) return json({ erreur: "L'espace administrateur n'est pas encore configuré." }, 503);

  const cle = 'echecs/' + createHash('sha256').update((context?.ip || 'inconnue') + env('CLI_SESSION_SECRET')).digest('hex').slice(0, 32);
  let echecs = { n: 0, debut: Date.now() };
  try {
    const e = await securite().get(cle, { type: 'json' });
    if (e && Date.now() - e.debut < FENETRE) echecs = e;
  } catch (e) { console.error('connexion (lecture) :', e); }
  if (echecs.n >= ESSAIS_MAX) {
    const min = Math.max(1, Math.ceil((echecs.debut + FENETRE - Date.now()) / 60000));
    return json({ erreur: `Trop d'essais. Pour votre sécurité, patientez ${min} minute${min > 1 ? 's' : ''} avant de réessayer.` }, 429);
  }

  let corps;
  try { corps = await req.json(); } catch { return json({ erreur: 'Les données envoyées sont illisibles.' }, 400); }
  const identifiant = String(corps?.identifiant ?? '').trim().toLowerCase();
  const mdp = String(corps?.motdepasse ?? '').trim().slice(0, 200);
  const mdpOk = verifierMotDePasse(mdp, env('CLI_ADMIN_MDP_HASH'));
  if (identifiant !== identifiantAttendu() || !mdpOk) {
    try { await securite().setJSON(cle, { n: echecs.n + 1, debut: echecs.debut }); } catch (e) { console.error('connexion (écriture) :', e); }
    await pause(600);
    return json({ erreur: 'Identifiant ou mot de passe incorrect.' }, 401);
  }
  try { if (echecs.n) await securite().delete(cle); } catch (e) { console.error('connexion (remise à zéro) :', e); }
  return json({ ok: true }, 200, { 'set-cookie': cookieSession(creerJeton()) });
};

export const config = { path: ['/api/connexion', '/api/deconnexion', '/api/session'] };
