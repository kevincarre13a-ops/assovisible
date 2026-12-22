// Vérifie l'API et le rendu. node tests/api.mjs
import http from 'node:http'; import assert from 'node:assert/strict'; import { start } from './serveur.mjs';
import { split, SLOTS } from '../fn/rendu.mjs'; import origine from '../contenu.json' with { type: 'json' };
const s = await start(); let cookie = '', n = 0; const ok = (m) => { n++; if (process.env.V) console.log('✔', m); };
const api = async (a, body, h = {}) => { const r = await fetch(`${s.url}/api/admin?a=${a}`, { method: body ? 'POST' : 'GET', headers: { 'x-requested-with': 'handimak-admin', 'content-type': 'application/json', cookie, ...h }, body: body && JSON.stringify(body) }); const c = r.headers.getSetCookie()[0]; if (c) cookie = c.split(';')[0]; return { st: r.status, raw: c, ...(await r.json()) }; };
const page = async (p, h = {}) => (await (await fetch(s.url + p, { headers: h })).text()).replace(/\u00a0/g, ' ');
try {
  for (const a of ['etat', 'messages', 'visites']) assert.equal((await api(a)).st, 401); for (const a of ['enregistrer', 'textes', 'fichier', 'retablir', 'historique', 'message-supprimer']) assert.equal((await api(a, { section: 'evenements' })).st, 401); ok('tout est fermé sans connexion');
  assert.equal((await api('connexion', { user: 'handimak', password: 'faux' })).st, 401);
  assert.equal((await api('connexion', { user: 'handimak', password: 'test-local' }, { 'x-requested-with': 'autre' })).st, 403);
  assert.equal((await api('connexion', { user: 'handimak', password: 'test-local' }, { origin: 'https://pirate.example' })).st, 403); ok('mauvais mot de passe et requêtes externes refusés');
  let r = await api('connexion', { user: ' Handimak ', password: 'test-local ' }); assert.equal(r.st, 200); assert.match(r.raw, /HttpOnly; Secure; SameSite=Strict/); ok('connexion');
  const good = cookie; cookie = good.slice(0, -3) + 'abc'; assert.equal((await api('etat')).st, 401); cookie = good; ok('cookie falsifié refusé');
  let e = await api('etat'); assert.equal(e.contenu.evenements.length, origine.evenements.length);
  // événements : à venir / passé automatique, échappement
  const futur = new Date(Date.now() + 40 * 864e5).toISOString().slice(0, 10);
  const ev = [{ id: 'a', titre: 'Loto <script>alert(1)</script>', date: futur, heure: '14:30', texte: 'L1\n\nL2 & "x"', lieu: 'Rognac', picto: 'fete', lien: 'www.helloasso.com/x' }, { id: 'b', titre: 'Vieux', date: '2025-01-02', picto: 'zzz' }, ...e.contenu.evenements];
  r = await api('enregistrer', { section: 'evenements', valeur: ev, rev: 0 }); assert.equal(r.ok, true); assert.equal(r.valeur[0].lien, 'https://www.helloasso.com/x'); assert.equal(r.valeur[1].picto, 'coeur');
  let h = await page('/evenements.html'); assert.ok(h.includes('Loto &lt;script&gt;') && !h.includes('<script>alert(1)')); assert.match(h, /à 14 h 30/); assert.ok(h.indexOf('Vieux') > h.indexOf('Archives'));
  h = await page('/'); assert.match(h, /data-to="/); assert.match(h, /Prochain rendez-vous<\/p><h2>Loto/); ok('événement ajouté, daté, échappé, passé classé');
  assert.equal((await api('enregistrer', { section: 'evenements', valeur: ev, rev: 0 })).st, 409); ok('conflit entre deux appareils détecté');
  for (const [sec, val] of [['evenements', [{ titre: '' }]], ['evenements', 'x'], ['evenements', [{ titre: 'a', lien: 'javascript:alert(1)' }]], ['infos', { ...e.contenu.infos, email: 'nul' }], ['infos', { ...e.contenu.infos, collecteObjectif: 'beaucoup' }], ['documents', { adhesion: 'https://ailleurs.fr/a.pdf', don: '' }], ['inconnu', {}], ['__proto__', {}]]) { const q = await api('enregistrer', { section: sec, valeur: val, rev: sec === 'evenements' ? 1 : 0 }); assert.equal(q.ok, false, sec); assert.ok(q.error); assert.equal(q.st, 400); } ok('saisies invalides refusées avec un message');
  // historique
  let v = await api('historique', { section: 'evenements' }); assert.equal(v.versions.length, 1); r = await api('retablir', { section: 'evenements', id: v.versions[0].id }); assert.equal(r.valeur.length, origine.evenements.length); assert.ok(!(await page('/evenements.html')).includes('Loto')); ok('retour en arrière');
  // infos : partout
  const inf = { ...e.contenu.infos, email: 'nouveau@test.fr', cheque: 'Les Amis', collecteObjectif: '1 000 €', collecteMontant: '250', contacts: [{ nom: 'Test', role: 'Bénévole', tel: '06 00 00 00 00' }] };
  r = await api('enregistrer', { section: 'infos', valeur: inf, rev: 0 }); assert.equal(r.ok, true, r.error);
  for (const p of ['/', '/contact.html', '/mentions-legales.html', '/faire-un-don.html']) { h = await page(p); assert.ok(h.includes('nouveau@test.fr'), p); assert.ok(!h.includes('l.a.d.handimak'), p); }
  h = await page('/faire-un-don.html'); assert.match(h, /250 €<\/strong> réunis sur 1.000 € \(25 %\)/); assert.ok(h.includes("l'ordre de :</strong> Les Amis")); assert.ok((await page('/contact')).includes('tel:+33600000000')); ok('coordonnées, collecte et chèque à jour partout');
  // autres rubriques : enregistrement à l'identique
  for (const k of ['actualites', 'galerie', 'affiche', 'partenaires', 'chiffres', 'documents']) { r = await api('enregistrer', { section: k, valeur: e.contenu[k], rev: 0 }); assert.equal(r.ok, true, k + r.error); assert.deepEqual(r.valeur, e.contenu[k], k); } ok('chaque rubrique se réenregistre sans perte');
  // textes
  h = await page('/association.html?edit=1', { cookie }); const k = h.match(/<p data-k="([\w-]+)">/)[1]; assert.ok(!(await page('/association.html?edit=1')).includes('data-k'));
  r = await api('textes', { page: 'association', textes: { [k]: 'Texte <b>neuf</b><script>x</script><img src=x onerror=y><a href="javascript:z">l</a>', faux: 'x' } }); assert.equal(r.n, 1); h = await page('/association.html'); assert.ok(h.includes('Texte <b>neuf</b><a>l</a>')); assert.ok(!h.includes('onerror')); assert.equal((await api('textes', { page: 'association', textes: { [k]: '<br>' } })).ok, false);
  v = await api('historique', { section: 'textes-association' }); await api('retablir', { section: 'textes-association', id: v.versions[0].id }); assert.ok(!(await page('/association.html')).includes('Texte <b>neuf')); ok('textes nettoyés, modifiés, rétablis');
  // fichiers
  const png = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=='; r = await api('fichier', { nom: 'a.png', data: png }); assert.match(r.url, /^\/media\/\w+\.png$/); const m = await fetch(s.url + r.url); assert.equal(m.headers.get('content-type'), 'image/png');
  assert.equal((await api('fichier', { nom: 'a.svg', data: Buffer.from('<svg onload=x>').toString('base64') })).ok, false); assert.equal((await api('fichier', { type: 'pdf', nom: 'a.pdf', data: png })).ok, false); assert.equal((await api('fichier', { type: 'pdf', nom: 'a.pdf', data: Buffer.from('%PDF-1.4 x').toString('base64') })).ok, true); ok('photos et PDF acceptés, le reste refusé');
  // messages
  const post = (o) => fetch(s.url + '/envoyer', { method: 'POST', redirect: 'manual', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(o) });
  let c = await post({ nom: 'Jean', email: 'j@t.fr', sujet: 'Adhérer', message: 'Bonjour <b>' }); assert.equal(c.status, 303); assert.equal((await post({ nom: 'R', email: 'r@t.fr', message: 'spam', 'bot-field': 'x' })).status, 303); assert.equal((await post({ nom: 'R', email: 'non', message: 'x' })).status, 400);
  r = await api('messages'); assert.equal(r.messages.length, 1); assert.equal((await api('etat')).messages, 1); assert.equal(s.forms.length, 1); await api('message-lu', { id: r.messages[0].id, lu: true }); assert.equal((await api('etat')).messages, 0); await api('message-supprimer', { id: r.messages[0].id }); assert.equal((await api('messages')).messages.length, 0); ok('formulaire de contact');
  let last; for (let i = 0; i < 6; i++) last = await post({ nom: 'Jean', email: 'j@t.fr', message: 'x' }); assert.equal(last.status, 400); ok('envois en rafale limités');
  // visites
  const nav = { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0) Chrome/120', 'accept-language': 'fr' }; const visite = (p, h) => new Promise((ok) => http.get(s.url + p, { headers: h }, (r) => r.resume().on('end', ok))); await visite('/', nav); await visite('/galerie.html', nav); await visite('/', { ...nav, cookie }); r = await api('visites'); assert.equal(r.today.views, 2); assert.equal(r.today.visitors, 1); ok('visites comptées, admin exclu');
  // dates
  const jan = new Date('2027-01-05T00:30:00Z'); assert.match(SLOTS.chiffres[1](origine, new Date('2027-01-04T12:00:00Z')), /data-n="3"/); assert.match(SLOTS.chiffres[1](origine, jan), /data-n="4"/);
  const t = [{ titre: 'x', date: '2027-01-05' }]; assert.equal(split(t, jan).next.length, 1); assert.equal(split(t, new Date('2027-01-05T23:30:00Z')).next.length, 0);
  const ct = (d, he) => SLOTS.prochain[1]({ ...origine, evenements: [{ titre: 'x', date: d, heure: he, picto: 'ble' }] }, jan).match(/data-to="([^"]+)"/)[1]; assert.equal(ct('2027-01-20', '14:00'), '2027-01-20T13:00:00.000Z'); assert.equal(ct('2027-07-20', '14:00'), '2027-07-20T12:00:00.000Z'); ok('âge, minuit à Paris, heure d’été et d’hiver');
  // essais limités
  for (let i = 0; i < 5; i++) await api('connexion', { user: 'x', password: 'y' }); assert.equal((await api('connexion', { user: 'handimak', password: 'test-local' })).st, 429); ok('blocage après 5 essais');
  console.log(`API : ${n} vérifications réussies`);
} finally { s.stop(); }
