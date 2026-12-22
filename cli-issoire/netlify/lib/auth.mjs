import { createHmac, randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';

const COOKIE = 'cli_session';
const DUREE = 7 * 24 * 60 * 60; // 7 jours, en secondes

export const env = (nom) => String(globalThis.Netlify?.env?.get(nom) ?? process.env[nom] ?? '');
export const json = (objet, statut = 200, entetes = {}) => new Response(JSON.stringify(objet), {
  status: statut,
  headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex', 'x-content-type-options': 'nosniff', ...entetes }
});
export const identifiantAttendu = () => env('CLI_ADMIN_IDENTIFIANT').trim().toLowerCase();
export const configurationOk = () => Boolean(identifiantAttendu() && env('CLI_ADMIN_MDP_HASH').startsWith('scrypt:') && env('CLI_SESSION_SECRET').length >= 32);

// Empreinte au format scrypt:<sel base64url>:<empreinte base64url>
export function empreinte(mdp, sel = randomBytes(16)) {
  return `scrypt:${sel.toString('base64url')}:${scryptSync(String(mdp), sel, 32, { N: 16384, r: 8, p: 1 }).toString('base64url')}`;
}
export function verifierMotDePasse(mdp, attendue) {
  const [algo, sel, h] = String(attendue).split(':');
  if (algo !== 'scrypt' || !sel || !h) return false;
  const attendu = Buffer.from(h, 'base64url');
  const calcule = scryptSync(String(mdp), Buffer.from(sel, 'base64url'), 32, { N: 16384, r: 8, p: 1 });
  return attendu.length === calcule.length && timingSafeEqual(calcule, attendu);
}

// La signature dépend aussi du mot de passe : le changer ferme toutes les sessions ouvertes.
const signer = (charge) => createHmac('sha256', env('CLI_SESSION_SECRET') + env('CLI_ADMIN_MDP_HASH')).update(charge).digest('base64url');
export function creerJeton() {
  const charge = Buffer.from(JSON.stringify({ u: identifiantAttendu(), exp: Math.floor(Date.now() / 1000) + DUREE })).toString('base64url');
  return `${charge}.${signer(charge)}`;
}
export function connecte(req) {
  if (!configurationOk()) return false;
  const m = /(?:^|;\s*)cli_session=([^;]+)/.exec(req.headers.get('cookie') || '');
  const [charge, signature] = (m ? m[1] : '').split('.');
  if (!charge || !signature) return false;
  const a = Buffer.from(signer(charge));
  const b = Buffer.from(signature);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return false;
  try {
    const d = JSON.parse(Buffer.from(charge, 'base64url').toString('utf8'));
    return typeof d.exp === 'number' && d.exp > Date.now() / 1000 && d.u === identifiantAttendu();
  } catch { return false; }
}
export const cookieSession = (jeton) => `${COOKIE}=${jeton}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${DUREE}`;
export const cookieEfface = () => `${COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`;

// L'en-tête x-cli ne peut pas être ajouté depuis un autre site : il protège contre les requêtes piégées.
export function exigerAdmin(req) {
  if (req.headers.get('x-cli') !== '1') return json({ erreur: 'Requête refusée.' }, 403);
  if (!connecte(req)) return json({ erreur: 'Votre session a expiré. Merci de vous reconnecter.', session: false }, 401);
  return null;
}
