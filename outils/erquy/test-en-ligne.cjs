// Contrôle du vrai site. Ne laisse aucune trace visible : le contenu d'origine est remis à la fin.
const { chromium } = require("playwright"); const fs = require("fs"), path = require("path");
const R = path.join(__dirname, "../.."), A = JSON.parse(fs.readFileSync(R + "/livrables/acces-erquy.json")), U = process.argv[2];
(async () => {
  let n = 0, ko = 0; const ok = (t, v, i = "") => { n++; if (!v) ko++; console.log(v ? "ok   " : "ÉCHEC", t, i); };
  const b = await chromium.launch(), c = await b.newContext({ viewport: { width: 1280, height: 800 }, locale: "fr-FR" }), p = await c.newPage(); p.setDefaultTimeout(15000);
  p.on("pageerror", (e) => ok("erreur JS", false, e.message));
  const btn = (t) => p.getByRole("button", { name: t }), dire = (t) => p.locator("#message", { hasText: t }).waitFor(), oui = (t) => p.locator("#boite").getByRole("button", { name: t }).click();
  const lire = async (u) => (await fetch(U + u)).text();
  const publier = async () => { await btn("Mettre en ligne").click(); await oui("Oui, mettre en ligne"); await dire("C'est en ligne"); };
  try {
    const avant = await lire("/en-pratique.html");
    await p.goto(U + "/"); await p.getByRole("link", { name: "🔒 Espace administrateur" }).click();
    await p.fill("#identifiant", A.identifiant); await p.fill("#motdepasse", A.mdp); await btn("Se connecter").click(); await p.getByRole("heading", { name: /Que souhaitez-vous/ }).waitFor(); ok("connexion", true);
    ok("police du site", await p.evaluate(() => document.fonts.check("20px 'Playfair Display'")));
    await p.goto(U + "/admin/#spectacles/nouveau"); await p.getByLabel("Titre du spectacle").fill("Essai"); await p.locator("input[type=date]").first().fill("2027-06-01");
    await p.locator("input[type=file]").first().setInputFiles(R + "/erquy-enscene/public/img/tcqvv.jpg"); await p.locator(".depot img").first().waitFor(); await btn("Enregistrer").click(); await dire("Essai"); ok("brouillon", true);
    ok("invisible en ligne", (await fetch(U + "/spectacle-essai.html")).status === 404);
    const q = await c.newPage(); await q.goto(U + "/apercu/spectacle-essai.html"); ok("aperçu avec photo envoyée", await q.evaluate(() => document.querySelector(".fiche img").naturalWidth > 100)); await q.close();
    await btn("Tout annuler").click(); await oui("Oui, tout annuler"); await dire("annulées"); ok("annulation", true);
    await p.goto(U + "/admin/#acces/info-hall"); await p.getByLabel("Texte").fill("une demi-heure avant le début de la représentation. Le placement est libre."); await btn("Enregistrer").click(); await dire("Ouverture du hall");
    ok("pas en ligne avant publication", !(await lire("/en-pratique.html")).includes("Le placement est libre"));
    await publier(); let t = Date.now(), vu = false; while (!vu && Date.now() - t < 20000) vu = (await lire("/en-pratique.html")).includes("Le placement est libre"); ok("visible après publication", vu, Date.now() - t + " ms");
    await p.goto(U + "/admin/#versions"); await btn(/Le site tel qu'il a été livré/).click(); await oui("Oui, reprendre"); await dire("prête en brouillon"); await publier();
    t = Date.now(); let id = false; while (!id && Date.now() - t < 20000) id = (await lire("/en-pratique.html")) === avant; ok("contenu d'origine remis", id, Date.now() - t + " ms");
    await p.goto(U + "/admin/#frequentation"); await p.locator(".chiffre").first().waitFor(); ok("fréquentation", true, (await p.locator(".chiffre").allInnerTexts()).join(" | ").replace(/\n/g, " "));
    await btn("Se déconnecter").click(); await p.getByText("Vous êtes déconnecté").waitFor(); ok("déconnexion", true);
    await p.goto(U + "/contact.html"); await p.fill("#nom", "Essai technique"); await p.fill("#email", "essai@example.com"); await p.fill("#sujet", "Essai technique"); await p.fill("#message", "Message de contrôle, à ignorer."); await btn("Envoyer le message").click(); await p.getByRole("heading", { name: "Merci !" }).waitFor(); ok("formulaire de contact", true);
  } catch (e) { ko++; console.log("ARRÊT", e.message.slice(0, 500)); }
  console.log(`${n - ko}/${n}`); await b.close(); process.exit(ko ? 1 : 0);
})();
