// Vérifications du serveur : node outils/tests.mjs
import assert from 'node:assert/strict';
import { demarrer, magasins } from './serveur-local.mjs';
import { assembler, DEPART, ORIGINE, VERSION } from '../lib/contenu.mjs';
import { rendre } from '../lib/rendu.mjs';
import { SECTIONS, verifier } from '../lib/schema.mjs';

const s = await demarrer({ identifiant: 'cli', motdepasse: 'Bon-Mot' });
let n = 0;
const ok = (nom, c, plus = '') => { assert.ok(c, nom + ' ' + plus); n++; };
const X = { 'x-cli': '1' };
let cookie = '';
const api = async (m, url, corps, e = {}) => {
  const brut = corps instanceof Uint8Array;
  const r = await fetch(s.url + url, { method: m, redirect: 'manual', headers: { ...X, cookie, ...(corps && !brut ? { 'content-type': 'application/json' } : {}), ...e }, body: corps ? (brut ? corps : JSON.stringify(corps)) : undefined });
  const t = await r.text(); let j = null; try { j = JSON.parse(t); } catch { /* pas du JSON */ }
  return { s: r.status, j, t, h: r.headers };
};
const ctx = { origine: ORIGINE, themes: ORIGINE.themes.map((t) => t.slug) };

// 1. Le contenu d'origine passe la vérification et donne exactement les mêmes pages après enregistrement
const avant = rendre(assembler(), { version: VERSION });
const sections = {};
for (const k of Object.keys(SECTIONS)) sections[k] = verifier(k, JSON.parse(JSON.stringify(DEPART[k])), ctx);
const apres = rendre(assembler(sections), { version: VERSION });
const ecart = (a, b) => { if (a === b) return ''; let i = 0; while (i < a.length && a[i] === b[i]) i++; return a.slice(i - 80, i + 80) + ' >>> ' + b.slice(i - 80, i + 80); };
for (const p of Object.keys(avant)) ok('page identique ' + p, avant[p] === apres[p], ecart(avant[p], apres[p]));

// 2. Accès
for (const [m, u] of [['GET', '/api/contenu'], ['PUT', '/api/contenu/textes'], ['POST', '/api/publier'], ['POST', '/api/annuler'], ['POST', '/api/fichiers']]) ok('fermé sans connexion ' + u, (await api(m, u, m === 'GET' ? undefined : {})).s === 401);
ok('aperçu fermé', (await api('GET', '/apercu/index.html')).s === 302);
ok('sans en-tête', (await fetch(s.url + '/api/publier', { method: 'POST' })).status === 403);
ok('mauvais mot de passe', (await api('POST', '/api/connexion', { identifiant: 'cli', motdepasse: 'bon-mot' })).s === 401);
let r = await api('POST', '/api/connexion', { identifiant: ' CLI ', motdepasse: 'Bon-Mot ' });
ok('connexion', r.s === 200 && /HttpOnly; Secure/.test(r.h.get('set-cookie')));
cookie = r.h.get('set-cookie').split(';')[0];
const bon = cookie; cookie = bon.slice(0, -3) + 'abc'; ok('cookie falsifié', (await api('GET', '/api/contenu')).s === 401); cookie = bon;
for (let i = 0; i < 8; i++) await api('POST', '/api/connexion', { identifiant: 'x', motdepasse: 'y' }, { 'x-ip-test': '9.9.9.9' }); // un par un : ~5 s
r = await api('POST', '/api/connexion', { identifiant: 'cli', motdepasse: 'Bon-Mot' }, { 'x-ip-test': '9.9.9.9' });
ok('blocage après 8 essais', r.s === 429 && /patientez 15 minutes/.test(r.j.erreur), r.t);

