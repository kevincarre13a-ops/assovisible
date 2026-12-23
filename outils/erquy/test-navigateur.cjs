// Parcours complet dans un vrai navigateur.  NODE_PATH=$(npm root -g) CAPTURES=dossier node outils/erquy/test-navigateur.cjs
const { chromium } = require("playwright");
const path = require("path");
const OUT = process.env.CAPTURES || ".";
(async () => {
  const s = await (await import("./serveur-local.mjs")).demarrer();
  let n = 0, ko = 0; const ok = (t, v, i = "") => { n++; if (!v) { ko++; console.log("ÉCHEC", t, i); } };
  const b = await chromium.launch(), ctx = await b.newContext({ viewport: { width: 1280, height: 800 }, locale: "fr-FR" });
  await ctx.route(/googleapis|gstatic|ytimg|openstreetmap/, (r) => r.abort());
  const p = await ctx.newPage(); p.setDefaultTimeout(6000);
  p.on("pageerror", (e) => ok("erreur JS", false, e.message));
  const btn = (t, o = {}) => p.getByRole("button", { name: t, ...o }), msg = async () => (await p.locator("#message").innerText()).trim();
  const attendre = (t) => p.locator("#message", { hasText: t }).waitFor();
  const oui = (t) => p.locator("#boite").getByRole("button", { name: t }).click();
  const connecter = async (q) => { await q.fill("#identifiant", s.identifiant); await q.fill("#motdepasse", s.mdp); await q.getByRole("button", { name: "Se connecter" }).click(); await q.getByRole("heading", { name: /Que souhaitez-vous/ }).waitFor(); };
  const shot = (nom) => p.screenshot({ path: path.join(OUT, nom + ".png") });
  try {
    // Lien en pied de page, puis connexion
    await p.goto(s.url + "/"); await p.getByRole("link", { name: "🔒 Espace administrateur" }).click(); await p.locator("#identifiant").waitFor(); await shot("connexion");
    await btn("Se connecter").click(); ok("champs vides", await p.getByText("Écrivez votre identifiant").isVisible());
    await p.fill("#identifiant", "erquy"); await p.fill("#motdepasse", "faux"); await btn("Se connecter").click(); await p.getByText(/Identifiant ou mot de passe incorrect/).waitFor();
    await btn("Afficher le mot de passe").click(); ok("mdp visible", await p.getAttribute("#motdepasse", "type") === "text"); await btn("Masquer le mot de passe").click();
    await connecter(p); await shot("menu");
    // Chaque rubrique s'ouvre, s'enregistre sans rien changer
    for (const r of ["message", "tarifs", "coordonnees", "association", "salle", "fonds"]) {
      await p.goto(s.url + "/admin/#" + r); await btn("Enregistrer").click(); await attendre("identique"); await shot("r-" + r);
    }
    for (const r of ["spectacles", "acces", "archives", "partenaires", "frequentation", "versions", "saison"]) { await p.goto(s.url + "/admin/#" + r); await p.locator("#app h1").waitFor(); await p.waitForTimeout(150); await shot("r-" + r); }
    await p.goto(s.url + "/admin/#message"); await p.getByRole("textbox", { name: "Le message" }).fill("Essai"); await btn("Enregistrer").click(); await attendre("pas encore visible");
    await btn("Tout annuler").click(); await oui("Oui, tout annuler"); await attendre("annulées");
    // Nouveau spectacle : erreurs puis réussite
    await p.goto(s.url + "/admin/#spectacles"); await p.getByRole("link", { name: "Ajouter un spectacle" }).click(); await p.getByLabel("Titre du spectacle").waitFor();
    await btn("Enregistrer").click(); ok("obligatoires signalés", (await p.locator(".champ.faux").count()) === 3, await p.locator(".champ.faux").count()); await shot("spectacle-erreurs");
    await p.getByLabel("Titre du spectacle").fill("L'Œuvre d'été"); await p.locator('input[type=date]').first().fill("2027-03-06"); await p.getByLabel("Heure").fill("20:30");
    await p.getByLabel("Tarif plein").fill("20"); await p.getByLabel("Tarif réduit").fill("17"); await p.locator("input[type=file]").first().setInputFiles("erquy-enscene/public/img/tcqvv.jpg");
    await p.locator(".depot img").first().waitFor();
    await p.getByLabel("Lien de la vidéo").fill("https://exemple.fr"); await btn("Enregistrer").click(); ok("lien YouTube faux", await p.getByText("n'est pas celui d'une vidéo YouTube").isVisible());
    await p.getByLabel("Lien de la vidéo").fill("https://youtu.be/RhcZb2Bvr2s"); ok("vidéo reconnue", await p.getByText("Vidéo reconnue").isVisible());
    await btn("Ajouter une critique").click(); await p.getByLabel("Ce que dit la critique").fill("« Superbe ! »"); await p.getByLabel("Nom du journal").fill("Ouest-France");
    // Quitter sans enregistrer : prévenu
    await p.getByRole("link", { name: "Retour aux spectacles" }).click(); await oui("Rester sur la page"); ok("saisie gardée", await p.getByLabel("Titre du spectacle").inputValue() === "L'Œuvre d'été");
    await btn("Mettre en ligne").count().then((c) => ok("rien à mettre en ligne", c === 0));
    await btn("Enregistrer").click(); await attendre("L'Œuvre d'été"); await shot("spectacle-ajoute");
    ok("pas encore public", (await (await fetch(s.url + "/spectacle-l-oeuvre-d-ete.html")).status) === 404);
    const a = await ctx.newPage(); await a.goto(s.url + "/apercu/spectacle-l-oeuvre-d-ete.html"); ok("aperçu", /20h30/.test(await a.innerText("main")) && /« Superbe ! »/.test(await a.innerText("main"))); await a.screenshot({ path: path.join(OUT, "apercu.png") });
    ok("image affichée", await a.evaluate(() => document.querySelector(".fiche img").naturalWidth > 100)); await a.close();
    await btn("Mettre en ligne").click(); await oui("Oui, mettre en ligne"); await attendre("C'est en ligne");
    ok("public", (await (await fetch(s.url + "/spectacle-l-oeuvre-d-ete.html")).status) === 200); await shot("en-ligne");
    // Modifier (sans perdre les autres champs), supprimer
    await p.getByRole("link", { name: "Modifier « Rose Royal »" }).click(); await p.getByText("Complet", { exact: true }).click(); await btn("Enregistrer").click(); await attendre("Rose Royal");
    await btn("Supprimer « L'Œuvre d'été »").click(); await oui("Non, annuler"); ok("suppression annulée", await btn("Supprimer « L'Œuvre d'été »").isVisible());
    await btn("Supprimer « L'Œuvre d'été »").click(); await oui("Oui, supprimer"); await attendre("est supprimé");
    // Listes : ordre, ajout, suppression
    await p.goto(s.url + "/admin/#acces"); await btn("Descendre « Lieu »").click(); await attendre("ordre"); ok("ordre", (await p.locator(".element strong").first().innerText()) === "Ouverture du hall");
    await p.getByRole("link", { name: "Ajouter une information" }).click(); await p.getByLabel("Titre").fill("Vestiaire"); await p.getByLabel("Texte").fill("Gratuit."); await btn("Enregistrer").click(); await attendre("Vestiaire"); ok("ajout liste", (await p.locator(".element").count()) === 7);
    await p.goto(s.url + "/admin/#partenaires/nouveau"); await p.getByLabel("Nom du partenaire").fill("Essai"); await p.locator("input[type=file]").setInputFiles("erquy-enscene/public/img/logo-erquy.png"); await p.locator(".depot img").waitFor(); await p.getByLabel("Adresse de son site").fill("exemple.fr"); await btn("Enregistrer").click(); await attendre("Essai");
    // Nouvelle saison vide
    await p.goto(s.url + "/admin/#saison"); await p.getByRole("textbox", { name: "Nom de la saison" }).fill("2027-2028"); await p.getByText("Repartir d'une liste vide").click(); await btn("Enregistrer").click(); await oui("Oui, repartir de zéro"); await attendre("Enregistré");
    await btn("Mettre en ligne").click(); await oui("Oui, mettre en ligne"); await attendre("C'est en ligne");
    ok("nouvelle saison", /2027-2028/.test(await (await fetch(s.url + "/")).text())); await p.goto(s.url + "/"); await p.waitForTimeout(3500); await shot("site-saison-vide");
    // Retour à l'origine
    await p.goto(s.url + "/admin/#versions"); await btn(/Le site tel qu'il a été livré/).click(); await oui("Oui, reprendre"); await attendre("prête en brouillon"); await btn("Mettre en ligne").click(); await oui("Oui, mettre en ligne"); await attendre("C'est en ligne");
    ok("origine", !/2027-2028/.test(await (await fetch(s.url + "/")).text()));
    // Session expirée en pleine saisie
    await p.goto(s.url + "/admin/#message"); await p.getByRole("textbox", { name: "Le message" }).fill("Texte précieux"); const ck = await ctx.cookies(); await ctx.clearCookies(); await btn("Enregistrer").click(); await attendre("expiré"); ok("saisie conservée", await p.getByRole("textbox", { name: "Le message" }).inputValue() === "Texte précieux");
    await ctx.addCookies(ck); await btn("Enregistrer").click(); await attendre("pas encore visible"); ok("reprise", true);
    await btn("Se déconnecter").click(); await oui("Oui, me déconnecter"); await p.getByText("Vous êtes déconnecté").waitFor();
    // Téléphone + débordements
    const m = await b.newContext({ viewport: { width: 375, height: 740 }, isMobile: true, hasTouch: true }); await m.route(/googleapis|gstatic|ytimg|openstreetmap/, (r) => r.abort());
    const q = await m.newPage(); q.setDefaultTimeout(6000); const large = () => q.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    for (const u of ["/", "/saison.html", "/spectacle-terreur.html", "/en-pratique.html", "/qui-sommes-nous.html", "/contact.html"]) { await q.goto(s.url + u); ok("largeur " + u, (await large()) <= 0, await large()); }
    await q.goto(s.url + "/admin/"); await connecter(q); await q.screenshot({ path: path.join(OUT, "m-menu.png") });
    for (const r of ["spectacles", "spectacles/terreur", "acces", "coordonnees", "association", "frequentation", "versions", "partenaires"]) { await q.goto(s.url + "/admin/#" + r); await q.locator("#app h1").waitFor(); await q.waitForTimeout(100); ok("largeur admin " + r, (await large()) <= 0, await large()); await q.screenshot({ path: path.join(OUT, "m-" + r.replace("/", "-") + ".png") }); }
  } catch (e) { ko++; console.log("ARRÊT", e.message.slice(0, 700)); await shot("arret"); console.log(await msg().catch(() => "")); }
  console.log(`${n - ko}/${n} contrôles réussis`); await b.close(); s.fermer(); process.exit(ko ? 1 : 0);
})();
