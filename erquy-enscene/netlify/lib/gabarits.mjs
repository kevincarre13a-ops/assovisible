// Fabrique les pages du site à partir du contenu. Tout texte saisi passe par esc() : rien n'est interprété comme du code.
import { aujourdhui, courte, longue, periode } from "./dates.mjs";

export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const img = (v) => (!v ? "" : v.startsWith("img/") ? "/" + v : "/api/fichiers/" + v);
const cssUrl = (v) => `background-image:url('${img(v)}')`;
const paras = (t) => String(t || "").split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean).map((p) => `<p>${esc(p).replace(/\n/g, "<br>")}</p>`).join("\n");
const lignes = (t) => esc(t).replace(/\n/g, "<br>");
function tel(n) {
  let d = String(n || "").replace(/[^\d+]/g, "");
  if (/^0\d{9}$/.test(d)) d = "+33" + d.slice(1);
  return `<a href="tel:${d}">${esc(n)}</a>`;
}
const mail = (m) => `<a href="mailto:${esc(m)}">${esc(m)}</a>`;
const ext = (url, texte, classe = "") => `<a${classe ? ` class="${classe}"` : ""} href="${esc(url)}" target="_blank" rel="noopener">${texte}</a>`;
const STATUT = { complet: "Complet", reporte: "Reporté", annule: "Annulé" };

/** Prépare la saison : ordre des dates, spectacles passés, prochain spectacle (calculé au jour J, heure de Paris). */
export function preparer(contenu, jour = aujourdhui()) {
  const S = [...contenu.spectacles].sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0)).map((s) => ({
    ...s, passe: (s.dateFin || s.date) < jour, page: s.type === "spectacle" ? `spectacle-${s.id}.html` : ""
  }));
  const pages = S.filter((s) => s.page);
  const prochain = pages.find((s) => !s.passe && s.statut !== "annule" && s.statut !== "reporte") || null;
  if (prochain) prochain.prochain = true;
  return { ...contenu, S, pages, prochain };
}

