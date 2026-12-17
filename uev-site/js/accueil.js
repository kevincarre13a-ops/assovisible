/* Accueil : prochain événement, ouvrages à la une, actualités, chiffres clés */
(function () {
  "use strict";
  var U = window.UEV;
  Promise.all([U.charger("site"), U.charger("evenements"), U.charger("archives"), U.charger("auteurs"), U.charger("ouvrages"), U.charger("actualites"), U.charger("album")]).then(function (d) {
    var site = d[0], evts = d[1], arch = d[2], auteurs = d[3], ouvrages = d[4], actus = d[5].actualites;
    prochain(evts, arch);
    album(d[6]);
    une(ouvrages, auteurs);
    actualites(actus);
    chiffres(site, auteurs, arch);
    U.observer(); U.compteurs();
  }).catch(function (e) { console.error(e); });

  function debut(e) { return e.date ? new Date(e.date + "T" + (e.heure || "09:00").replace("h", ":") + ":00") : null; }

  function prochain(evts, arch) {
    var zone = document.getElementById("prochain");
    if (!zone) return;
    var maintenant = new Date();
    var futurs = evts.filter(function (e) { var d = debut(e); return d && d > maintenant; }).sort(function (a, b) { return debut(a) - debut(b); });
    var e = futurs[0];
    if (e) {
      var lieu = [e.lieu, e.ville].filter(Boolean).join(", ");
      var suite = futurs.slice(1, 3).map(function (x) {
        return "<li><b>" + U.dateLongue(x.date) + (x.heure ? ", " + U.esc(x.heure) : "") + "</b> · " + U.esc(x.titre) + "</li>";
      }).join("");
      zone.innerHTML =
        '<div class="next-body"><p class="next-label"><i></i>Prochain rendez-vous</p><h2>' + U.esc(e.titre) + "</h2>" +
        '<div class="next-meta"><span>' + U.icone("cal") + U.dateLongue(e.date) + (e.heure ? " à " + U.esc(e.heure) : "") + "</span><span>" + U.icone("pin") + U.esc(lieu) + "</span></div>" +
        '<div class="countdown" role="timer" aria-live="off"><div><b data-u="j">0</b><small>jours</small></div><div><b data-u="h">0</b><small>heures</small></div><div><b data-u="m">0</b><small>minutes</small></div><div><b data-u="s">0</b><small>secondes</small></div></div>' +
        '<a class="btn ambre" href="agenda.html#' + U.esc(e.id) + '">Voir le détail ' + U.icone("fleche") + "</a>" +
        (suite ? '<ul class="suite" aria-label="Rendez-vous suivants">' + suite + "</ul>" : "") + "</div>" +
        '<div class="next-visual"' + (e.affiche ? ' style="--foto:url(/' + U.esc(e.affiche) + ')"' : "") + ">" + (e.afficheCredit ? '<p class="credit">' + U.esc(e.afficheCredit) + "</p>" : "") + "</div>";
      var cible = debut(e), nb = {};
      zone.querySelectorAll("[data-u]").forEach(function (n) { nb[n.dataset.u] = n; });
      var tic = function () {
        var s = Math.max(0, Math.floor((cible - new Date()) / 1000));
        nb.j.textContent = Math.floor(s / 86400); nb.h.textContent = String(Math.floor(s % 86400 / 3600)).padStart(2, "0");
        nb.m.textContent = String(Math.floor(s % 3600 / 60)).padStart(2, "0"); nb.s.textContent = String(s % 60).padStart(2, "0");
      };
      tic(); setInterval(tic, 1000);
      return;
    }
    /* Aucun événement daté à venir : on le dit honnêtement et on rappelle le dernier rendez-vous */
    var dernier = null;
    arch.forEach(function (y) { y.items.forEach(function (i) { if (i.date && (!dernier || i.date > dernier.date)) dernier = i; }); });
    var depuis = dernier ? Math.max(0, Math.floor((new Date() - new Date(dernier.date + "T12:00:00")) / 86400000)) : null;
    zone.innerHTML =
      '<div class="next-body"><p class="next-label"><i></i>Prochain rendez-vous</p><h2>Prochaines dates bientôt annoncées</h2>' +
      '<p style="max-width:48ch">L\'agenda se remplit au fil des saisons : ateliers d\'écriture, salons, dédicaces. Dès qu\'une date est publiée, le compte à rebours démarre ici.</p>' +
      (dernier ? '<div class="countdown" aria-label="Depuis le dernier rendez-vous"><div style="grid-column:1/-1"><b>' + depuis + '</b><small>jours depuis « ' + U.esc(dernier.titre.split(" — ")[0]) + " »</small></div></div>" : "") +
      '<div class="hero-actions"><a class="btn ambre" href="agenda.html">Voir l\'agenda ' + U.icone("fleche") + '</a><a class="btn fantome" href="' + U.esc(dernier ? dernier.lien : "archives.html") + '">Revoir le dernier rendez-vous</a></div></div>' +
      '<div class="next-visual" style="--foto:url(/img/ballon-stand.webp)"><p class="credit">Stand de l\'UEV à la Fête du Ballon — blog officiel de l\'UEV</p></div>';
  }

  function une(ouvrages, auteurs) {
    var piste = document.getElementById("une");
    if (!piste) return;
    piste.innerHTML = ouvrages.map(function (o) {
      return '<a class="book" href="ouvrage.html?id=' + U.esc(o.id) + '">' + U.couvertureHtml(o) + "<h3>" + U.esc(o.titre) + "</h3><p>" + U.esc(U.auteurNom(o, auteurs)) + "</p></a>";
    }).join("");
    var pas = function (s) { piste.scrollBy({ left: s * 270, behavior: "smooth" }); };
    document.getElementById("une-prec").addEventListener("click", function () { pas(-1); });
    document.getElementById("une-suiv").addEventListener("click", function () { pas(1); });
  }

  function actualites(actus) {
    var z = document.getElementById("actus");
    if (!z) return;
    z.innerHTML = actus.slice().sort(function (a, b) { return b.date.localeCompare(a.date); }).slice(0, 3).map(function (a) {
      return '<article class="news reveal"><span class="badge ambre">' + U.esc(a.categorie) + "</span><time datetime=\"" + a.date + '">' + U.dateLongue(a.date) + "</time><h3>" + U.esc(a.titre) + "</h3><p>" + U.esc(a.texte) + '</p><a href="' + U.esc(a.lien) + '" rel="noopener">Lire l\'article</a><span class="src">Source : ' + U.esc(a.source) + "</span></article>";
    }).join("");
  }

  function chiffres(site, auteurs, arch) {
    var z = document.getElementById("chiffres");
    if (!z) return;
    var nbEvts = 0;
    arch.forEach(function (y) { y.items.forEach(function (i) { if (i.type === "evenement") nbEvts++; }); });
    var annees = new Date().getFullYear() - site.depuis;
    var cases = [
      [annees, "", "années d'existence", "fondée en " + site.depuis],
      [auteurs.length, "", "auteurs au trombinoscope", "la liste s'enrichit"],
      [site.chiffres.vosgiotheque, "+", "auteurs à la Vosgiothèque", "selon le blog de l'UEV"],
      [nbEvts, "", "rendez-vous archivés", "depuis 2020 sur ce site"]
    ];
    z.innerHTML = cases.map(function (c) {
      return '<div class="stat reveal"><b data-count="' + c[0] + '" data-suffix="' + c[1] + '">0</b><span>' + c[2] + "</span><small>" + c[3] + "</small></div>";
    }).join("");
  }

  function album(photos) {
    var z = document.getElementById("album");
    if (!z || !photos) return;
    z.innerHTML = photos.map(function (p, i) {
      var r = [-2.2, 1.6, -1.1, 2.4, -1.8, 1.2][i % 6], sc = [-3, 2, 4, -2, 3, -4][i % 6];
      return '<figure class="tirage ' + U.esc(p.format || "") + '" style="--r:' + r + "deg;--s:" + sc + 'deg"><img src="' + U.esc(p.image) + '" alt="' + U.esc(p.alt) + '" loading="lazy" width="' + p.largeur + '" height="' + p.hauteur + '"><figcaption>' + U.esc(p.legende) + "</figcaption></figure>";
    }).join("");
  }

  /* Paysage du héros : légère parallaxe au pointeur et au défilement */
  (function () {
    var h = document.querySelector(".hero.aube");
    if (!h || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var mx = 0, my = 0, sy = 0, cx = 0, cy = 0, en = false;
    function pas() {
      cx += (mx - cx) * .07; cy += (my - cy) * .07;
      h.style.setProperty("--mx", cx.toFixed(4)); h.style.setProperty("--my", cy.toFixed(4)); h.style.setProperty("--sy", sy.toFixed(4));
      if (Math.abs(mx - cx) > .001 || Math.abs(my - cy) > .001) requestAnimationFrame(pas); else en = false;
    }
    function lancer() { if (!en) { en = true; requestAnimationFrame(pas); } }
    h.addEventListener("pointermove", function (e) {
      if (e.pointerType === "touch") return;
      var r = h.getBoundingClientRect();
      mx = (e.clientX - r.left) / r.width - .5; my = (e.clientY - r.top) / r.height - .5; lancer();
    });
    h.addEventListener("pointerleave", function () { mx = 0; my = 0; lancer(); });
    window.addEventListener("scroll", function () {
      var y = window.scrollY, H = h.offsetHeight;
      if (y > H) return;
      sy = y / H; lancer();
    }, { passive: true });
  })();
})();