// 3. Brouillon, conflit, aperçu, mise en ligne
const page = async (p) => (await api('GET', p, undefined, { cookie: '' })).t;
r = await api('GET', '/api/contenu'); ok('lecture', r.j.enAttente.length === 0 && r.j.sections.activites.length === 15);
let actus = r.j.sections.actualites;
r = await api('PUT', '/api/contenu/actualites', { version: '', valeur: [{ id: 'a1', activite: 'danse', date: '2026-12-20', titre: '<script>x</script>', texte: 'Bonjour *gras*\n\nVoir https://exemple.fr/a?b=1&c=2.', lien: { texte: '', url: '' }, liens: [] }, ...actus] });
ok('brouillon', r.s === 200 && r.j.valeur[0].lien === null, r.t.slice(0, 200));
ok('conflit', (await api('PUT', '/api/contenu/actualites', { version: '', valeur: [] })).s === 409);
ok('pas en ligne', !(await page('/actualites.html')).includes('gras'));
const ap = (await api('GET', '/apercu/actualites.html'));
ok('aperçu', ap.t.includes('<strong>gras</strong>') && ap.t.includes('Aperçu privé') && ap.h.get('cache-control') === 'no-store');
ok('échappement', ap.t.includes('&lt;script&gt;x') && !ap.t.includes('<script>x'));
ok('lien', ap.t.includes('href="https://exemple.fr/a?b=1&amp;c=2"'));
ok('publier', (await api('POST', '/api/publier')).s === 200);
ok('en ligne', (await page('/actualites.html')).includes('<strong>gras</strong>') && (await page('/')).includes('<strong>gras</strong>') && (await page('/actualites')).includes('gras'));
ok('plus rien en attente', (await api('GET', '/api/contenu')).j.enAttente.length === 0);

// 4. Fichiers
const jpg = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, ...Array(50).fill(1)]);
r = await api('POST', '/api/fichiers', jpg); const photo = r.j.url; ok('photo', r.s === 200);
ok('petite photo', (await api('POST', '/api/fichiers', jpg, { 'x-cli-petite': r.j.id })).s === 200);
ok('photo servie', (await api('GET', photo + '-m')).h.get('content-type') === 'image/jpeg');
ok('html refusé', (await api('POST', '/api/fichiers', new TextEncoder().encode('<html><script>'))).s === 415);
ok('trop lourd', (await api('POST', '/api/fichiers', new Uint8Array(4 * 1024 * 1024 + 1).fill(255))).s === 413);
r = await api('POST', '/api/fichiers', new TextEncoder().encode('%PDF-1.4 test'), { 'x-cli-nom': encodeURIComponent('Programme été 2027 (v2).pdf') }); const pdf = r.j.url;
ok('pdf nommé', /\/programme-ete-2027-v2\.pdf$/.test(pdf), pdf); ok('pdf servi', (await api('GET', pdf)).h.get('content-type') === 'application/pdf');
r = await api('POST', '/api/fichiers', new TextEncoder().encode('<?xml version="1.0"?><gpx version="1.1"></gpx>'), { 'x-cli-nom': 'trace.gpx' });
ok('gpx', /attachment/.test((await api('GET', r.j.url)).h.get('content-disposition')));
ok('media inconnu', (await api('GET', '/media/../x')).s === 404);

// 5. Suppression des fichiers à la mise en ligne seulement
let e = (await api('GET', '/api/contenu')).j;
const gal = e.sections.galerie;
await api('PUT', '/api/contenu/galerie', { version: e.versions.galerie, valeur: [{ id: 'p', src: photo, activite: 'danse', alt: 'Essai', libelle: 'Bal de Noël' }, ...gal] });
await api('POST', '/api/publier');
ok('photo en ligne', (await page('/galerie.html')).includes(photo + '-m') && (await page('/galerie.html')).includes('Bal de Noël'));
e = (await api('GET', '/api/contenu')).j;
await api('PUT', '/api/contenu/galerie', { version: e.versions.galerie, valeur: gal });
ok('photo encore là avant mise en ligne', (await api('GET', photo)).s === 200);
await api('POST', '/api/publier');
ok('photo supprimée ensuite', (await api('GET', photo)).s === 404 && (await api('GET', photo + '-m')).s === 404);

ok('rubrique d’origine non stockée', !('galerie' in JSON.parse(magasins.get('cli-contenu').get('publie').d).sections));

