// Tests dans un vrai navigateur. node tests/navigateur.mjs [adresse du site] [dossier des captures]
import { createRequire } from 'node:module'; import { execSync } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path';
const require = createRequire(path.join(execSync('npm root -g').toString().trim(), 'x.js')); const { chromium } = require('playwright');
const live = process.argv[2] && process.argv[2] !== '-' ? process.argv[2] : null, shots = process.argv[3]; const s = live ? { url: live, stop() {} } : await (await import('./serveur.mjs')).start();
const P = ['/', '/association.html', '/notre-action.html', '/evenements.html', '/galerie.html', '/actualites.html', '/faire-un-don.html', '/partenaires.html', '/contact.html', '/mentions-legales.html', '/merci.html'];
const V = [['petit téléphone', 320, 640, 1], ['iPhone', 390, 844, 1], ['téléphone couché', 844, 390, 1], ['tablette', 768, 1024, 1], ['tablette couchée', 1024, 768, 1], ['petit ordinateur', 1100, 700, 0], ['ordinateur', 1366, 768, 0]];
const partie = process.env.PARTIE || ''; // « site » ou « admin » pour lancer en parallèle
const bad = [], b = await chromium.launch(); let n = 0;
if (partie !== 'admin') await Promise.all(V.map(async ([nom, width, height, touch]) => {
  const c = await b.newContext({ viewport: { width, height }, hasTouch: !!touch, isMobile: !!touch, locale: 'fr-FR' }), p = await c.newPage(); let cur = '';
  p.on('pageerror', (e) => bad.push(`${nom} ${cur} JS : ${e.message}`)); p.on('response', (r) => { if (r.status() >= 400 && r.url().startsWith(s.url)) bad.push(`${nom} ${cur} ${r.status()} ${r.url()}`); });
  for (const u of P) {
    cur = u; await p.goto(s.url + u, { waitUntil: 'load' });
    await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += innerHeight * 0.8) { scrollTo({ top: y, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 45)); } });
    await p.evaluate(() => scrollTo({ top: 0, behavior: 'instant' })); await p.waitForTimeout(950);
    const r = await p.evaluate(() => {
      const o = [], W = document.documentElement.clientWidth, vis = (e) => { const q = e.getBoundingClientRect(); return q.width && q.height && getComputedStyle(e).visibility !== 'hidden'; };
      if (document.documentElement.scrollWidth > W + 1) o.push('défilement horizontal ' + document.documentElement.scrollWidth);
      for (const e of document.querySelectorAll('main *,footer *,header *')) { if (!vis(e) || e.closest('svg,iframe,.hp')) continue; const q = e.getBoundingClientRect(); if (q.right > W + 1.5 || q.left < -1.5) { o.push('dépasse : ' + e.tagName + ' ' + (e.className || '') + ' ' + e.textContent.slice(0, 30)); break; } }
      for (const e of document.querySelectorAll('.card,.stat,.btn,h1,h2,h3')) if (vis(e) && e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).display !== 'inline') o.push('texte coupé : ' + e.textContent.slice(0, 40));
      for (const i of document.images) if (vis(i) && !(i.complete && i.naturalWidth)) o.push('image absente ' + i.src); for (const i of document.images) if (!i.hasAttribute('alt')) o.push('alt manquant');
      for (const e of document.querySelectorAll('.reveal')) if (getComputedStyle(e).opacity < 0.9) { o.push('bloc resté invisible : ' + e.textContent.slice(0, 40)); break; }
      for (const e of document.querySelectorAll('.btn,.burger,.nav a,input:not([type=checkbox]),select')) { const q = e.getBoundingClientRect(); if (vis(e) && !e.closest('.hp') && q.height < 43) o.push('trop petit au doigt : ' + e.textContent.slice(0, 30)); }
      const lum = (c) => { const [r, g, b] = c.match(/[\d.]+/g).map((x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
      for (const e of document.querySelectorAll('.btn,.tag,.eyebrow,.nav a')) { if (!vis(e)) continue; let f = e; while (f && /rgba\(0, 0, 0, 0\)|transparent/.test(getComputedStyle(f).backgroundColor)) f = f.parentElement; if (!f) continue; const x = lum(getComputedStyle(e).color), y = lum(getComputedStyle(f).backgroundColor), k = (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); if (k < 4.5) o.push('contraste faible ' + k.toFixed(1) + ' : ' + e.textContent.trim().slice(0, 30)); }
      if (document.querySelectorAll('h1').length !== 1) o.push('h1 : ' + document.querySelectorAll('h1').length);
      if (/à renseigner|undefined|NaN|null|\[object|%%|<!--S/.test(document.body.innerText)) o.push('texte technique visible'); const al = document.querySelector('.adm-link'); if (!al) o.push('lien admin absent'); else if (al.getBoundingClientRect().bottom > document.querySelector('.ftr').getBoundingClientRect().bottom + 1) o.push('lien admin hors du pied de page');
      return o;
    });
    n++; r.forEach((x) => bad.push(`${nom} ${u} ${x}`)); if (shots) await p.screenshot({ path: `${shots}/${width}-${u.replace(/\W/g, '') || 'accueil'}.png`, fullPage: true });
  }
  if (width < 1180) { await p.goto(s.url); await p.click('.burger'); if (!(await p.isVisible('#nav a[href="/galerie.html"]'))) bad.push(nom + ' menu ne s’ouvre pas'); if (shots) await p.screenshot({ path: `${shots}/${width}-menu.png` }); await p.click('#nav a[href="/galerie.html"]'); await p.waitForURL('**/galerie.html'); n++; }
  await c.close();
}));
// liens
const pg = await b.newPage(), liens = new Set(); for (const u of partie === 'admin' ? [] : P) { await pg.goto(s.url + u); for (const h of await pg.$$eval('a[href]', (a) => a.map((x) => x.href))) if (h.startsWith(s.url)) liens.add(h); }
await Promise.all([...liens].map(async (h) => { const r = await fetch(h); const t = await r.text(); if (!r.ok) bad.push('lien mort ' + h); const a = h.split('#')[1]; if (a && !t.includes(`id="${a}"`)) bad.push('ancre ' + h); })); n++;
console.log(`Site : ${n} contrôles, ${liens.size} liens, ${bad.length} problème(s)`); [...new Set(bad)].slice(0, 60).forEach((x) => console.log(' ✗', x));

