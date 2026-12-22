/* ==========================================================================
   CLI Issoire — fabrication du site
   Lit les données de /data, écrit les pages dans /dist et prépare le contenu
   d'origine pour les fonctions de l'espace administrateur.
   Aucune dépendance : `node build.mjs`
   ========================================================================== */
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { rendre } from './lib/rendu.mjs';
import { TEXTES_ORIGINE } from './lib/textes.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(ROOT, 'dist');
const readJSON = (...p) => JSON.parse(fs.readFileSync(path.join(ROOT, ...p), 'utf8'));
const listJSON = (dir) => fs.readdirSync(path.join(ROOT, dir)).filter((f) => f.endsWith('.json')).sort();

/* ---------- contenu d'origine ---------- */
const activites = listJSON('data/activites').map((f) => readJSON('data', 'activites', f)).sort((a, b) => a.ordre - b.ordre);
const contacts = readJSON('data', 'contacts.json');
contacts.choix = contacts.choix.map(({ cle, libelle }) => ({ cle, libelle, titreOrigine: activites.find((a) => a.slug === cle)?.titre }));
const donnees = {
  site: readJSON('data', 'site.json'),
  themes: readJSON('data', 'themes.json'),
  activites,
  actualites: listJSON('data/actualites').flatMap((f) => {
    const slug = f.replace('.json', '');
    return readJSON('data', 'actualites', f).map((n) => ({ ...n, activite: slug === 'club' ? 'vie-du-club' : slug }));
  }),
  calendrier: readJSON('data', 'calendrier.json'),
  equipe: readJSON('data', 'equipe.json'),
  galerie: readJSON('data', 'galerie.json'),
  contacts,
  textes: TEXTES_ORIGINE
};

/* ---------- écriture ---------- */
const empreinte = createHash('sha256');
for (const f of ['public/css/style.css', 'public/js/main.js']) empreinte.update(fs.readFileSync(path.join(ROOT, f)));
const version = empreinte.digest('hex').slice(0, 8);
fs.writeFileSync(path.join(ROOT, 'lib', 'origine.genere.mjs'),
  `// Fichier généré par build.mjs : ne pas modifier.\nexport const VERSION = ${JSON.stringify(version)};\nexport const ORIGINE = ${JSON.stringify(donnees)};\n`);

const pages = rendre(donnees, { version });
fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });
fs.cpSync(path.join(ROOT, 'public'), DIST, { recursive: true });
for (const [file, html] of Object.entries(pages)) fs.writeFileSync(path.join(DIST, file), html);

const { site } = donnees;
const urls = site.pagesMenu.map(([f]) => (f === 'index.html' ? '' : f));
fs.writeFileSync(path.join(DIST, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${site.url}/${u}</loc></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /admin/\nDisallow: /apercu/\nSitemap: ${site.url}/sitemap.xml\n`);
console.log(`OK : ${Object.keys(pages).length} pages écrites dans dist/`);
