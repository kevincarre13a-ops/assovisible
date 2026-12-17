(function () {
  var D = window.DS89 || {};
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var esc = function (t) { return String(t == null ? "" : t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var MOIS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];

  function dateParts(iso) {
    if (!iso) return null;
    var p = iso.split("-");
    return { j: parseInt(p[2], 10), m: MOIS[parseInt(p[1], 10) - 1], a: p[0] };
  }
  function fmt(iso) { var d = dateParts(iso); return d ? d.j + " " + d.m + " " + d.a : "Date à confirmer"; }

  /* Burger */
  var b = $(".burger"), nav = $("#nav");
  if (b && nav) {
    b.addEventListener("click", function () {
      var o = nav.classList.toggle("open");
      b.setAttribute("aria-expanded", o);
    });
    $$("a", nav).forEach(function (a) { a.addEventListener("click", function () { nav.classList.remove("open"); b.setAttribute("aria-expanded", false); }); });
  }

  /* Visionneuse photo plein écran (clic, flèches, Échap) */
  function lightbox(el) {
    var lb = document.createElement("div");
    lb.className = "lb"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true"); lb.setAttribute("aria-label", "Photo agrandie");
    lb.innerHTML = '<button type="button" class="lb-x" aria-label="Fermer">×</button><button type="button" class="lb-p" aria-label="Photo précédente">‹</button><figure><img alt=""><figcaption></figcaption></figure><button type="button" class="lb-n" aria-label="Photo suivante">›</button>';
    document.body.appendChild(lb);
    var img = $("img", lb), cap = $("figcaption", lb), cur = 0, last = null;
    function list() { return $$(".shot[data-src]", el).filter(function (s) { return s.style.display !== "none"; }); }
    function show(i) { var l = list(); if (!l.length) return; cur = (i + l.length) % l.length; img.src = l[cur].dataset.src; img.alt = l[cur].dataset.t; cap.textContent = l[cur].dataset.t + " — " + (cur + 1) + " / " + l.length; }
    function open(s) { last = s; show(list().indexOf(s)); lb.classList.add("on"); document.body.style.overflow = "hidden"; $(".lb-x", lb).focus(); }
    function close() { lb.classList.remove("on"); document.body.style.overflow = ""; if (last) last.focus(); }
    el.addEventListener("click", function (e) { var s = e.target.closest(".shot[data-src]"); if (s) open(s); });
    el.addEventListener("keydown", function (e) { var s = e.target.closest(".shot[data-src]"); if (s && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); open(s); } });
    lb.addEventListener("click", function (e) {
      if (e.target.closest(".lb-p")) show(cur - 1); else if (e.target.closest(".lb-n")) show(cur + 1); else if (e.target === lb || e.target.closest(".lb-x")) close();
    });
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("on")) return;
      if (e.key === "Escape") close(); else if (e.key === "ArrowLeft") show(cur - 1); else if (e.key === "ArrowRight") show(cur + 1);
    });
    var x0 = null;
    lb.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (e) { if (x0 == null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1)); x0 = null; }, { passive: true });
  }

  /* Rendus pilotés par les données */
  var R = {
    activites: function (el) {
      var lim = parseInt(el.getAttribute("data-limit") || "99", 10), full = el.hasAttribute("data-full");
      el.innerHTML = (D.activites || []).slice(0, lim).map(function (a) {
        var det = full ? '<dl><dt>Public</dt><dd>' + esc(a.public) + '</dd><dt>Jours</dt><dd>' + esc(a.jours) + '</dd><dt>Horaires</dt><dd>' + esc(a.horaires) + '</dd><dt>Lieu</dt><dd>' + esc(a.lieu) + '</dd><dt>Tarif</dt><dd>' + esc(a.tarif) + '</dd></dl>' : "";
        var wait = a.placeholder && full ? '<p class="wait">Informations pratiques en attente de confirmation par le club.</p>' : "";
        var im = a.img ? '<div class="cimg"><img loading="lazy" src="' + esc(a.img) + '" alt=""></div>' : "";
        return '<article class="card tilt rv' + (a.img ? " has-img" : "") + '">' + im + '<span class="tag o">' + esc(a.sous) + '</span><h3>' + esc(a.titre) + '</h3><p>' + esc(a.texte) + '</p>' + det + wait + '</article>';
      }).join("");
    },
    agenda: function (el) {
      var arch = el.getAttribute("data-archive") === "true";
      var items = (D.agenda || []).filter(function (e) { return !!e.archive === arch; });
      if (!items.length) { el.innerHTML = '<p class="wait">Aucun rendez-vous pour le moment.</p>'; return; }
      el.innerHTML = items.map(function (e) {
        return '<div class="row rv"><b>' + esc(e.titre) + '</b><span class="meta">' + esc(e.dateTexte || fmt(e.date)) + ' · ' + esc(e.lieu) + '</span><span>' + esc(e.texte) + '</span>' + (e.placeholder ? '<span class="wait">Texte d\'attente</span>' : "") + '</div>';
      }).join("");
    },
    next: function (el) {
      var e = (D.agenda || []).filter(function (x) { return !x.archive; })[0];
      if (!e) { el.innerHTML = '<p class="wait">Prochain rendez-vous à venir.</p>'; return; }
      var d = dateParts(e.date);
      el.innerHTML = '<div class="next rv"><div class="date">' + (d ? d.j + "<small>" + d.m + " " + d.a + "</small>" : "À venir<small>date à confirmer</small>") + '</div><div class="body"><span class="kicker">Prochain événement</span><h3>' + esc(e.titre) + '</h3><p>' + esc(e.lieu) + ' — ' + esc(e.texte) + '</p><a class="btn" href="agenda.html">Voir l\'agenda</a></div></div>';
    },
    resultats: function (el) {
      var r = D.resultats || [];
      if (!r.length) { el.innerHTML = '<div class="card"><h3>Résultats à venir</h3><p>Les scores, classements et comptes rendus de tournois seront publiés ici dès que le club les aura communiqués.</p><p class="wait">Texte d\'attente — à remplacer dans data/data.js.</p></div>'; return; }
      el.innerHTML = r.map(function (x) { return '<div class="row rv"><b>' + esc(x.score) + '</b><span class="meta">' + esc(fmt(x.date)) + ' · ' + esc(x.competition) + '</span><span>' + esc(x.texte || "") + '</span></div>'; }).join("");
    },
    actus: function (el) {
      var lim = parseInt(el.getAttribute("data-limit") || "99", 10);
      el.innerHTML = (D.actus || []).slice(0, lim).map(function (a) {
        return '<article class="card tilt rv' + (a.img ? " has-img" : "") + '">' + (a.img ? '<div class="cimg"><img loading="lazy" src="' + esc(a.img) + '" alt=""></div>' : "") + '<span class="tag ' + (a.placeholder ? "g" : "") + '">' + esc(a.date ? fmt(a.date) : "Actualité") + '</span><h3>' + esc(a.titre) + '</h3><p>' + esc(a.texte) + '</p>' +
          (a.lien ? '<a class="more" rel="noopener" target="_blank" href="' + esc(a.lien) + '">' + esc(a.lienTexte || "En savoir plus") + ' →</a>' : "") +
          (a.placeholder ? '<p class="wait">Texte d\'attente</p>' : "") + '</article>';
      }).join("");
    },
    galerie: function (el) {
      var g = D.galerie || [], cats = ["Tout"];
      g.forEach(function (x) { if (cats.indexOf(x.categorie) < 0) cats.push(x.categorie); });
      var f = $("#filters");
      if (f) f.innerHTML = cats.map(function (c, i) { return '<button type="button" class="' + (i ? "" : "on") + '" data-c="' + esc(c) + '">' + esc(c) + '</button>'; }).join("");
      el.innerHTML = g.map(function (x) {
        var inner = x.src ? '<img loading="lazy" src="' + esc(x.src) + '" alt="' + esc(x.alt || x.titre) + '">' : '<span class="ph">Photo à ajouter</span>';
        return '<figure class="shot rv" data-c="' + esc(x.categorie) + '" style="margin:0"' + (x.src ? ' tabindex="0" role="button" aria-label="Agrandir : ' + esc(x.titre) + '" data-src="' + esc(x.src) + '" data-t="' + esc(x.titre) + '"' : "") + '>' + inner + '<figcaption>' + esc(x.categorie) + ' · ' + esc(x.titre) + '</figcaption></figure>';
      }).join("");
      lightbox(el);
      if (f) f.addEventListener("click", function (e) {
        var t = e.target.closest("button"); if (!t) return;
        $$("button", f).forEach(function (x) { x.classList.toggle("on", x === t); });
        $$(".shot", el).forEach(function (s) { s.style.display = (t.dataset.c === "Tout" || s.dataset.c === t.dataset.c) ? "" : "none"; });
      });
    },
    strip: function (el) {
      var g = (D.galerie || []).filter(function (x) { return x.src && x.categorie !== "Affiches"; }).slice(0, 10);
      if (!g.length) { el.style.display = "none"; return; }
      var h = g.map(function (x) { return '<img loading="lazy" src="' + esc(x.src) + '" alt="' + esc(x.titre) + '">'; }).join("");
      el.innerHTML = '<div class="strip-in">' + h + h.replace(/alt="[^"]*"/g, 'alt=""') + '</div>';
    },
    videos: function (el) {
      el.innerHTML = (D.videos || []).map(function (v) {
        return '<a class="video rv" target="_blank" rel="noopener" href="' + esc(v.lien) + '"><span class="vbg" style="background-image:url(\'' + esc(v.img) + '\')"></span><span class="play" aria-hidden="true"></span><b>' + esc(v.titre) + '</b><small>Voir la vidéo sur Dailymotion</small></a>';
      }).join("");
    },
    bureau: function (el) {
      el.innerHTML = (D.bureau || []).map(function (m) {
        var ini = m.nom.indexOf("À") === 0 ? "?" : m.nom.split(" ").map(function (w) { return w[0]; }).slice(0, 2).join("");
        return '<div class="card tilt rv"><div class="avatar">' + esc(ini) + '</div><h3>' + esc(m.nom) + '</h3><p>' + esc(m.role) + '</p></div>';
      }).join("");
    },
    chiffres: function (el) {
      el.innerHTML = (D.chiffres || []).map(function (c) {
        var v = c.value;
        if (c.calc === "anciennete") v = new Date().getFullYear() - ((D.club || {}).creation || new Date().getFullYear());
        if (c.calc === "savoirFaire") v = (D.savoirFaire || []).length;
        return '<div class="stat rv"><div class="n" ' + (v == null ? "" : 'data-count="' + v + '" data-prefix="' + esc(c.prefix || "") + '"') + '>' + (v == null ? "—" : "0") + '</div><p>' + esc(c.label) + '</p></div>';
      }).join("");
    },
    histoire: function (el) {
      el.innerHTML = (D.histoire || []).map(function (h) {
        return '<div class="tl rv"><div class="y"><em>' + esc(h.annee) + '</em></div><h3>' + esc(h.titre) + '</h3><p style="margin:0">' + esc(h.texte) + '</p></div>';
      }).join("");
    },
    chips: function (el) {
      el.innerHTML = (D.savoirFaire || []).map(function (s) { return "<span>" + esc(s) + "</span>"; }).join("");
    },
    ticker: function (el) {
      var t = ["Depuis 2012", "Yonne · 89", "Cécifoot", "Foot and the Basket", "Tournoi vétérans", "Walking football"].concat(D.savoirFaire || []);
      var s = t.map(function (x) { return "<span>" + esc(x) + "</span>"; }).join("");
      el.innerHTML = "<div>" + s + s + "</div>";
    }
  };
  $$("[data-render]").forEach(function (el) { var fn = R[el.getAttribute("data-render")]; if (fn) fn(el); });

  /* Photo plein écran du héro (data.hero) */
  var ph = $(".hero .photo");
  if (ph && D.hero) { ph.style.backgroundImage = "url('" + D.hero + "')"; ph.classList.add("has-img"); }
  var yr = $("#y"); if (yr) yr.textContent = new Date().getFullYear();

  /* Apparition + compteurs */
  function count(el) {
    var end = parseInt(el.getAttribute("data-count"), 10), t0 = null;
    function step(t) { if (!t0) t0 = t; var p = Math.min((t - t0) / 1400, 1); el.textContent = (el.getAttribute("data-prefix") || "") + Math.round(end * (1 - Math.pow(1 - p, 3))).toLocaleString("fr-FR"); if (p < 1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  }
  var els = $$(".rv");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        var n = $("[data-count]", e.target); if (n) count(n);
        io.unobserve(e.target);
      });
    }, { threshold: .15 });
    els.forEach(function (e) { io.observe(e); });
  } else {
    els.forEach(function (e) { e.classList.add("in"); var n = $("[data-count]", e); if (n) n.textContent = (n.getAttribute("data-prefix") || "") + parseInt(n.getAttribute("data-count"), 10).toLocaleString("fr-FR"); });
  }

  /* Effets : barre de progression, header compact, parallaxe du héro, cartes en relief, retour en haut */
  var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var bar = document.createElement("div"); bar.className = "progress"; document.body.appendChild(bar);
  var top = document.createElement("a"); top.className = "totop"; top.href = "#main"; top.setAttribute("aria-label", "Revenir en haut de la page"); top.textContent = "↑"; document.body.appendChild(top);
  var head = $(".site-header"), hin = $(".hero-in"), tick = false;
  function onScroll() {
    tick = false;
    var y = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = "scaleX(" + (max > 0 ? Math.min(y / max, 1) : 0) + ")";
    if (head) head.classList.toggle("scrolled", y > 30);
    top.classList.toggle("on", y > 700);
    if (!calm && y < window.innerHeight) {
      if (ph) ph.style.transform = "translateY(" + y * .28 + "px) scale(1.08)";
      if (hin) { hin.style.transform = "translateY(" + y * .12 + "px)"; hin.style.opacity = Math.max(1 - y / (window.innerHeight * .85), 0); }
    }
  }
  window.addEventListener("scroll", function () { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();
  if (!calm && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    $$(".tilt").forEach(function (c) {
      c.addEventListener("mousemove", function (e) {
        var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        c.style.transform = "perspective(900px) rotateX(" + (-y * 6) + "deg) rotateY(" + (x * 8) + "deg) translateY(-8px)";
      });
      c.addEventListener("mouseleave", function () { c.style.transform = ""; });
    });
  }
  /* Titre du héro : apparition mot par mot */
  var h1 = $(".hero h1");
  if (h1 && !calm) {
    var i = 0;
    (function split(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var f = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (w) {
            if (!w.trim()) { f.appendChild(document.createTextNode(w)); return; }
            var sp = document.createElement("span"); sp.className = "w"; sp.style.animationDelay = (.15 + i++ * .12) + "s"; sp.textContent = w; f.appendChild(sp);
          });
          node.replaceChild(f, n);
        } else if (n.nodeType === 1) split(n);
      });
    })(h1);
  }

  /* Formulaire Netlify en AJAX */
  var form = $("#contact-form");
  if (form) form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var out = $("#form-msg");
    fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams(new FormData(form)).toString() })
      .then(function (r) { if (!r.ok) throw 0; window.location.href = "/merci"; })
      .catch(function () { out.textContent = "L'envoi a échoué. Écrivez-nous directement à " + (D.club ? D.club.email : "") + "."; });
  });
})();