export function rendre(contenu, page, { apercu = false, jour } = {}) {
  const c = preparer(contenu, jour);
  const co = c.coordonnees;

  const resa = () => `<div class="resa"><p><strong>Réservations :</strong> Office de tourisme d'Erquy, ${tel(co.resaTelephone)}<br>${esc(co.resaAdresse)}${co.resaEmail ? `${co.resaAdresse ? " · " : ""}${mail(co.resaEmail)}` : ""}</p>
<p style="margin:0"><strong>Internet :</strong> ${ext(co.helloasso, "Réserver sur HelloAsso", "btn btn-or btn-resa")}</p></div>`;

  const prix = (s) => (s.tarifReduit ? `Plein ${esc(s.tarifPlein)} · Réduit ${esc(s.tarifReduit)}` : esc(s.tarifPlein));

  const NAV = [["index.html", "Accueil"], ...(c.prochain ? [[c.prochain.page, "Prochain spectacle"]] : []),
    ["saison.html", `Saison ${esc(c.saison.nom)}`], ["qui-sommes-nous.html", "Qui sommes-nous"], ["en-pratique.html", "En pratique"], ["contact.html", "Contact"]];

  const haut = (titre, desc, actif, image = "img/logo-hd.jpg") => `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(titre)} | Erquy en Scène</title>
<meta name="description" content="${esc(String(desc).slice(0, 300))}">
<meta property="og:title" content="${esc(titre)} | Erquy en Scène">
<meta property="og:description" content="${esc(String(desc).slice(0, 300))}">
<meta property="og:image" content="${img(image)}">
<link rel="icon" href="/img/logo-hd.jpg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&family=Playfair+Display:ital,wght@0,600;0,700;1,500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/css/style.css?v=8">
</head>
<body data-page="${esc(page)}"${apercu ? ' data-apercu="1"' : ""}>
<a class="skip" href="#contenu">Aller au contenu</a>
<header class="site-header">
<div class="wrap">
  <a class="logo" href="index.html" aria-label="Erquy en Scène — accueil"><img src="/img/logo-hd.jpg" alt="Erquy en Scène" width="720" height="343"></a>
  <nav aria-label="Navigation principale"><ul class="menu" id="menu">${NAV.map(([f, l]) => `<li><a href="${f}"${f === actif ? ' aria-current="page"' : ""}>${l}</a></li>`).join("")}</ul></nav>
  <div class="header-droite">
    ${ext(co.helloasso, "Réserver", "btn btn-or btn-resa")}
    <button class="burger" aria-expanded="false" aria-controls="menu" aria-label="Ouvrir le menu"><span></span></button>
  </div>
</div>
</header>
<main id="contenu">
${apercu ? '<div class="ruban-apercu"><strong>Aperçu privé</strong> : vos modifications ne sont pas encore en ligne. Les visiteurs ne voient pas cette page.</div>\n' : ""}`;

  const reseaux = [co.facebook && ext(co.facebook, "Facebook"), co.instagram && ext(co.instagram, "Instagram")].filter(Boolean);
  const logos = c.partenaires.map((p) => { const i = `<img src="${img(p.logo)}" alt="${esc(p.nom)}" loading="lazy">`; return p.lien ? ext(p.lien, i) : i; }).join("\n ");
  const bas = () => `</main>
<footer class="site-footer">
<div class="wrap">
 <div class="pied-grille">
  <div>
   <h4>Erquy en Scène</h4>
   <p>Association loi 1901 — ${esc(co.adresse)}</p>
   <p>${co.telephone ? `Tél. ${tel(co.telephone)} · ` : ""}${mail(co.email)}</p>
   ${c.pratique.verre ? `<p>${lignes(c.pratique.verre)}</p>` : ""}
  </div>
  <div>
   <h4>Les spectacles</h4>
   <ul>${c.pages.map((s) => `<li><a href="${s.page}">${esc(s.titre)}</a></li>`).join("") || `<li><a href="saison.html">Saison ${esc(c.saison.nom)}</a></li>`}</ul>
  </div>
  <div>
   <h4>Réserver &amp; liens</h4>
   <ul>
    <li>Office de tourisme d'Erquy : ${tel(co.resaTelephone)}</li>
    <li>${ext(co.helloasso, "HelloAsso — billetterie", "btn-resa")}</li>
    <li>${ext("https://cridelormeau.com/", "Le Cri de l'Ormeau — agenda")}</li>
    <li>${ext("https://www.ville-erquy.com/", "Mairie d'Erquy")}</li>
    <li>${ext("https://pass.culture.fr/", "Pass Culture")}</li>
    <li><a href="en-pratique.html">En pratique</a> · <a href="contact.html">Contact</a> · <a href="mentions-legales.html">Mentions légales</a></li>
   </ul>
  </div>
  <div>
   ${logos ? `<h4>Ils nous soutiennent</h4>\n   <div class="logos-partenaires">\n ${logos}\n</div>` : ""}
   ${reseaux.length ? `<p style="margin-top:8px">Suivez-nous : ${reseaux.join(" · ")}</p>` : ""}
  </div>
 </div>
 <div class="pied-bas"><span>© ${(jour || aujourdhui()).slice(0, 4)} Erquy en Scène — association loi 1901</span><a class="lien-admin" href="/admin/" rel="nofollow">🔒 Espace administrateur</a></div>
</div>
</footer>
<script src="/js/main.js?v=8"></script>
</body>
</html>
`;

  const frise = () => c.S.length ? `<ol class="frise" style="--n:${c.S.length}" aria-label="Frise de la saison ${esc(c.saison.nom)}">${c.S.map((s) => `<li class="${s.passe ? "passe" : s.prochain ? "prochain" : ""}"><a href="${s.page || "saison.html#affiches"}"><time datetime="${s.date}">${courte(s.date, s.dateFin)}</time><strong>${esc(s.titre)}</strong>${STATUT[s.statut] ? `<em class="statut">${STATUT[s.statut]}</em>` : ""}</a></li>`).join("")}</ol>` : "";
  const affiches = (cls) => c.S.length ? `<div class="affiches ${cls}" style="--n:${Math.min(Math.max(c.S.length, 5), 12)}">${c.S.map((s) => {
    const alt = `Affiche : ${s.titre}, ${periode(s)}`;
    const i = `<img src="${img(s.affiche)}" alt="${esc(alt)}" loading="lazy" width="617" height="861">${STATUT[s.statut] ? `<span class="bandeau-statut">${STATUT[s.statut]}</span>` : ""}`;
    return s.page ? `<a href="${s.page}">${i}</a>` : `<button data-zoom="${img(s.affiche)}" data-alt="${esc(alt)}">${i}</button>`;
  }).join("")}</div>` : `<p>Le programme de la saison ${esc(c.saison.nom)} sera bientôt annoncé.</p>`;
  const LIGHTBOX = '<dialog id="lightbox" aria-label="Visionneuse"><button class="fermer" aria-label="Fermer">×</button><div class="lb"><img alt=""><p></p></div></dialog>\n';
  const annonce = c.annonce.actif && c.annonce.texte ? `<div class="annonce" role="status"><div class="wrap">${lignes(c.annonce.texte)}</div></div>\n` : "";

  /* ---------- Accueil ---------- */
  function accueil() {
    const p = c.prochain;
    const rideau = '<div class="rideau g" aria-hidden="true"></div><div class="rideau d" aria-hidden="true"></div>';
    const fond = c.fonds.accueil || (p && p.affiche) || c.fonds.saison;
    const debut = haut(`Théâtre à Erquy — Saison ${c.saison.nom}`, p
      ? `Erquy en Scène programme le théâtre de l'Ancre des Mots à Erquy. Prochain spectacle : « ${p.titre} », ${longue(p.date).toLowerCase()}.`
      : "Erquy en Scène programme le théâtre de l'Ancre des Mots à Erquy, d'octobre à mai.", "index.html", p ? p.affiche : undefined);
    const hero = p ? `<div class="wrap hero-grille">
    <a class="affiche" href="${p.page}"><img src="${img(p.affiche)}" alt="Affiche de ${esc(p.titre)}" width="617" height="861"></a>
    <div>
      <span class="kicker">Prochain spectacle</span>${STATUT[p.statut] ? ` <span class="pastille">${STATUT[p.statut]}</span>` : ""}
      <h1>${esc(p.titre)}</h1>
      <p class="sous">${[p.genre, p.accroche].filter(Boolean).map(esc).join(" — ")}</p>
      <ul class="ligne-infos"><li><strong>${esc(periode(p))}</strong>${p.heure ? ` à ${esc(p.heure)}` : ""}</li>${p.lieu ? `<li>${esc(p.lieu)}</li>` : ""}${p.tarifPlein ? `<li>${prix(p)}</li>` : ""}${p.duree ? `<li>Durée ${esc(p.duree)}</li>` : ""}</ul>
      <p class="resa-ligne"><span><strong>Réservations :</strong> Office de tourisme d'Erquy, ${tel(co.resaTelephone)}${co.resaAdresse ? ` · ${esc(co.resaAdresse)}` : ""}${co.resaEmail ? ` · ${mail(co.resaEmail)}` : ""}</span></p>
      <div class="boutons">${ext(co.helloasso, "Réserver sur HelloAsso", "btn btn-or btn-resa")}<a class="btn btn-ligne" href="${p.page}">Tout sur le spectacle</a></div>
    </div>
  </div>` : `<div class="wrap hero-vide">
      <span class="kicker">Saison ${esc(c.saison.nom)}</span>
      <h1>${c.S.length ? "Merci pour cette belle saison !" : "La saison arrive bientôt"}</h1>
      <p class="sous">Le prochain programme sera annoncé ici.</p>
  </div>`;
    return debut + annonce + `<section class="hero${c.fonds.accueil ? " net" : ""}">
  <div class="fond" style="${esc(cssUrl(fond))}"></div>
  ${rideau}
  ${hero}
</section>

<section class="grenat" id="saison">
 <div class="wrap">
  <h2>Saison ${esc(c.saison.nom)}${c.S.length ? " : les dates à retenir" : ""}</h2>
  ${affiches("dix")}
  <div style="margin-top:14px">${frise()}</div>
 </div>
</section>
${LIGHTBOX}` + bas();
  }

  /* ---------- Fiche spectacle ---------- */
  function fiche(s) {
    const i = c.pages.indexOf(s), prec = c.pages[i - 1], suiv = c.pages[i + 1];
    const badge = s.passe ? '<span class="pastille passe">Déjà joué</span> ' : (STATUT[s.statut] ? `<span class="pastille">${STATUT[s.statut]}</span> ` : "") + (s.prochain ? '<span class="pastille">Prochain spectacle</span> ' : "");
    const infoResa = s.passe ? '<p class="meta" style="margin:0">Ce spectacle a déjà eu lieu. Merci aux spectateurs !</p>'
      : s.statut === "annule" ? '<p style="margin:0">Ce spectacle est <strong>annulé</strong>. Pour toute question sur votre réservation, contactez l\'office de tourisme : ' + tel(co.resaTelephone) + ".</p>"
      : s.statut === "reporte" ? '<p style="margin:0">Ce spectacle est <strong>reporté</strong>. La nouvelle date sera annoncée ici. Renseignements : ' + tel(co.resaTelephone) + ".</p>"
      : s.statut === "complet" ? '<p style="margin:0">Ce spectacle est <strong>complet</strong>. Pour savoir si des places se libèrent, contactez l\'office de tourisme : ' + tel(co.resaTelephone) + ".</p>" : resa();
    const affiche = `<img src="${img(s.affiche)}" alt="Affiche de ${esc(s.titre)}" width="617" height="861">`;
    const visuel = s.photo || s.affiche;
    const pave = s.teaser ? `<div class="pave pave-teaser"><button class="photo-teaser" data-yt="${esc(s.teaser)}" aria-label="Lire le teaser de ${esc(s.titre)}"><img src="${img(visuel)}" alt="" loading="lazy"><span class="play"></span></button>
<p class="legende-teaser">▶ Cliquez sur la photo pour voir le teaser</p></div>` : s.photo ? `<div class="pave pave-teaser"><img src="${img(s.photo)}" alt="${esc(s.titre)}" loading="lazy"></div>` : "";
    const infos = [["Date", esc(periode(s))], ["Heure", esc(s.heure)], ["Lieu", esc(s.lieu)], ["Tarifs", prix(s)], ["Durée", esc(s.duree)]].filter(([, v]) => v);
    const distribution = s.distribution.split("\n").map((l) => l.trim()).filter(Boolean).map((l) => { const k = l.indexOf(":"); return k > 0 ? `<strong>${esc(l.slice(0, k).trim())}</strong> : ${esc(l.slice(k + 1).trim())}` : esc(l); }).join(" · ");
    return haut(`${s.titre} — ${longue(s.date)}`, `${s.titre}, ${s.genre.toLowerCase()}, ${longue(s.date).toLowerCase()}${s.heure ? ` à ${s.heure}` : ""}. ${s.accroche}`, s.prochain ? s.page : "saison.html", s.affiche) + `<section>
 <div class="wrap">
  <div class="fiche">
   <div class="affiche">${s.teaser ? `<button class="affiche-teaser" data-yt-modal="${esc(s.teaser)}" aria-label="Voir la bande-annonce de ${esc(s.titre)}">${affiche}<span class="play"></span></button><p class="legende-affiche">▶ Cliquez sur l'affiche pour voir la bande-annonce</p>` : affiche}</div>
   <div>
    ${badge}${s.genre ? `<span class="kicker" style="display:inline">${esc(s.genre)}</span>` : ""}
    <h1>${esc(s.titre)}</h1>
    ${s.accroche ? `<p class="chapo">${esc(s.accroche)}</p>` : ""}
    <div class="recit">${paras(s.texte)}</div>
    ${distribution ? `<p class="distribution">${distribution}</p>` : ""}
    ${s.critiques.length ? `<ul class="presse">${s.critiques.map((k) => `<li>« ${esc(k.texte)} »${k.source ? `<cite>${esc(k.source)}</cite>` : ""}</li>`).join("")}</ul>` : ""}
   </div>
  </div>
  <div class="paves">
   <div class="pave"><h2>Horaires et tarifs</h2><dl>
 ${infos.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("\n ")}
</dl></div>
   <div class="pave"><h2>Réservation</h2>${infoResa}</div>
   ${pave}
  </div>
  <nav class="nav-fiches" aria-label="Autres spectacles">${prec ? `<a href="${prec.page}">← ${esc(prec.titre)}</a>` : "<span></span>"}<a href="saison.html">Toute la saison</a>${suiv ? `<a href="${suiv.page}">${esc(suiv.titre)} →</a>` : "<span></span>"}</nav>
 </div>
</section>
<dialog id="bande-annonce" aria-label="Bande-annonce"><button class="fermer" aria-label="Fermer">×</button><div class="ba-cadre"></div></dialog>
` + bas();
  }

  const reduit = () => [c.pratique.tarifReduit, c.pratique.tarifReduitPlus].filter(Boolean);

  const PAGES = {
    index: accueil,
    saison: () => haut(`Saison ${c.saison.nom}`, `La saison ${c.saison.nom} d'Erquy en Scène en un coup d'œil : les dates à l'Ancre des Mots, le tarif réduit et le verre de l'amitié.`, "saison.html") + `<section class="saison-filigrane"${c.fonds.saison ? ` style="--filigrane:url('${img(c.fonds.saison)}')"` : ""}>
 <div class="wrap">
  <h1>La saison ${esc(c.saison.nom)} en un coup d'œil</h1>
  ${frise()}
 </div>
</section>
<section class="noir" id="affiches">
 <div class="wrap">
  ${affiches("cinq")}
 </div>
</section>
${reduit().length || c.pratique.verre ? `<section class="bleu">
 <div class="wrap deux">
  ${reduit().length ? `<div class="encadre-saison"><h2>Le tarif réduit, comment ça marche ?</h2>${reduit().map((t) => `<p>${lignes(t)}</p>`).join("")}<p style="margin:0"><a href="en-pratique.html#tarifs">Tous les tarifs</a></p></div>` : ""}
  ${c.pratique.verre ? `<div class="encadre-saison"><h2>Le verre de l'amitié</h2><p style="margin:0">${lignes(c.pratique.verre)}</p></div>` : ""}
 </div>
</section>` : ""}
${LIGHTBOX}` + bas(),

    "qui-sommes-nous": () => {
      const a = c.association, sa = c.salle;
      const valeurs = [[a.valeur1Titre, a.valeur1Texte], [a.valeur2Titre, a.valeur2Texte]].filter(([, t]) => t);
      return haut("Qui sommes-nous ?", a.texte, "qui-sommes-nous.html", a.photo || undefined) + `<section>
 <div class="wrap">
  <h1>${esc(a.titre)}</h1>
  <div class="deux large-gauche">
   <div>
    ${paras(a.texte)}
   </div>
   <div>
    ${a.photo ? `<img class="photo" src="${img(a.photo)}" alt="${esc(a.photoDescription)}">` : ""}
    ${valeurs.length ? `<h2 style="margin-top:14px">Ce qui nous anime</h2>${valeurs.map(([t, x]) => `<p>${t ? `<strong>${esc(t)}.</strong> ` : ""}${lignes(x)}</p>`).join("")}` : ""}
   </div>
  </div>
 </div>
</section>
${c.archives.length ? `
<section class="grenat">
 <div class="wrap">
  <h2>Quelques spectacles joués à l'Ancre des Mots ces dernières années</h2>
  <div class="galerie">${c.archives.map((x) => `<button data-zoom="${img(x.photo)}" data-alt="${esc(x.legende)}"><img src="${img(x.photo)}" alt="${esc(x.legende || "Affiches")}" loading="lazy">${x.legende ? `<span class="leg">${esc(x.legende)}</span>` : ""}</button>`).join("")}</div>
 </div>
</section>` : ""}

<section>
 <div class="wrap deux large-gauche">
  <div>
   <h2>L'Ancre des Mots</h2>
   ${paras(sa.texte)}
  </div>
  <div style="display:grid;gap:12px;align-content:start">
   ${sa.photo1 ? `<img class="photo" src="${img(sa.photo1)}" alt="Façade de l'Ancre des Mots" loading="lazy" style="aspect-ratio:3/2">` : ""}
   ${sa.photo2 ? `<img class="photo" src="${img(sa.photo2)}" alt="La salle de l'Ancre des Mots" loading="lazy" style="aspect-ratio:3/2">` : ""}
  </div>
 </div>
</section>
${a.benevolesPhoto || a.benevolesTexte ? `
<section class="bleu">
 <div class="wrap">
  <h2>Les bénévoles d'Erquy en Scène</h2>
  ${a.benevolesPhoto ? `<img class="photo photo-groupe" src="${img(a.benevolesPhoto)}" alt="Les bénévoles d'Erquy en Scène" loading="lazy">` : ""}
  ${paras(a.benevolesTexte)}
 </div>
</section>` : ""}
${LIGHTBOX}` + bas();
    },

    "en-pratique": () => {
      const p = c.pratique;
      const groupes = new Map();
      for (const s of c.S.filter((x) => x.page && x.tarifPlein)) { const k = s.tarifReduit ? `${s.tarifPlein} · réduit ${s.tarifReduit}` : s.tarifPlein; groupes.set(k, [...(groupes.get(k) || []), s.titre]); }
      const rangs = [...[...groupes].map(([k, t]) => [t.join(", "), k]), ...c.S.filter((x) => !x.page && x.tarifPlein).map((s) => [s.titre, s.tarifReduit ? `${s.tarifPlein} · réduit ${s.tarifReduit}` : s.tarifPlein])];
      return haut("En pratique : accès, tarifs, billetterie", `Accès à l'Ancre des Mots d'Erquy, parkings, accessibilité, tarifs de la saison ${c.saison.nom}, abonnement et réservations.`, "en-pratique.html") + `<section>
 <div class="wrap deux">
  <div>
   <h1>Accès et horaires</h1>
   <ul class="liste">
    ${p.infos.map((x) => `<li><strong>${esc(x.titre)} :</strong> ${lignes(x.texte)}</li>`).join("\n    ")}
   </ul>
  </div>
  <div>
   <iframe class="carte-osm" title="Carte : Ancre des Mots, Erquy" loading="lazy" src="https://www.openstreetmap.org/export/embed.html?bbox=-2.4720%2C48.6270%2C-2.4520%2C48.6380&amp;layer=mapnik"></iframe>
   <p class="meta" style="margin-top:6px">${ext("https://www.openstreetmap.org/search?query=Ancre%20des%20Mots%20Erquy", "Ouvrir la carte en grand")}</p>
  </div>
 </div>
</section>

<section class="grenat" id="tarifs">
 <div class="wrap deux">
  <div>
   <h2>Tarifs ${esc(c.saison.nom)}</h2>
   ${rangs.length ? `<div class="table-scroll"><table>
    ${rangs.map(([t, x]) => `<tr><td>${esc(t)}</td><td>${esc(x)}</td></tr>`).join("\n    ")}
   </table></div>` : "<p>Les tarifs de la saison seront bientôt annoncés.</p>"}
  </div>
  <div>
   ${reduit().length ? `<p><strong>Tarif réduit :</strong> ${reduit().map(lignes).join(" ")}</p>` : ""}
   ${p.abonnement ? `<p><strong>Abonnement :</strong> ${lignes(p.abonnement)}</p>` : ""}
   <p><strong>Réservations :</strong> office de tourisme d'Erquy (${[tel(co.resaTelephone), esc(co.resaAdresse), co.resaEmail && mail(co.resaEmail)].filter(Boolean).join(", ")}) ou en ligne sur ${ext(co.helloasso, "HelloAsso", "btn-resa")}. ${lignes(p.reservationPlus)}</p>
  </div>
 </div>
</section>

<section>
 <div class="wrap deux">
  ${p.verre ? `<p style="margin:0"><strong>Verre de l'amitié :</strong> ${lignes(p.verre)}</p>` : ""}
  <p style="margin:0"><strong>Séjourner à Erquy :</strong> hébergements et restaurants sur le site de l'${ext("https://www.capderquy-valandre.com/", "office de tourisme Cap d'Erquy – Val-André")}.</p>
 </div>
</section>
` + bas();
    },

    contact: () => haut("Contact", "Contacter Erquy en Scène : formulaire de contact et coordonnées.", "contact.html") + `<section>
 <div class="wrap deux">
  <div>
   <h1>Nous écrire</h1>
   <form name="contact" method="POST" action="/merci.html">
    <input type="hidden" name="form-name" value="contact">
    <p class="cache"><label>Ne pas remplir : <input name="bot-field" tabindex="-1" autocomplete="off"></label></p>
    <label for="nom">Nom *</label><input id="nom" name="nom" type="text" required autocomplete="name">
    <label for="email">Adresse e-mail *</label><input id="email" name="email" type="email" required autocomplete="email">
    <label for="sujet">Sujet *</label><input id="sujet" name="sujet" type="text" required>
    <label for="message">Message *</label><textarea id="message" name="message" required></textarea>
    <button class="btn btn-or" type="submit">Envoyer le message</button>
   </form>
  </div>
  <div>
   <h2>Coordonnées</h2>
   <ul class="liste">
    <li><strong>Adresse :</strong> ${esc(co.adresse)}</li>
    ${co.telephone ? `<li><strong>Téléphone :</strong> ${tel(co.telephone)}</li>` : ""}
    <li><strong>E-mail :</strong> ${mail(co.email)}</li>
   </ul>
   <div class="encart">${resa()}</div>
  </div>
 </div>
</section>
` + bas(),

    "mentions-legales": () => haut("Mentions légales", "Mentions légales du site d'Erquy en Scène.", "") + `<section><div class="wrap" style="max-width:820px">
 <h1>Mentions légales</h1>
 <h2>Éditeur</h2>
 <p>Erquy en Scène, association loi 1901. Siège : ${esc(co.adresse)}. Licence d'entrepreneur de spectacles : PLATESV-R-2022-006714. Contact : ${mail(co.email)}${co.telephone ? ` · ${tel(co.telephone)}` : ""}.</p>
 ${co.directeur ? `<p>Direction de la publication : ${esc(co.directeur)}.</p>` : ""}
 <h2>Hébergement</h2>
 <p>Netlify, Inc., 512 2nd Street, Suite 200, San Francisco, CA 94107, États-Unis (netlify.com).</p>
 <h2>Données personnelles</h2>
 <p>Les messages envoyés depuis la page Contact servent uniquement à vous répondre ; ils ne sont ni cédés ni utilisés à d'autres fins. La fréquentation du site est mesurée sans cookie et sans conserver votre adresse IP. Les bandes-annonces YouTube ne se chargent qu'au clic.</p>
 <h2>Crédits</h2>
 <p>Logo, affiches et photographies : Erquy en Scène et les compagnies concernées. Logos : leurs propriétaires respectifs. Cartographie : © contributeurs OpenStreetMap. Site réalisé par AssoVisible.</p>
</div></section>
` + bas(),

    introuvable: () => haut("Page introuvable", "Cette page n'existe pas.", "") + `<section><div class="wrap" style="padding:40px 0"><h1>Cette page a quitté la scène</h1><p>La page demandée n'existe pas ou n'existe plus.</p><p><a class="btn btn-or" href="/index.html">Retour à l'accueil</a> <a class="btn btn-ligne" href="/saison.html">Voir la saison</a></p></div></section>
` + bas()
  };

  if (PAGES[page]) return { statut: page === "introuvable" ? 404 : 200, html: PAGES[page]() };
  const s = c.pages.find((x) => x.page === page + ".html");
  return s ? { statut: 200, html: fiche(s) } : { statut: 404, html: PAGES.introuvable() };
}
