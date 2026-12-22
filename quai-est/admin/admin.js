/* Espace administration — Quai Est · Biennale Koltès (aucune dépendance) */
(function () {
  'use strict';
  var app = document.getElementById('app');
  var QE = window.QE;
  var S = { c: null, rev: 0, login: '', msgs: [], sale: false, menu: false };

  /* ============================================================ outils */
  function h(tag, props) {
    var el = document.createElement(tag), k, i;
    for (k in props || {}) {
      var v = props[k];
      if (v == null || v === false) continue;
      if (k === 'text') el.textContent = v; else if (k === 'html') el.innerHTML = v; else if (k === 'value') el.value = v;
      else if (k === 'class') el.className = v; else if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? '' : v);
    }
    for (i = 2; i < arguments.length; i++) ajouter(el, arguments[i]);
    return el;
  }
  function ajouter(el, c) { if (c == null || c === false) return; if (Array.isArray(c)) c.forEach(function (x) { ajouter(el, x); }); else el.appendChild(c.nodeType ? c : document.createTextNode(String(c))); }
  var ICONES = {
    maison: '<path d="M3 11l9-8 9 8v10h-6v-6H9v6H3z"/>', actu: '<path d="M4 4h13v16H6a2 2 0 0 1-2-2zM17 9h3v9a2 2 0 0 1-2 2M8 8h5M8 12h5M8 16h5"/>',
    agenda: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>', photo: '<rect x="3" y="5" width="18" height="15" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M21 17l-5-5-8 8"/>',
    crayon: '<path d="M4 20l1-5L16 4l4 4L9 19zM14 6l4 4"/>', msg: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 7 9-7"/>', etoile: '<path d="M12 3l2.7 5.7 6.3.8-4.6 4.3 1.2 6.2L12 17l-5.600 3 1.200-6.200L3 9.500l6.300-.8z"/>',
    retour: '<path d="M4 12a8 8 0 1 0 2.500-5.800M4 4v5h5"/>', cle: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3"/>', aide: '<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.7.4-1 .8-1 1.700M12 17v.01"/>',
    oeil: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', sortie: '<path d="M14 4h5v16h-5M10 8l-4 4 4 4M6 12h10"/>', plus: '<path d="M12 5v14M5 12h14"/>', menu: '<path d="M4 7h16M4 12h16M4 17h16"/>', corbeille: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>', ok: '<path d="M5 13l4 4L19 7"/>'
  };
  function ic(n) { var s = document.createElement('span'); s.innerHTML = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">' + ICONES[n] + '</svg>'; return s.firstChild; }
  function uid(p) { return p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function copie(o) { return JSON.parse(JSON.stringify(o)); }
  function chemin(u) { return !u ? '' : /^(https?:|\/)/.test(u) ? u : '/' + u; }
  function auj() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function quand(iso) { var d = new Date(iso); return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) + ' à ' + d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }); }
  function toast(t, ko) {
    document.querySelectorAll('.toast').forEach(function (x) { x.remove(); });
    var el = h('div', { class: 'toast' + (ko ? ' ko' : ''), role: ko ? 'alert' : 'status', text: (ko ? '' : '✓ ') + t }); document.body.appendChild(el); setTimeout(function () { el.remove(); }, ko ? 7000 : 3800);
  }
  function api(m, url, body, type) {
    var o = { method: m, credentials: 'same-origin', headers: {} };
    if (type) { o.body = body; o.headers['content-type'] = type; } else if (body !== undefined) { o.body = JSON.stringify(body); o.headers['content-type'] = 'application/json'; }
    return fetch(url, o).catch(function () { throw new Error('Pas de connexion internet. Vérifiez votre connexion puis réessayez.'); }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (r.ok) return j;
        var e = new Error(j.error || 'Un problème est survenu. Réessayez.'); e.code = r.status;
        if (r.status === 401 && url !== '/api/login' && S.login) { S.login = ''; S.sale = false; connexion('Votre session est terminée. Reconnectez-vous pour continuer.'); }
        throw e;
      });
    });
  }
  function fenetre(titre, contenu, boutons, grande) {
    var avant = document.activeElement;
    var f = h('div', { class: 'fen' + (grande ? ' g' : ''), role: 'dialog', 'aria-modal': 'true', 'aria-label': titre }, h('h2', { text: titre }), contenu);
    var v = h('div', { class: 'voile' }, f);
    function fermer() { v.remove(); document.removeEventListener('keydown', clavier); if (avant && avant.focus) avant.focus(); }
    function clavier(e) {
      if (e.key === 'Escape') fermer();
      if (e.key === 'Tab') { var l = f.querySelectorAll('button,input,select,textarea,a[href]'); if (!l.length) return; if (e.shiftKey && document.activeElement === l[0]) { e.preventDefault(); l[l.length - 1].focus(); } else if (!e.shiftKey && document.activeElement === l[l.length - 1]) { e.preventDefault(); l[0].focus(); } }
    }
    f.appendChild(h('div', { class: 'actions' }, (boutons || []).map(function (b) { return h('button', { type: 'button', class: 'btn ' + (b.c || ''), text: b.t, onclick: function () { if (!b.f || b.f() !== false) fermer(); } }); })));
    document.addEventListener('keydown', clavier); document.body.appendChild(v);
    var p = f.querySelector('input,select,textarea,button'); if (p) p.focus();
    return fermer;
  }
  // n'actualise l'écran que si l'utilisateur y est encore
  function rester(f) { var ici = location.hash; return function () { if (location.hash === ici) f(); }; }
  function confirmer(titre, texte, oui, f) { fenetre(titre, h('p', { text: texte }), [{ t: oui, c: 'p', f: f }, { t: 'Non, annuler' }]); }

  /* ============================================================ contenu */
  function charger() {
    return Promise.all([api('GET', '/api/content'), fetch('/data/contenu-initial.json', { cache: 'no-cache' }).then(function (r) { return r.json(); })]).then(function (r) {
      S.initial = r[1]; recevoir(r[0]);
    });
  }
  function recevoir(c) { S.rev = c.rev || 0; S.at = c.at; S.brut = c; S.c = {}; ['settings', 'news', 'events', 'photos', 'pages'].forEach(function (k) { S.c[k] = copie(c[k] !== undefined ? c[k] : S.initial[k]); }); }
  function enregistrer(section, data, label, btn) {
    var txt = btn && btn.innerHTML; if (btn) { btn.disabled = true; btn.textContent = 'Publication en cours…'; }
    // on attend la fin de la publication avant de pouvoir cliquer ailleurs
    var attente = h('div', { class: 'voile attente', role: 'status' }, h('p', {}, h('span', { class: 'roue' }), 'Publication en cours…')); document.body.appendChild(attente);
    return api('PUT', '/api/content', { section: section, data: data, rev: S.rev, label: label }).then(function (c) { attente.remove(); recevoir(c); S.sale = false; return c; })
      .catch(function (e) { attente.remove(); if (btn) { btn.disabled = false; btn.innerHTML = txt; } toast(e.message, true); throw e; });
  }
  function chargerMsgs() { return api('GET', '/api/messages').then(function (r) { S.msgs = r.items; pastilles(); }).catch(function () {}); }
  function nonLus() { return S.msgs.filter(function (m) { return m.kind === 'contact' && !m.lu; }).length; }
  function pastilles() { document.querySelectorAll('[data-past]').forEach(function (p) { p.textContent = nonLus(); p.hidden = !nonLus(); }); }

  /* ============================================================ images */
  var IMAGES = 'image/jpeg,image/png,image/webp,image/gif';
  function reduire(fichier, max, q) {
    return new Promise(function (ok, ko) {
      var u = URL.createObjectURL(fichier), im = new Image();
      im.onload = function () {
        var r = Math.min(1, max / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement('canvas');
        c.width = Math.max(1, Math.round(im.naturalWidth * r)); c.height = Math.max(1, Math.round(im.naturalHeight * r));
        var x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height);
        URL.revokeObjectURL(u); c.toBlob(function (b) { if (b) ok(b); else ko(new Error('Cette photo n’a pas pu être préparée.')); }, 'image/jpeg', q);
      };
      im.onerror = function () { URL.revokeObjectURL(u); ko(new Error('« ' + fichier.name + ' » n’est pas une photo lisible. Utilisez une photo au format JPG ou PNG.')); };
      im.src = u;
    });
  }
  function envoyerPhoto(f, max) { return reduire(f, max || 1700, 0.84).then(function (b) { return api('POST', '/api/media', b, 'image/jpeg'); }).then(function (r) { return r.url; }); }
  function fichier(accept, multiple, f) { var i = h('input', { type: 'file', accept: accept, multiple: multiple, class: 'sr', 'aria-hidden': 'true', tabindex: '-1' }); i.addEventListener('change', function () { var l = [].slice.call(i.files); i.remove(); if (l.length) f(l); }); document.body.appendChild(i); i.click(); }
  function choisirPhoto(cb, avecRetour) {
    var g = h('div', { class: 'grille' }), fermer;
    S.c.photos.slice().reverse().forEach(function (p) { g.appendChild(h('button', { type: 'button', class: 'choix', title: p.alt, onclick: function () { fermer(); cb(p.src); } }, h('img', { src: chemin(p.thumb || p.src), alt: p.alt, loading: 'lazy' }))); });
    var neuve = h('button', { type: 'button', class: 'btn p', onclick: function () { fichier(IMAGES, false, function (l) { neuve.disabled = true; neuve.textContent = 'Envoi de la photo…'; envoyerPhoto(l[0]).then(function (u) { fermer(); cb(u); }).catch(function (e) { neuve.disabled = false; neuve.textContent = 'Choisir une photo sur mon appareil'; toast(e.message, true); }); }); } }, 'Choisir une photo sur mon appareil');
    fermer = fenetre('Choisir une photo', [h('div', { class: 'actions' }, neuve, avecRetour && h('button', { type: 'button', class: 'btn', onclick: function () { fermer(); cb(''); } }, 'Remettre la photo d’origine')), h('h3', { style: 'margin:1.4rem 0 .7rem' }, 'Ou une photo déjà sur le site'), g], [{ t: 'Annuler' }], true);
  }

  /* ============================================================ champs */
  function champ(lab, el, aide, attr) {
    var idc = uid('c'); if (el.tagName) el.id = idc;
    var c = h('div', Object.assign({ class: 'ch' }, attr || {}), h('label', { for: idc, text: lab }), aide && h('small', { text: aide }), el);
    c.erreur = function (t) { c.classList.toggle('ko', !!t); var e = c.querySelector('.err'); if (e) e.remove(); if (t) { c.appendChild(h('span', { class: 'err', role: 'alert', text: t })); el.focus(); c.scrollIntoView({ block: 'center' }); } };
    return c;
  }
  function champPhoto(o, cle, maj) {
    var box = h('div', { class: 'img' });
    function dessiner() {
      box.innerHTML = '';
      ajouter(box, [o[cle] ? h('img', { src: chemin(o[cle]), alt: 'Photo choisie' }) : h('div', { class: 'no' }, 'Pas de photo'),
        h('div', { class: 'actions' }, h('button', { type: 'button', class: 'btn s', onclick: function () { choisirPhoto(function (u) { o[cle] = u; if ('logo' in o) o.logo = false; dessiner(); maj(); }); } }, ic('photo'), o[cle] ? 'Changer la photo' : 'Choisir une photo'),
          o[cle] && h('button', { type: 'button', class: 'btn s x', onclick: function () { o[cle] = ''; dessiner(); maj(); } }, 'Retirer la photo'))]);
    }
    dessiner(); return h('div', { class: 'ch' }, h('span', { class: 'lab', text: 'Photo' }), h('small', { text: 'La photo est réduite automatiquement, vous n’avez rien à préparer.' }), box);
  }
  var PAGES = [['index', 'Accueil'], ['actu', 'Actu'], ['koltes', 'B.-M. Koltès'], ['evenements', 'Évènements'], ['biennales', 'Biennales (vue d’ensemble)'], ['biennale-2025', 'Biennale 2025'], ['prix-2023', 'Prix 2023 et 6e Biennale'], ['prix-2021', 'Prix 2021'], ['biennale-2018', 'Biennale 2018-2019'], ['inter-biennale-2017', 'Inter-biennale 2017'], ['biennale-2016', 'Biennale 2016'], ['inter-biennale-2015', 'Inter-biennale 2015'], ['biennale-2014', 'Biennale 2014'], ['biennale-2012', 'Biennale 2012'], ['integrale-2009', 'L’intégrale Koltès 2009'], ['photos', 'Photothèque'], ['prix-koltes', 'Prix Koltès'], ['ateliers', 'Ateliers et animations'], ['recherches', 'Recherches et publications'], ['partenaires', 'Partenaires'], ['contact', 'Contact et association'], ['mentions', 'Mentions légales']];
  function nomPage(p) { var x = PAGES.filter(function (y) { return y[0] === p; })[0]; return x ? x[1] : p; }
  function champLien(o, cle, maj, lab) {
    var v = o[cle] || '', connu = PAGES.some(function (p) { return p[0] + '.html' === v; });
    var sel = h('select', {}, h('option', { value: '', text: 'Aucun lien' }), v && !connu && h('option', { value: '@' + v, text: /^\/media\/.*pdf$|^docs\//.test(v) ? 'Le document PDF actuel' : 'Lien actuel : ' + (/^([\w-]+)\.html/.test(v) ? 'page « ' + nomPage(v.split('.html')[0]) + ' »' : v) }),
      h('optgroup', { label: 'Une page du site' }, PAGES.map(function (p) { return h('option', { value: '@' + p[0] + '.html', text: p[1] }); })), h('optgroup', { label: 'Autre chose' }, h('option', { value: 'url', text: 'Un autre site internet (adresse)' }), h('option', { value: 'pdf', text: 'Un document PDF de mon appareil' })));
    sel.value = v ? '@' + v : '';
    var inp = h('input', { type: 'url', placeholder: 'https://www.exemple.fr', 'aria-label': 'Adresse du site', hidden: true, oninput: function () { var u = inp.value.trim(); if (u && !/^(https?:|mailto:)/i.test(u)) u = 'https://' + u; o[cle] = u; maj(); } });
    var et = h('span', { hidden: true });
    sel.addEventListener('change', function () {
      inp.hidden = sel.value !== 'url'; et.hidden = true;
      if (sel.value === 'url') { o[cle] = ''; inp.focus(); }
      else if (sel.value === 'pdf') { o[cle] = ''; sel.value = ''; fichier('application/pdf', false, function (l) { if (l[0].size > 4.2 * 1024 * 1024) { toast('Ce PDF est trop lourd (4 Mo maximum).', true); return; } et.hidden = false; et.textContent = 'Envoi du document…'; api('POST', '/api/media', l[0], 'application/pdf').then(function (r) { o[cle] = r.url; et.textContent = '✓ Document ajouté : ' + l[0].name; maj(); }).catch(function (e) { et.hidden = true; toast(e.message, true); }); }); }
      else o[cle] = sel.value.slice(1);
      maj();
    });
    return h('div', { class: 'ch' }, h('span', { class: 'lab', text: lab }), sel, inp, et);
  }
  function apercu(rendu) {
    var fr = h('iframe', { title: 'Aperçu', height: '430' });
    var box = h('div', { class: 'apercu' }, h('span', { class: 'lab', text: 'Aperçu sur le site' }), fr);
    box.maj = function () {
      fr.srcdoc = '<!doctype html><html lang="fr"><head><base href="/" target="_blank"><meta name="viewport" content="width=device-width"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700&family=Barlow:wght@400;600&display=swap"><link rel="stylesheet" href="/css/style.css?v=7"><style>body{padding:16px;overflow:hidden;background:#fffdfa}a{pointer-events:none}</style></head><body>' + rendu() + '</body></html>';
    };
    fr.addEventListener('load', function () { try { fr.height = Math.min(700, fr.contentDocument.body.scrollHeight + 6); } catch (e) {} });
    var t; box.bientot = function () { clearTimeout(t); t = setTimeout(box.maj, 350); }; setTimeout(box.maj, 0); return box;
  }

  /* ============================================================ cadre général */
  var MENU = [['accueil', 'maison', 'Accueil'], ['actualites', 'actu', 'Actualités'], ['evenements', 'agenda', 'Évènements'], ['photos', 'photo', 'Photos'], ['pages', 'crayon', 'Textes des pages'], ['messages', 'msg', 'Messages reçus'], ['infos', 'etoile', 'Infos importantes'], ['historique', 'retour', 'Revenir en arrière'], ['compte', 'cle', 'Mon mot de passe'], ['aide', 'aide', 'Aide et guide']];
  function cadre(titre, sous, action, corps) {
    var vue = (location.hash.slice(2) || 'accueil').split('/')[0];
    var side = h('nav', { class: 'side', 'aria-label': 'Menu' }, h('img', { class: 'logo', src: '/img/logo-quai-est-biennale-koltes.png', alt: 'Quai Est — Biennale Koltès' }),
      MENU.map(function (m) { return h('a', { href: '#/' + m[0], 'aria-current': m[0] === vue ? 'page' : null }, ic(m[1]), m[2], m[0] === 'messages' && h('span', { class: 'pastille', 'data-past': '1', hidden: !nonLus(), text: nonLus() })); }),
      h('div', { class: 'bas' }, h('a', { href: '/', target: '_blank', rel: 'noopener' }, ic('oeil'), 'Voir le site'), h('button', { type: 'button', onclick: function () { quitter(function () { api('POST', '/api/logout').catch(function () {}).then(function () { S.login = ''; connexion(); }); }); } }, ic('sortie'), 'Se déconnecter')));
    var bm = h('button', { type: 'button', class: 'btn s', 'aria-expanded': 'false', onclick: function () { var o = side.classList.toggle('open'); bm.setAttribute('aria-expanded', String(o)); } }, ic('menu'), 'Menu');
    side.addEventListener('click', function (e) { if (e.target.closest('a')) { side.classList.remove('open'); bm.setAttribute('aria-expanded', 'false'); } });
    app.innerHTML = '';
    ajouter(app, [h('div', { class: 'mob' }, h('img', { src: '/img/logo-quai-est-biennale-koltes.png', alt: 'Quai Est' }), bm), h('div', { class: 'app' }, side, h('main', { class: 'main' }, h('div', { class: 'haut' }, h('div', {}, h('h1', { text: titre, tabindex: '-1' }), sous && h('p', { text: sous })), action), corps))]);
    document.title = titre + ' — Administration Quai Est'; scrollTo(0, 0);
  }
  function bAjouter(t, href) { return h('a', { class: 'btn p', href: href }, ic('plus'), t); }
  function quitter(f) { if (!S.sale) { f(); return; } confirmer('Quitter sans publier ?', 'Vous avez des modifications qui ne sont pas encore publiées. Elles seront perdues.', 'Oui, quitter', function () { S.sale = false; f(); }); }
  addEventListener('beforeunload', function (e) { if (S.sale) { e.preventDefault(); e.returnValue = ''; } });

  /* ============================================================ connexion */
  function connexion(info) {
    var l = h('input', { type: 'text', autocomplete: 'username', autocapitalize: 'none', spellcheck: 'false', required: true });
    var p = h('input', { type: 'password', autocomplete: 'current-password', required: true }), voir = h('button', { type: 'button', text: 'Voir', 'aria-label': 'Voir le mot de passe', onclick: function () { var v = p.type === 'password'; p.type = v ? 'text' : 'password'; voir.textContent = v ? 'Cacher' : 'Voir'; } });
    var r = h('input', { type: 'checkbox' }), err = h('p', { class: 'err', role: 'alert', hidden: !info, text: info || '' }), b = h('button', { class: 'btn p', type: 'submit', text: 'Se connecter' });
    p.id = 'mdp';
    var f = h('form', { onsubmit: function (e) {
      e.preventDefault(); b.disabled = true; b.textContent = 'Connexion…'; err.hidden = true;
      api('POST', '/api/login', { login: l.value.trim(), password: p.value, remember: r.checked }).then(function (x) { S.login = x.login; return demarrer(); }).catch(function (x) { b.disabled = false; b.textContent = 'Se connecter'; err.textContent = x.message; err.hidden = false; p.focus(); p.select(); });
    } }, champ('Identifiant', l), h('div', { class: 'ch' }, h('label', { for: 'mdp', text: 'Mot de passe' }), h('div', { class: 'mdp' }, p, voir)), h('label', { class: 'case' }, r, 'Rester connecté sur cet appareil'), err, b);
    f.querySelectorAll('.ch').forEach(function (c) { c.style.margin = 0; });
    app.innerHTML = '';
    app.appendChild(h('div', { class: 'login' }, h('main', { class: 'box' }, h('img', { class: 'logo', src: '/img/titre-quai-est-biennale-koltes.webp', alt: 'Quai Est — Biennale Koltès' }), h('h1', { text: 'Espace administration' }), h('p', { style: 'margin:0', text: 'Bienvenue. Connectez-vous pour modifier le site.' }), f, h('p', { class: 'aide', html: 'Mot de passe oublié ? Contactez AssoVisible :<br><a href="mailto:contact@assovisible.fr">contact@assovisible.fr</a> · <a href="tel:+33647474581">06 47 47 45 81</a><br><a href="/">← Retour au site</a>' })), h('div', { class: 'photo', role: 'img', 'aria-label': 'Portrait de Bernard-Marie Koltès' })));
    document.title = 'Connexion — Administration Quai Est'; l.focus({ preventScroll: true });
  }

  /* ============================================================ accueil */
  function vAccueil() {
    var T = [['actualites/nouvelle', 'actu', 'Ajouter une actualité', 'Une annonce, un résultat, un retour en images.'], ['evenements/nouveau', 'agenda', 'Annoncer un évènement', 'Un spectacle, une lecture, une rencontre…'], ['photos', 'photo', 'Ajouter des photos', 'Elles rejoignent la photothèque et la page de l’édition.'], ['pages', 'crayon', 'Modifier un texte ou une image', 'Cliquez directement sur la page, comme dans un document.'], ['messages', 'msg', 'Lire les messages', 'Formulaire de contact et inscrits à la newsletter.'], ['infos', 'etoile', 'Infos importantes', 'Dates de la Biennale, bandeau rouge, coordonnées.']];
    cadre('Bonjour !', 'Que souhaitez-vous faire aujourd’hui ?', h('a', { class: 'btn', href: '/', target: '_blank', rel: 'noopener' }, ic('oeil'), 'Voir le site'), [
      h('div', { class: 'etat' }, ic('ok'), S.at ? 'Le site est à jour. Dernière modification : ' + quand(S.at) : 'Le site est en ligne et à jour.'),
      h('div', { class: 'tuiles' }, T.map(function (t) { return h('a', { class: 'tuile', href: '#/' + t[0] }, h('span', { class: 'rond' }, ic(t[1])), h('h2', { text: t[2] }), h('p', { text: t[3] }), t[0] === 'messages' && h('span', { class: 'pastille', 'data-past': '1', hidden: !nonLus(), text: nonLus() })); })),
      h('h2', { class: 'sous', text: 'Besoin d’un coup de main ?' }), h('div', { class: 'actions' }, h('a', { class: 'btn', href: '/admin/guide-utilisation.pdf', target: '_blank', rel: 'noopener' }, ic('aide'), 'Ouvrir le guide illustré'), h('a', { class: 'btn', href: '#/historique' }, ic('retour'), 'Annuler une erreur'))]);
    chargerMsgs();
  }

  /* ============================================================ actualités et évènements */
  function trier(l) { return l.slice().sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : 0; }); }
  function liste(type) {
    var A = type === 'news', l = trier(S.c[type]), n = auj(), q = h('input', { type: 'search', placeholder: 'Rechercher…', 'aria-label': 'Rechercher' }), ul = h('ul', { class: 'liste' });
    function dessiner() {
      ul.innerHTML = ''; var t = q.value.toLowerCase(), v = l.filter(function (x) { return (x.title + ' ' + x.text + ' ' + (x.tag || x.place || '')).toLowerCase().indexOf(t) >= 0; });
      if (!v.length) { ul.appendChild(h('li', { class: 'vide', text: t ? 'Aucun résultat.' : 'Rien pour le moment. Cliquez sur le bouton rouge pour commencer.' })); return; }
      v.forEach(function (x) {
        var i = l.indexOf(x), vu = A ? i < 3 && h('span', { class: 'tag v', text: 'À la une' }) : h('span', { class: 'tag' + (x.date >= n ? ' v' : ''), text: x.date >= n ? 'À venir' : 'Passé' });
        ul.appendChild(h('li', { class: 'ligne' }, h('img', { src: chemin(x.image || 'img/logo-quai-est-biennale-koltes.png'), class: x.logo || !x.image ? 'logo' : '', alt: '', loading: 'lazy' }),
          h('div', {}, h('div', { class: 'q', text: x.title }), h('div', { class: 'i' }, [A ? x.tag : x.place, x.label || QE.dateFr(x.date)].filter(Boolean).join(' · '), ' ', vu)),
          h('div', { class: 'actions' }, h('a', { class: 'btn s', href: '#/' + (A ? 'actualites/' : 'evenements/') + x.id, 'aria-label': 'Modifier ' + x.title }, ic('crayon'), 'Modifier'), h('button', { type: 'button', class: 'btn s x', 'aria-label': 'Supprimer ' + x.title, onclick: function () { supprimer(type, x); } }, ic('corbeille'), 'Supprimer'))));
      });
    }
    q.addEventListener('input', dessiner); dessiner();
    cadre(A ? 'Actualités' : 'Évènements', A ? 'Les trois plus récentes s’affichent sur la page d’accueil. Toutes sont sur la page « Actu ».' : 'Ils s’affichent sur la page « Évènements ». Une fois la date passée, ils se rangent tout seuls dans « Derniers rendez-vous ».', bAjouter(A ? 'Ajouter une actualité' : 'Annoncer un évènement', A ? '#/actualites/nouvelle' : '#/evenements/nouveau'), [l.length > 6 && h('div', { class: 'outils' }, q), ul]);
  }
  function supprimer(type, x) {
    var maj = rester(function () { liste(type); });
    confirmer('Supprimer ?', '« ' + x.title + ' » disparaîtra du site. En cas d’erreur, vous pourrez la retrouver dans « Revenir en arrière ».', 'Oui, supprimer', function () {
      enregistrer(type, S.c[type].filter(function (y) { return y.id !== x.id; }), (type === 'news' ? 'Actualité supprimée : ' : 'Évènement supprimé : ') + x.title).then(function () { toast('C’est supprimé.'); maj(); }).catch(function () {});
    });
  }
  function fiche(type, id) {
    var A = type === 'news', neuf = id === 'nouvelle' || id === 'nouveau', ex = S.c[type].filter(function (x) { return x.id === id; })[0];
    if (!neuf && !ex) { location.hash = '#/' + (A ? 'actualites' : 'evenements'); return; }
    var o = ex ? copie(ex) : A ? { id: uid('n'), date: auj(), label: '', tag: '', title: '', text: '', body: '', image: '', logo: false, href: '' } : { id: uid('e'), date: '', time: '', title: '', place: '', text: '', image: '', href: '' };
    var ap = apercu(function () { return A ? QE.carteActu(o) : QE.carteEvt(o.date ? o : Object.assign({}, o, { date: auj() })); });
    var fini = rester(function () { location.hash = '#/' + (A ? 'actualites' : 'evenements'); });
    function maj() { S.sale = true; ap.bientot(); }
    function lie(cle, el) { el.value = o[cle] || ''; el.addEventListener('input', function () { o[cle] = el.value; if (cle === 'date') o.label = ''; maj(); }); return el; }
    var cT = champ('Titre', lie('title', h('input', { type: 'text', maxlength: '180', placeholder: A ? 'Ex. : Le programme de la Biennale est en ligne' : 'Ex. : Lecture publique à la médiathèque' })));
    var cD = champ('Date', lie('date', h('input', { type: 'date' })), A ? 'Elle sert à classer les actualités.' : null);
    var rub = lie('tag', h('input', { type: 'text', maxlength: '40', list: 'rubriques', placeholder: 'Ex. : Biennale #8' }));
    var c = h('div', { class: 'carte' }, A && h('datalist', { id: 'rubriques' }, ['Biennale #8', 'Prix Koltès', 'Ateliers', 'Association', 'Presse', 'Hommage'].map(function (x) { return h('option', { value: x }); })), cT,
      h('div', { class: 'deux' }, cD, A ? champ('Rubrique', rub, 'Petit mot en rouge au-dessus du titre.') : champ('Heure', lie('time', h('input', { type: 'text', maxlength: '40', placeholder: 'Ex. : 20 h' })))),
      !A && champ('Lieu', lie('place', h('input', { type: 'text', maxlength: '160', placeholder: 'Ex. : Théâtre Bernard-Marie Koltès, Metz' }))),
      champ(A ? 'Résumé en une ou deux phrases' : 'Description', lie('text', h('textarea', { rows: '3', maxlength: A ? '600' : '1200' }))), champPhoto(o, 'image', maj),
      A && champ('Texte complet (facultatif)', lie('body', h('textarea', { rows: '9', maxlength: '12000' })), 'Si vous le remplissez, l’actualité aura sa propre page. Laissez une ligne vide entre deux paragraphes.'),
      champLien(o, 'href', maj, A ? 'Lien « Lire » (facultatif)' : 'Lien « En savoir plus » ou réservation (facultatif)'));
    var b = h('button', { type: 'submit', class: 'btn p' }, ic('ok'), 'Publier sur le site');
    var f = h('form', { novalidate: true, onsubmit: function (e) {
      e.preventDefault(); cT.erreur(''); cD.erreur('');
      if (!o.date) cD.erreur('Choisissez une date.'); if (!o.title.trim()) cT.erreur('Écrivez un titre.'); if (!o.date || !o.title.trim()) return;
      var l = S.c[type].filter(function (y) { return y.id !== o.id; }); l.unshift(o);
      enregistrer(type, l, (A ? (neuf ? 'Actualité ajoutée : ' : 'Actualité modifiée : ') : (neuf ? 'Évènement ajouté : ' : 'Évènement modifié : ')) + o.title, b).then(function () { toast('C’est en ligne !'); fini(); }).catch(function () {});
    } }, h('div', { class: 'duo' }, c, ap), h('div', { class: 'pied' }, b, h('a', { class: 'btn', href: '#/' + (A ? 'actualites' : 'evenements'), text: 'Annuler' })));
    cadre(neuf ? (A ? 'Nouvelle actualité' : 'Nouvel évènement') : (A ? 'Modifier l’actualité' : 'Modifier l’évènement'), 'Remplissez les cases, puis cliquez sur « Publier sur le site ».', null, f);
    if (neuf) cT.querySelector('input').focus({ preventScroll: true });
  }

  /* ============================================================ photos */
  var CATS = [['spec', 'Spectacles et lectures'], ['pub', 'Rencontres et public'], ['jury', 'Jury et équipe'], ['aff', 'Affiches et visuels']];
  function annees() { var a = {}; for (var y = Math.max(2027, new Date().getFullYear() + 1); y >= 2009; y--) a[y] = 1; return Object.keys(a).reverse(); }
  function sel(l, v) { var s = h('select', {}, l.map(function (x) { return h('option', { value: x[0], text: x[1] }); })); s.value = v; return s; }
  function ajouterPhotos(fs) {
    fs = fs.filter(function (f) { return /^image\//.test(f.type) || /\.(jpe?g|png|webp)$/i.test(f.name); });
    if (!fs.length) { toast('Choisissez des photos au format JPG ou PNG.', true); return; }
    if (fs.length > 30) { toast('Ajoutez 30 photos maximum à la fois.', true); fs = fs.slice(0, 30); }
    var ed = sel(annees().map(function (y) { return [y, y]; }), String(new Date().getFullYear())), cat = sel(CATS, 'spec'), cr = h('input', { type: 'text', maxlength: '120', placeholder: 'Ex. : Bernard Ginther' }), leg = [], occupe = false, maj = rester(function () { vPhotos(); });
    var info = h('p', { class: 'info', hidden: true });
    var corps = h('div', {}, h('div', { class: 'deux' }, champ('Année', ed), champ('Type de photo', cat)), champ('Nom du photographe (facultatif)', cr), h('span', { class: 'lab', style: 'font-weight:700' }, 'Une petite légende pour chaque photo'), fs.map(function (f) { var i = h('input', { type: 'text', maxlength: '240', placeholder: 'Ex. : Lecture au musée de la Cour d’Or', 'aria-label': 'Légende de ' + f.name }); leg.push(i); return h('div', { class: 'neuf' }, h('img', { src: URL.createObjectURL(f), alt: '' }), i); }), h('p', { class: 'info', text: 'Pensez à l’accord des personnes reconnaissables, surtout pour les mineurs.' }), info);
    var fermer = fenetre(fs.length > 1 ? 'Ajouter ' + fs.length + ' photos' : 'Ajouter une photo', corps, [{ t: 'Publier sur le site', c: 'p', f: function () {
      if (occupe) return false; occupe = true; info.hidden = false; var res = [], i = 0;
      (function suivante() {
        if (i >= fs.length) return Promise.resolve();
        info.textContent = 'Envoi de la photo ' + (i + 1) + ' sur ' + fs.length + '… Ne fermez pas cette page.'; info.scrollIntoView({ block: 'nearest' }); var f = fs[i];
        return envoyerPhoto(f).then(function (u) { return envoyerPhoto(f, 560).then(function (t) { res.push({ id: uid('p'), src: u, thumb: t, ed: ed.value, cat: cat.value, alt: leg[i].value.trim(), credit: cr.value.trim() }); i++; return suivante(); }); });
      })().then(function () { return enregistrer('photos', res.concat(S.c.photos), res.length + (res.length > 1 ? ' photos ajoutées (' : ' photo ajoutée (') + ed.value + ')'); }).then(function () { fermer(); toast(res.length > 1 ? 'Les photos sont en ligne !' : 'La photo est en ligne !'); maj(); }).catch(function (e) { occupe = false; info.textContent = e.message; });
      return false;
    } }, { t: 'Annuler' }], true);
  }
  function vPhotos(filtre) {
    var eds = {}; S.c.photos.forEach(function (p) { eds[p.ed] = 1; });
    var s = sel([['', 'Toutes les années']].concat(Object.keys(eds).sort().reverse().map(function (y) { return [y, y]; })), filtre || ''), g = h('div', { class: 'grille' });
    var maj = rester(function () { vPhotos(s.value); });
    function dessiner() {
      g.innerHTML = '';
      S.c.photos.filter(function (p) { return !s.value || p.ed === s.value; }).sort(function (a, b) { return a.ed < b.ed ? 1 : a.ed > b.ed ? -1 : 0; }).forEach(function (p) {
        g.appendChild(h('div', { class: 'ph' }, h('img', { src: chemin(p.thumb || p.src), alt: p.alt, loading: 'lazy' }), h('div', {}, h('p', {}, h('b', { text: p.ed + ' ' }), p.alt || 'Sans légende'), h('button', { type: 'button', class: 'btn s', 'aria-label': 'Modifier la légende de ' + (p.alt || 'la photo'), onclick: function () { modifier(p); } }, 'Modifier'), h('button', { type: 'button', class: 'btn s x', 'aria-label': 'Supprimer ' + (p.alt || 'la photo'), onclick: function () { confirmer('Supprimer cette photo ?', 'Elle disparaîtra du site.', 'Oui, supprimer', function () { enregistrer('photos', S.c.photos.filter(function (x) { return x.id !== p.id; }), 'Photo supprimée : ' + (p.alt || p.ed)).then(function () { toast('Photo supprimée.'); maj(); }).catch(function () {}); }); } }, 'Supprimer'))));
      });
    }
    function modifier(p) {
      var ed = sel(annees().map(function (y) { return [y, y]; }), p.ed), cat = sel(CATS, p.cat), l = h('input', { type: 'text', value: p.alt, maxlength: '240' }), cr = h('input', { type: 'text', value: p.credit, maxlength: '120' });
      fenetre('Modifier la photo', h('div', {}, h('img', { src: chemin(p.thumb || p.src), alt: '', style: 'max-height:200px;border-radius:10px;margin-bottom:1rem' }), champ('Légende', l), h('div', { class: 'deux' }, champ('Année', ed), champ('Type de photo', cat)), champ('Crédit', cr)), [{ t: 'Publier sur le site', c: 'p', f: function () {
        enregistrer('photos', S.c.photos.map(function (x) { return x.id === p.id ? Object.assign({}, x, { alt: l.value.trim(), ed: ed.value, cat: cat.value, credit: cr.value.trim() }) : x; }), 'Photo modifiée : ' + l.value).then(function () { toast('C’est en ligne !'); maj(); }).catch(function () {});
      } }, { t: 'Annuler' }]);
    }
    s.addEventListener('change', dessiner); s.setAttribute('aria-label', 'Année'); dessiner();
    var z = h('button', { type: 'button', class: 'depot', style: 'width:100%;font-family:inherit', onclick: function () { fichier(IMAGES, true, ajouterPhotos); }, ondragover: function (e) { e.preventDefault(); z.classList.add('on'); }, ondragleave: function () { z.classList.remove('on'); }, ondrop: function (e) { e.preventDefault(); z.classList.remove('on'); ajouterPhotos([].slice.call(e.dataTransfer.files)); } }, ic('photo'), 'Ajouter des photos', h('span', { text: 'Cliquez ici, ou glissez vos photos dans ce cadre' }));
    cadre('Photos', 'Les photos s’affichent dans la photothèque et sur la page de leur année.', null, [z, h('div', { class: 'outils' }, s), g]);
  }

  /* ============================================================ textes des pages */
  function vPages() {
    cadre('Textes des pages', 'Choisissez une page, puis cliquez sur le texte ou l’image à changer.', null, h('div', { class: 'tuiles' }, PAGES.map(function (p) { return h('a', { class: 'tuile', href: '#/pages/' + p[0], style: 'flex-direction:row;align-items:center;padding:1rem 1.2rem' }, h('span', { class: 'rond', style: 'width:44px;height:44px;font-size:1rem;flex:none' }, ic('crayon')), h('h2', { style: 'font-size:1.35rem', text: p[1] })); })));
  }
  var ed = null;
  function vEditer(page) {
    if (!PAGES.some(function (p) { return p[0] === page; })) { location.hash = '#/pages'; return; }
    var n = 0, fr = h('iframe', { title: 'Page à modifier', src: '/' + page + '.html?edition=1' });
    var choix = sel(PAGES, page), nb = h('span', { class: 'n', role: 'status', text: '' });
    choix.setAttribute('aria-label', 'Page à modifier'); choix.addEventListener('change', function () { var v = choix.value; choix.value = page; quitter(function () { location.hash = '#/pages/' + v; }); });
    var pub = h('button', { type: 'button', class: 'btn s p', disabled: true, style: 'cursor:pointer', onclick: function () { dire({ cmd: 'recolter' }); } }, ic('ok'), 'Publier');
    var ann = h('button', { type: 'button', class: 'btn s', hidden: true, onclick: function () { confirmer('Tout annuler ?', 'Les modifications non publiées de cette page seront perdues.', 'Oui, tout annuler', function () { S.sale = false; vEditer(page); }); } }, 'Annuler');
    function dire(m) { fr.contentWindow.postMessage(m, location.origin); }
    if (ed) removeEventListener('message', ed);
    ed = function (e) {
      if (e.origin !== location.origin || e.source !== fr.contentWindow || !e.data || !e.data.qe) return; var m = e.data;
      if (m.type === 'bonjour') dire({ cmd: 'contenu', contenu: S.brut });
      if (m.type === 'chg') { n = m.n; S.sale = n > 0; nb.textContent = n ? n + (n > 1 ? ' modifications à publier' : ' modification à publier') : ''; pub.disabled = !n; ann.hidden = !n; }
      if (m.type === 'image') choisirPhoto(function (u) { dire({ cmd: 'image', z: m.z, k: m.k, url: chemin(u) }); }, true);
      if (m.type === 'lien') { var o = { href: m.href }; fenetre('Où mène ce bouton ?', champLien(o, 'href', function () {}, 'Destination'), [{ t: 'Valider', c: 'p', f: function () { if (!o.href) { toast('Choisissez une destination.', true); return false; } dire({ cmd: 'lien', z: m.z, k: m.k, href: o.href }); } }, { t: 'Annuler' }]); }
      if (m.type === 'aller' && PAGES.some(function (p) { return p[0] === m.page; })) quitter(function () { location.hash = '#/pages/' + m.page; });
      if (m.type === 'live') {
        var R = { 'news-home': ['Actualités', 'actualites'], 'news-all': ['Actualités', 'actualites'], events: ['Évènements', 'evenements'], photos: ['Photos', 'photos'], 'photos-ed': ['Photos', 'photos'], banner: ['Infos importantes', 'infos'], next: ['Infos importantes', 'infos'], address: ['Infos importantes', 'infos'] }[m.nom];
        if (R) fenetre('Cette partie se modifie ailleurs', h('p', { text: 'Pour changer ce contenu, allez dans la rubrique « ' + R[0] + ' ».' }), [{ t: 'Y aller', c: 'p', f: function () { setTimeout(function () { quitter(function () { location.hash = '#/' + R[1]; }); }, 0); } }, { t: 'Rester ici' }]);
      }
      if (m.type === 'recolte') {
        var pages = copie(S.c.pages || {});
        ['t', 'i', 'h'].forEach(function (s) { for (var z in m.chg[s]) { pages[z] = pages[z] || {}; pages[z][s] = pages[z][s] || {}; for (var k in m.chg[s][z]) { if (m.chg[s][z][k] === null) delete pages[z][s][k]; else pages[z][s][k] = m.chg[s][z][k]; } } });
        enregistrer('pages', pages, 'Page « ' + nomPage(page) + ' » : ' + n + (n > 1 ? ' modifications' : ' modification'), pub).then(function () { pub.innerHTML = ''; ajouter(pub, [ic('ok'), 'Publier']); dire({ cmd: 'enregistre' }); toast('C’est en ligne !'); }).catch(function () {});
      }
    };
    addEventListener('message', ed);
    app.innerHTML = '';
    app.appendChild(h('div', { class: 'edit' }, h('header', {}, h('button', { type: 'button', class: 'btn s', onclick: function () { quitter(function () { location.hash = '#/pages'; }); } }, '← ', h('span', { class: 'long' }, 'Retour')), choix, nb, ann, pub), h('div', { class: 'astuce' }, 'Cliquez sur un texte pour l’écrire, sur une image pour la changer. Puis cliquez sur « Publier ».'), fr));
    document.title = 'Modifier « ' + nomPage(page) + ' » — Administration Quai Est';
  }

  /* ============================================================ messages */
  function vMessages(onglet) {
    onglet = onglet || 'contact';
    var zone = h('div', {}, h('p', { text: 'Chargement…' }));
    cadre('Messages reçus', 'Les messages envoyés depuis le site et les inscrits à la newsletter.', null, zone);
    var maj = rester(function () { vMessages(onglet); });
    function supp(m, t) { confirmer('Supprimer définitivement ?', t, 'Oui, supprimer', function () { api('DELETE', '/api/messages', { id: m.id }).then(function () { S.msgs = S.msgs.filter(function (x) { return x.id !== m.id; }); toast('C’est supprimé.'); maj(); }).catch(function (e) { toast(e.message, true); }); }); }
    chargerMsgs().then(function () {
      var c = S.msgs.filter(function (m) { return m.kind === 'contact'; }), nl = S.msgs.filter(function (m) { return m.kind === 'newsletter'; });
      zone.innerHTML = '';
      zone.appendChild(h('div', { class: 'onglets', role: 'tablist' }, [['contact', 'Messages (' + c.length + ')'], ['newsletter', 'Inscrits à la newsletter (' + nl.length + ')']].map(function (o) { return h('button', { type: 'button', role: 'tab', class: 'btn s', 'aria-selected': String(o[0] === onglet), onclick: function () { vMessages(o[0]); } }, o[1]); })));
      if (onglet === 'contact') {
        if (!c.length) zone.appendChild(h('p', { class: 'vide', text: 'Aucun message pour le moment.' }));
        c.forEach(function (m) {
          var dt = h('details', { class: 'msg' + (m.lu ? '' : ' nv') }, h('summary', {}, h('b', { text: m.nom || m.email }), h('span', { text: m.objet || '' }), !m.lu && h('span', { class: 'tag v', text: 'Nouveau' }), h('span', { class: 'd', text: quand(m.at) })),
            h('div', { class: 'c' }, h('p', {}, 'De : ', h('a', { href: 'mailto:' + m.email, text: m.email })), h('div', { class: 't', text: m.message }), h('div', { class: 'actions' }, h('a', { class: 'btn s p', href: 'mailto:' + m.email + '?subject=' + encodeURIComponent('Re : ' + (m.objet || 'votre message à Quai Est')) }, 'Répondre'), h('button', { type: 'button', class: 'btn s x', onclick: function () { supp(m, 'Le message de ' + (m.nom || m.email) + ' sera effacé pour toujours.'); } }, 'Supprimer'))));
          dt.addEventListener('toggle', function () { if (dt.open && !m.lu) { m.lu = true; pastilles(); dt.classList.remove('nv'); var t = dt.querySelector('.tag'); if (t) t.remove(); api('PATCH', '/api/messages', { id: m.id, lu: true }).catch(function () {}); } });
          zone.appendChild(dt);
        });
      } else {
        if (!nl.length) { zone.appendChild(h('p', { class: 'vide', text: 'Aucun inscrit pour le moment.' })); return; }
        zone.appendChild(h('div', { class: 'actions', style: 'margin-bottom:1.2rem' }, h('button', { type: 'button', class: 'btn s p', onclick: function () { var t = nl.map(function (m) { return m.email; }).join('; '); navigator.clipboard.writeText(t).then(function () { toast('Adresses copiées. Collez-les en copie cachée (Cci) de votre e-mail.'); }, function () { fenetre('Adresses des inscrits', h('textarea', { rows: '8', value: t, readonly: true }), [{ t: 'Fermer' }]); }); } }, 'Copier toutes les adresses'), h('button', { type: 'button', class: 'btn s', onclick: function () { var b = new Blob(['\ufeffAdresse e-mail;Date d’inscription\r\n' + nl.map(function (m) { return m.email.replace(/^[=+@-]/, "'$&") + ';' + new Date(m.at).toLocaleDateString('fr-FR'); }).join('\r\n')], { type: 'text/csv;charset=utf-8' }), a = h('a', { href: URL.createObjectURL(b), download: 'inscrits-newsletter-quai-est.csv' }); document.body.appendChild(a); a.click(); a.remove(); } }, 'Télécharger la liste (Excel)')));
        zone.appendChild(h('ul', { class: 'liste' }, nl.map(function (m) { return h('li', { class: 'ligne', style: 'grid-template-columns:1fr auto;padding:.6rem 1.1rem' }, h('div', {}, h('div', { class: 'q', style: 'overflow-wrap:anywhere', text: m.email }), h('div', { class: 'i', text: 'Inscrit le ' + quand(m.at) })), h('button', { type: 'button', class: 'btn s x', onclick: function () { supp(m, m.email + ' ne sera plus dans la liste.'); } }, 'Retirer')); })));
      }
    });
  }

  /* ============================================================ infos importantes */
  function vInfos() {
    var maj = rester(vInfos), s = copie(S.c.settings), sale = function () { S.sale = true; };
    function lie(o, k, el) { el.value = o[k] || ''; el.addEventListener('input', function () { o[k] = el.value; sale(); }); return el; }
    var titre = h('p', { class: 'info' });
    function dt() { titre.textContent = 'Sur le site : « ' + (QE.periode(s.next.start, s.next.end) || 'Dates à venir') + ' »'; }
    var d1 = lie(s.next, 'start', h('input', { type: 'date' })), d2 = lie(s.next, 'end', h('input', { type: 'date' })), cFin = champ('Dernier jour', d2); d1.addEventListener('input', dt); d2.addEventListener('input', dt); dt();
    var on = h('input', { type: 'checkbox' }); on.checked = s.banner.on; on.addEventListener('change', function () { s.banner.on = on.checked; sale(); });
    var cMail = champ('Adresse e-mail de l’association', lie(s.contact, 'email', h('input', { type: 'email' })), 'Elle est remplacée partout sur le site.');
    var b = h('button', { type: 'submit', class: 'btn p' }, ic('ok'), 'Publier sur le site');
    cadre('Infos importantes', 'Ces informations s’affichent à plusieurs endroits du site : changez-les ici une seule fois.', null, h('form', { novalidate: true, onsubmit: function (e) {
      e.preventDefault(); cFin.erreur(''); cMail.erreur('');
      if (s.next.start && s.next.end && s.next.end < s.next.start) { cFin.erreur('Le dernier jour doit être après le premier.'); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.contact.email.trim())) { cMail.erreur('Vérifiez cette adresse e-mail.'); return; }
      enregistrer('settings', s, 'Infos importantes modifiées', b).then(function () { toast('C’est en ligne !'); maj(); }).catch(function () {});
    } },
      h('div', { class: 'carte' }, h('h2', { style: 'margin-bottom:1rem', text: 'La prochaine Biennale' }), titre, h('div', { class: 'deux' }, champ('Premier jour', d1), cFin), champ('Numéro', lie(s.next, 'num', h('input', { type: 'text', maxlength: '12', placeholder: '#8' }))), champ('Texte de présentation', lie(s.next, 'text', h('textarea', { rows: '4', maxlength: '900' })), 'Affiché en haut de la page « Évènements ». Le compte à rebours de l’accueil suit la date tout seul.')),
      h('div', { class: 'carte' }, h('h2', { style: 'margin-bottom:1rem', text: 'Le bandeau rouge de l’accueil' }), h('div', { class: 'ch' }, h('label', { class: 'case' }, on, 'Afficher le bandeau')), champ('Texte du bandeau', lie(s.banner, 'text', h('input', { type: 'text', maxlength: '220' }))), champ('Mot du bouton', lie(s.banner, 'btn', h('input', { type: 'text', maxlength: '40', placeholder: 'Ex. : En savoir plus' }))), champLien(s.banner, 'href', sale, 'Le bouton ouvre')),
      h('div', { class: 'carte' }, h('h2', { style: 'margin-bottom:1rem', text: 'Les coordonnées' }), cMail, champ('Adresse postale', lie(s.contact, 'address', h('textarea', { rows: '4', maxlength: '300' })), 'Une ligne par information.'), champ('Page Facebook', lie(s.contact, 'facebook', h('input', { type: 'url' })))),
      h('div', { class: 'pied' }, b)));
  }

  /* ============================================================ historique, compte, aide */
  function vHistorique() {
    var maj = rester(vHistorique), z = h('div', {}, h('p', { text: 'Chargement…' }));
    cadre('Revenir en arrière', 'Vous avez fait une erreur ? Annulez une modification et le site redevient comme avant.', null, z);
    api('GET', '/api/history').then(function (r) {
      z.innerHTML = ''; if (!r.items.length) { z.appendChild(h('p', { class: 'vide', text: 'Aucune modification pour le moment.' })); return; }
      z.appendChild(h('ul', { class: 'liste' }, r.items.map(function (v, i) {
        return h('li', { class: 'ligne', style: 'grid-template-columns:1fr auto;padding:1rem 1.2rem' }, h('div', {}, h('div', { class: 'q', text: v.label }), h('div', { class: 'i', text: quand(v.at) })), h('button', { type: 'button', class: 'btn s', onclick: function () {
          confirmer('Revenir avant cette modification ?', i ? 'Le site redeviendra comme il était juste avant « ' + v.label + ' ». Les ' + i + ' modifications faites ensuite seront aussi annulées.' : 'La modification « ' + v.label + ' » sera annulée.', 'Oui, revenir en arrière', function () { api('POST', '/api/history/restore', { id: v.id }).then(function (c) { recevoir(c); toast('Le site est revenu en arrière.'); maj(); }).catch(function (e) { toast(e.message, true); }); });
        } }, ic('retour'), i ? 'Revenir avant' : 'Annuler'));
      })));
    }).catch(function (e) { z.innerHTML = ''; z.appendChild(h('p', { class: 'err', text: e.message })); });
  }
  function vCompte() {
    var maj = rester(vCompte), l = h('input', { type: 'text', value: S.login, autocomplete: 'username', autocapitalize: 'none' }), a = h('input', { type: 'password', autocomplete: 'current-password' }), n1 = h('input', { type: 'password', autocomplete: 'new-password' }), n2 = h('input', { type: 'password', autocomplete: 'new-password' });
    var cA = champ('Mot de passe actuel', a), c1 = champ('Nouveau mot de passe', n1, '10 caractères minimum. Astuce : trois mots faciles à retenir et un chiffre.'), c2 = champ('Nouveau mot de passe, une deuxième fois', n2), b = h('button', { type: 'submit', class: 'btn p', text: 'Enregistrer' });
    cadre('Mon mot de passe', 'Changez ici votre identifiant ou votre mot de passe. Notez-les en lieu sûr.', null, h('form', { class: 'carte', style: 'max-width:620px', novalidate: true, onsubmit: function (e) {
      e.preventDefault(); [cA, c1, c2].forEach(function (c) { c.erreur(''); });
      if (!a.value) { cA.erreur('Écrivez votre mot de passe actuel.'); return; }
      if (n1.value && n1.value.length < 10) { c1.erreur('Il faut au moins 10 caractères.'); return; }
      if (n1.value !== n2.value) { c2.erreur('Les deux mots de passe sont différents.'); return; }
      if (!n1.value && l.value.trim() === S.login) { c1.erreur('Écrivez un nouveau mot de passe.'); return; }
      b.disabled = true; api('POST', '/api/account', { current: a.value, login: l.value.trim(), password: n1.value }).then(function (r) { S.login = r.login; toast('C’est enregistré.'); maj(); }).catch(function (x) { b.disabled = false; if (x.code === 403) cA.erreur(x.message); else toast(x.message, true); });
    } }, champ('Identifiant', l), cA, c1, c2, b));
  }
  function vAide() {
    var F = [['Est-ce que je peux casser le site ?', 'Non. Chaque modification est gardée. Dans « Revenir en arrière », un clic suffit pour annuler.'], ['J’ai publié, mais je ne vois pas le changement.', 'Rechargez la page du site : touche F5 sur ordinateur, ou tirez la page vers le bas sur téléphone.'], ['Quelles photos utiliser ?', 'Des photos JPG ou PNG, telles qu’elles sortent de votre appareil. Le site les réduit tout seul.'], ['Où arrivent les messages du site ?', 'Dans « Messages reçus ». Un chiffre rouge vous signale les nouveaux.'], ['Puis-je utiliser mon téléphone ?', 'Oui, tout fonctionne aussi sur téléphone et tablette.']];
    cadre('Aide et guide', 'Tout est expliqué pas à pas, avec des images.', h('a', { class: 'btn p', href: '/admin/guide-utilisation.pdf', target: '_blank', rel: 'noopener' }, 'Ouvrir le guide (PDF)'), [h('div', { class: 'carte' }, F.map(function (f) { return [h('h3', { text: f[0] }), h('p', { style: 'margin:.3rem 0 1.3rem', text: f[1] })]; })), h('div', { class: 'carte' }, h('h2', { text: 'Une question ?' }), h('p', { style: 'margin:.5rem 0 0', html: 'AssoVisible vous répond : <a href="mailto:contact@assovisible.fr">contact@assovisible.fr</a> · <a href="tel:+33647474581">06 47 47 45 81</a>' }))]);
  }

  /* ============================================================ navigation */
  var dernier = '';
  function router() {
    if (!S.login) return;
    var p = (location.hash.slice(2) || 'accueil').split('/');
    if (S.sale && location.hash !== dernier) { var vers = location.hash; history.replaceState(null, '', dernier || '#/accueil'); quitter(function () { location.hash = vers; }); return; }
    dernier = location.hash; if (ed) { removeEventListener('message', ed); ed = null; }
    var V = { accueil: vAccueil, actualites: function () { p[1] ? fiche('news', p[1]) : liste('news'); }, evenements: function () { p[1] ? fiche('events', p[1]) : liste('events'); }, photos: function () { vPhotos(); }, pages: function () { p[1] ? vEditer(p[1]) : vPages(); }, messages: function () { vMessages(); }, infos: vInfos, historique: vHistorique, compte: vCompte, aide: vAide };
    (V[p[0]] || vAccueil)();
  }
  addEventListener('hashchange', router);
  function demarrer() { return charger().then(chargerMsgs).then(function () { dernier = location.hash; router(); }); }
  fetch('/api/me', { credentials: 'same-origin' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (m) { if (m && m.login) { S.login = m.login; return demarrer(); } connexion(); }).catch(function (e) { connexion(e && e.message); });
})();