// 6. Refus avec message clair
const refus = async (sec, f) => { const c = (await api('GET', '/api/contenu')).j; const v = c.sections[sec]; f(v); const q = await api('PUT', '/api/contenu/' + sec, { version: c.versions[sec] || '', valeur: v }); return q.s === 400 && q.j.erreur; };
ok('email', await refus('coordonnees', (v) => { v.email = 'abc'; })); ok('téléphone', await refus('coordonnees', (v) => { v.telephone = 'abc'; }));
ok('date', await refus('calendrier', (v) => { v[0].date = '2027-02-31'; })); ok('date de fin', await refus('calendrier', (v) => { v[0].fin = '2020-01-01'; }));
ok('javascript:', await refus('actualites', (v) => { v[0].lien = { texte: 'x', url: 'javascript:alert(1)' }; }));
ok('plus d’activité', await refus('activites', (v) => { v.length = 0; })); ok('photo externe', await refus('galerie', (v) => { v[0].src = 'https://x.fr/a.jpg'; }));

// 7. Activités : nouvelle, masquée, supprimée ; toutes les pages restent valables
const change = async (sec, f) => { const c = (await api('GET', '/api/contenu')).j; const v = f(c.sections[sec]) || c.sections[sec]; const q = await api('PUT', '/api/contenu/' + sec, { version: c.versions[sec] || '', valeur: v }); assert.equal(q.s, 200, q.t); };
await change('activites', (v) => { v.push({ slug: 'chorale', titre: 'Chorale', theme: 'ateliers', icone: 'mic', resume: 'Chanter ensemble.', description: [], points: [], seances: [], photos: [], liens: [] }); v.find((a) => a.slug === 'pilates').masquee = true; return v.filter((a) => a.slug !== 'voix-d-yss'); });
await api('POST', '/api/publier');
const acc = await page('/'), con = await page('/contact.html');
ok('nouvelle activité', acc.includes('ateliers.html#chorale') && (await page('/ateliers.html')).includes('id="chorale"') && con.includes('value="chorale" data-form="secretariat"'));
ok('masquée partout', !acc.includes('#pilates') && !con.includes('value="pilates"') && !(await page('/convivialite.html')).includes('id="pilates"'));
ok('thème sans activité', (await page('/solidarite.html')).includes('La Solidarité'));
for (const p of ORIGINE.site.pagesMenu) { const h = await page('/' + p[0]); ok('page saine ' + p[0], h.includes('</html>') && !/undefined|\[object|NaN/.test(h.replace(/<script[\s\S]*?<\/script>/g, ''))); }

// 8. Coordonnées et textes
await change('coordonnees', (v) => { v.telephonePermanence = '04 11 22 33 44'; v.permanence = 'le mardi de 9h à 10h'; });
await change('textes', () => ({ 'accueil.accroche': 'Nouvelle accroche', 'club.titre': "Un club chaleureux, au cœur d'Issoire", inconnu: 'x' }));
ok('texte inchangé non gardé', Object.keys((await api('GET', '/api/contenu')).j.sections.textes).join() === 'accueil.accroche');
await api('POST', '/api/publier');
const a2 = await page('/'); ok('partout', a2.includes('Nouvelle accroche') && a2.includes('tel:0411223344') && !a2.split('</header>')[0].includes('04 73 96 33 53') && !a2.split('<footer')[1].includes('04 73 96 33 53') && a2.includes('le mardi de 9h à 10h'));

// 9. Annuler, puis panne de la base : le site reste visible
await change('textes', () => ({ 'accueil.accroche': 'Zut' })); await api('POST', '/api/annuler'); ok('annulé', (await api('GET', '/api/contenu')).j.sections.textes['accueil.accroche'] === 'Nouvelle accroche');
magasins.get('cli-contenu').get('publie').d = Buffer.from('{abîmé'); const err = console.error; console.error = () => {};
ok('panne : contenu d’origine', (await page('/')).includes('502')); console.error = err;
ok('déconnexion', /Max-Age=0/.test((await api('POST', '/api/deconnexion')).h.get('set-cookie')));
s.fermer();
console.log(`✅ ${n} vérifications réussies`);
