// Espace administrateur d'Erquy en Scène.
// Une seule chose à l'écran à la fois, de grands boutons, un message clair après chaque action.
// Chaque « Enregistrer » reste en brouillon ; « Mettre en ligne » publie tout en une seule fois.
(function () {
  "use strict";

  var $ = function (id) { return document.getElementById(id); };
  var app = $("app"), zoneMessage = $("message"), entete = $("entete"), publication = $("publication"), boite = $("boite");
  var AGENCE = "https://www.assovisible.fr/contact";

  var etat = { contenu: null, empreintes: {}, enAttente: [], sale: false, route: "", surligne: "" };

  /* ================= Outils ================= */
  function h(tag, attrs, enfants) {
    var e = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      var v = attrs[k];
      if (v === undefined || v === null || v === false) return;
      if (k === "texte") e.textContent = typo(v);
      else if (k === "classe") e.className = v;
      else if (k === "html") e.innerHTML = v; // icônes internes uniquement, jamais un texte saisi
      else if (k.slice(0, 2) === "on") e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? "" : v);
    });
    [].concat(enfants === undefined ? [] : enfants).forEach(function (c) {
      if (c === null || c === undefined || c === false) return;
      e.appendChild(typeof c === "string" ? document.createTextNode(typo(c)) : c);
    });
    return e;
  }
  var CHEMINS = {
    rideau: "M3 4h18M5 4v13c2 0 4-2 4-6V4M19 4v13c-2 0-4-2-4-6V4M3 21h18",
    annonce: "M4 10v4h4l8 5V5l-8 5H4zM19 9a4 4 0 0 1 0 6",
    calendrier: "M4 6h16v14H4zM4 10h16M8 3v5M16 3v5",
    billet: "M3 8a2 2 0 0 0 0 0v3a2 2 0 0 1 0 3v3h18v-3a2 2 0 0 1 0-3V8H3zM14 8v9",
    lieu: "M12 21s7-6.5 7-11a7 7 0 1 0-14 0c0 4.500 7 11 7 11zM12 12.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z",
    contact: "M5 4h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z",
    equipe: "M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM2.500 20c0-4 3-6 6.500-6s6.500 2 6.500 6M16 11a3 3 0 0 0 0-6M17.500 14c2.500.6 4 2.600 4 6",
    salle: "M4 21V9l8-5 8 5v12M4 21h16M9 21v-6h6v6",
    affiches: "M4 4h9v12H4zM16 7l4 1-2.500 12L9 18.500",
    fond: "M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6M16 9.500h.01",
    partenaire: "M12 20s-8-4.700-8-10.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 8 2.500C20 15.300 12 20 12 20z",
    stats: "M4 20V10M10 20V4M16 20v-7M21 20H3",
    retourarriere: "M4 5v5h5M4.500 10A8 8 0 1 1 4 14M12 8v5l3 2",
    gauche: "M15 5l-7 7 7 7", haut: "M6 15l6-6 6 6", bas: "M6 9l6 6 6-6",
    plus: "M12 5v14M5 12h14", ok: "M5 12.500l4.500 4.500L19 7", envoi: "M12 19V6M6 11l6-6 6 6M5 21h14", photo: "M4 7h4l2-3h4l2 3h4v13H4zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"
  };
  function icone(nom) {
    var s = h("span", { "aria-hidden": "true", html: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="' + CHEMINS[nom] + '"/></svg>' });
    return s.firstChild;
  }
  // Typographie française : jamais de guillemet ou de point d'interrogation seul en début de ligne.
  function typo(t) { return String(t).replace(/« /g, "«\u00a0").replace(/ ([»?!:;€])/g, "\u00a0$1"); }
  function vider(n) { while (n.firstChild) n.removeChild(n.firstChild); }
  function copie(v) { return JSON.parse(JSON.stringify(v)); }
  function urlImage(v) { return !v ? "" : v.indexOf("img/") === 0 ? "/" + v : "/api/fichiers/" + v; }
  var JOURS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
  var MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  function dateLongue(iso) {
    var p = iso.split("-"), d = new Date(+p[0], +p[1] - 1, +p[2]);
    return JOURS[d.getDay()] + " " + (d.getDate() === 1 ? "1er" : d.getDate()) + " " + MOIS[d.getMonth()] + " " + d.getFullYear();
  }
  function aujourdhui() {
    return new Intl.DateTimeFormat("fr-CA", { timeZone: "Europe/Paris", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
  }
  function slug(t, pris) {
    var base = String(t).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/œ/g, "oe").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60).replace(/-+$/, "");
    if (base.length < 2) base = "element";
    var id = base, n = 2;
    while (pris.indexOf(id) !== -1) id = base + "-" + n++;
    return id;
  }
  function idYoutube(v) {
    v = String(v || "").trim();
    if (/^[A-Za-z0-9_-]{11}$/.test(v)) return v;
    var m = v.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|shorts\/|live\/|v\/))([A-Za-z0-9_-]{11})(?![A-Za-z0-9_-])/);
    return m ? m[1] : null;
  }

  /* ================= Messages et questions ================= */
  function message(type, texte, liens) {
    vider(zoneMessage);
    zoneMessage.className = "message " + type;
    zoneMessage.appendChild(h("span", { texte: texte }));
    [].concat(liens || []).forEach(function (l) {
      zoneMessage.appendChild(l.onclick ? h("button", { type: "button", classe: "lien", onclick: l.onclick, texte: l.texte })
        : h("a", { href: l.href, target: "_blank", rel: "noopener", texte: l.texte }));
    });
    zoneMessage.hidden = false;
    window.scrollTo({ top: 0 });
  }
  function effacerMessage() { zoneMessage.hidden = true; }

  // Fenêtre de question : résout true (oui) ou false (non, Échap)
  function demander(o) {
    return new Promise(function (resolve) {
      vider(boite);
      var rep = false;
      var non = h("button", { type: "button", classe: "b b-clair", texte: o.non || "Non, annuler", onclick: function () { boite.close(); } });
      var oui = h("button", { type: "button", classe: "b " + (o.danger ? "b-danger" : "b-vert"), texte: o.oui, onclick: function () { rep = true; boite.close(); } });
      boite.appendChild(h("div", { classe: "in" }, [
        h("h2", { id: "boite-titre", texte: o.titre }),
        [].concat(o.texte).map(function (t) { return h("p", { texte: t }); }).reduce(function (f, p) { f.appendChild(p); return f; }, document.createDocumentFragment()),
        h("div", { classe: "btns" }, [non, oui])
      ]));
      boite.addEventListener("close", function fin() { boite.removeEventListener("close", fin); resolve(rep); });
      boite.showModal();
      (o.danger ? non : oui).focus();
    });
  }

  /* ================= Échanges avec le serveur ================= */
  function Expire() { this.expire = true; this.message = "Votre connexion a expiré."; }

  function appel(methode, url, corps, entetes) {
    var o = { method: methode, credentials: "same-origin", cache: "no-store", headers: Object.assign({ "x-ees": "1" }, entetes || {}) };
    if (corps instanceof Blob) o.body = corps;
    else if (corps !== undefined) { o.body = JSON.stringify(corps); o.headers["content-type"] = "application/json"; }
    return fetch(url, o).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (rep) {
        if (r.ok) return rep;
        if (r.status === 401 && url !== "/api/connexion") throw new Expire();
        var e = new Error(rep.erreur || (r.status === 429 ? "Trop d'essais en peu de temps. Patientez une minute, puis réessayez." : "Une erreur est survenue. Réessayez dans un instant."));
        e.conflit = rep.conflit;
        throw e;
      });
    }, function () { throw new Error("Le site ne répond pas. Vérifiez votre connexion internet, puis réessayez."); });
  }

  function charger() {
    return appel("GET", "/api/contenu").then(function (r) {
      etat.contenu = r.sections; etat.empreintes = r.empreintes; etat.enAttente = r.enAttente;
      majPublication();
    });
  }
  function enregistrer(section, valeur) {
    return appel("PUT", "/api/contenu/" + section, { valeur: valeur, base: etat.empreintes[section] }).then(function (r) {
      etat.contenu[section] = r.valeur; etat.empreintes[section] = r.empreinte;
      etat.enAttente = etat.enAttente.filter(function (s) { return s !== section; });
      if (r.enAttente) etat.enAttente.push(section);
      majPublication();
      return r.enAttente;
    });
  }
  function erreur(e) {
    if (e.expire) {
      // On ne perd pas la saisie : la connexion se refait dans un autre onglet.
      message("erreur", "Votre connexion a expiré. Votre saisie est toujours là : reconnectez-vous dans le nouvel onglet, revenez ici, puis cliquez de nouveau sur « Enregistrer ».", { href: "/admin/", texte: "Me reconnecter" });
    } else if (e.conflit) {
      message("erreur", e.message, { texte: "Recharger la page", onclick: function () { etat.sale = false; location.reload(); } });
    } else message("erreur", e.message || "Une erreur est survenue. Réessayez dans un instant.");
  }

  /* ================= Photos ================= */
  // Les photos de téléphone sont très lourdes : elles sont réduites avant l'envoi.
  function preparerPhoto(fichier) {
    return new Promise(function (resolve, reject) {
      var illisible = new Error("Cette image n'a pas pu être lue. Choisissez une photo au format JPG ou PNG.");
      var url = URL.createObjectURL(fichier), im = new Image();
      im.onerror = function () { URL.revokeObjectURL(url); reject(illisible); };
      im.onload = function () {
        var e = Math.min(1, 1600 / Math.max(im.naturalWidth, im.naturalHeight));
        var c = document.createElement("canvas");
        c.width = Math.max(1, Math.round(im.naturalWidth * e)); c.height = Math.max(1, Math.round(im.naturalHeight * e));
        var x = c.getContext("2d");
        x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        c.toBlob(function (b) { if (b) resolve(b); else reject(illisible); }, "image/jpeg", 0.86);
      };
      im.src = url;
    });
  }
  function envoyerPhoto(blob, nom) {
    return appel("POST", "/api/fichiers", blob, { "content-type": "image/jpeg", "x-ees-nom": encodeURIComponent(nom || "photo") }).then(function (r) { return r.id; });
  }

  /* ================= Champs ================= */
  // Chaque champ : { noeud, valider() → bool, lire() → valeur ou promesse }
  var compteur = 0;
  function champ(d, valeur, surChange) {
    var id = "c" + (++compteur), boiteC = h("div", { classe: "champ" }), err = h("span", { classe: "err", id: id + "-e", role: "alert", hidden: true });
    var aide = d.aide ? h("span", { classe: "aide", id: id + "-a", texte: d.aide }) : null;
    var marque = d.requis ? h("span", { classe: "oblig", texte: "(obligatoire)" }) : null;
    var decrit = (aide ? id + "-a " : "") + id + "-e";
    function faux(t) { err.textContent = t || ""; err.hidden = !t; boiteC.classList.toggle("faux", !!t); return !t; }
    function change() { faux(""); surChange(); }
    var lire, controle = function () { return ""; }, focus;

    if (d.type === "choix") {
      var fs = h("fieldset", {}, [h("legend", { texte: d.libelle }), aide]);
      var groupe = h("div", { classe: "choix" });
      d.options.forEach(function (o, i) {
        groupe.appendChild(h("label", {}, [h("input", { type: "radio", name: id, value: String(i), checked: o.valeur === valeur, onchange: change }), h("span", {}, [h("b", { texte: o.texte }), o.aide ? h("small", { texte: o.aide }) : null])]));
      });
      if (!groupe.querySelector("input:checked")) groupe.querySelector("input").checked = true;
      fs.appendChild(groupe); boiteC.appendChild(fs);
      lire = function () { return d.options[+groupe.querySelector("input:checked").value].valeur; };
      focus = function () { groupe.querySelector("input:checked").focus(); };
    } else if (d.type === "photo") {
      var courant = valeur || "", neuf = null, nomNeuf = "", enCours = false;
      var vue = h("div"), entree = h("input", { type: "file", id: id, accept: "image/*", tabindex: "-1", "aria-label": d.libelle });
      var choisir = h("button", { type: "button", classe: "b b-bleu", "aria-describedby": decrit, onclick: function () { entree.click(); } });
      var retirer = h("button", { type: "button", classe: "b b-rouge", texte: "Retirer l'image", onclick: function () { courant = ""; neuf = null; dessiner(); change(); } });
      var dessiner = function () {
        vider(vue);
        var src = neuf ? URL.createObjectURL(neuf) : urlImage(courant);
        vue.appendChild(src ? h("img", { src: src, alt: "Image actuelle" }) : h("div", { classe: "sans" }, icone("photo")));
        vider(choisir); choisir.appendChild(icone("photo")); choisir.appendChild(document.createTextNode(src ? "Changer l'image" : "Choisir une image"));
        retirer.hidden = !src || !!d.requis;
      };
      entree.addEventListener("change", function () {
        var f = entree.files[0]; entree.value = "";
        if (!f) return;
        enCours = true; choisir.disabled = true;
        preparerPhoto(f).then(function (b) { neuf = b; nomNeuf = f.name; change(); }, function (e) { faux(e.message); })
          .then(function () { enCours = false; choisir.disabled = false; dessiner(); });
      });
      boiteC.appendChild(h("span", { classe: "lbl" }, [d.libelle, marque]));
      if (aide) boiteC.appendChild(aide);
      boiteC.appendChild(h("div", { classe: "depot" }, [vue, h("div", { classe: "btns" }, [choisir, retirer]), entree]));
      dessiner();
      controle = function () { return enCours ? "L'image est en cours de préparation. Patientez une seconde, puis réessayez." : d.requis && !neuf && !courant ? "Choisissez une image." : ""; };
      lire = function () { return neuf ? envoyerPhoto(neuf, nomNeuf).then(function (idf) { courant = idf; neuf = null; return idf; }) : courant; };
      focus = function () { choisir.focus(); };
    } else if (d.type === "critiques") {
      var zone = h("div"), lignes = [];
      var ajouter = h("button", { type: "button", classe: "b b-clair", onclick: function () { nouvelle({ texte: "", source: "" }); change(); lignes[lignes.length - 1].t.focus(); } }, [icone("plus"), "Ajouter une critique"]);
      var nouvelle = function (v) {
        var n = ++compteur, l = {};
        l.t = h("input", { type: "text", id: "k" + n, maxlength: 400, oninput: change }); l.t.value = v.texte;
        l.s = h("input", { type: "text", id: "s" + n, maxlength: 80, placeholder: "Exemple : Ouest-France", oninput: change }); l.s.value = v.source;
        l.n = h("div", { classe: "critique" }, [h("label", { "for": "k" + n, texte: "Ce que dit la critique (sans les guillemets)" }), l.t, h("label", { "for": "s" + n, texte: "Nom du journal" }), l.s,
          h("button", { type: "button", classe: "lien", texte: "Retirer cette critique", onclick: function () { zone.removeChild(l.n); lignes.splice(lignes.indexOf(l), 1); maj(); change(); } })]);
        lignes.push(l); zone.appendChild(l.n); maj();
      };
      var maj = function () { ajouter.hidden = lignes.length >= 4; };
      (valeur || []).forEach(nouvelle);
      boiteC.appendChild(zone); boiteC.appendChild(ajouter);
      lire = function () { return lignes.map(function (l) { return { texte: l.t.value.trim().replace(/^[«"“\s]+|[»"”\s]+$/g, ""), source: l.s.value.trim() }; }).filter(function (x) { return x.texte; }); };
      focus = function () { ajouter.focus(); };
    } else {
      var zoneT = d.type === "zone";
      var el = h(zoneT ? "textarea" : "input", { id: id, type: zoneT ? null : (d.type || "text"), rows: zoneT ? d.lignes || 5 : null, maxlength: d.type === "date" ? null : d.max || 200, placeholder: d.exemple ? "Exemple : " + d.exemple : null, "aria-describedby": decrit, autocomplete: "off", oninput: change });
      el.value = d.versEcran ? d.versEcran(valeur || "") : valeur || "";
      boiteC.appendChild(h("label", { "for": id }, [d.libelle, marque]));
      if (aide) boiteC.appendChild(aide);
      boiteC.appendChild(el);
      lire = function () { var v = el.value.trim(); return d.versSite ? d.versSite(v) : v; };
      controle = function () {
        var v = el.value.trim();
        if (el.validity && el.validity.badInput) return "Cette date n'est pas complète.";
        if (d.requis && !v) return d.type === "date" ? "Choisissez une date." : "Ce champ est à remplir.";
        if (d.type === "email" && v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return "Cette adresse e-mail n'est pas correcte. Exemple : contact@erquy-enscene.fr";
        return d.controle && v ? d.controle(v) : "";
      };
      focus = function () { el.focus(); };
      if (d.apres) { var sous = h("div"); boiteC.appendChild(sous); var majSous = function () { vider(sous); var n = d.apres(el.value.trim()); if (n) sous.appendChild(n); }; el.addEventListener("input", majSous); majSous(); }
    }
    boiteC.appendChild(err);
    return { d: d, noeud: boiteC, lire: lire, faux: faux, focus: focus, valider: function () { return faux(controle()); } };
  }

  /* ================= Formulaire ================= */
  // o : { titre, intro, blocs:[{titre, aide, champs, cote}], valeur, retour, texteRetour, enregistrer(valeur) → promesse, apres() }
  function formulaire(o) {
    etat.sale = false;
    var champs = [], blocs = [], v0 = o.valeur;
    var infoEtat = h("span", { classe: "etat", texte: "Aucun changement" });
    var bouton = h("button", { type: "submit", classe: "b b-vert" }, [icone("ok"), "Enregistrer"]);
    function valeurs() { var v = {}; champs.forEach(function (c) { if (c.d.type !== "photo") v[c.d.nom] = c.lire(); }); return v; }
    function visibles() {
      var v = valeurs();
      champs.forEach(function (c) { c.noeud.hidden = !!(c.d.si && !c.d.si(v)); });
      blocs.forEach(function (b) { b.noeud.hidden = b.champs.every(function (c) { return c.noeud.hidden; }); });
    }
    function change() { if (!etat.sale) { etat.sale = true; infoEtat.textContent = "Changements non enregistrés"; infoEtat.classList.add("modifie"); } visibles(); }
    var form = h("form", { novalidate: true });
    o.blocs.forEach(function (b) {
      var cs = b.champs.map(function (d) { var c = champ(d, v0[d.nom], change); champs.push(c); return c; });
      var corps = h("div", { classe: b.cote ? "cote" : null }, cs.map(function (c) { return c.noeud; }));
      var n = h("section", { classe: "bloc" }, [b.titre ? h("h2", { texte: b.titre }) : null, b.aide ? h("p", { classe: "aide-bloc", texte: b.aide }) : null, corps]);
      blocs.push({ noeud: n, champs: cs }); form.appendChild(n);
    });
    visibles();
    form.appendChild(h("div", { classe: "barre-form" }, [bouton, h("a", { classe: "b b-clair", href: o.retour, texte: "Annuler" }), infoEtat]));
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      effacerMessage();
      var actifs = champs.filter(function (c) { return !c.noeud.hidden; });
      var mauvais = actifs.filter(function (c) { return !c.valider(); });
      if (!mauvais.length && o.controle) {
        var r = o.controle(valeurs());
        if (r) { var c = champs.filter(function (x) { return x.d.nom === r.nom; })[0]; c.faux(r.texte); mauvais = [c]; }
      }
      if (mauvais.length) { mauvais[0].focus(); mauvais[0].noeud.scrollIntoView({ block: "center" }); return; }
      bouton.disabled = true; bouton.lastChild.textContent = "Enregistrement…";
      Promise.all(champs.map(function (c) { return c.lire(); })).then(function (lus) {
        var v = copie(v0);
        champs.forEach(function (c, i) { v[c.d.nom] = lus[i]; });
        return o.enregistrer(v);
      }).then(function () { etat.sale = false; o.apres(); }, erreur)
        .then(function () { bouton.disabled = false; bouton.lastChild.textContent = "Enregistrer"; });
    });
    app.appendChild(retour(o.retour, o.texteRetour));
    app.appendChild(h("h1", { texte: o.titre }));
    if (o.intro) app.appendChild(h("p", { classe: "intro", texte: o.intro }));
    app.appendChild(form);
  }
  function retour(href, texte) { return h("a", { classe: "retour", href: href }, [icone("gauche"), texte || "Retour au menu"]); }
  function enregistreOk(quoi, page) {
    if (!etat.enAttente.length) return message("info", "Rien à mettre en ligne : cette rubrique est identique au site actuel.");
    message("ok", quoi + " C'est gardé, mais pas encore visible par les visiteurs : cliquez sur « Mettre en ligne » quand vous avez tout fini.", { href: "/apercu/" + page, texte: "Voir l'aperçu" });
  }

  // Écran « un formulaire pour une rubrique »
  function rubrique(section, o) {
    return function () {
      formulaire({
        titre: o.titre, intro: o.intro, blocs: o.blocs, controle: o.controle, retour: "#menu",
        valeur: o.lire ? o.lire(etat.contenu) : etat.contenu[section],
        enregistrer: o.enregistrer || function (v) { return enregistrer(section, v); },
        apres: function () { aller("#menu"); enregistreOk("Enregistré.", o.page); }
      });
    };
  }

  /* ================= Listes ================= */
  var LISTES = {
    archives: {
      titre: "Affiches des saisons passées", page: "qui-sommes-nous.html", ordre: true, enTete: true,
      intro: "Ces images apparaissent dans « Qui sommes-nous », sous le titre « Quelques spectacles joués à l'Ancre des Mots ces dernières années ».",
      ajouter: "Ajouter une image", neuf: "Nouvelle image", modifier: "Modifier l'image", un: "cette image",
      lire: function (c) { return c.archives; }, ecrire: function (c, l) { return ["archives", l]; },
      base: { photo: "", legende: "" }, nom: function (x) { return x.legende || "Image sans légende"; }, vignette: "photo", forme: "paysage",
      blocs: [{ champs: [{ nom: "photo", type: "photo", libelle: "L'image", requis: true, aide: "Par exemple un montage des affiches de la saison." }, { nom: "legende", libelle: "Légende", exemple: "Saison 2026-2027", max: 120 }] }]
    },
    partenaires: {
      titre: "Logos des partenaires", page: "index.html", ordre: true,
      intro: "Les logos apparaissent en bas de toutes les pages, sous « Ils nous soutiennent ».",
      ajouter: "Ajouter un partenaire", neuf: "Nouveau partenaire", modifier: "Modifier le partenaire", un: "ce partenaire",
      lire: function (c) { return c.partenaires; }, ecrire: function (c, l) { return ["partenaires", l]; },
      base: { nom: "", logo: "", lien: "" }, nom: function (x) { return x.nom; }, vignette: "logo", forme: "logo", detail: function (x) { return x.lien; },
      blocs: [{ champs: [{ nom: "nom", libelle: "Nom du partenaire", requis: true, max: 100 }, { nom: "logo", type: "photo", libelle: "Son logo", requis: true },
        { nom: "lien", type: "text", libelle: "Adresse de son site internet", aide: "Facultatif : le logo devient cliquable.", exemple: "https://www.ville-erquy.com", max: 500, controle: controleLien }] }]
    },
    acces: {
      titre: "Accès et horaires", page: "en-pratique.html", ordre: true,
      intro: "Ces informations forment la liste en haut de la page « En pratique » : lieu, parkings, accessibilité…",
      ajouter: "Ajouter une information", neuf: "Nouvelle information", modifier: "Modifier l'information", un: "cette information",
      lire: function (c) { return c.pratique.infos; }, ecrire: function (c, l) { var p = copie(c.pratique); p.infos = l; return ["pratique", p]; },
      base: { titre: "", texte: "" }, nom: function (x) { return x.titre; }, detail: function (x) { return x.texte; },
      blocs: [{ champs: [{ nom: "titre", libelle: "Titre", requis: true, exemple: "Parkings", max: 80 }, { nom: "texte", type: "zone", lignes: 3, libelle: "Texte", requis: true, max: 600 }] }]
    }
  };
  function controleLien(v) { return /^(https?:\/\/)?[^\s/]+\.[^\s]{2,}$/.test(v) ? "" : "Cette adresse internet n'est pas correcte. Exemple : https://www.ville-erquy.com"; }

  function enregistrerListe(L, liste) { var r = L.ecrire(etat.contenu, liste); return enregistrer(r[0], r[1]); }

  function supprimer(L, x, hash, nom) {
    demander({ titre: "Supprimer " + L.un + " ?", texte: ["« " + nom + " » sera retiré du site à la prochaine mise en ligne."], oui: "Oui, supprimer", danger: true }).then(function (ok) {
      if (!ok) return;
      enregistrerListe(L, L.lire(etat.contenu).filter(function (y) { return y.id !== x.id; })).then(function () {
        afficher(); enregistreOk("« " + nom + " » est supprimé.", L.page);
      }, erreur);
    });
  }

  function vueListe(cle) {
    var L = LISTES[cle], items = L.lire(etat.contenu);
    app.appendChild(retour("#menu"));
    app.appendChild(h("div", { classe: "tete-liste" }, [h("h1", { texte: L.titre }), h("a", { classe: "b b-bleu", href: "#" + cle + "/nouveau" }, [icone("plus"), L.ajouter])]));
    app.appendChild(h("p", { classe: "intro", texte: L.intro }));
    if (!items.length) app.appendChild(h("p", { classe: "vide", texte: "La liste est vide pour le moment." }));
    function deplacer(i, pas) {
      var l = copie(items), x = l.splice(i, 1)[0]; l.splice(i + pas, 0, x);
      app.querySelectorAll(".ordre button").forEach(function (b) { b.disabled = true; });
      enregistrerListe(L, l).then(function () { etat.surligne = x.id; afficher(); enregistreOk("L'ordre est changé.", L.page); }, function (e) { afficher(); erreur(e); });
    }
    items.forEach(function (x, i) {
      app.appendChild(h("div", { classe: "element" + (etat.surligne === x.id ? " nouveau" : "") }, [
        h("div", { classe: "ordre" }, [
          h("button", { type: "button", "aria-label": "Monter « " + L.nom(x) + " »", title: "Monter", disabled: i === 0, onclick: function () { deplacer(i, -1); } }, icone("haut")),
          h("button", { type: "button", "aria-label": "Descendre « " + L.nom(x) + " »", title: "Descendre", disabled: i === items.length - 1, onclick: function () { deplacer(i, 1); } }, icone("bas"))]),
        L.vignette ? h("img", { classe: "vignette " + L.forme, src: urlImage(x[L.vignette]), alt: "" }) : null,
        h("div", { classe: "t" }, [h("strong", { texte: L.nom(x) }), L.detail && L.detail(x) ? h("p", { texte: L.detail(x) }) : null]),
        h("div", { classe: "a" }, [h("a", { classe: "b b-clair b-petit", href: "#" + cle + "/" + x.id, texte: "Modifier", "aria-label": "Modifier « " + L.nom(x) + " »" }),
          h("button", { type: "button", classe: "b b-rouge b-petit", texte: "Supprimer", "aria-label": "Supprimer « " + L.nom(x) + " »", onclick: function () { supprimer(L, x, "#" + cle, L.nom(x)); } })])
      ]));
    });
    etat.surligne = "";
  }
  function vueElement(cle, id) {
    var L = LISTES[cle], items = L.lire(etat.contenu), neuf = id === "nouveau";
    var x = neuf ? copie(L.base) : items.filter(function (y) { return y.id === id; })[0];
    if (!x) return introuvable("#" + cle);
    formulaire({
      titre: neuf ? L.neuf : L.modifier, blocs: L.blocs, valeur: x, retour: "#" + cle, texteRetour: "Retour à la liste",
      enregistrer: function (v) {
        if (neuf && !v.id) v.id = slug(L.nom(v), items.map(function (y) { return y.id; }));
        x = v;
        return enregistrerListe(L, neuf ? (L.enTete ? [v].concat(items) : items.concat([v])) : items.map(function (y) { return y.id === id ? v : y; }));
      },
      apres: function () { etat.surligne = x.id; aller("#" + cle); enregistreOk("« " + L.nom(x) + " » est enregistré.", L.page); }
    });
  }
  function introuvable(href) { app.appendChild(retour(href, "Retour à la liste")); app.appendChild(h("p", { classe: "vide", texte: "Cet élément n'existe plus." })); }

  /* ================= Spectacles ================= */
  var STATUTS = { complet: "Complet", reporte: "Reporté", annule: "Annulé" };
  LISTES.spectacles = { un: "ce spectacle", page: "saison.html", lire: function (c) { return c.spectacles; }, ecrire: function (c, l) { return ["spectacles", l]; } };
  function tri(l) { return copie(l).sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; }); }
  function pageSpectacle(s) { return s.type === "spectacle" ? "spectacle-" + s.id + ".html" : "saison.html"; }

  function vueSpectacles() {
    var c = etat.contenu, l = tri(c.spectacles), jour = aujourdhui();
    var prochain = l.filter(function (s) { return s.type === "spectacle" && (s.dateFin || s.date) >= jour && s.statut !== "annule" && s.statut !== "reporte"; })[0];
    app.appendChild(retour("#menu"));
    app.appendChild(h("div", { classe: "tete-liste" }, [h("h1", { texte: "Les spectacles de la saison " + c.saison.nom }), h("a", { classe: "b b-bleu", href: "#spectacles/nouveau" }, [icone("plus"), "Ajouter un spectacle"])]));
    app.appendChild(h("p", { classe: "intro", texte: "Les spectacles se rangent tout seuls par date. Le « Prochain spectacle » de la page d'accueil change automatiquement le lendemain de chaque représentation." }));
    if (!l.length) app.appendChild(h("p", { classe: "vide", texte: "Aucun spectacle pour le moment. Cliquez sur « Ajouter un spectacle » pour commencer." }));
    l.forEach(function (s) {
      var passe = (s.dateFin || s.date) < jour;
      app.appendChild(h("div", { classe: "element" + (etat.surligne === s.id ? " nouveau" : "") }, [
        h("img", { classe: "vignette", src: urlImage(s.affiche), alt: "" }),
        h("div", { classe: "t" }, [h("strong", { texte: s.titre }), h("p", { texte: dateLongue(s.date) + (s.dateFin ? " au " + dateLongue(s.dateFin) : "") + (s.heure ? ", " + s.heure : "") }),
          s === prochain ? h("span", { classe: "etiq or", texte: "Prochain spectacle" }) : null, passe ? h("span", { classe: "etiq", texte: "Déjà joué" }) : null,
          STATUTS[s.statut] ? h("span", { classe: "etiq rouge", texte: STATUTS[s.statut] }) : null, s.type === "evenement" ? h("span", { classe: "etiq bleu", texte: "Affiche seule" }) : null]),
        h("div", { classe: "a" }, [h("a", { classe: "b b-clair b-petit", href: "#spectacles/" + s.id, texte: "Modifier", "aria-label": "Modifier « " + s.titre + " »" }),
          h("button", { type: "button", classe: "b b-rouge b-petit", texte: "Supprimer", "aria-label": "Supprimer « " + s.titre + " »", onclick: function () { supprimer(LISTES.spectacles, s, "#spectacles", s.titre); } })])
      ]));
    });
    etat.surligne = "";
  }

  var fiche = function (v) { return v.type === "spectacle"; };
  var BLOCS_SPECTACLE = [
    { titre: "1. L'essentiel", champs: [
      { nom: "titre", libelle: "Titre du spectacle", requis: true, max: 120 },
      { nom: "genre", libelle: "Genre", exemple: "Comédie romantique", max: 120 },
      { nom: "type", type: "choix", libelle: "Comment le présenter sur le site ?", options: [
        { valeur: "spectacle", texte: "Avec sa propre page", aide: "Texte, bande-annonce, critiques, réservation. C'est le choix habituel." },
        { valeur: "evenement", texte: "Avec l'affiche seule", aide: "Pour la Murder Party ou le Festival, par exemple." }] }] },
    { titre: "2. Date et lieu", cote: true, champs: [
      { nom: "date", type: "date", libelle: "Date", requis: true },
      { nom: "heure", libelle: "Heure", exemple: "20h30", max: 60, versSite: function (v) { var m = v.match(/^(\d{1,2})\s*[:hH]\s*(\d{2})?$/); return m ? +m[1] + "h" + (m[2] && m[2] !== "00" ? m[2] : "") : v; } },
      { nom: "dateFin", type: "date", libelle: "Date de fin", aide: "Seulement si cela dure plusieurs jours." },
      { nom: "lieu", libelle: "Lieu", max: 120 }] },
    { titre: "3. Tarifs et durée", cote: true, champs: [
      { nom: "tarifPlein", libelle: "Tarif plein", exemple: "20 €", max: 80 },
      { nom: "tarifReduit", libelle: "Tarif réduit", exemple: "17 €", max: 80, aide: "Laissez vide s'il n'y en a pas." },
      { nom: "duree", libelle: "Durée", exemple: "1h15", max: 30 }] },
    { titre: "4. Affiche et photo", champs: [
      { nom: "affiche", type: "photo", libelle: "L'affiche", requis: true, aide: "En hauteur, comme une affiche imprimée." },
      { nom: "photo", type: "photo", libelle: "Une photo du spectacle", aide: "Facultatif. Elle apparaît sur téléphone.", si: fiche }] },
    { titre: "5. Présentation", champs: [
      { nom: "accroche", libelle: "Phrase d'accroche", aide: "Une phrase courte, affichée en italique sous le titre.", exemple: "L'histoire vraie d'une rencontre pas comme les autres.", max: 200, si: fiche },
      { nom: "texte", type: "zone", lignes: 8, libelle: "Le texte", aide: "Une centaine de mots suffit. Laissez une ligne vide pour commencer un nouveau paragraphe.", max: 4000, si: fiche },
      { nom: "distribution", type: "zone", lignes: 4, libelle: "Distribution", aide: "Facultatif. Une ligne par rôle, par exemple « Mise en scène : Romane Bohringer ».", max: 2000, si: fiche }] },
    { titre: "6. Bande-annonce", champs: [
      { nom: "teaser", libelle: "Lien de la vidéo YouTube", aide: "Ouvrez la vidéo sur YouTube, copiez l'adresse en haut de la page, puis collez-la ici.", exemple: "https://www.youtube.com/watch?v=…", max: 300, si: fiche,
        versEcran: function (v) { return v ? "https://www.youtube.com/watch?v=" + v : ""; },
        controle: function (v) { return idYoutube(v) ? "" : "Ce lien n'est pas celui d'une vidéo YouTube. Copiez l'adresse complète de la vidéo."; },
        apres: function (v) { var i = idYoutube(v); return i ? h("div", { classe: "apercu-video" }, [h("img", { src: "https://i.ytimg.com/vi/" + i + "/mqdefault.jpg", alt: "" }), "Vidéo reconnue"]) : null; } }] },
    { titre: "7. Critiques de presse", champs: [{ nom: "critiques", type: "critiques", libelle: "Critiques", si: fiche }] },
    { titre: "8. En cas d'imprévu", champs: [
      { nom: "statut", type: "choix", libelle: "Situation du spectacle", options: [
        { valeur: "normal", texte: "Tout est normal", aide: "Les réservations sont ouvertes." }, { valeur: "complet", texte: "Complet" },
        { valeur: "reporte", texte: "Reporté" }, { valeur: "annule", texte: "Annulé" }] }] }
  ];
  function vueSpectacle(id) {
    var items = etat.contenu.spectacles, neuf = id === "nouveau";
    var s = neuf ? { type: "spectacle", titre: "", genre: "", date: "", dateFin: "", heure: "20h30", lieu: "L'Ancre des Mots, Erquy", tarifPlein: "", tarifReduit: "", duree: "", statut: "normal", affiche: "", photo: "", accroche: "", texte: "", distribution: "", teaser: "", critiques: [] }
      : items.filter(function (y) { return y.id === id; })[0];
    if (!s) return introuvable("#spectacles");
    formulaire({
      titre: neuf ? "Ajouter un spectacle" : "Modifier « " + s.titre + " »",
      intro: "Remplissez ce que vous connaissez : seuls le titre, la date et l'affiche sont obligatoires. Vous pourrez compléter plus tard.",
      blocs: BLOCS_SPECTACLE, valeur: s, retour: "#spectacles", texteRetour: "Retour aux spectacles",
      controle: function (v) { return v.dateFin && v.dateFin < v.date ? { nom: "dateFin", texte: "La date de fin est avant la date du spectacle." } : null; },
      enregistrer: function (v) {
        if (neuf && !v.id) v.id = slug(v.titre, items.map(function (y) { return y.id; }));
        s = v;
        return enregistrer("spectacles", neuf ? items.concat([v]) : items.map(function (y) { return y.id === id ? v : y; }));
      },
      apres: function () { etat.surligne = s.id; aller("#spectacles"); enregistreOk("« " + s.titre + " » est enregistré.", pageSpectacle(s)); }
    });
  }

  /* ================= Fréquentation ================= */
  function vueFrequentation() {
    app.appendChild(retour("#menu"));
    app.appendChild(h("h1", { texte: "Fréquentation du site" }));
    app.appendChild(h("p", { classe: "intro", texte: "Vos propres visites ne sont pas comptées tant que vous êtes connecté. Les chiffres respectent la vie privée des visiteurs : aucun cookie, aucune adresse conservée." }));
    var zone = h("div", {}, h("p", { classe: "attente", texte: "Chargement…" })); app.appendChild(zone);
    appel("GET", "/api/visites").then(function (r) {
      vider(zone);
      var somme = function (l, k) { return l.reduce(function (a, j) { return a + j[k]; }, 0); };
      var chiffre = function (n, t) { return h("div", { classe: "chiffre" }, [h("b", { texte: n.toLocaleString("fr-FR") }), h("span", { texte: t })]); };
      zone.appendChild(h("div", { classe: "chiffres" }, [chiffre(somme(r.jours.slice(-7), "visiteurs"), "visites ces 7 derniers jours"), chiffre(somme(r.jours, "visiteurs"), "visites ces 30 derniers jours"), chiffre(somme(r.jours, "reservations"), "clics vers la réservation en 30 jours")]));
      var max = Math.max.apply(null, r.jours.map(function (j) { return j.visiteurs; })), marque = false;
      var barres = h("div", { classe: "barres", role: "img", "aria-label": "Visites par jour sur 30 jours. Maximum : " + max + " en une journée." }, r.jours.map(function (j) {
        var haut = max > 0 && j.visiteurs === max && !marque; if (haut) marque = true;
        return h("div", { classe: (j.visiteurs ? "" : "zero ") + (haut ? "haut" : ""), "data-n": String(j.visiteurs), style: "height:" + (max ? Math.max(1, j.visiteurs / max * 86) : 1) + "%", title: dateLongue(j.jour) + " : " + j.visiteurs + (j.visiteurs > 1 ? " visites" : " visite") });
      }));
      zone.appendChild(h("section", { classe: "bloc" }, [h("h2", { texte: "Visites par jour" }), barres, h("div", { classe: "axe" }, [h("span", { texte: dateLongue(r.jours[0].jour) }), h("span", { texte: "aujourd'hui" })])]));
      var noms = { index: "Accueil", saison: "Saison", "qui-sommes-nous": "Qui sommes-nous", "en-pratique": "En pratique", contact: "Contact", "mentions-legales": "Mentions légales" };
      etat.contenu.spectacles.forEach(function (s) { noms["spectacle-" + s.id] = s.titre; });
      zone.appendChild(h("section", { classe: "bloc" }, [h("h2", { texte: "Pages les plus vues en 30 jours" }), r.pages.length ? h("ol", { classe: "rangs" }, r.pages.map(function (p) { return h("li", {}, [h("span", { texte: noms[p.page] || p.page }), h("b", { texte: String(p.vues) })]); })) : h("p", { texte: "Pas encore de visite enregistrée." })]));
    }).catch(function (e) { vider(zone); erreur(e); });
  }

  /* ================= Versions précédentes ================= */
  function vueVersions() {
    app.appendChild(retour("#menu"));
    app.appendChild(h("h1", { texte: "Revenir en arrière" }));
    app.appendChild(h("p", { classe: "intro", texte: "À chaque mise en ligne, l'ancienne version du site est gardée (les 15 dernières). Si vous en reprenez une, elle est d'abord préparée en brouillon : vous pouvez la relire dans l'aperçu avant de la mettre en ligne." }));
    var zone = h("div", {}, h("p", { classe: "attente", texte: "Chargement…" })); app.appendChild(zone);
    function reprendre(version, nom) {
      demander({ titre: "Reprendre cette version ?", texte: [nom + ".", etat.enAttente.length ? "Attention : vos modifications pas encore en ligne seront remplacées." : "Le site en ligne ne change pas tout de suite : vous pourrez relire avant."], oui: "Oui, reprendre" }).then(function (ok) {
        if (!ok) return;
        appel("POST", "/api/restaurer", { version: version }).then(charger).then(function () {
          if (etat.enAttente.length) message("ok", "La version est prête en brouillon. Relisez-la dans l'aperçu, puis cliquez sur « Mettre en ligne ».", { href: "/apercu/index.html", texte: "Voir l'aperçu" });
          else message("info", "Cette version est identique au site en ligne : il n'y a rien à changer.");
        }).catch(erreur);
      });
    }
    appel("GET", "/api/versions").then(function (r) {
      vider(zone);
      r.versions.concat(["origine"]).forEach(function (v) {
        var nom = v === "origine" ? "Le site tel qu'il a été livré" : "Version remplacée le " + new Date(v).toLocaleString("fr-FR", { timeZone: "Europe/Paris", weekday: "long", day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" });
        zone.appendChild(h("div", { classe: "element" }, [h("div", { classe: "t" }, h("strong", { texte: nom })), h("div", { classe: "a" }, h("button", { type: "button", classe: "b b-clair b-petit", texte: "Reprendre cette version", "aria-label": "Reprendre : " + nom, onclick: function () { reprendre(v, nom); } }))]));
      });
    }).catch(function (e) { vider(zone); erreur(e); });
  }

  /* ================= Rubriques simples ================= */
  var RUBRIQUES = {
    message: rubrique("annonce", {
      titre: "Message sur la page d'accueil", page: "index.html", intro: "Une bande dorée tout en haut de l'accueil, pour une information urgente : changement d'heure, report, ouverture des réservations…",
      blocs: [{ champs: [{ nom: "actif", type: "choix", libelle: "Afficher le message ?", options: [{ valeur: true, texte: "Oui, afficher le message" }, { valeur: false, texte: "Non, ne pas afficher de message" }] },
        { nom: "texte", type: "zone", lignes: 3, libelle: "Le message", max: 400, exemple: "Le spectacle du 30 janvier commencera à 21h." }] }],
      controle: function (v) { return v.actif && !v.texte ? { nom: "texte", texte: "Écrivez le message à afficher." } : null; }
    }),
    saison: rubrique("saison", {
      titre: "Changer de saison", page: "saison.html", intro: "À faire une fois par an, quand vous préparez le nouveau programme. Rien ne change sur le site avant la mise en ligne.",
      lire: function (c) { return { nom: c.saison.nom, vider: false }; },
      blocs: [{ champs: [{ nom: "nom", libelle: "Nom de la saison", requis: true, exemple: "2027-2028", max: 30, aide: "Il apparaît dans le menu et dans les titres du site." },
        { nom: "vider", type: "choix", libelle: "Que faire des spectacles actuels ?", options: [
          { valeur: false, texte: "Les garder", aide: "Pour corriger seulement le nom de la saison." },
          { valeur: true, texte: "Repartir d'une liste vide", aide: "Pour saisir le programme de la nouvelle saison." }] }] }],
      enregistrer: function (v) {
        var finir = function () { return enregistrer("saison", { nom: v.nom }); };
        if (!v.vider || !etat.contenu.spectacles.length) return finir();
        return demander({ titre: "Retirer tous les spectacles ?", texte: ["Les " + etat.contenu.spectacles.length + " spectacles actuels seront retirés à la prochaine mise en ligne.", "Vous pourrez les retrouver avec « Revenir en arrière »."], oui: "Oui, repartir de zéro", danger: true }).then(function (ok) {
          if (!ok) throw new Error("Rien n'a été changé.");
          return enregistrer("spectacles", []).then(finir);
        });
      }
    }),
    tarifs: rubrique("pratique", {
      titre: "Tarif réduit et abonnement", page: "en-pratique.html", intro: "Le tableau des prix se remplit tout seul à partir des spectacles. Ici, vous modifiez les explications qui l'accompagnent.",
      blocs: [{ champs: [
        { nom: "tarifReduit", type: "zone", lignes: 3, libelle: "Règle du tarif réduit", max: 800 },
        { nom: "tarifReduitPlus", type: "zone", lignes: 3, libelle: "Qui d'autre peut en profiter ?", max: 800 },
        { nom: "abonnement", type: "zone", lignes: 3, libelle: "Abonnement", max: 800 },
        { nom: "reservationPlus", type: "zone", lignes: 2, libelle: "Autres façons de réserver", max: 600 },
        { nom: "verre", type: "zone", lignes: 2, libelle: "Le verre de l'amitié", max: 500 }] }]
    }),
    coordonnees: rubrique("coordonnees", {
      titre: "Coordonnées et liens", page: "contact.html", intro: "Ces informations sont mises à jour partout sur le site en une seule fois.",
      blocs: [
        { titre: "L'association", champs: [{ nom: "adresse", libelle: "Adresse", requis: true, max: 200 }, { nom: "telephone", type: "tel", libelle: "Téléphone", max: 30 }, { nom: "email", type: "email", libelle: "Adresse e-mail", requis: true, max: 120 },
          { nom: "directeur", libelle: "Direction de la publication", aide: "Le nom du président ou de la présidente. Obligatoire dans les mentions légales d'un site.", max: 100 }] },
        { titre: "Les réservations (office de tourisme)", champs: [{ nom: "resaTelephone", type: "tel", libelle: "Téléphone", requis: true, max: 30 }, { nom: "resaAdresse", libelle: "Adresse", max: 200 }, { nom: "resaEmail", type: "email", libelle: "Adresse e-mail", max: 120 }] },
        { titre: "Vos pages sur internet", champs: [{ nom: "helloasso", libelle: "Page HelloAsso", requis: true, aide: "C'est là que mènent tous les boutons « Réserver ».", max: 500, controle: controleLien }, { nom: "facebook", libelle: "Page Facebook", max: 500, controle: controleLien }, { nom: "instagram", libelle: "Page Instagram", max: 500, controle: controleLien }] }]
    }),
    association: rubrique("association", {
      titre: "L'association", page: "qui-sommes-nous.html", intro: "La première partie de la page « Qui sommes-nous », et la photo des bénévoles.",
      blocs: [
        { titre: "Présentation", champs: [{ nom: "titre", libelle: "Titre", requis: true, max: 120 }, { nom: "texte", type: "zone", lignes: 14, libelle: "Le texte", requis: true, aide: "Laissez une ligne vide pour commencer un nouveau paragraphe.", max: 8000 }, { nom: "photo", type: "photo", libelle: "La photo" }, { nom: "photoDescription", libelle: "Que montre cette photo ?", aide: "Lu à voix haute aux personnes malvoyantes.", max: 200 }] },
        { titre: "Ce qui nous anime", champs: [{ nom: "valeur1Titre", libelle: "Premier titre", max: 80 }, { nom: "valeur1Texte", type: "zone", lignes: 4, libelle: "Premier texte", max: 1500 }, { nom: "valeur2Titre", libelle: "Deuxième titre", max: 80 }, { nom: "valeur2Texte", type: "zone", lignes: 4, libelle: "Deuxième texte", max: 1500 }] },
        { titre: "Les bénévoles", aide: "Cette partie apparaît sur le site dès que vous ajoutez une photo ou un texte.", champs: [{ nom: "benevolesPhoto", type: "photo", libelle: "Photo de groupe" }, { nom: "benevolesTexte", type: "zone", lignes: 3, libelle: "Petit texte", max: 1500 }] }]
    }),
    salle: rubrique("salle", {
      titre: "L'Ancre des Mots", page: "qui-sommes-nous.html", intro: "La partie de la page « Qui sommes-nous » qui raconte l'histoire de la salle.",
      blocs: [{ champs: [{ nom: "texte", type: "zone", lignes: 16, libelle: "Le texte", requis: true, aide: "Laissez une ligne vide pour commencer un nouveau paragraphe.", max: 8000 }, { nom: "photo1", type: "photo", libelle: "Photo du bâtiment" }, { nom: "photo2", type: "photo", libelle: "Photo de la salle" }] }]
    }),
    fonds: rubrique("fonds", {
      titre: "Images de fond", page: "index.html", intro: "Pour donner un air nouveau au site à chaque début de saison. Choisissez des photos larges, prises dans le sens de la longueur.",
      blocs: [{ champs: [
        { nom: "accueil", type: "photo", libelle: "Fond de la page d'accueil", aide: "Sans image choisie, le fond reprend automatiquement les couleurs de l'affiche du prochain spectacle." },
        { nom: "saison", type: "photo", libelle: "Fond du haut de la page Saison" }] }]
    }),
    frequentation: vueFrequentation, versions: vueVersions
  };

  /* ================= Menu ================= */
  var GROUPES = [
    { titre: "La saison", tuiles: [
      ["spectacles", "rideau", "Les spectacles", "Ajouter, modifier ou retirer un spectacle : date, affiche, texte, bande-annonce…", ["spectacles"]],
      ["message", "annonce", "Message d'accueil", "Une information urgente en haut du site", ["annonce"]],
      ["saison", "calendrier", "Changer de saison", "À faire une fois par an", ["saison"]],
      ["fonds", "fond", "Images de fond", "Accueil et page Saison", ["fonds"]]] },
    { titre: "Les informations pratiques", classe: "bleu", tuiles: [
      ["acces", "lieu", "Accès et horaires", "Lieu, parkings, accessibilité", ["pratique"]],
      ["tarifs", "billet", "Tarif réduit", "Règles, abonnement, verre de l'amitié", ["pratique"]],
      ["coordonnees", "contact", "Coordonnées et liens", "Téléphone, e-mail, HelloAsso, Facebook", ["coordonnees"]]] },
    { titre: "L'association", tuiles: [
      ["association", "equipe", "L'association", "Présentation et photo des bénévoles", ["association"]],
      ["salle", "salle", "L'Ancre des Mots", "Histoire et photos de la salle", ["salle"]],
      ["archives", "affiches", "Saisons passées", "Affiches des dernières années", ["archives"]],
      ["partenaires", "partenaire", "Partenaires", "Logos en bas de page", ["partenaires"]]] },
    { titre: "Le suivi du site", classe: "noir", tuiles: [
      ["frequentation", "stats", "Fréquentation", "Combien de personnes visitent le site", []],
      ["versions", "retourarriere", "Revenir en arrière", "Retrouver une version précédente", []]] }
  ];
  var NOMS = { saison: "nom de la saison", annonce: "message d'accueil", spectacles: "spectacles", association: "association", salle: "Ancre des Mots", archives: "saisons passées", pratique: "informations pratiques", coordonnees: "coordonnées", fonds: "images de fond", partenaires: "partenaires" };

  function vueMenu() {
    app.appendChild(h("h1", { texte: "Bonjour ! Que souhaitez-vous modifier ?" }));
    app.appendChild(h("ol", { classe: "etapes", "aria-label": "Comment ça marche" }, [
      h("li", {}, [h("strong", { texte: "Modifiez" }), "Cliquez sur une rubrique, changez ce que vous voulez."]),
      h("li", {}, [h("strong", { texte: "Enregistrez" }), "C'est gardé, mais les visiteurs ne voient encore rien."]),
      h("li", {}, [h("strong", { texte: "Mettez en ligne" }), "Une seule fois, à la fin, avec le bouton vert en haut."])]));
    GROUPES.forEach(function (g) {
      app.appendChild(h("section", { classe: "groupe " + (g.classe || "") }, [h("h2", { texte: g.titre }), h("div", { classe: "tuiles" }, g.tuiles.map(function (t) {
        var attente = t[4].some(function (s) { return etat.enAttente.indexOf(s) !== -1; });
        return h("a", { classe: "tuile" + (t[0] === "spectacles" ? " principale" : ""), href: "#" + t[0] }, [h("span", { classe: "ic" }, icone(t[1])),
          h("span", {}, [h("strong", { texte: t[2] }), h("span", { classe: "d", texte: t[3] }), attente ? h("span", { classe: "marqueur", texte: "Modifié, pas encore en ligne" }) : null])]);
      }))]));
    });
  }

  /* ================= Mise en ligne ================= */
  function majPublication() {
    vider(publication);
    publication.hidden = !etat.contenu;
    if (!etat.contenu) return;
    var n = etat.enAttente.length;
    publication.className = "publication " + (n ? "enattente" : "ajour");
    if (!n) { publication.appendChild(h("div", { classe: "large" }, h("p", {}, [icone("ok"), "Le site est à jour : tout est en ligne."]))); return; }
    publication.appendChild(h("div", { classe: "large" }, [
      h("p", {}, [h("strong", { texte: "Des modifications ne sont pas encore en ligne" }), h("span", { classe: "quoi", texte: "Rubriques : " + etat.enAttente.map(function (s) { return NOMS[s] || s; }).join(", ") + "." })]),
      h("div", { classe: "actions" }, [
        h("button", { type: "button", classe: "lien", onclick: annuler, texte: "Tout annuler" }),
        h("a", { classe: "b b-clair b-petit", href: "/apercu/index.html", target: "_blank", rel: "noopener", texte: "Voir l'aperçu" }),
        h("button", { type: "button", classe: "b b-vert b-petit", id: "publier", onclick: publier }, [icone("envoi"), "Mettre en ligne"])])]));
  }
  function publier() {
    if (etat.sale) return message("erreur", "Vous avez des changements non enregistrés sur cette page. Cliquez d'abord sur « Enregistrer » en bas, puis sur « Mettre en ligne ».");
    demander({ titre: "Mettre le site en ligne ?", texte: ["Toutes vos modifications enregistrées seront visibles par les visiteurs."], oui: "Oui, mettre en ligne", non: "Pas encore" }).then(function (ok) {
      if (!ok) return;
      var b = $("publier"); b.disabled = true; b.lastChild.textContent = "Mise en ligne…";
      appel("POST", "/api/publier").then(charger).then(function () {
        afficher(); message("ok", "C'est en ligne ! Les visiteurs voient maintenant vos modifications.", { href: "/", texte: "Voir le site" });
      }).catch(function (e) { majPublication(); erreur(e); });
    });
  }
  function annuler() {
    demander({ titre: "Annuler vos modifications ?", texte: ["Tout ce qui n'est pas encore en ligne sera effacé. Le site reste tel que les visiteurs le voient aujourd'hui."], oui: "Oui, tout annuler", non: "Non, garder", danger: true }).then(function (ok) {
      if (!ok) return;
      appel("POST", "/api/annuler").then(charger).then(function () { etat.sale = false; if (location.hash !== "#menu") aller("#menu"); else afficher(); message("info", "Vos modifications sont annulées. Le site n'a pas changé."); }).catch(erreur);
    });
  }

  /* ================= Connexion ================= */
  function vueConnexion(info) {
    etat.contenu = null; etat.sale = false; entete.hidden = true; majPublication(); effacerMessage(); vider(app);
    document.body.classList.add("page-connexion");
    var err = h("p", { classe: "message erreur", role: "alert", hidden: true });
    var cId = h("input", { type: "text", id: "identifiant", autocomplete: "username", autocapitalize: "none", spellcheck: "false" });
    var cMdp = h("input", { type: "password", id: "motdepasse", autocomplete: "current-password", autocapitalize: "none", spellcheck: "false" });
    var voir = h("button", { type: "button", classe: "b b-clair", texte: "Afficher", "aria-label": "Afficher le mot de passe", onclick: function () { var v = cMdp.type === "password"; cMdp.type = v ? "text" : "password"; voir.textContent = v ? "Masquer" : "Afficher"; voir.setAttribute("aria-label", v ? "Masquer le mot de passe" : "Afficher le mot de passe"); } });
    var b = h("button", { type: "submit", classe: "b b-vert b-large", texte: "Se connecter" });
    app.appendChild(h("div", { classe: "connexion" }, [
      h("img", { classe: "logo", src: "/img/logo-hd.jpg", alt: "Erquy en Scène" }), h("h1", { texte: "Espace administrateur" }),
      info ? h("p", { classe: "message info", texte: info }) : h("p", { classe: "sous", texte: "Connectez-vous pour modifier votre site." }),
      h("form", { novalidate: true, onsubmit: function (e) {
        e.preventDefault(); err.hidden = true;
        var refus = function (t) { err.textContent = t; err.hidden = false; };
        if (!cId.value.trim() || !cMdp.value.trim()) return refus("Écrivez votre identifiant et votre mot de passe.");
        b.disabled = true; b.textContent = "Connexion…";
        appel("POST", "/api/connexion", { identifiant: cId.value, motdepasse: cMdp.value }).then(demarrer).catch(function (x) { refus(x.message); b.disabled = false; b.textContent = "Se connecter"; });
      } }, [h("div", { classe: "champ" }, [h("label", { "for": "identifiant", texte: "Identifiant" }), cId]), h("div", { classe: "champ" }, [h("label", { "for": "motdepasse", texte: "Mot de passe" }), h("div", { classe: "mdp" }, [cMdp, voir])]), err, b]),
      h("p", { classe: "oubli" }, ["Mot de passe oublié ? Contactez ", h("a", { href: AGENCE, target: "_blank", rel: "noopener", texte: "AssoVisible" })])]));
    cId.focus();
  }
  $("deconnexion").addEventListener("click", function () {
    var t = etat.sale ? ["Vos changements non enregistrés sur cette page seront perdus."] : etat.enAttente.length ? ["Vos modifications enregistrées ne sont pas encore en ligne. Elles restent gardées : vous pourrez les mettre en ligne à votre prochaine connexion."] : null;
    (t ? demander({ titre: "Se déconnecter ?", texte: t, oui: "Oui, me déconnecter", non: "Rester" }) : Promise.resolve(true)).then(function (ok) {
      if (!ok) return;
      appel("POST", "/api/deconnexion").catch(function () {}).then(function () { etat.route = ""; history.replaceState(null, "", "/admin/"); vueConnexion("Vous êtes déconnecté. À bientôt !"); });
    });
  });

  /* ================= Navigation ================= */
  function aller(hash) { if (location.hash === hash) afficher(); else { etat.sansEffacer = true; location.hash = hash; } }
  function afficher() {
    if (!etat.contenu) return;
    etat.sale = false; etat.route = location.hash || "#menu";
    var p = decodeURIComponent(etat.route.slice(1)).split("/"), v = p[0], id = p[1];
    vider(app);
    if (v === "spectacles") { if (id) vueSpectacle(id); else vueSpectacles(); }
    else if (LISTES[v]) { if (id) vueElement(v, id); else vueListe(v); }
    else if (RUBRIQUES[v]) RUBRIQUES[v]();
    else vueMenu();
    var t = app.querySelector("h1"); document.title = (t ? t.textContent + " | " : "") + "Espace administrateur";
    window.scrollTo({ top: 0 });
    app.focus({ preventScroll: true });
  }
  window.addEventListener("hashchange", function () {
    if (!etat.contenu || location.hash === etat.route) return;
    var cible = location.hash;
    if (etat.sale) {
      history.replaceState(null, "", etat.route);
      if (boite.open) return;
      demander({ titre: "Quitter sans enregistrer ?", texte: ["Vos changements sur cette page seront perdus."], oui: "Oui, quitter", non: "Rester sur la page", danger: true }).then(function (ok) { if (ok) { etat.sale = false; location.hash = cible; } });
      return;
    }
    if (!etat.sansEffacer) effacerMessage();
    etat.sansEffacer = false;
    afficher();
  });
  window.addEventListener("beforeunload", function (e) { if (etat.sale) { e.preventDefault(); e.returnValue = ""; } });

  function demarrer() {
    return appel("GET", "/api/session").then(function (s) {
      if (!s.configure) { vider(app); app.appendChild(h("p", { classe: "vide", texte: "L'espace administrateur n'est pas encore configuré. Contactez AssoVisible : assovisible.fr/contact." })); return; }
      if (!s.connecte) return vueConnexion();
      return charger().then(function () { document.body.classList.remove("page-connexion"); entete.hidden = false; afficher(); });
    });
  }
  demarrer().catch(function (e) { if (e.expire) return vueConnexion(); vider(app); app.appendChild(h("p", { classe: "vide", texte: e.message })); });
})();
