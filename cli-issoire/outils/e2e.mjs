// Essai complet de l'espace administrateur dans un vrai navigateur.
// node outils/e2e.mjs [telephone|petit|tablette|paysage|ordinateur] [dossier de captures] [ecrans1|ecrans2|parcours]
// Les trois parties sont indépendantes : outils/essais.sh les lance en même temps.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { demarrer, magasins } from './serveur-local.mjs';
const { chromium, devices } = createRequire('/')('playwright');
const [, , appareil = 'ordinateur', dossier, partie = 'tout'] = process.argv;
const fait = (x) => partie === 'tout' || partie === x;
const REGLAGES = { telephone: devices['iPhone 13'], petit: { viewport: { width: 320, height: 640 }, isMobile: true, hasTouch: true }, tablette: devices['iPad Mini'], paysage: { viewport: { width: 844, height: 390 }, isMobile: true, hasTouch: true }, ordinateur: { viewport: { width: 1280, height: 850 } } };
const { defaultBrowserType, ...reglage } = REGLAGES[appareil];
const s = await demarrer();
const nav = await chromium.launch();
const ctx = await nav.newContext({ ...reglage, locale: 'fr-FR', reducedMotion: 'reduce' });
const page = await ctx.newPage();
page.setDefaultTimeout(7000);
const visiteur = await (await nav.newContext()).newPage();
const soucis = []; let n = 0, vue = 0;
for (const p of [page, visiteur]) { p.on('pageerror', (e) => soucis.push('erreur JS : ' + e.message)); p.on('console', (m) => { if (m.type() === 'error' && !/40[19]|status of 4/.test(m.text())) soucis.push('console : ' + m.text()); }); }
page.on('dialog', (d) => d.accept());
if (dossier) fs.mkdirSync(dossier, { recursive: true });
const ok = (nom, c) => { assert.ok(c, nom); n++; };
const controle = async (nom) => {
  const r = await page.evaluate(() => {
    const l = document.documentElement.clientWidth, visible = (e) => e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden';
    return {
      debord: document.documentElement.scrollWidth > l + 1 ? [...document.querySelectorAll('body *')].filter((e) => visible(e) && e.getBoundingClientRect().right > l + 1).slice(0, 3).map((e) => e.tagName + '.' + e.className) : null,
      petits: [...document.querySelectorAll('#app button, #publication button, #app a.bouton, #fenetre button, header button, header a, input:not(.fichier):not([type=radio]):not([type=checkbox]), select')].filter(visible).filter((e) => { const b = e.getBoundingClientRect(); return b.height < 33 || b.width < 40; }).map((e) => (e.textContent || e.id).slice(0, 30)),
      sansNom: [...document.querySelectorAll('input:not(.fichier), select, textarea')].filter(visible).filter((e) => !(e.labels && e.labels.length)).length,
      h1: document.querySelectorAll('#app h1').length
    };
  });
  if (r.debord) soucis.push(nom + ' déborde : ' + r.debord); if (r.petits.length) soucis.push(nom + ' trop petits : ' + r.petits); if (r.sansNom) soucis.push(nom + ' champs sans libellé : ' + r.sansNom); if (r.h1 !== 1) soucis.push(nom + ' h1 : ' + r.h1);
  if (dossier) await page.screenshot({ path: `${dossier}/${String(++vue).padStart(2, '0')}-${nom}.png` });
  n++;
};
const aller = async (h) => { await page.evaluate((x) => { location.hash = x; }, h); await page.waitForTimeout(60); };
const clic = (t, o = {}) => page.getByRole(o.role || 'button', { name: t }).first().click();
const enregistrer = async () => { await page.locator('.enregistrer .bouton--vert').click(); await page.locator('.message--ok').waitFor(); };
const publier = async () => { await page.locator('#publier').click(); await page.locator('.boite .bouton--publier').click(); await page.getByText('C’est en ligne').waitFor(); };
const publique = async (p) => { await visiteur.goto(s.url + p); return visiteur.content(); };
const champ = (l) => page.getByLabel(l).first();
const boite = () => page.locator('.boite .boite__boutons .bouton').last().click();
const IMG = new URL('../public/img/', import.meta.url).pathname;
const photos = fs.readdirSync(IMG, { recursive: true }).filter((f) => /^galerie\/.*\.jpg$/.test(f) && !/-m\.jpg$/.test(f)).slice(0, 3).map((f) => IMG + f);

