// POST /api/fichiers           : envoi d'une photo (JPG, PNG, WEBP) ou d'un document (PDF, GPX)
// GET  /media/<id>[-m][/nom]   : affichage
import { randomUUID } from 'node:crypto';
import { exigerAdmin, json } from '../lib/auth.mjs';
import { fichiers } from '../lib/stockage.mjs';

const MAX = 4 * 1024 * 1024;
const UUID = '[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}';
const RE_ID = new RegExp(`^${UUID}$`);
const RE_MEDIA = new RegExp(`^/media/(${UUID})(-m)?(?:/[^/]*)?$`);

function typeReel(b) {
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'image/jpeg';
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return 'image/png';
  if (b.subarray(0, 4).toString() === 'RIFF' && b.subarray(8, 12).toString() === 'WEBP') return 'image/webp';
  if (b.subarray(0, 1024).includes('%PDF-')) return 'application/pdf';
  if (/^(\ufeff)?\s*<(\?xml|gpx)/i.test(b.subarray(0, 200).toString('utf8')) && /<gpx[\s>]/i.test(b.subarray(0, 4000).toString('utf8'))) return 'application/gpx+xml';
  return '';
}
const EXT = { 'application/pdf': '.pdf', 'application/gpx+xml': '.gpx' };
function nomPropre(brut, type) {
  let n = '';
  try { n = decodeURIComponent(brut || ''); } catch { /* nom illisible */ }
  n = n.replace(/\.[a-z0-9]{1,5}$/i, '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80);
  return (n || 'document') + EXT[type];
}

export default async (req) => {
  const chemin = decodeURI(new URL(req.url).pathname);
  try {
    if (chemin.startsWith('/media/')) {
      const m = RE_MEDIA.exec(chemin);
      const vide = () => new Response('Fichier introuvable', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' } });
      if (!m) return vide();
      const f = (m[2] && await fichiers().getWithMetadata(m[1] + '-m', { type: 'arrayBuffer' })) || await fichiers().getWithMetadata(m[1], { type: 'arrayBuffer' });
      if (!f) return vide();
      const { type = 'application/octet-stream', nom = 'photo' } = f.metadata || {};
      return new Response(f.data, {
        headers: {
          'content-type': type,
          'content-disposition': `${type === 'application/gpx+xml' ? 'attachment' : 'inline'}; filename="${nom}"`,
          'cache-control': 'public, max-age=86400',
          'netlify-cdn-cache-control': 'public, durable, max-age=86400',
          'netlify-cache-tag': 'medias',
          'x-content-type-options': 'nosniff',
          'referrer-policy': 'strict-origin-when-cross-origin'
        }
      });
    }

    if (req.method !== 'POST') return json({ erreur: 'Méthode non autorisée.' }, 405);
    const refus = exigerAdmin(req);
    if (refus) return refus;
    const octets = Buffer.from(await req.arrayBuffer());
    if (!octets.length) return json({ erreur: 'Le fichier est vide.' }, 400);
    if (octets.length > MAX) return json({ erreur: 'Ce fichier est trop lourd : 4 Mo au maximum.' }, 413);
    const type = typeReel(octets);
    if (!type) return json({ erreur: 'Ce format ne convient pas. Utilisez une photo (JPG ou PNG) ou un document PDF.' }, 415);
    const photo = type.startsWith('image/');
    // Petite version d'une photo déjà envoyée
    const pour = req.headers.get('x-cli-petite');
    if (pour) {
      if (!photo || !RE_ID.test(pour) || !(await fichiers().getMetadata(pour))) return json({ erreur: 'Requête refusée.' }, 400);
      await fichiers().set(`${pour}-m`, octets, { metadata: { type, date: new Date().toISOString() } });
      return json({ ok: true });
    }
    const id = randomUUID();
    const nom = photo ? undefined : nomPropre(req.headers.get('x-cli-nom'), type);
    await fichiers().set(id, octets, { metadata: { type, ...(nom ? { nom } : {}), date: new Date().toISOString() } });
    return json({ ok: true, id, url: photo ? `/media/${id}` : `/media/${id}/${nom}` });
  } catch (e) {
    console.error('fichiers :', e);
    return json({ erreur: "Le fichier n'a pas pu être envoyé. Réessayez dans un instant." }, 500);
  }
};

export const config = { path: ['/api/fichiers', '/media/*'] };
