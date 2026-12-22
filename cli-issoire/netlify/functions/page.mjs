// Pages du site : contenu mis en ligne depuis l'espace administrateur (ou contenu d'origine s'il n'y en a pas).
// /apercu/<page> : même rendu avec les brouillons, réservé à l'administrateur connecté.
import { assembler, VERSION } from '../../lib/contenu.mjs';
import { rendre } from '../../lib/rendu.mjs';
import { connecte } from '../lib/auth.mjs';
import { lirePublie, lireTravail } from '../lib/stockage.mjs';

const ENTETES = {
  'content-type': 'text/html; charset=utf-8', 'x-content-type-options': 'nosniff',
  'referrer-policy': 'strict-origin-when-cross-origin', 'x-frame-options': 'SAMEORIGIN'
};

export default async (req) => {
  const chemin = new URL(req.url).pathname.replace(/\/+$/, '');
  const apercu = /^\/apercu(\/|$)/.test(chemin);
  const nom = chemin.replace(/^\/apercu/, '').replace(/^\//, '').replace(/\.html$/, '') || 'index';

  if (apercu) {
    const prive = { ...ENTETES, 'cache-control': 'no-store', 'x-robots-tag': 'noindex' };
    if (!connecte(req)) return new Response(null, { status: 302, headers: { location: '/admin/', 'cache-control': 'no-store' } });
    if (chemin === '/apercu') return new Response(null, { status: 302, headers: { location: '/apercu/index.html', 'cache-control': 'no-store' } });
    try {
      const pages = rendre(assembler((await lireTravail()).sections), { apercu: true, version: VERSION });
      const html = pages[`${nom}.html`];
      return new Response(html || pages['404.html'], { status: html ? 200 : 404, headers: prive });
    } catch (e) {
      console.error('aperçu :', e);
      return new Response("<p>L'aperçu n'a pas pu s'afficher. Réessayez dans un instant.</p>", { status: 500, headers: prive });
    }
  }

  let html;
  let duree = 300;
  try {
    html = rendre(assembler((await lirePublie()).sections), { version: VERSION })[`${nom}.html`];
  } catch (e) {
    // Le site reste toujours visible, même si le contenu enregistré ne peut pas être lu.
    console.error('page (contenu d\'origine affiché) :', e);
    html = rendre(assembler(), { version: VERSION })[`${nom}.html`];
    duree = 10;
  }
  if (!html) return new Response('Page introuvable', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } });
  return new Response(html, {
    headers: {
      ...ENTETES,
      'cache-control': 'public, max-age=0, must-revalidate',
      'netlify-cdn-cache-control': `public, durable, max-age=${duree}`,
      'netlify-cache-tag': 'pages',
      'netlify-vary': 'query=__aucun'
    }
  });
};

// Seulement GET et HEAD : l'envoi du formulaire de contact reste traité par Netlify Forms.
export const config = {
  path: ['/', '/index', '/index.html', '/le-club', '/le-club.html', '/convivialite', '/convivialite.html', '/solidarite', '/solidarite.html', '/sorties', '/sorties.html', '/ateliers', '/ateliers.html', '/nouvelles-technologies', '/nouvelles-technologies.html', '/actualites', '/actualites.html', '/galerie', '/galerie.html', '/contact', '/contact.html', '/mentions-legales', '/mentions-legales.html', '/apercu', '/apercu/*'],
  method: ['GET', 'HEAD']
};