try {
  // connexion depuis le pied de page
  await page.goto(s.url + '/'); await page.locator('.footer-admin').click(); await page.locator('#identifiant').waitFor(); await controle('connexion');
  await clic('Entrer'); await page.getByText('remplir les deux cases').waitFor();
  await page.fill('#identifiant', 'essai'); await page.fill('#motdepasse', 'faux'); await clic('Entrer'); await page.getByText('incorrect').waitFor();
  await page.getByLabel('Voir ou cacher').click(); ok('mot de passe visible', await page.locator('#motdepasse').getAttribute('type') === 'text');
  await page.fill('#motdepasse', 'essai'); await clic('Entrer'); await page.getByText('Que voulez-vous modifier').waitFor(); await controle('menu');
  ok('8 rubriques', await page.locator('.tuile').count() === 8);

  if (!fait('parcours') || partie === 'tout') {
  // tous les écrans s'ouvrent, et enregistrer sans rien changer n'est jamais refusé
  const ecrans = ['aide', 'actualites', 'calendrier', 'activites', 'galerie', 'galerie/ajouter', 'equipe', 'textes', 'themes', 'activites/nouvelle', 'actualites/nouvelle', 'calendrier/nouvelle'];
  if (fait('ecrans1')) for (const e of ecrans) { await aller('#/' + e); await controle(e.replace('/', '-')); }
  await aller('#/activites'); const slugs = await page.locator('.ligne a.bouton').evaluateAll((l) => l.map((a) => a.getAttribute('href')));
  ok('15 activités', slugs.length === 15);
  const formulaires = ['#/coordonnees', '#/equipe/bureau', '#/equipe/comite', '#/equipe/responsables', '#/equipe/photos'];
  for (const [r, sel] of [['#/textes', '.tuile'], ['#/themes', '.tuile'], ...slugs.map((x) => [x, '.tuile'])]) { await aller(r); if (r === slugs[0]) await controle('activite'); formulaires.push(...await page.locator(sel).evaluateAll((l) => l.map((a) => a.getAttribute('href')))); }
  for (const r of ['#/actualites', '#/calendrier', '#/galerie']) { await aller(r); formulaires.push(...(await page.locator('#app li a.bouton').evaluateAll((l) => l.map((a) => a.getAttribute('href')))).slice(0, 4)); }
  for (const [i, f] of formulaires.entries()) {
    if (partie !== 'tout' && i % 2 !== (partie === 'ecrans1' ? 0 : 1)) continue;
    await aller(f); ok('formulaire ' + f, await page.locator('form.carte').count() === 1);
    for (const t of await page.locator('.sous-carte__titre[aria-expanded=false]').all().then((l) => l.slice(0, 1))) await t.click();
    await controle(f.slice(2).replace(/\//g, '-'));
    await page.locator('.enregistrer .bouton--vert').click();
    const m = page.locator('.message--ok, .message--erreur, .champ__erreur:not([hidden])').first(); await m.waitFor();
    ok('enregistrement sans changement ' + f + ' ' + await m.textContent(), await page.locator('.message--ok').count() === 1);
  }
  await publier(); const accueil = await publique('/');
  ok('site intact', accueil.includes('Club') && !/undefined|\[object/.test(accueil.replace(/<script[\s\S]*?<\/script>/g, '')));

  }
  if (fait('parcours')) {
  // actualité avec photo et bouton
  await aller('#/actualites'); await clic('Ajouter une actualité', { role: 'link' }); await page.locator('.enregistrer .bouton--vert').click();
  ok('case manquante signalée', await page.locator('.champ__erreur:not([hidden])').count() >= 2);
  await champ(/Activité concernée/).selectOption('danse'); await champ(/^Titre/).fill('Bal d’essai'); await champ(/^Texte( \*)?$/).fill('Venez danser !');
  await champ(/^Texte( \*)?$/).selectText(); await clic('Mettre en gras'); ok('gras', await champ(/^Texte( \*)?$/).inputValue() === '*Venez danser !*');
  await page.locator('input[type=file]').first().setInputFiles(photos[0]); await page.getByText('Nouvelle photo prête').waitFor(); await controle('actualite-remplie');
  await enregistrer(); await controle('brouillon'); ok('barre', (await page.locator('#publication').textContent()).includes('Actualités'));
  ok('invisible du public', !(await publique('/actualites.html')).includes('Bal d'));
  const ap = await ctx.newPage(); await ap.goto(s.url + await page.locator('#voir-apercu').getAttribute('href')); ok('aperçu', /Bal d.{1,6}essai/.test(await ap.content())); ok('photo aperçu', await ap.locator('.news-card__photo img').first().evaluate(async (i) => { i.loading = 'eager'; await i.decode(); const t = await createImageBitmap(await (await fetch(i.src)).blob()); return i.naturalWidth > 0 && Math.max(t.width, t.height) <= 720; }));
  await ap.goto(s.url + '/apercu/contact.html'); ok('navigation aperçu', await ap.locator('.apercu-bandeau').count() === 1); if (dossier) await ap.screenshot({ path: dossier + '/90-apercu.png' }); await ap.close();
  await page.locator('#publier').click(); await controle('confirmation'); await page.keyboard.press('Escape'); ok('échap ferme', await page.locator('.boite').count() === 0);
  await publier(); await controle('en-ligne'); ok('en ligne', /Bal d.{1,6}essai/.test(await publique('/actualites.html')));

  // modifications non enregistrées
  await aller('#/coordonnees'); await champ(/Téléphone de la permanence/).fill('04 00 00 00 01'); await aller('#/galerie'); await page.getByText('Vous n’avez pas enregistré').waitFor();
  await clic('Rester sur la page'); ok('saisie gardée', await champ(/Téléphone de la permanence/).inputValue() === '04 00 00 00 01');
  // session expirée pendant la saisie
  await ctx.clearCookies(); await page.locator('.enregistrer .bouton--vert').click(); await page.getByText('Reconnectez-vous').waitFor(); await controle('reconnexion');
  await page.fill('.boite #identifiant', 'essai'); await page.fill('.boite #motdepasse', 'essai'); await page.locator('.boite button[type=submit]').click(); await page.locator('.message--ok').waitFor();
  await page.locator('#annuler-tout').click(); await boite(); await page.getByText('ont été annulées').waitFor(); await aller('#/coordonnees'); ok('annulé', await champ(/Téléphone de la permanence/).inputValue() === '04 73 96 33 53');

  // calendrier : dates incohérentes puis suppression
  await aller('#/calendrier/nouvelle'); await champ(/Activité concernée/).selectOption('randonnee-r1-r2'); await champ(/Titre de la sortie/).fill('Sortie essai'); await champ(/Date de début/).fill('2030-05-10'); await champ(/Date de fin/).fill('2030-05-01');
  await page.locator('.enregistrer .bouton--vert').click(); await page.getByText('après la date de début').waitFor(); await champ(/Date de fin/).fill('2030-05-12'); await enregistrer();
  await page.locator('.ligne', { hasText: 'Sortie essai' }).getByRole('link').click(); await clic('Supprimer cette sortie'); await boite(); await page.getByText('C’est supprimé').waitFor(); ok('supprimée', await page.getByText('Sortie essai').count() === 0);

  // galerie : plusieurs photos
  await aller('#/galerie/ajouter'); await champ(/Activité concernée/).selectOption('vie-du-club'); await champ(/Étiquette/).fill('Fête essai'); await page.locator('input[type=file]').first().setInputFiles(photos); await page.getByText('3 photos prêtes').waitFor(); await controle('galerie-envoi');
  await page.locator('.enregistrer .bouton--vert').click(); await page.getByText('3 photos sont ajoutées').waitFor();
  // activité : création, séance, document, masquage
  await aller('#/activites/nouvelle'); await champ(/Nom de l'activité/).fill('Chorale d’été'); await champ(/Thème/).selectOption('ateliers'); await champ(/Phrase de présentation/).fill('Chanter ensemble.'); await enregistrer(); ok('adresse', page.url().endsWith('#/activites/chorale-d-ete'));
  await aller('#/activites/chorale-d-ete/horaires'); await clic('Ajouter : séance'); await champ(/Nom de la séance/).fill('Répétition'); await champ(/Jours/).fill('Lundi'); await champ(/Tarif/).fill('Gratuit'); await enregistrer();
  await aller('#/activites/chorale-d-ete/documents'); await clic('Ajouter'); await champ(/Texte du lien/).fill('Le programme'); await page.locator('input[type=file]').first().setInputFiles({ name: 'Programme été.pdf', mimeType: 'application/pdf', buffer: Buffer.from('%PDF-1.4 essai') }); await page.getByText('programme-ete.pdf').waitFor(); await enregistrer();
  await publier(); const at = await publique('/ateliers.html'); ok('activité en ligne', /Chorale d/.test(at) && at.includes('Répétition') && at.includes('programme-ete.pdf')); ok('galerie en ligne', (await publique('/galerie.html')).includes('Fête essai'));
  await visiteur.goto(s.url + '/contact.html?activite=chorale-d-ete'); ok('contact', await visiteur.locator('form').count() >= 1);
  await aller('#/activites/chorale-d-ete'); await clic('Masquer sur le site'); await page.getByText('sera masquée').waitFor(); await publier(); ok('masquée', !(await publique('/ateliers.html')).includes('Chorale'));
  // ordre et texte d'origine
  await aller('#/activites'); await page.getByRole('button', { name: /^Descendre/ }).first().click(); await page.getByText('L’ordre est changé').waitFor();
  await aller('#/textes/accueil'); const t0 = page.locator('form.carte textarea').first(), avant = await t0.inputValue(); await t0.fill('Texte changé'); await enregistrer(); await aller('#/textes/accueil'); await clic('Remettre le texte'); ok('origine', await page.locator('form.carte textarea').first().inputValue() === avant);
  await enregistrer();
  // photo refusée : message clair
  await aller('#/galerie/ajouter'); await page.locator('input[type=file]').first().setInputFiles({ name: 'faux.jpg', mimeType: 'image/jpeg', buffer: Buffer.from('non') }); await page.getByText('pas une photo lisible').waitFor();
  await aller('#/'); await clic('Se déconnecter'); await page.getByText('Vous êtes déconnecté').waitFor(); ok('aperçu refermé', !(await (await ctx.request.get(s.url + '/apercu/index.html')).text()).includes('Aperçu privé'));
  }
} catch (e) { soucis.push('ARRÊT : ' + e.message.slice(0, 700) + ' @ ' + page.url() + '\n' + (e.stack.match(/e2e\.mjs:\d+/) || [''])[0]); if (dossier) await page.screenshot({ path: dossier + '/99-arret.png' }); }
await nav.close(); s.fermer();
console.log(`${soucis.length ? '❌' : '✅'} ${appareil} ${partie} : ${n} contrôles${soucis.length ? '\n - ' + [...new Set(soucis)].join('\n - ') : ''}`);
process.exit(soucis.length ? 1 : 0);
