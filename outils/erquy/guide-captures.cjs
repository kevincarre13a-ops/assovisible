// Captures annotées du guide (serveur local, aucune donnée réelle).  NODE_PATH=$(npm root -g) node outils/erquy/guide-captures.cjs <dossier>
const { chromium } = require("playwright"); const path = require("path"); const OUT = process.argv[2], IMG = path.join(__dirname, "../../erquy-enscene/public/img/");
(async () => {
  const s = await (await import("./serveur-local.mjs")).demarrer(0, { mdp: "demonstration" });
  const b = await chromium.launch({ args: ["--lang=fr-FR"], env: { ...process.env, LANGUAGE: "fr_FR", LANG: "fr_FR.UTF-8" } }), c = await b.newContext({ viewport: { width: 1180, height: 1000 }, deviceScaleFactor: 2, locale: "fr-FR" }), p = await c.newPage(); p.setDefaultTimeout(8000);
  const btn = (t) => p.getByRole("button", { name: t }), lien = (t) => p.getByRole("link", { name: t }), lab = (t) => p.getByRole("textbox", { name: t });
  const bloc = (t) => p.locator(".bloc", { has: p.getByRole("heading", { name: t }) }), dire = (t) => p.locator("#message", { hasText: t }).waitFor(), oui = (t) => p.locator("#boite").getByRole("button", { name: t }).click();
  // Cadre rouge + pastille numérotée autour des éléments ; clip = [haut, hauteur] dans la fenêtre
  async function shot(nom, marques = [], clip) {
    await p.waitForTimeout(350); await p.evaluate(() => document.activeElement && document.activeElement.blur());
    const boites = [];
    for (const [l, pad = 5] of marques) { const r = await l.first().boundingBox(); boites.push([r.x - pad, r.y - pad, r.width + 2 * pad, r.height + 2 * pad]); }
    await p.evaluate((bs) => { const hote = document.querySelector("dialog[open]") || document.body, z = document.createElement("div"); z.id = "__m"; z.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2147483647";
      const o = hote === document.body ? { x: 0, y: 0 } : { x: 0, y: 0 };
      bs.forEach((r, i) => { const d = document.createElement("div"); d.style.cssText = `position:fixed;z-index:${20 - i};left:${r[0] - o.x}px;top:${r[1] - o.y}px;width:${r[2]}px;height:${r[3]}px;border:4px solid #e53935;border-radius:10px;box-shadow:0 0 0 2px #fff`;
        d.innerHTML = `<b style="position:absolute;z-index:2;${r[0] + r[2] <= 1165 ? "right:-17px;top:-17px" : r[0] < 20 ? "right:8px;top:calc(50% - 17px)" : "left:-17px;top:-17px"};width:34px;height:34px;border-radius:50%;background:#e53935;color:#fff;font:700 19px/34px Arial;text-align:center;box-shadow:0 0 0 3px #fff">${i + 1}</b>`; z.appendChild(d); }); hote.appendChild(z); }, boites);
    await p.screenshot({ path: path.join(OUT, nom + ".jpg"), type: "jpeg", quality: 88, clip: clip ? { x: clip[2] || 0, y: clip[0], width: clip[3] || 1180, height: clip[1] } : undefined });
    await p.evaluate(() => document.getElementById("__m").remove());
  }
  const vers = (l, y = 190) => l.first().evaluate((e, y) => window.scrollTo({ top: e.getBoundingClientRect().top + scrollY - y, behavior: "instant" }), y);
  const aller = async (h) => { await p.goto(s.url + "/admin/#" + h); await p.locator("#app h1").waitFor(); };
  await p.goto(s.url + "/"); await p.waitForTimeout(2800); await p.evaluate(() => scrollTo({ top: 1e6, behavior: "instant" })); await p.waitForTimeout(700);
  await shot("pied", [[lien("🔒 Espace administrateur"), 8]], [650, 350]);
  await lien("🔒 Espace administrateur").click(); await p.locator("#identifiant").waitFor(); await p.fill("#identifiant", "erquy"); await p.fill("#motdepasse", "demonstration");
  await shot("connexion", [[p.locator("#identifiant")], [p.locator("#motdepasse")], [btn("Se connecter")]], [40, 640, 250, 680]);
  await btn("Se connecter").click(); await p.getByRole("heading", { name: /Que souhaitez/ }).waitFor();
  await p.setViewportSize({ width: 1180, height: 1230 }); await shot("menu", [[p.locator(".publication p")], [p.locator(".tuile.principale")], [p.locator(".groupe").nth(1)], [btn("Se déconnecter")]]); await p.setViewportSize({ width: 1180, height: 1000 });
  await aller("spectacles"); await shot("liste", [[lien("Ajouter un spectacle")], [lien("Modifier « Divine Lemon »")], [btn("Supprimer « Divine Lemon »")]], [0, 760]);
  // Modifier : l'heure de Rose Royal
  await aller("spectacles/rose-royal"); await vers(bloc("2. Date et lieu")); await lab("Heure").fill("21h");
  await shot("modifier", [[lab("Heure")], [btn("Enregistrer")]], [150, 850]);
  await btn("Enregistrer").click(); await dire("Rose Royal"); await shot("enregistre", [[p.locator("#message")], [lien("Voir l'aperçu").first()], [btn("Mettre en ligne")]], [0, 470]);
  await btn("Mettre en ligne").click(); await shot("question", [[btn("Oui, mettre en ligne")]], [300, 400, 200, 780]);
  await oui("Oui, mettre en ligne"); await dire("C'est en ligne"); await shot("en-ligne", [[p.locator(".publication p")], [p.locator("#message")]], [0, 330]);
  // Ajouter
  await aller("spectacles/nouveau"); await lab("Titre du spectacle").fill("Comment faire justice ?"); await lab("Genre").fill("Rencontre et discussion"); await vers(bloc("1. L'essentiel"));
  await shot("ajout-1", [[lab("Titre du spectacle")], [lab("Genre")], [p.locator(".choix").first()]], [170, 590]);
  await p.locator("input[type=date]").first().fill("2027-06-12"); await lab("Tarif plein").fill("20"); await lab("Tarif réduit").fill("17"); await lab("Durée").fill("1h30");
  await vers(bloc("2. Date et lieu")); await shot("ajout-2", [[p.locator("input[type=date]").first()], [lab("Heure")], [lab("Tarif plein")], [lab("Tarif réduit")]], [170, 640]);
  await p.locator("input[type=file]").first().setInputFiles(IMG + "affiche-justice.jpg"); await p.locator(".depot img").first().waitFor(); await vers(bloc("4. Affiche et photo")); await shot("ajout-3", [[btn("Changer l'image").first()]], [170, 440]);
  await lab("Phrase d'accroche").fill("Écrivez ici une phrase courte qui donne envie."); await lab("Le texte").fill("Écrivez ici le résumé du spectacle, en une centaine de mots.\n\nLaissez une ligne vide pour commencer un nouveau paragraphe."); await vers(bloc("5. Présentation")); await shot("ajout-4", [[lab("Phrase d'accroche")], [lab("Le texte")]], [170, 640]);
  await lab("Lien de la vidéo").fill("https://www.youtube.com/watch?v=RhcZb2Bvr2s"); await btn("Ajouter une critique").click(); await p.getByLabel("Ce que dit la critique").fill("Écrivez ici la phrase du journal"); await p.getByLabel("Nom du journal").fill("Nom du journal");
  await p.evaluate(() => document.querySelector(".apercu-video img").style.display = "none"); await vers(bloc("6. Bande-annonce")); await shot("ajout-5", [[lab("Lien de la vidéo")], [p.locator(".critique")]], [170, 640]);
  await vers(bloc("8. En cas d'imprévu"), 180); await shot("statut", [[p.locator(".choix").last()]], [(await bloc("8. En cas d'imprévu").boundingBox()).y - 10, 420]);
  await btn("Enregistrer").click(); await dire("Comment faire justice ?"); await p.goto(s.url + "/apercu/spectacle-comment-faire-justice.html"); await p.waitForTimeout(700); await shot("apercu", [[p.locator(".ruban-apercu"), 0]], [0, 720]);
  await aller("menu"); await btn("Tout annuler").click(); await oui("Oui, tout annuler"); await dire("annulées");
  await aller("message"); await p.getByText("Oui, afficher le message").click(); await lab("Le message").fill("Le spectacle du 30 janvier commencera à 21h."); await shot("message", [[p.locator(".choix label").first()], [lab("Le message")], [btn("Enregistrer")]], [110, 700]);
  await btn("Enregistrer").click(); await dire("Enregistré"); await p.goto(s.url + "/apercu/index.html"); await p.waitForTimeout(3000); await p.addStyleTag({ content: ".ruban-apercu{display:none}" }); await shot("message-site", [[p.locator(".annonce"), 0]], [0, 420]);
  await aller("menu"); await btn("Tout annuler").click(); await oui("Oui, tout annuler"); await dire("annulées");
  await aller("coordonnees"); await vers(bloc("Les réservations")); await shot("coordonnees", [[lab("Téléphone").nth(1)], [lab("Page HelloAsso")]], [170, 690]);
  await aller("acces"); await shot("listes", [[p.locator(".ordre").nth(1)], [lien("Modifier « Lieu »")], [lien("Ajouter une information")]], [110, 700]);
  await aller("fonds"); await shot("fonds", [[btn("Choisir une image")], [btn("Changer l'image")], [btn("Retirer l'image").last()]], [110, 850]);
  await aller("saison"); await lab("Nom de la saison").fill("2027-2028"); await p.getByText("Repartir d'une liste vide").click(); await shot("saison", [[lab("Nom de la saison")], [p.locator(".choix label").nth(1)], [btn("Enregistrer")]], [110, 740]);
  await p.getByRole("link", { name: "Annuler" }).click(); await oui("Oui, quitter"); await p.getByRole("heading", { name: /Que souhaitez/ }).waitFor();
  await aller("versions"); await p.locator(".element").first().waitFor(); await shot("versions", [[btn(/^Reprendre/).first()], [btn(/livré/)]], [110, 440]);
  // Fréquentation : chiffres d'exemple
  const st = s.magasins.get("ees-visites") || globalThis.__EES_MAGASIN__("ees-visites");
  for (let i = 0; i < 30; i++) { const j = new Intl.DateTimeFormat("fr-CA", { timeZone: "Europe/Paris" }).format(new Date(Date.now() - i * 864e5)); const k = 6 + (i * 7) % 11 + (i % 7 === 2 ? 14 : 0); for (let v = 0; v < k; v++) { await st.set(`v/${j}/${v}/index`, "1"); if (v % 2) await st.set(`v/${j}/${v}/saison`, "1"); if (v % 3 === 0) await st.set(`v/${j}/${v}/spectacle-et-si-c-etait-elle`, "1"); if (v % 6 === 0) await st.set(`r/${j}/${v}/index`, "1"); } }
  await aller("frequentation"); await p.locator(".chiffre").first().waitFor(); await shot("frequentation", [[p.locator(".chiffre").nth(1)], [p.locator(".chiffre").nth(2)], [p.locator(".barres")]], [110, 700]);
  console.log("captures faites"); await b.close(); s.fermer(); process.exit();
})().catch((e) => { console.error(e.message.slice(0, 600)); process.exit(1); });
