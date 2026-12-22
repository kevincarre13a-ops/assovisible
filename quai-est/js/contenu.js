/* Quai Est — contenus modifiables depuis l'espace administration.
   Chaque page contient déjà son contenu d'origine ; ce script applique par-dessus ce que
   l'association a publié. Si le serveur ne répond pas, le contenu d'origine reste affiché. */
(function () {
  'use strict';
  var d = document, KEY = 'qe_contenu_v1';
  var has = function (o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); };
  var $$ = function (s, c) { return [].slice.call((c || d).querySelectorAll(s)); };
  var EDIT = /[?&]edition=1/.test(location.search) && window.parent !== window;
  var PAGE = (location.pathname.split('/').pop() || 'index').replace(/\.html$/, '') || 'index';

  /* ------------------------------------------------ outils */
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function url(u) { u = String(u || ''); return /^\s*(javascript|data|vbscript):/i.test(u) ? '' : u; }
  var MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  var MC = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
  var JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
  function pd(s) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ''); return m ? new Date(+m[1], m[2] - 1, +m[3]) : null; }
  function j(x) { return x.getDate() + (x.getDate() === 1 ? 'er' : ''); }
  function dateFr(s) { var x = pd(s); return x ? j(x) + ' ' + MOIS[x.getMonth()] + ' ' + x.getFullYear() : ''; }
  function periode(a, b) {
    var x = pd(a), y = pd(b); if (!x) return '';
    var f = function (z, m, an) { return JOURS[z.getDay()] + ' ' + j(z) + (m ? ' ' + MOIS[z.getMonth()] : '') + (an ? ' ' + z.getFullYear() : ''); };
    if (!y || +y === +x) return 'Le ' + f(x, 1, 1);
    var an = x.getFullYear() !== y.getFullYear();
    return 'Du ' + f(x, an || x.getMonth() !== y.getMonth(), an) + ' au ' + f(y, 1, 1);
  }
  function today() { var t = new Date(); t.setHours(0, 0, 0, 0); return t; }
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); }
  // texte long d'une actualité : paragraphes, listes à tirets, **gras** et adresses cliquables
  function riche(t) {
    var inl = function (s) {
      return esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        .replace(/(https?:\/\/[^\s<]+[^\s<.,;:!?)»])/g, '<a href="$1" target="_blank" rel="noopener">$1</a>')
        .replace(/([\w.+-]+@[\w-]+\.[\w.-]*\w)/g, '<a href="mailto:$1">$1</a>');
    };
    return String(t || '').replace(/\r/g, '').split(/\n\s*\n/).filter(function (p) { return p.trim(); }).map(function (p) {
      var l = p.trim().split('\n');
      if (l.every(function (x) { return /^\s*[-•]\s+/.test(x); })) return '<ul>' + l.map(function (x) { return '<li>' + inl(x.replace(/^\s*[-•]\s+/, '')) + '</li>'; }).join('') + '</ul>';
      return '<p>' + l.map(inl).join('<br>') + '</p>';
    }).join('');
  }

  /* ------------------------------------------------ cartes */
  function newsHref(n) { return n.body ? 'article.html?id=' + encodeURIComponent(n.id) : url(n.href); }
  function carteActu(n) {
    var h = newsHref(n), ext = /^https?:/i.test(h) ? ' target="_blank" rel="noopener"' : '';
    var img = n.image || 'img/logo-quai-est-biennale-koltes.png', logo = n.logo || !n.image;
    return '<' + (h ? 'a href="' + esc(h) + '"' + ext : 'div') + ' class="card rv in"><div class="media"><img src="' + esc(url(img)) + '" alt="" loading="lazy"' + (logo ? ' style="object-fit:contain;background:#fff;padding:14%"' : '') + '></div><div class="body"><time datetime="' + esc(n.date) + '">' + esc([n.tag, n.label || dateFr(n.date)].filter(Boolean).join(' · ')) + '</time><h3>' + esc(n.title) + '</h3>' + (n.text ? '<p>' + esc(n.text).replace(/\n/g, '<br>') + '</p>' : '') + (h ? '<span class="go">Lire</span></div></a>' : '</div></div>');
  }
  function carteEvt(e) {
    var x = pd(e.date), img = url(e.image || 'img/une-koltes.webp'); if (!x) return '';
    if (!/^(\/|https?:)/.test(img)) img = '/' + img;
    var h = url(e.href);
    return '<article class="ev rv in" style="--bg:url(&quot;' + esc(img.replace(/["()\\]/g, '')) + '&quot;)"><div class="date"><b>' + x.getDate() + '</b><span>' + MC[x.getMonth()] + ' ' + x.getFullYear() + '</span></div><span class="place">' + esc([e.place, e.time].filter(Boolean).join(' · ')) + '</span><h3>' + esc(e.title) + '</h3><div class="more">' + (e.text ? '<p>' + esc(e.text).replace(/\n/g, '<br>') + '</p>' : '') + (h ? '<a href="' + esc(h) + '"' + (/^https?:/i.test(h) ? ' target="_blank" rel="noopener"' : '') + '>En savoir plus →</a>' : '') + '</div></article>';
  }
  function fig(p, avecAnnee) {
    var c = (avecAnnee && p.ed ? p.ed + ' — ' : '') + (p.alt || 'Photo');
    return '<figure class="rv in" data-ed="' + esc(p.ed) + '" data-cat="' + esc(p.cat) + '"><button type="button" data-zoom="' + esc(url(p.src)) + '" data-alt="' + esc(c) + '" data-credit="' + esc(p.credit) + '"><img src="' + esc(url(p.thumb || p.src)) + '" alt="' + esc(c) + '" loading="lazy"></button><figcaption>' + esc(c) + (p.credit ? '<small>' + esc(p.credit) + '</small>' : '') + '</figcaption></figure>';
  }
  var parDate = function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : 0; };
  var tete = function (k, t) { return '<div class="sec-head rv in"><div><div class="kicker">' + k + '</div><h2>' + t + '</h2></div></div>'; };

  window.QE = { carteActu: carteActu, carteEvt: carteEvt, fig: fig, periode: periode, dateFr: dateFr, riche: riche, esc: esc };
  if (!d.getElementById('main')) return; // utilisé comme bibliothèque par l'espace administration

  /* ------------------------------------------------ repérage des textes et images modifiables */
  var CHOIX = 'h1,h2,h3,h4,p,li,figcaption,a.btn,a.more,.kicker,.tag,.where,.when,.dates,.callout,.placeholder,td,th,.facts b,.facts span,.poster span';
  var BLOCS = 'p,div,ul,ol,li,h1,h2,h3,h4,h5,img,figure,table,button,form,article,section,svg,a.btn,input,address';
  var HORS = '[data-live],form,.site-header,button,.lightbox,.crumbs';
  var textes = [], images = [];
  (function reperer() {
    var pris = new Set(), nb = {};
    function cle(k) { nb[k] = (nb[k] || 0) + 1; return nb[k] > 1 ? k + '-' + nb[k] : k; }
    function zone(el) { return el.closest('.site-footer,.newsletter,.timeline') ? 'commun' : PAGE; }
    $$('#main ' + CHOIX.split(',').join(',#main ') + ',.site-footer .foot-brand p').forEach(function (el) {
      if (el.closest(HORS) || el.querySelector(BLOCS)) return;
      for (var p = el.parentElement; p; p = p.parentElement) if (pris.has(p)) return;
      var h = el.innerHTML.replace(/\s+/g, ' ').trim(); if (!h) return;
      pris.add(el);
      textes.push({ el: el, z: zone(el), k: cle('t-' + zone(el).charAt(0) + '-' + hash(h.replace(/ href="[^"]*"/g, ''))), html: el.innerHTML, href: el.getAttribute('href') });
    });
    $$('#main img').forEach(function (el) {
      if (el.closest(HORS)) return;
      var s = el.getAttribute('src');
      images.push({ el: el, z: zone(el), k: cle('i-' + hash(s)), src: s });
    });
    $$('.page-hero .bg,.hero-photo').forEach(function (el) { images.push({ el: el, z: PAGE, k: 'fond', bg: true, src: '' }); });
  })();
  var vivants = $$('[data-live]').map(function (el) { return { el: el, nom: el.getAttribute('data-live'), html: el.innerHTML, hidden: el.hidden, cd: el.getAttribute('data-countdown') }; });
  var liensMail = $$('a[href^="mailto:quai.est.koltes"]').filter(function (a) { return !a.closest('[data-live]'); }).map(function (a) { return { el: a, txt: a.textContent }; });
  var liensFb = $$('a[href="https://www.facebook.com/BiennaleKoltes"]');

  /* ------------------------------------------------ application du contenu publié */
  function poserTexte(t, v) {
    t.el.innerHTML = v;
    var vide = !v.replace(/<br>|&nbsp;|\s/g, '');
    t.el.classList.toggle('qe-vide', vide);
    if (t.el.classList.contains('placeholder')) t.el.classList.toggle('rempli', v !== t.html && !vide);
  }
  function poserImage(i, u) {
    if (i.bg) {
      if (i.el.classList.contains('bg')) { if (u) i.el.parentNode.style.setProperty('--hero', 'url("' + u.replace(/"/g, '') + '")'); else if (i.orig !== undefined) i.el.parentNode.style.setProperty('--hero', i.orig); }
      else i.el.style.backgroundImage = u ? 'url("' + u.replace(/"/g, '') + '")' : '';
      return;
    }
    if (i.el.getAttribute('src') !== (u || i.src)) i.el.setAttribute('src', u || i.src);
    var a = i.el.parentNode; if (a && a.tagName === 'A' && /\.(webp|jpe?g|png)$/i.test(a.getAttribute('href') || '')) a.setAttribute('href', u || i.src);
  }
  images.forEach(function (i) { if (i.bg && i.el.classList.contains('bg')) i.orig = i.el.parentNode.style.getPropertyValue('--hero'); });

  function appliquer(c) {
    c = c || {};
    var pages = c.pages || {}, st = c.settings, p;
    textes.forEach(function (t) {
      p = pages[t.z] || {};
      poserTexte(t, has(p.t, t.k) ? p.t[t.k] : t.html);
      if (t.href !== null) t.el.setAttribute('href', has(p.h, t.k) ? url(p.h[t.k]) : t.href);
    });
    images.forEach(function (i) { p = pages[i.z] || {}; poserImage(i, has(p.i, i.k) ? url(p.i[i.k]) : ''); });
    vivants.forEach(function (v) {
      var el = v.el, h = null;
      if (v.nom === 'news-home' && c.news) h = c.news.slice().sort(parDate).slice(0, 3).map(carteActu).join('');
      if (v.nom === 'news-all' && c.news) {
        var an = '', o = '';
        c.news.slice().sort(parDate).forEach(function (n) {
          var y = (n.date || '').slice(0, 4) || 'À la une';
          if (y !== an) { o += (an ? '</div>' : '') + '<div class="sec-head rv in" style="margin-top:3.5rem"><h2 style="font-size:clamp(3rem,8vw,5.5rem);color:var(--red);margin:0">' + esc(y) + '</h2></div><div class="cards">'; an = y; }
          o += carteActu(n);
        });
        h = o + (an ? '</div>' : '<p class="lede">Aucune actualité pour le moment.</p>');
      }
      if (v.nom === 'events' && c.events) {
        var t0 = today(), av = c.events.filter(function (e) { return pd(e.date) >= t0; }).sort(function (a, b) { return -parDate(a, b); }), ps = c.events.filter(function (e) { return pd(e.date) < t0; }).sort(parDate).slice(0, 8);
        h = (av.length ? tete('Agenda', 'Prochains rendez-vous') + '<div class="ev-grid" style="margin-bottom:3.5rem">' + av.map(carteEvt).join('') + '</div>' : '') + (ps.length ? tete('Retour sur', 'Derniers rendez-vous') + '<div class="ev-grid" style="margin-bottom:3.5rem">' + ps.map(carteEvt).join('') + '</div>' : '');
      }
      if (v.nom === 'photos' && c.photos) h = c.photos.slice().sort(function (a, b) { return a.ed < b.ed ? 1 : a.ed > b.ed ? -1 : 0; }).map(function (x) { return fig(x, true); }).join('');
      if (v.nom === 'photos-ed') {
        el.innerHTML = v.html;
        if (c.photos) {
          var y = el.getAttribute('data-year-ed');
          $$('figure', el).forEach(function (f) { var b = f.querySelector('[data-zoom]'); if (b && /img\/ph\//.test(b.getAttribute('data-zoom'))) f.remove(); });
          el.insertAdjacentHTML('beforeend', c.photos.filter(function (x) { return x.ed === y && /(^|\/)(img\/ph|media)\//.test(x.src); }).map(function (x) { return fig(x); }).join(''));
        }
        var sec = el.closest('[data-live="photos-sec"]'); if (sec) sec.hidden = !el.querySelector('figure');
        return;
      }
      if (v.nom === 'photos-sec') return;
      if (v.nom === 'banner') { el.innerHTML = v.html; el.hidden = !!(st && st.banner && !(st.banner.on && st.banner.text)); if (st && st.banner && st.banner.on) h = '<span>' + esc(st.banner.text) + '</span>' + (st.banner.btn && st.banner.href ? '<a href="' + esc(url(st.banner.href)) + '">' + esc(st.banner.btn) + '</a>' : ''); }
      if (v.nom === 'address' && st && st.contact) h = esc(st.contact.address).split('\n').map(function (l, i) { return i ? l : '<strong>' + l + '</strong>'; }).join('<br>') + '<br><a href="mailto:' + esc(st.contact.email) + '">' + esc(st.contact.email) + '</a>';
      if (v.nom === 'next') {
        el.innerHTML = v.html;
        if (v.cd) el.setAttribute('data-countdown', v.cd);
        prochaine(el, st && st.next);
        return;
      }
      if (v.nom === 'article') { article(el, c, arguments); return; }
      if (h === null) { if (el.innerHTML !== v.html) el.innerHTML = v.html; } else if (el.innerHTML !== h) el.innerHTML = h;
    });
    var ct = st && st.contact;
    liensMail.forEach(function (m) { m.el.setAttribute('href', 'mailto:' + (ct && ct.email || m.txt)); if (/@/.test(m.txt)) m.el.textContent = ct && ct.email || m.txt; });
    liensFb.forEach(function (a) { a.setAttribute('href', ct && ct.facebook ? url(ct.facebook) : 'https://www.facebook.com/BiennaleKoltes'); });
    // les blocs réécrits ne sont plus suivis par l'animation d'apparition : on les montre tout de suite
    $$('[data-live] .rv').forEach(function (x) { x.classList.add('in'); });
    d.dispatchEvent(new CustomEvent('qe:contenu'));
  }
  function prochaine(el, n) {
    var box = el.classList.contains('next-box');
    var debut = n ? n.start : '2027-11-12', fin = n ? (n.end || n.start) : '2027-11-27';
    if (n) {
      var titre = periode(n.start, n.end) || 'Dates à venir', lib = 'Prochaine Biennale' + (n.num ? ' · ' + n.num : '');
      if (box) {
        el.querySelector('.big').textContent = (n.start || '').slice(0, 4) || '…';
        el.querySelector('.kicker').textContent = lib; el.querySelector('h2').textContent = titre;
        el.querySelector('p').innerHTML = esc(n.text).replace(/\n/g, '<br>');
      } else { el.querySelector('.cd-label').textContent = lib; el.querySelector('.nx-date').textContent = titre; el.setAttribute('data-countdown', n.start ? n.start + 'T00:00:00' : ''); }
    }
    if (!box) {
      var t = today(), a = pd(debut), b = pd(fin), row = el.querySelector('.cd-row');
      el.hidden = !!(b && b < t);
      if (!a) row.hidden = true;
      else if (a <= t) { row.hidden = true; el.querySelector('.cd-label').textContent = 'C’est en ce moment !'; } else row.hidden = false;
    }
  }
  var fini = false;
  function article(el, c) {
    var id = (/[?&]id=([\w-]+)/.exec(location.search) || [])[1], n = (c.news || []).filter(function (x) { return x.id === id; })[0], box = el.querySelector('.narrow');
    if (!n) { if (fini) box.innerHTML = '<div class="crumbs"><a href="index.html">Accueil</a> / <a href="actu.html">Actu</a></div><h1>Actualité introuvable</h1><p>Cette actualité n’existe plus.</p><p><a class="btn" href="actu.html">Voir toutes les actualités</a></p>'; return; }
    d.title = n.title + ' — Quai Est · Biennale Koltès';
    box.innerHTML = '<div class="crumbs"><a href="index.html">Accueil</a> / <a href="actu.html">Actu</a></div><div class="kicker">' + esc([n.tag, n.label || dateFr(n.date)].filter(Boolean).join(' · ')) + '</div><h1>' + esc(n.title) + '</h1>' + (n.text ? '<p class="lede">' + esc(n.text).replace(/\n/g, '<br>') + '</p>' : '') + (n.image && !n.logo ? '<img class="art-img" src="' + esc(url(n.image)) + '" alt="">' : '') + '<div class="prose">' + riche(n.body) + '</div>' + (n.href ? '<p><a class="btn" href="' + esc(url(n.href)) + '">En savoir plus <span class="arr">→</span></a></p>' : '') + '<p style="margin-top:2.5rem"><a class="more" href="actu.html">← Toutes les actualités</a></p>';
  }

  /* ------------------------------------------------ chargement */
  if (EDIT) { demarrerEdition(); }
  else {
    var cache = null; try { cache = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
    appliquer(cache);
    if (window.fetch) fetch('/api/content', { cache: 'no-cache' }).then(function (r) { return r.ok && /json/.test(r.headers.get('content-type') || '') ? r.json() : Promise.reject(); }).then(function (c) {
      fini = true;
      if (!cache || cache.rev !== c.rev || d.querySelector('[data-live="article"]')) appliquer(c);
      try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {}
    }).catch(function () { fini = true; if (d.querySelector('[data-live="article"]')) appliquer(cache); });
  }

  /* ------------------------------------------------ mode « modifier la page » (dans l'espace administration) */
  function demarrerEdition() {
    var contenu = {}, chg = { t: {}, i: {}, h: {} }, actif = null, barre;
    var dire = function (m) { m.qe = 1; window.parent.postMessage(m, location.origin); };
    d.documentElement.classList.add('qe-edition');
    var css = d.createElement('style');
    css.textContent = '.qe-edition .rv{opacity:1!important;transform:none!important}.qe-edition .placeholder{display:block!important}' +
      '.qe-t{cursor:text!important;outline:2px dashed transparent;outline-offset:5px;transition:outline-color .15s,background .15s;border-radius:2px}.qe-t:hover{outline-color:#d71806;background:rgba(215,24,6,.06)}.qe-t[contenteditable]{outline:3px solid #d71806;background:#fff!important;color:#17130f!important}' +
      '.qe-mod{box-shadow:-6px 0 0 -1px #1d8a4b}.qe-vide::before{content:"(texte vide — cliquez pour écrire)";opacity:.55;font-style:italic}.qe-edition .qe-vide{display:block!important}' +
      '.qe-i{cursor:pointer!important;transition:outline-color .15s;outline:4px dashed transparent;outline-offset:-4px}.qe-i:hover{outline-color:#d71806}' +
      '.qe-photo{position:absolute;z-index:90;background:#d71806;color:#fff;font:700 16px/1 "Barlow",sans-serif;padding:12px 16px;border:0;border-radius:999px;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.35)}' +
      '.qe-barre{position:absolute;z-index:400;display:flex;flex-wrap:wrap;gap:6px;background:#17130f;padding:8px;border-radius:10px;box-shadow:0 12px 30px rgba(0,0,0,.4);max-width:calc(100vw - 16px)}.qe-barre button{font:600 16px/1 "Barlow",sans-serif;min-height:42px;min-width:42px;padding:0 12px;border:0;border-radius:7px;background:#38322b;color:#fff;cursor:pointer}.qe-barre button:hover{background:#5a5247}.qe-barre .ok{background:#1d8a4b}.qe-barre .ok:hover{background:#176d3b}' +
      '[data-live]{position:relative}.qe-live{cursor:pointer!important}.qe-live *{pointer-events:none!important}.qe-live:hover{outline:3px solid #946506;outline-offset:4px}.site-header .nav a{cursor:pointer}';
    d.head.appendChild(css);
    var vue = function (z, sec, k) { return contenu.pages && contenu.pages[z] && has(contenu.pages[z][sec], k) ? contenu.pages[z][sec][k] : null; };
    function nbChg() { var n = 0; ['t', 'i', 'h'].forEach(function (s) { for (var z in chg[s]) n += Object.keys(chg[s][z]).length; }); return n; }
    function noter(sec, z, k, v) { (chg[sec][z] = chg[sec][z] || {})[k] = v; dire({ type: 'chg', n: nbChg() }); }
    function fermer() {
      if (!actif) return; var t = actif, v; actif = null;
      t.el.removeAttribute('contenteditable'); if (barre) barre.remove(); barre = null;
      if (t.el.innerHTML === t.ouvert) { t.el.innerHTML = t.brut; t.el.classList.toggle('qe-vide', !t.avant.replace(/<br>|&nbsp;|\s/g, '')); return; }
      $$('*', t.el).forEach(function (x) { x.removeAttribute('style'); });
      v = t.el.innerHTML.replace(/<(\/?)(div|p)>/g, '<br>').replace(/(<br>\s*)+$/, '').trim();
      if (v !== t.avant) { poserTexte(t, v); t.el.classList.add('qe-mod'); noter('t', t.z, t.k, v === t.html.trim() ? null : v); }
      else t.el.innerHTML = t.brut;
    }
    function placer(el) { var r = el.getBoundingClientRect(), h = barre.offsetHeight + 12, y = r.top + scrollY - h; if (r.top - h < 76) y = r.bottom + scrollY + 12; barre.style.top = y + 'px'; barre.style.left = Math.max(8, Math.min(r.left, innerWidth - barre.offsetWidth - 8)) + 'px'; }
    function ouvrir(t) {
      if (actif === t) return; fermer(); actif = t; t.brut = t.el.innerHTML; t.avant = t.brut.trim();
      if (t.el.classList.contains('placeholder') && t.el.querySelector('b')) t.el.innerHTML = t.el.innerHTML.replace(/^\s*<b>À compléter<\/b>\s*<br>/, '');
      t.el.classList.remove('qe-vide'); t.ouvert = t.el.innerHTML;
      t.el.setAttribute('contenteditable', 'true'); t.el.focus({ preventScroll: true });
      try { d.execCommand('styleWithCSS', false, false); } catch (e) {}
      barre = d.createElement('div'); barre.className = 'qe-barre';
      var bt = function (txt, titre, f, c) { var b = d.createElement('button'); b.type = 'button'; b.innerHTML = txt; b.title = titre; b.setAttribute('aria-label', titre); if (c) b.className = c; b.addEventListener('mousedown', function (e) { e.preventDefault(); }); b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); f(); }); barre.appendChild(b); };
      bt('✓ Terminé', 'Terminer la modification de ce texte', fermer, 'ok');
      bt('<b>G</b>', 'Mettre en gras', function () { d.execCommand('bold'); });
      bt('<i>I</i>', 'Mettre en italique', function () { d.execCommand('italic'); });
      if (t.href !== null) bt('Changer le lien', 'Changer la page ouverte par ce bouton', function () { var x = t; fermer(); dire({ type: 'lien', z: x.z, k: x.k, href: (x.el.getAttribute('href') || '').replace(/^\/([\w-]+)((?:#.*)?)$/, '$1.html$2') }); });
      bt('Texte d’origine', 'Remettre le texte d’origine', function () { t.el.innerHTML = t.html; });
      d.body.appendChild(barre); placer(t.el);
    }
    d.addEventListener('keydown', function (e) {
      if (!actif) return;
      if (e.key === 'Enter') { e.preventDefault(); if (!/^H\d|A$/.test(actif.el.tagName)) d.execCommand('insertLineBreak'); else fermer(); }
      if (e.key === 'Escape') { e.preventDefault(); actif.el.innerHTML = actif.brut; fermer(); }
    }, true);
    d.addEventListener('paste', function (e) { if (!actif) return; e.preventDefault(); d.execCommand('insertText', false, (e.clipboardData.getData('text/plain') || '').replace(/\s*\n\s*/g, ' ')); }, true);
    addEventListener('resize', function () { if (actif && barre) placer(actif.el); });
    d.addEventListener('submit', function (e) { e.preventDefault(); }, true);
    d.addEventListener('click', function (e) {
      if (e.target.closest('.qe-barre,.qe-photo')) return;
      var live = e.target.closest('.qe-live');
      if (live) { e.preventDefault(); e.stopPropagation(); fermer(); dire({ type: 'live', nom: live.getAttribute('data-live') }); return; }
      var t = null, i = null;
      textes.some(function (x) { if (x.el.contains(e.target)) { t = x; return true; } });
      if (t) { e.preventDefault(); ouvrir(t); return; }
      images.some(function (x) { if (!x.bg && x.el === e.target) { i = x; return true; } });
      fermer();
      if (i) { e.preventDefault(); e.stopPropagation(); dire({ type: 'image', z: i.z, k: i.k }); return; }
      var a = e.target.closest('a');
      if (a) { e.preventDefault(); var m = /(?:^|\/)([\w-]+)(?:\.html)?(?:[?#].*)?$/.exec(a.getAttribute('href') || '') || (a.getAttribute('href') === '/' ? ['', 'index'] : null); if (m && a.closest('.site-header')) dire({ type: 'aller', page: m[1] }); }
    }, true);
    addEventListener('message', function (e) {
      if (e.origin !== location.origin || !e.data || !e.data.cmd) return;
      var m = e.data;
      if (m.cmd === 'contenu') {
        contenu = m.contenu || {}; appliquer(contenu);
        textes.forEach(function (t) { t.el.classList.add('qe-t'); });
        images.forEach(function (i) {
          if (!i.bg) { i.el.classList.add('qe-i'); i.el.title = 'Cliquez pour changer cette photo'; return; }
          var b = d.createElement('button'); b.type = 'button'; b.className = 'qe-photo'; b.textContent = 'Changer la grande photo';
          b.style.cssText = 'right:16px;top:calc(var(--header-h) + 14px)'; b.addEventListener('click', function () { fermer(); dire({ type: 'image', z: i.z, k: i.k }); }); i.el.parentNode.appendChild(b);
        });
        vivants.forEach(function (v) { if (v.nom !== 'photos-sec' && v.nom !== 'article') { v.el.classList.add('qe-live'); v.el.hidden = false; } });
        dire({ type: 'pret', page: PAGE });
      }
      if (m.cmd === 'image') { images.forEach(function (i) { if (i.k === m.k && i.z === m.z) poserImage(i, m.url); }); noter('i', m.z, m.k, m.url || null); }
      if (m.cmd === 'lien') { textes.forEach(function (t) { if (t.k === m.k && t.z === m.z) { t.el.setAttribute('href', m.href); t.el.classList.add('qe-mod'); } }); noter('h', m.z, m.k, m.href); }
      if (m.cmd === 'recolter') { fermer(); dire({ type: 'recolte', chg: chg }); }
      if (m.cmd === 'enregistre') { chg = { t: {}, i: {}, h: {} }; $$('.qe-mod').forEach(function (x) { x.classList.remove('qe-mod'); }); dire({ type: 'chg', n: 0 }); }
    });
    dire({ type: 'bonjour', page: PAGE });
  }
})();