if (!live && partie !== 'site') { // ---- administration
  const A = []; const ok = (c, m) => { if (!c) A.push(m); n2++; }; let n2 = 0;
  for (const [nom, width, height] of [['ordinateur', 1280, 850], ['téléphone', 390, 844]]) {
    const c = await b.newContext({ viewport: { width, height }, locale: 'fr-FR', hasTouch: width < 500, isMobile: width < 500 }), p = await c.newPage(), v = await c.newPage(); p.setDefaultTimeout(8000);
    p.on('pageerror', (e) => A.push(nom + ' JS ' + e.message)); const T = nom === 'téléphone' ? 'tél' : 'ordi';
    const large = async (o) => { if (shots) await p.screenshot({ path: `${shots}/admin-${T}-${o.replace(/\W/g, '')}.png` }); return ok(await p.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1 && [...document.querySelectorAll('.btn,.tile,.card')].every((e) => { const q = e.getBoundingClientRect(); return !q.width || (q.right <= innerWidth + 1 && q.left >= -1); })), nom + ' déborde : ' + o); }; const B = (t) => p.getByRole('button', { name: t }).first(); const save = async () => { await p.click('#save'); await p.waitForSelector('.toast:has-text("Enregistré")'); };
    try {
      await p.goto(s.url); await p.click('.adm-link'); await p.waitForSelector('#user'); await large('connexion');
      await p.fill('#user', 'handimak'); await p.fill('#pass', 'non'); await p.click('text=Entrer'); await p.waitForSelector('.err:has-text("incorrect")'); await p.fill('#pass', 'test-local'); await p.click('text=Entrer'); await p.waitForSelector('text=Que voulez-vous faire'); await large('menu');
      // événement + photo
      await B('Événements').click(); await large('liste'); await B('+ Ajouter un événement').click(); await p.click('#save'); await p.waitForSelector('.toast.bad:has-text("titre")');
      await p.fill('[data-champ=titre] input', 'Fête ' + T); const d = new Date(Date.now() + 9 * 864e5).toISOString().slice(0, 10); await p.fill('[data-champ=date] input', d); await p.fill('[data-champ=heure] input', '14:00'); await p.fill('[data-champ=texte] textarea', 'Goûter offert'); await p.setInputFiles('[data-champ=image] input[type=file]', path.join(process.cwd(), '..', 'public', 'assets', 'logo.png')); await p.waitForSelector('[data-champ=image] img'); await B(/Atelier/).click(); await large('formulaire'); await save();
      await v.goto(s.url); ok((await v.innerText('.next h2')) === 'Fête ' + T, nom + ' accueil : prochain événement'); ok(/0[78]/.test(await v.innerText('.countdown b')), nom + ' compte à rebours'); ok(await v.$eval('.next img', async (i) => { i.loading = 'eager'; await i.decode(); return i.naturalWidth > 100; }), nom + ' photo affichée');
      // modifier, abandon protégé
      await p.locator('.item', { hasText: 'Fête ' + T }).getByText('Modifier').click(); await p.fill('[data-champ=lieu] input', 'Salle X'); await p.click('#menu'); await p.waitForSelector('text=Quitter sans enregistrer ?'); await B('Rester ici').click(); ok((await p.inputValue('[data-champ=lieu] input')) === 'Salle X', nom + ' saisie gardée'); await save(); await v.reload(); ok((await v.innerText('.next')).includes('Salle X'), nom + ' lieu');
      await p.locator('.item', { hasText: 'Fête ' + T }).getByText('Supprimer').click(); await B('Oui, supprimer').click(); await p.waitForSelector('.toast:has-text("Supprimé")'); await v.reload(); ok(!(await v.innerText('body')).includes('Fête ' + T), nom + ' suppression');
      await B('Revenir en arrière').click(); await B('Revenir ici').click(); await p.waitForSelector('.toast:has-text("rétabli")'); await v.reload(); ok((await v.innerText('body')).includes('Fête ' + T), nom + ' annulation');
      // actualité, album
      await p.click('#menu'); await B('Actualités').click(); await B('+ Ajouter une actualité').click(); await p.fill('[data-champ=titre] input', 'Info ' + T); await p.fill('[data-champ=texte] textarea', 'Un\n\nDeux'); await save(); await v.goto(s.url + '/actualites.html'); ok((await v.innerText('.grid .card h3')) === 'Info ' + T, nom + ' actualité');
      await p.click('#menu'); await B('Photos').click(); await B('+ Créer un album').click(); await p.fill('[data-champ=titre] input', 'Album ' + T); await p.setInputFiles('[data-champ=photos] input[type=file]', [1, 2].map(() => path.join(process.cwd(), '..', 'public', 'assets', 'qr-helloasso.png'))); await p.waitForSelector('.phs figure:nth-child(2)'); await large('album'); await save(); await v.goto(s.url + '/galerie.html'); ok((await v.locator('.album', { hasText: 'Album ' + T }).locator('.shot').count()) === 2, nom + ' galerie'); await v.locator('.shot').last().click(); ok(await v.isVisible('.zoom img'), nom + ' photo en grand'); await v.keyboard.press('Escape'); await v.waitForTimeout(250); ok(!(await v.$('.zoom')), nom + ' fermeture photo');
      // réglages
      await p.click('#menu'); await B('Coordonnées et liens').click(); await large('coordonnées'); await p.fill('[data-champ=lienDon] input', 'pas un lien'); await p.click('#save'); await p.waitForSelector('.toast.bad:has-text("https")'); await p.fill('[data-champ=lienDon] input', 'https://www.helloasso.com/don-' + (T === 'ordi' ? 1 : 2)); await save(); await v.goto(s.url + '/faire-un-don.html'); ok((await v.getAttribute('#don .btn.coral', 'href')).endsWith(T === 'ordi' ? '1' : '2'), nom + ' lien HelloAsso');
      await B('Bulletins PDF').click(); await p.setInputFiles('[data-champ=don] input[type=file]', path.join(process.cwd(), '..', 'public', 'assets', 'bulletin-don.pdf')); await p.waitForSelector('.toast:has-text("Document prêt")'); await save(); await v.reload(); const pdf = await v.getAttribute('a[download]', 'href'); ok(pdf.startsWith('/media/') && (await fetch(s.url + pdf)).headers.get('content-type') === 'application/pdf', nom + ' PDF remplacé');
      await B('Affiche à la une').click(); await p.uncheck('[data-champ=visible] input'); await save(); await v.goto(s.url + '/evenements.html'); ok(!(await v.innerText('body')).includes('grand élan de solidarité\n\nNos'), nom + ' affiche masquée'); await B('Affiche à la une').click(); await p.check('[data-champ=visible] input'); await save();
      // textes
      await B('Textes des pages').click(); await p.locator('.tile', { hasText: "L'association" }).click(); const f = p.frameLocator('iframe'); const h1 = f.locator('h1[data-k]'); await h1.waitFor(); await p.waitForTimeout(500); await h1.click(); await h1.fill('Notre belle histoire ' + T); await large('éditeur'); await save(); await v.goto(s.url + '/association.html'); ok((await v.innerText('h1')) === 'Notre belle histoire ' + T, nom + ' texte de page');
      await f.locator('footer [data-de=infos] a').first().click(); await p.waitForSelector('text=Ça se modifie ailleurs'); await B(/^Ouvrir/).click(); await p.waitForSelector('h1:has-text("Coordonnées")'); await p.click('#menu');
      // messages
      await v.goto(s.url + '/contact.html'); await v.fill('#nom', 'Marie ' + T); await v.fill('#email', 'm@test.fr'); await v.fill('#message', 'Bonjour !'); await v.check('#rgpd'); await v.click('button[type=submit]'); await v.waitForURL('**/merci.html'); await p.waitForTimeout(100); await p.reload(); await p.waitForSelector('.badge'); await B(/Messages reçus/).click(); await p.waitForSelector('.msg:has-text("Marie ' + T + '")'); await large('messages'); await B('Marquer comme lu').click(); await p.waitForFunction(() => !document.querySelector('.msg.new')); await p.click('#menu'); await B('Visites du site').click(); await large('visites'); await p.click('#menu');
      // session expirée pendant la saisie
      await B('Chiffres clés').click(); await p.locator('.item').first().getByText('Modifier').click(); await p.fill('[data-champ=valeur] input', '130'); await c.clearCookies(); await p.click('#save'); await p.waitForSelector('text=Reconnectez-vous'); await p.fill('#user', 'handimak'); await p.fill('#pass', 'test-local'); await p.click('text=Entrer'); await p.waitForSelector('.toast:has-text("reconnecté")'); await save(); await v.goto(s.url); ok((await v.getAttribute('.stat b', 'data-n')) === '130', nom + ' reprise après expiration');
      await p.click('#menu'); await B('Se déconnecter').click(); await p.waitForSelector('#user');
    } catch (e) { A.push(nom + ' interrompu : ' + String(e.message).split('\n').slice(0, 4).join(' | ')); await p.screenshot({ path: '/tmp/echec-' + T + '.png' }); }
    await c.close();
  }
  console.log(`Administration : ${n2} contrôles, ${A.length} problème(s)`); A.forEach((x) => console.log(' ✗', x)); bad.push(...A);
}
await b.close(); s.stop(); process.exit(bad.length ? 1 : 0);
