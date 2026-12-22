// Espace administrateur du CLI. Une seule chose à l'écran, de grands boutons, un message clair après chaque action.
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var app = $('app'), zoneMessage = $('message'), barre = $('publication'), actions = $('actions'), fenetre = $('fenetre');
  var S = null;              // contenu de travail, versions et description des formulaires
  var sale = false;          // un formulaire contient des changements pas encore enregistrés
  var envois = 0;            // photos ou documents en cours d'envoi
  var hashCourant = '';
  var pageApercu = 'index.html';
  var MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  var CONTACT = 'https://assovisible.fr/contact';

  /* ---------- outils ---------- */
  function h(tag, attrs) {
    var e = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      var v = attrs[k];
      if (v === undefined || v === null || v === false) return;
      if (k === 'classe') e.className = v;
      else if (k === 'couleur') e.style.setProperty('--c', v);
      else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? '' : v);
    });
    [].slice.call(arguments, 2).forEach(function ajouter(c) {
      if (c === undefined || c === null || c === false) return;
      if (Array.isArray(c)) return c.forEach(ajouter);
      e.appendChild(c.nodeType ? c : document.createTextNode(c));
    });
    return e;
  }
  function vider(n) { while (n.firstChild) n.removeChild(n.firstChild); }
  function copie(v) { return JSON.parse(JSON.stringify(v === undefined ? null : v)); }
  function bouton(texte, style, action, plus) {
    var o = { type: 'button', classe: 'bouton ' + (style || 'bouton--gris'), onclick: action };
    Object.keys(plus || {}).forEach(function (k) { o[k] = plus[k]; });
    return h('button', o, texte);
  }
  function aujourdhui() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function dateFr(s) { var p = String(s || '').split('-'); return p.length === 3 ? (+p[2] === 1 ? '1er' : +p[2]) + ' ' + MOIS[+p[1] - 1] + ' ' + p[0] : ''; }
  function photoUrl(src) { return !src ? '' : /^\/media\//.test(src) ? src + '-m' : /^(https?:|\/)/.test(src) ? src : /^equipe\//.test(src) ? '/img/' + src + '.jpg' : '/img/' + src + '-m.jpg'; }
  function nouvelId(p) { return p + '-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function identifiantDepuis(titre) {
    var base = String(titre).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/œ/g, 'oe').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 50) || 'activite';
    if (base.length < 2 || base === 'secretariat' || base === 'vie-du-club' || base === 'tout' || base === 'calendrier') base = 'activite-' + base;
    var s = base, n = 2;
    while (S.sections.activites.some(function (a) { return a.slug === s; })) s = base + '-' + n++;
    return s;
  }
  function deplacer(l, i, de) { var j = i + de; if (j < 0 || j >= l.length) return false; var t = l[i]; l[i] = l[j]; l[j] = t; return true; }
  function activite(slug) { return S.sections.activites.filter(function (a) { return a.slug === slug; })[0]; }
  function nomActivite(slug) { return slug === 'vie-du-club' ? 'Vie du club' : (activite(slug) || { titre: 'Vie du club' }).titre; }
  function theme(slug) { return S.sections.themes.filter(function (t) { return t.slug === slug; })[0] || {}; }
  function pageActivite(a) { return (theme(a.theme).page || 'index.html') + '#' + a.slug; }

  /* ---------- messages et fenêtres ---------- */
  function message(type, contenu) {
    vider(zoneMessage);
    if (!contenu) return;
    zoneMessage.appendChild(h('div', { classe: 'message message--' + type }, contenu));
    window.scrollTo(0, 0);
  }
  function ouvrirFenetre(contenu, fermable) {
    var avant = document.activeElement;
    var boite = h('div', { classe: 'boite', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'titre-fenetre' }, contenu);
    var voile = h('div', { classe: 'voile' }, boite);
    function fermer() { voile.remove(); document.removeEventListener('keydown', clavier); document.body.style.overflow = ''; if (avant && avant.focus) avant.focus(); }
    function clavier(e) {
      if (e.key === 'Escape' && fermable) { fermer(); fermable(); }
      if (e.key !== 'Tab') return;
      var f = [].slice.call(boite.querySelectorAll('button, input, a[href]')).filter(function (x) { return !x.disabled; });
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
    fenetre.appendChild(voile);
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', clavier);
    var premier = boite.querySelector('input') || boite.querySelector('button');
    if (premier) premier.focus();
    return fermer;
  }
  // Question avec deux grands boutons ; renvoie une promesse vrai / faux
  function demander(titre, texte, oui, non, style) {
    return new Promise(function (ok) {
      var fermer;
      function repondre(v) { return function () { fermer(); ok(v); }; }
      fermer = ouvrirFenetre([
        h('h2', { id: 'titre-fenetre' }, titre), texte && texte.nodeType ? texte : h('p', {}, texte),
        h('div', { classe: 'boite__boutons' }, bouton(non || 'Non, annuler', 'bouton--gris bouton--grand', repondre(false)), bouton(oui, (style || 'bouton--rouge-plein') + ' bouton--grand', repondre(true)))
      ], function () { ok(false); });
    });
  }

  /* ---------- échanges avec le serveur ---------- */
  function appel(methode, url, corps, entetes) {
    var o = { method: methode, credentials: 'same-origin', headers: { 'x-cli': '1' } };
    Object.keys(entetes || {}).forEach(function (k) { o.headers[k] = entetes[k]; });
    if (corps instanceof Blob) o.body = corps;
    else if (corps !== undefined) { o.body = JSON.stringify(corps); o.headers['content-type'] = 'application/json'; }
    return fetch(url, o).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (rep) {
        // Session expirée : on redemande le mot de passe sans perdre ce qui est en cours de saisie
        if (r.status === 401 && rep.session === false) return reconnecter().then(function () { return appel(methode, url, corps, entetes); });
        if (!r.ok) throw new Error(rep.erreur || (r.status === 429 ? "Trop d'essais. Patientez une minute, puis réessayez." : 'Une erreur est survenue. Réessayez dans un instant.'));
        return rep;
      });
    }, function () { throw new Error('Impossible de joindre le site. Vérifiez votre connexion internet, puis réessayez.'); });
  }
  function charger() {
    return appel('GET', '/api/contenu').then(function (r) { S = r; actions.hidden = false; dessinerBarre(); });
  }
  function enregistrer(section, valeur) {
    return appel('PUT', '/api/contenu/' + section, { valeur: valeur, version: S.versions[section] || '' }).then(function (r) {
      S.sections[section] = r.valeur;
      S.versions[section] = r.version;
      if (S.enAttente.indexOf(section) < 0) S.enAttente.push(section);
      sale = false;
      dessinerBarre();
    });
  }
  function dire(texte) { message('ok', ['✅ ' + texte + ' C’est gardé en brouillon : les visiteurs ne le voient pas encore. Quand vous avez tout terminé, cliquez sur « 🚀 Mettre en ligne ».']); }
  function erreur(e) { message('erreur', '❌ ' + e.message); }
  // Petites actions directes dans les listes (déplacer, supprimer, masquer)
  function agir(section, valeur, texte) {
    app.setAttribute('aria-busy', 'true');
    return enregistrer(section, valeur).then(function () { afficher(true); if (texte) dire(texte); }, function (e) { afficher(true); erreur(e); })
      .then(function () { app.removeAttribute('aria-busy'); });
  }

  /* ---------- barre « Mettre en ligne » ---------- */
  function dessinerBarre() {
    vider(barre);
    barre.hidden = !S;
    if (!S) return;
    var n = S.enAttente.length;
    barre.className = 'publication ' + (n ? 'publication--attente' : 'publication--ok');
    if (!n) { barre.appendChild(h('div', { classe: 'publication__int' }, h('p', {}, '✅ Le site est à jour : tout ce que vous avez enregistré est en ligne.'))); return; }
    var noms = S.enAttente.map(function (s) { return S.schema.SECTIONS[s]; }).join(', ');
    barre.appendChild(h('div', { classe: 'publication__int' },
      h('div', { classe: 'publication__texte' }, h('strong', {}, '✏️ Modifications pas encore en ligne'), h('span', {}, 'Rubrique' + (n > 1 ? 's' : '') + ' : ' + noms)),
      h('div', { classe: 'publication__boutons' },
        h('a', { classe: 'bouton bouton--gris', href: '/apercu/' + pageApercu, target: '_blank', rel: 'noopener', id: 'voir-apercu' }, "👁️ Voir l'aperçu"),
        bouton('🚀 Mettre en ligne', 'bouton--publier', publier, { id: 'publier' })),
      h('button', { type: 'button', classe: 'lien-bouton', id: 'annuler-tout', onclick: annulerTout }, 'Annuler ces modifications')));
  }
  function apercuSur(page) { pageApercu = page; var a = $('voir-apercu'); if (a) a.href = '/apercu/' + page; }
  function verifierSaisie() {
    if (!sale && !envois) return Promise.resolve(true);
    return demander('Vous n’avez pas enregistré', 'La page ouverte contient des changements pas encore enregistrés. Si vous continuez, ils seront perdus.', 'Continuer sans enregistrer', 'Rester sur la page').then(function (ok) { if (ok) sale = false; return ok; });
  }
  function publier() {
    verifierSaisie().then(function (ok) {
      if (!ok) return;
      return demander('Mettre le site en ligne ?', h('div', {}, h('p', {}, 'Tous les visiteurs verront vos modifications dans :'), h('ul', {}, S.enAttente.map(function (s) { return h('li', {}, S.schema.SECTIONS[s]); }))), '🚀 Oui, mettre en ligne', 'Pas maintenant', 'bouton--publier').then(function (oui) {
        if (!oui) return;
        var b = $('publier'); b.disabled = true; b.textContent = '⏳ Mise en ligne…';
        return appel('POST', '/api/publier').then(function (r) {
          return charger().then(function () {
            aller('#/');
            message('ok', ['🎉 C’est en ligne ! ' + (r.immediat ? 'Les visiteurs voient maintenant vos modifications. ' : 'Les visiteurs verront vos modifications dans 5 minutes au plus. '), h('a', { href: '/', target: '_blank', rel: 'noopener' }, 'Voir le site')]);
          });
        }).catch(function (e) { dessinerBarre(); erreur(e); });
      });
    });
  }
  function annulerTout() {
    demander('Annuler toutes ces modifications ?', 'Tout ce qui n’est pas encore en ligne sera effacé (' + S.enAttente.map(function (s) { return S.schema.SECTIONS[s]; }).join(', ') + '). Le site en ligne ne change pas.', 'Oui, tout annuler', 'Non, les garder').then(function (ok) {
      if (!ok) return;
      sale = false;
      return appel('POST', '/api/annuler').then(charger).then(function () { aller('#/'); message('info', '↩️ Les modifications ont été annulées. Vous retrouvez le contenu qui est en ligne.'); }).catch(erreur);
    });
  }

  /* ---------- photos et documents ---------- */
  function reduire(img, max) {
    return new Promise(function (ok, non) {
      var e = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
      var c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(img.naturalWidth * e)); c.height = Math.max(1, Math.round(img.naturalHeight * e));
      var x = c.getContext('2d');
      x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height);
      c.toBlob(function (b) { c.width = c.height = 1; if (b) ok(b); else non(new Error("Cette photo n'a pas pu être préparée. Essayez avec une autre.")); }, 'image/jpeg', max > 1000 ? 0.84 : 0.8);
    });
  }
  function envoyerPhoto(fichier) {
    envois++;
    return new Promise(function (ok, non) {
      var u = URL.createObjectURL(fichier), img = new Image();
      img.onload = function () { ok({ img: img, u: u }); };
      img.onerror = function () { URL.revokeObjectURL(u); non(new Error("« " + fichier.name + " » n'est pas une photo lisible. Utilisez une photo au format JPG ou PNG.")); };
      img.src = u;
    }).then(function (p) {
      return Promise.all([reduire(p.img, 1600), reduire(p.img, 720)]).then(function (t) {
        URL.revokeObjectURL(p.u);
        return appel('POST', '/api/fichiers', t[0], { 'content-type': 'image/jpeg' }).then(function (r) {
          return appel('POST', '/api/fichiers', t[1], { 'content-type': 'image/jpeg', 'x-cli-petite': r.id }).then(function () { return r.url; });
        });
      });
    }).then(function (v) { envois--; return v; }, function (e) { envois--; throw e; });
  }
  function envoyerDocument(f) {
    if (f.size > 4 * 1024 * 1024) return Promise.reject(new Error('Ce document est trop lourd (' + (f.size / 1048576).toFixed(1).replace('.', ',') + ' Mo). Il doit faire 4 Mo au maximum.'));
    envois++;
    return appel('POST', '/api/fichiers', f, { 'content-type': 'application/octet-stream', 'x-cli-nom': encodeURIComponent(f.name) }).then(function (r) { envois--; return r.url; }, function (e) { envois--; throw e; });
  }
  // Bouton relié à un choix de fichier caché
  function choixFichier(accept, plusieurs, suite) {
    var i = h('input', { type: 'file', classe: 'fichier', accept: accept, multiple: plusieurs, tabindex: '-1', 'aria-hidden': 'true' });
    i.addEventListener('change', function () { var l = [].slice.call(i.files); i.value = ''; if (l.length) suite(l); });
    return i;
  }

  /* ---------- champs ---------- */
  var compteur = 0;
  function change() { sale = true; }
  function champ(d, valeur) {
    var id = 'c' + (++compteur), err = h('span', { classe: 'champ__erreur', role: 'alert', hidden: true });
    var aide = d.aide || d.exemple ? h('span', { classe: 'aide', id: id + 'a' }, d.aide || 'Exemple : ' + d.exemple) : null;
    var lab = h('label', { 'for': id }, d.libelle, d.requis ? h('span', { classe: 'requis' }, ' *') : null);
    var etiq = h('span', { classe: 'etiq' }, d.libelle, d.requis ? h('span', { classe: 'requis' }, ' *') : null);
    var bloc = h('div', { classe: 'champ' }), lire, corps = [], sous = null, focus = null;
    var commun = { id: id, 'aria-describedby': aide ? id + 'a' : null };
    function attrs(o) { var r = {}; [commun, o].forEach(function (x) { Object.keys(x).forEach(function (k) { r[k] = x[k]; }); }); return r; }
    function saisie(type, plus) { var i = h('input', attrs(Object.assign({ type: type, maxlength: d.max || 500, autocomplete: 'off' }, plus))); i.value = valeur === null || valeur === undefined ? '' : valeur; i.addEventListener('input', change); focus = i; return i; }
    function selection(options) {
      var s = h('select', attrs({}));
      if (!options.some(function (o) { return o[0] === valeur; })) s.appendChild(h('option', { value: '' }, '— Choisissez —'));
      options.forEach(function (o) { s.appendChild(h('option', { value: o[0], selected: o[0] === valeur }, o[1])); });
      s.addEventListener('change', change); focus = s;
      return s;
    }
    var e;

    switch (d.type) {
      case 'long': case 'lignes': case 'paragraphes': {
        var t = Array.isArray(valeur) ? valeur.join(d.type === 'lignes' ? '\n' : '\n\n') : (valeur || '');
        e = h('textarea', attrs({ rows: d.lignes || Math.min(16, Math.max(d.type === 'lignes' ? 4 : 3, Math.ceil(t.length / 62) + t.split('\n').length - 1)), maxlength: 20000 }));
        e.value = t; e.addEventListener('input', change); focus = e;
        corps = [lab, aide, e];
        if (d.type === 'paragraphes' && !d.aide) { aide = h('span', { classe: 'aide', id: id + 'a' }, 'Laissez une ligne vide entre deux paragraphes.'); e.setAttribute('aria-describedby', id + 'a'); corps = [lab, aide, e]; }
        if (d.gras || d.type === 'paragraphes') corps.push(h('div', { classe: 'outils-texte' }, h('button', { type: 'button', classe: 'lien-bouton lien-bouton--bleu', onclick: function () { mettreEnGras(e); } }, 'Mettre en gras le texte sélectionné')));
        lire = d.type === 'lignes' ? function () { return e.value.split('\n').map(function (x) { return x.trim(); }).filter(Boolean); }
          : d.type === 'paragraphes' ? function () { return e.value.split(/\n\s*\n/).map(function (x) { return x.trim(); }).filter(Boolean); }
          : function () { return e.value.trim(); };
        break;
      }
      case 'nombre': e = saisie('number', { min: d.min || 0, max: d.maxi, inputmode: 'numeric', step: 1 }); corps = [lab, aide, e]; lire = function () { return e.value === '' ? '' : Number(e.value); }; break;
      case 'date': e = saisie('date'); corps = [lab, aide, e]; lire = function () { return e.value; }; break;
      case 'tel': e = saisie('tel'); corps = [lab, aide, e]; lire = function () { return e.value.trim(); }; break;
      case 'email': e = saisie('email'); corps = [lab, aide, e]; lire = function () { return e.value.trim(); }; break;
      case 'web': e = saisie('url'); corps = [lab, aide, e]; lire = function () { return adresse(e.value); }; break;
      case 'theme': e = selection(S.sections.themes.map(function (x) { return [x.slug, x.nom]; })); corps = [lab, aide, e]; lire = function () { return e.value; }; break;
      case 'activite': e = selection([['vie-du-club', 'Vie du club (toutes les activités)']].concat(S.sections.activites.map(function (a) { return [a.slug, a.titre]; }))); corps = [lab, aide, e]; lire = function () { return e.value; }; break;
      case 'personne': {
        var eq = S.sections.equipe, noms = [];
        eq.bureau.map(function (x) { return x.nom; }).concat(eq.comite, eq.responsables.map(function (x) { return x.nom; }), valeur ? [valeur] : []).forEach(function (n) { if (noms.indexOf(n) < 0) noms.push(n); });
        noms.sort(function (a, b) { return a.localeCompare(b, 'fr'); });
        e = selection(noms.map(function (n) { return [n, n]; })); corps = [lab, aide, e]; lire = function () { return e.value; }; break;
      }
      case 'case':
        e = h('input', { type: 'checkbox', id: id }); e.checked = valeur === true; e.addEventListener('change', change);
        corps = [h('label', { classe: 'case', 'for': id }, e, d.libelle), aide]; lire = function () { return e.checked; }; break;
      case 'icone': {
        var choisi = valeur || 'sparkle';
        var g = h('div', { classe: 'dessins', role: 'radiogroup', 'aria-label': d.libelle }, S.schema.ICONES.map(function (ic) {
          var r = h('input', { type: 'radio', name: id, value: ic[0] }); r.checked = ic[0] === choisi;
          var svg = new DOMParser().parseFromString('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">' + ic[2] + '</svg>', 'image/svg+xml').documentElement;
          var l = h('label', { classe: 'dessin' + (r.checked ? ' choisi' : '') }, r, document.importNode(svg, true), ic[1]);
          r.addEventListener('change', function () { choisi = ic[0]; change(); [].forEach.call(g.children, function (x) { x.classList.toggle('choisi', x === l); }); });
          return l;
        }));
        corps = [etiq, aide, g]; lire = function () { return choisi; }; break;
      }
      case 'photo': {
        var src = valeur || '';
        var z = h('div', { classe: 'zone' }), fi = choixFichier('image/*', false, function (l) {
          vider(z); z.appendChild(h('p', {}, '⏳ Envoi de la photo…'));
          envoyerPhoto(l[0]).then(function (u) { src = u; change(); dessiner('✅ Nouvelle photo prête. Pensez à enregistrer.'); montrer(''); }, function (er) { dessiner(); montrer(er.message); });
        });
        var dessiner = function (info) {
          vider(z);
          if (src) z.appendChild(h('img', { src: photoUrl(src), alt: 'Photo choisie' }));
          z.appendChild(h('p', {}, info || (src ? '' : 'Aucune photo pour le moment.')));
          z.appendChild(h('div', { classe: 'zone__boutons' }, bouton(src ? '📷 Changer la photo' : '📷 Choisir une photo', 'bouton--bleu', function () { fi.click(); }), src && d.retirable ? bouton('Retirer la photo', 'bouton--rouge', function () { src = ''; change(); dessiner(); }) : null));
        };
        dessiner(); corps = [etiq, aide, z, fi]; lire = function () { return src; }; break;
      }
      case 'photos': {
        var srcs = copie(valeur) || [], zp = h('div', { classe: 'zone' });
        var fp = choixFichier('image/*', true, function (l) {
          l = l.slice(0, d.maxi - srcs.length); vider(zp); zp.appendChild(h('p', {}, '⏳ Envoi des photos…'));
          l.reduce(function (p, f) { return p.then(function () { return envoyerPhoto(f).then(function (u) { srcs.push(u); change(); }); }); }, Promise.resolve()).then(function () { dess(); montrer(''); }, function (er) { dess(); montrer(er.message); });
        });
        var dess = function () {
          vider(zp);
          zp.appendChild(srcs.length ? h('div', { classe: 'vignettes' }, srcs.map(function (s, i) { return h('div', { classe: 'vignette' }, h('img', { src: photoUrl(s), alt: 'Photo ' + (i + 1) }), bouton('Retirer', 'bouton--rouge bouton--petit', function () { srcs.splice(i, 1); change(); dess(); })); })) : h('p', {}, 'Aucune photo choisie : le site prend celles des activités.'));
          if (srcs.length < d.maxi) zp.appendChild(bouton('📷 Ajouter des photos', 'bouton--bleu', function () { fp.click(); }));
          else zp.appendChild(h('p', {}, 'Le maximum est atteint. Retirez une photo pour en mettre une autre.'));
        };
        dess(); corps = [etiq, aide, zp, fp]; lire = function () { return srcs; }; break;
      }
      case 'lien': {
        var u = valeur || '', zl = h('div', {});
        var fd = choixFichier('.pdf,.gpx,application/pdf', false, function (l) {
          vider(zl); zl.appendChild(h('p', { classe: 'zone' }, '⏳ Envoi du document…'));
          envoyerDocument(l[0]).then(function (x) { u = x; change(); dl(); montrer(''); }, function (er) { dl(); montrer(er.message); });
        });
        var dl = function () {
          vider(zl);
          if (/^\/(media|documents)\//.test(u)) {
            zl.appendChild(h('div', { classe: 'zone' }, h('p', {}, '📄 ', h('a', { href: u, target: '_blank', rel: 'noopener' }, decodeURIComponent(u.split('/').pop()))),
              h('div', { classe: 'zone__boutons' }, bouton('📄 Changer le document', 'bouton--bleu', function () { fd.click(); }), bouton('Mettre une adresse internet', 'bouton--gris', function () { u = ''; change(); dl(); }))));
            e = null; focus = null; return;
          }
          e = h('input', attrs({ type: 'text', inputmode: 'url', autocapitalize: 'none', autocomplete: 'off', maxlength: 800, placeholder: 'https://…' }));
          e.value = u; e.addEventListener('input', function () { u = e.value; change(); }); focus = e;
          zl.appendChild(h('span', { classe: 'aide' }, 'Collez une adresse internet, ou envoyez un document PDF (4 Mo au maximum).'));
          zl.appendChild(e);
          zl.appendChild(h('div', { classe: 'zone__boutons outils-texte' }, bouton('📄 Envoyer un document PDF', 'bouton--gris bouton--petit', function () { fd.click(); })));
        };
        dl(); corps = [lab, aide, zl, fd]; lire = function () { return adresse(u); }; break;
      }
      case 'liste': {
        sous = repeteur(d, valeur || []); corps = [d.sansTitre ? null : etiq, aide, sous.noeud]; lire = sous.lire; break;
      }
      case 'objet': {
        sous = groupe(d.champs, valeur || {}, d.facultatif);
        corps = [etiq, aide, h('div', { classe: 'sous-carte' }, h('div', { classe: 'sous-carte__corps sans-trait' }, sous.noeud))]; lire = sous.lire; break;
      }
      case 'tableau': {
        var cols = valeur.colonnes;
        sous = repeteur({ un: 'partie du tableau', champs: [{ nom: 'titre', type: 'court', libelle: 'Titre de la partie' }, { nom: 'lignes', type: 'liste', un: 'ligne', libelle: 'Lignes', champs: cols.map(function (c, i) { return { nom: 'c' + i, type: 'long', lignes: 2, libelle: c }; }) }] },
          valeur.groupes.map(function (gr) { return { titre: gr.titre, lignes: gr.lignes.map(function (l) { var o = {}; l.forEach(function (x, i) { o['c' + i] = x; }); return o; }) }; }));
        corps = [sous.noeud];
        lire = function () { return { colonnes: cols, groupes: sous.lire().map(function (gr) { return { titre: gr.titre, lignes: gr.lignes.map(function (o) { return cols.map(function (_, i) { return o['c' + i] || ''; }); }) }; }) }; };
        break;
      }
      default: e = saisie('text'); corps = [lab, aide, e]; lire = function () { return e.value.trim(); };
    }
    corps.forEach(function (x) { if (x) bloc.appendChild(x); });
    bloc.appendChild(err);
    function montrer(t) {
      err.textContent = t ? '⚠️ ' + t : ''; err.hidden = !t; bloc.classList.toggle('champ--erreur', !!t);
      if (focus) focus.setAttribute('aria-invalid', t ? 'true' : 'false');
    }
    bloc.addEventListener('input', function (ev) { if (!sous || ev.target === focus) montrer(''); });
    bloc.addEventListener('change', function (ev) { if (!sous || ev.target === focus) montrer(''); });
    function verifier(facultatif) {
      if (sous) return sous.verifier();
      var v = lire();
      if (d.requis && !facultatif && (v === '' || v === null)) { montrer(d.type === 'photo' ? 'Merci de choisir une photo.' : /theme|activite|personne/.test(d.type) ? 'Merci de choisir dans la liste.' : 'Merci de remplir cette case.'); return bloc; }
      if (d.type === 'date' && focus.validity && focus.validity.badInput) { montrer('Cette date n’est pas complète.'); return bloc; }
      if (d.type === 'email' && v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { montrer("Cette adresse e-mail n'est pas correcte. Exemple : contact@cli63.org"); return bloc; }
      if (d.type === 'tel' && v && !/^\+?[\d .]{8,20}$/.test(v)) { montrer("Ce numéro n'est pas correct. Exemple : 04 73 96 33 53"); return bloc; }
      if ((d.type === 'lien' || d.type === 'web') && v && !/^(https?:\/\/[^\s]+\.[^\s]+|\/(media|documents)\/|[a-z0-9-]+\.html([?#].*)?$|mailto:.+@.+|tel:)/i.test(v)) { montrer("Cette adresse n'est pas correcte. Elle doit ressembler à https://www.exemple.fr"); return bloc; }
      if (d.type === 'nombre' && v !== '' && (v % 1 !== 0 || v < (d.min || 0) || v > (d.maxi || 1e6))) { montrer('Merci d’indiquer un nombre entier' + (d.maxi ? ' entre ' + (d.min || 0) + ' et ' + d.maxi : '') + '.'); return bloc; }
      return null;
    }
    return { d: d, noeud: bloc, lire: lire, verifier: verifier, montrer: montrer, ecrire: function (v) { focus.value = v; change(); } };
  }
  function adresse(v) {
    v = String(v || '').trim();
    if (!v || /^(https?:|mailto:|tel:|\/)/i.test(v) || /^[a-z0-9-]+\.html([?#]|$)/.test(v)) return v;
    if (/^[^\s@\/]+@[^\s@\/]+\.[a-z]{2,}$/i.test(v)) return 'mailto:' + v;
    return /^[^\s]+\.[^\s]{2,}$/.test(v) ? 'https://' + v : v;
  }
  function mettreEnGras(t) {
    var a = t.selectionStart, b = t.selectionEnd, s = t.value.slice(a, b);
    if (!s.trim()) { window.alert('Sélectionnez d’abord les mots à mettre en gras, puis cliquez à nouveau.'); return; }
    var g = s.length - s.trimStart().length, f = s.length - s.trimEnd().length, m = s.trim().replace(/\*/g, '');
    t.value = t.value.slice(0, a + g) + '*' + m + '*' + t.value.slice(b - f);
    change(); t.focus();
  }
  // Ensemble de champs
  function groupe(champs, valeur, facultatif) {
    var l = [], n = h('div', {});
    champs.forEach(function (d) {
      if (d.groupe) { n.appendChild(h('h2', { classe: 'groupe' }, d.groupe)); return; }
      if (d.type === 'fixe') { l.push({ d: d, lire: function () { return valeur[d.nom]; }, verifier: function () { return null; } }); return; }
      var x = champ(d, valeur[d.nom]); l.push(x); n.appendChild(x.noeud);
    });
    function lire() { var o = {}; l.forEach(function (x) { o[x.d.nom] = x.lire(); }); return o; }
    return {
      noeud: n, champs: l, lire: lire,
      verifier: function () {
        var v = lire(), vide = facultatif && Object.keys(v).every(function (k) { return !v[k]; }), premier = null;
        l.forEach(function (x) { var e = x.verifier(vide); if (e && !premier) premier = e; });
        if (!premier && v.fin && v.date && v.fin < v.date) l.forEach(function (x) { if (x.d.nom === 'fin') { x.montrer('La date de fin doit être après la date de début.'); premier = x.noeud; } });
        return premier;
      }
    };
  }
  // Liste d'éléments que l'on ouvre, déplace, ajoute ou retire
  function repeteur(d, valeurs) {
    var n = h('div', {}), corps = h('div', {}), l = [];
    function titre(it) {
      var v = it.g ? it.g.lire() : it.v;
      var t = d.un === 'photo' ? v.alt || v.nom || 'Photo' : [v.role, v.intitule, v.titre, v.texte, v.libelle, v.c0, v.valeur, v.nom, v.label].filter(Boolean).slice(0, d.un === 'personne' || d.un === 'responsable' || d.un === 'chiffre' || d.un === 'niveau' ? 2 : 1).join(' · ');
      return t || 'Nouveau : ' + d.un;
    }
    function dessiner() {
      vider(corps);
      if (!l.length) corps.appendChild(h('p', { classe: 'vide' }, 'Rien pour le moment.'));
      l.forEach(function (it, i) {
        if (it.ouvert && !it.g) it.g = groupe(d.champs, it.v);
        var zone = h('div', { classe: 'sous-carte__corps', hidden: !it.ouvert }, it.g ? it.g.noeud : null);
        var b = h('button', { type: 'button', classe: 'sous-carte__titre', 'aria-expanded': String(!!it.ouvert) }, titre(it));
        b.addEventListener('click', function () { it.ouvert = !it.ouvert; dessiner(); var x = corps.children[i]; x.querySelector('.sous-carte__titre').focus(); });
        function bouge(de) { return function () { if (deplacer(l, i, de)) { change(); dessiner(); corps.children[i + de].querySelector('.sous-carte__titre').focus(); } }; }
        corps.appendChild(h('div', { classe: 'sous-carte' }, h('div', { classe: 'sous-carte__tete' }, d.un === 'photo' && (it.v.src || it.v.photo) ? h('img', { classe: 'ligne__photo', src: photoUrl(it.g ? it.g.lire().src || it.g.lire().photo : it.v.src || it.v.photo), alt: '' }) : null, b,
          bouton('↑', 'bouton--gris bouton--petit', bouge(-1), { 'aria-label': 'Monter : ' + titre(it), title: 'Monter', disabled: i === 0 }),
          bouton('↓', 'bouton--gris bouton--petit', bouge(1), { 'aria-label': 'Descendre : ' + titre(it), title: 'Descendre', disabled: i === l.length - 1 }),
          bouton('🗑️', 'bouton--rouge bouton--petit', function () {
            demander('Supprimer ?', '« ' + titre(it) + ' » sera retiré de la liste.', 'Oui, supprimer').then(function (ok) { if (ok) { l.splice(l.indexOf(it), 1); change(); dessiner(); } });
          }, { 'aria-label': 'Supprimer : ' + titre(it), title: 'Supprimer' })), zone));
      });
    }
    l = valeurs.map(function (v) { return { v: v, ouvert: valeurs.length === 1 }; });
    dessiner();
    n.appendChild(corps);
    n.appendChild(bouton('＋ Ajouter : ' + d.un, 'bouton--bleu', function () {
      l.push({ v: {}, ouvert: true }); change(); dessiner();
      var x = corps.lastChild; x.scrollIntoView({ block: 'center' }); var f = x.querySelector('.sous-carte__corps input:not(.fichier), .sous-carte__corps select, .sous-carte__corps textarea'); if (f) f.focus({ preventScroll: true });
    }));
    return {
      noeud: n,
      lire: function () { return l.map(function (it) { return it.g ? it.g.lire() : it.v; }); },
      verifier: function () {
        var premier = null;
        l.forEach(function (it, i) { if (!it.g) return; var e = it.g.verifier(); if (e && !premier) { if (!it.ouvert) { it.ouvert = true; dessiner(); } premier = e; } });
        return premier;
      }
    };
  }

  /* ---------- page avec formulaire ---------- */
  // o : titre, intro, champs, valeur, retour, suite(valeur) -> promesse, texteOk, danger (boutons)
  function ecranFormulaire(o) {
    var g = groupe(o.champs, o.valeur);
    var b = h('button', { type: 'submit', classe: 'bouton bouton--vert bouton--grand' }, '💾 Enregistrer');
    var f = h('form', { classe: 'carte', novalidate: true }, g.noeud, h('div', { classe: 'enregistrer' }, b, bouton('Annuler', 'bouton--gris bouton--grand', function () { aller(o.retour); })));
    f.addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (b.disabled) return;
      if (envois) { message('info', '⏳ Un envoi de photo ou de document est en cours. Attendez quelques secondes, puis cliquez à nouveau sur « Enregistrer ».'); return; }
      var e = g.verifier();
      if (e) { e.scrollIntoView({ block: 'center' }); var c = e.querySelector('input:not(.fichier), textarea, select, button'); if (c) c.focus({ preventScroll: true }); return; }
      b.disabled = true; b.textContent = '⏳ Enregistrement…';
      Promise.resolve().then(function () { return o.suite(g.lire()); }).then(function (dest) {
        sale = false; aller(typeof dest === 'string' ? dest : o.retour); dire(o.texteOk || 'Enregistré !');
      }).catch(function (er) { b.disabled = false; b.textContent = '💾 Enregistrer'; erreur(er); });
    });
    ecran(o.titre, o.retour, [o.intro ? h('p', { classe: 'intro' }, o.intro) : null, o.conseil ? h('div', { classe: 'conseil' }, o.conseil) : null, f, o.danger ? h('div', { classe: 'danger' }, o.danger) : null], o.retourTexte);
    sale = false;
    return g;
  }
  function ecran(titre, retour, contenu, retourTexte, action) {
    vider(app);
    if (retour) app.appendChild(h('a', { classe: 'retour', href: retour }, '← ' + (retourTexte || (retour === '#/' ? 'Retour au menu' : 'Retour'))));
    app.appendChild(h('div', { classe: 'barre-titre' }, h('h1', { tabindex: '-1' }, titre), action));
    [].concat(contenu).forEach(function (c) { if (c) app.appendChild(c); });
  }
  function tuile(icone, titre, texte, href, couleur, photo) {
    return h('li', {}, h('a', { classe: 'tuile', href: href, couleur: couleur }, h('span', { classe: 'tuile__icone', 'aria-hidden': 'true' }, photo ? h('img', { src: photoUrl(photo), alt: '', loading: 'lazy' }) : icone), h('span', { classe: 'tuile__texte' }, h('strong', {}, titre), h('small', {}, texte))));
  }
  function supprimerDe(section, id, quoi, retour) {
    return bouton('🗑️ Supprimer ' + quoi, 'bouton--rouge', function () {
      demander('Supprimer ' + quoi + ' ?', 'Elle disparaîtra du site à la prochaine mise en ligne.', 'Oui, supprimer').then(function (ok) {
        if (!ok) return;
        sale = false;
        enregistrer(section, S.sections[section].filter(function (x) { return x.id !== id; })).then(function () { aller(retour); dire('C’est supprimé.'); }).catch(erreur);
      });
    });
  }
  function remplacer(section, id, v, debut) {
    var l = copie(S.sections[section]), i = l.map(function (x) { return x.id; }).indexOf(id);
    if (i < 0) { if (debut) l.unshift(v); else l.push(v); } else l[i] = v;
    return enregistrer(section, l);
  }

  /* ---------- écrans ---------- */
  var ECRANS = {
    '': function () {
      apercuSur('index.html');
      ecran('Bonjour ! Que voulez-vous modifier ?', null, [
        h('p', { classe: 'intro' }, 'Choisissez une rubrique. Vous pouvez tout essayer sans crainte : rien ne change sur le site tant que vous n’avez pas cliqué sur « 🚀 Mettre en ligne ».'),
        h('ul', { classe: 'tuiles' },
          tuile('📰', 'Actualités', 'Annoncer une nouvelle, une sortie, un événement', '#/actualites', '#DA4725'),
          tuile('📅', 'Calendrier des sorties', 'Ajouter ou modifier une date', '#/calendrier', '#50B848'),
          tuile('🎨', 'Activités', 'Horaires, tarifs, textes, photos et documents', '#/activites', '#FFC20E'),
          tuile('📷', 'Galerie photos', 'Ajouter ou retirer des photos', '#/galerie', '#0095DA'),
          tuile('👥', 'Équipe', 'Bureau, comité et responsables', '#/equipe', '#DA4725'),
          tuile('📍', 'Coordonnées', 'Téléphone, permanence, cotisation, chiffres', '#/coordonnees', '#50B848'),
          tuile('✏️', 'Textes des pages', 'Accueil, le club, histoire, contact…', '#/textes', '#FFC20E'),
          tuile('🌈', 'Les 5 thèmes', 'Noms, phrases et photos des thèmes', '#/themes', '#0095DA'))
      ]);
    },

    actualites: function (id) {
      apercuSur('actualites.html');
      var l = S.sections.actualites;
      if (id) {
        var n = id === 'nouvelle' ? { id: nouvelId('actu'), date: aujourdhui() } : l.filter(function (x) { return x.id === id; })[0];
        if (!n) return introuvable('#/actualites');
        return ecranFormulaire({
          titre: id === 'nouvelle' ? 'Nouvelle actualité' : 'Modifier l’actualité', retour: '#/actualites', retourTexte: 'Retour aux actualités', valeur: n,
          champs: S.schema.ACTUALITE.map(function (d) { return d.nom === 'texte' ? Object.assign({}, d, { gras: true }) : d; }),
          suite: function (v) { return remplacer('actualites', n.id, v, true); }, texteOk: 'Votre actualité est enregistrée.',
          danger: id === 'nouvelle' ? null : supprimerDe('actualites', n.id, 'cette actualité', '#/actualites')
        });
      }
      ecran('Actualités', '#/', [
        h('p', { classe: 'intro' }, 'Les 3 plus récentes s’affichent aussi sur la page d’accueil.'),
        l.length ? h('ul', { classe: 'liste' }, l.slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; }).map(function (n) {
          return h('li', { classe: 'ligne' }, n.photo ? h('img', { classe: 'ligne__photo', src: photoUrl(n.photo), alt: '' }) : null,
            h('div', { classe: 'ligne__texte' }, h('strong', {}, n.titre), h('span', {}, (n.dateLabel || dateFr(n.date)) + ' · ' + nomActivite(n.activite)), n.masquee ? h('span', { classe: 'etiquette etiquette--masque' }, 'Masquée') : null),
            h('div', { classe: 'ligne__actions' }, h('a', { classe: 'bouton bouton--gris', href: '#/actualites/' + n.id }, '✏️ Modifier')));
        })) : h('p', { classe: 'vide' }, 'Aucune actualité pour le moment.')
      ], null, h('a', { classe: 'bouton bouton--bleu', href: '#/actualites/nouvelle' }, '＋ Ajouter une actualité'));
    },

    calendrier: function (id) {
      apercuSur('sorties.html#calendrier');
      var l = S.sections.calendrier, auj = aujourdhui();
      if (id) {
        var n = id === 'nouvelle' ? { id: nouvelId('sortie') } : l.filter(function (x) { return x.id === id; })[0];
        if (!n) return introuvable('#/calendrier');
        return ecranFormulaire({ titre: id === 'nouvelle' ? 'Nouvelle sortie' : 'Modifier la sortie', retour: '#/calendrier', retourTexte: 'Retour au calendrier', valeur: n, champs: S.schema.EVENEMENT,
          suite: function (v) { return remplacer('calendrier', n.id, v); }, texteOk: 'La sortie est enregistrée.', danger: id === 'nouvelle' ? null : supprimerDe('calendrier', n.id, 'cette sortie', '#/calendrier') });
      }
      function bloc(titre, x) {
        return x.length ? [h('h2', { classe: 'titre-groupe', couleur: '#50B848' }, titre), h('ul', { classe: 'liste' }, x.map(function (e) {
          return h('li', { classe: 'ligne' }, h('div', { classe: 'ligne__texte' }, h('strong', {}, e.titre), h('span', {}, (e.fin && e.fin !== e.date ? 'Du ' + dateFr(e.date) + ' au ' + dateFr(e.fin) : dateFr(e.date)) + (e.lieu ? ' · ' + e.lieu : ''))), h('div', { classe: 'ligne__actions' }, h('a', { classe: 'bouton bouton--gris', href: '#/calendrier/' + e.id }, '✏️ Modifier')));
        }))] : null;
      }
      var tri = l.slice().sort(function (a, b) { return a.date < b.date ? -1 : 1; });
      var avenir = tri.filter(function (e) { return (e.fin || e.date) >= auj; });
      ecran('Calendrier des sorties', '#/', [h('p', { classe: 'intro' }, 'Ces dates s’affichent dans la page « Sorties ». Une sortie terminée passe toute seule dans « Déjà passées ».')]
        .concat(avenir.length ? bloc('À venir', avenir) : h('p', { classe: 'vide' }, 'Aucune sortie à venir.'), bloc('Déjà passées', tri.filter(function (e) { return (e.fin || e.date) < auj; }).reverse()) || []), null,
        h('a', { classe: 'bouton bouton--bleu', href: '#/calendrier/nouvelle' }, '＋ Ajouter une sortie'));
    },

    activites: function (slug, partie) {
      if (slug === 'nouvelle') {
        var d0 = S.schema.ACTIVITE.filter(function (d) { return /^(titre|theme|icone|resume|description)$/.test(d.nom); });
        return ecranFormulaire({ titre: 'Nouvelle activité', retour: '#/activites', retourTexte: 'Retour aux activités', valeur: {}, champs: d0,
          conseil: 'Commencez par ces informations. Après avoir enregistré, vous pourrez ajouter les horaires, les photos et les documents.',
          suite: function (v) { v.slug = identifiantDepuis(v.titre); v.ordre = 100; v.seances = []; v.photos = []; v.liens = []; return enregistrer('activites', S.sections.activites.concat(v)).then(function () { return '#/activites/' + v.slug; }); }, texteOk: 'L’activité est créée. Ajoutez maintenant ses horaires et ses photos.' });
      }
      if (slug) return ecranActivite(slug, partie);
      apercuSur('index.html');
      ecran('Activités', '#/', [h('p', { classe: 'intro' }, 'Choisissez l’activité à modifier. Les flèches changent l’ordre d’affichage sur le site.')].concat(S.sections.themes.map(function (t) {
        var l = S.sections.activites.filter(function (a) { return a.theme === t.slug; });
        return h('section', {}, h('h2', { classe: 'titre-groupe', couleur: t.couleur }, t.nom), h('ul', { classe: 'liste' }, l.map(function (a, i) {
          function bouge(de) {
            return function () {
              var tous = copie(S.sections.activites), k = tous.map(function (x) { return x.slug; }), i1 = k.indexOf(a.slug), i2 = k.indexOf(l[i + de].slug), x = tous[i1];
              tous[i1] = tous[i2]; tous[i2] = x; agir('activites', tous, 'L’ordre est changé.');
            };
          }
          var p = (a.photos || [])[0];
          return h('li', { classe: 'ligne' }, p ? h('img', { classe: 'ligne__photo', src: photoUrl(p.src), alt: '', loading: 'lazy' }) : null, h('div', { classe: 'ligne__texte' }, h('strong', {}, a.titre), a.masquee ? h('span', { classe: 'etiquette etiquette--masque' }, 'Masquée sur le site') : null),
            h('div', { classe: 'ligne__actions' }, h('a', { classe: 'bouton bouton--gris', href: '#/activites/' + a.slug }, '✏️ Modifier'),
              bouton('↑', 'bouton--gris bouton--petit', bouge(-1), { 'aria-label': 'Monter ' + a.titre, disabled: i === 0 }), bouton('↓', 'bouton--gris bouton--petit', bouge(1), { 'aria-label': 'Descendre ' + a.titre, disabled: i === l.length - 1 })));
        })));
      })), null, h('a', { classe: 'bouton bouton--bleu', href: '#/activites/nouvelle' }, '＋ Ajouter une activité'));
    },

    galerie: function (id) {
      apercuSur('galerie.html');
      var l = S.sections.galerie;
      if (id === 'ajouter') return ecranAjoutPhotos();
      if (id) {
        var n = l.filter(function (x) { return x.id === id; })[0];
        if (!n) return introuvable('#/galerie');
        return ecranFormulaire({ titre: 'Modifier la photo', retour: '#/galerie', retourTexte: 'Retour à la galerie', valeur: n, champs: S.schema.PHOTO_GALERIE, suite: function (v) { return remplacer('galerie', n.id, v); }, texteOk: 'La photo est enregistrée.', danger: supprimerDe('galerie', n.id, 'cette photo', '#/galerie') });
      }
      var filtre = ECRANS.galerie.filtre || '';
      var grille = h('ul', { classe: 'grille' });
      function dessiner() {
        vider(grille);
        var v = l.filter(function (x) { return !filtre || x.activite === filtre; });
        if (!v.length) grille.appendChild(h('li', { classe: 'vide' }, 'Aucune photo ici.'));
        v.forEach(function (x, i) {
          function bouge(de) { return function () { var t = copie(l), k = t.map(function (y) { return y.id; }), a = k.indexOf(x.id), b = k.indexOf(v[i + de].id), y = t[a]; t[a] = t[b]; t[b] = y; agir('galerie', t, 'La photo est déplacée.'); }; }
          grille.appendChild(h('li', { classe: 'photo-carte' }, h('img', { src: photoUrl(x.src), alt: '', loading: 'lazy' }), h('div', { classe: 'photo-carte__texte' }, h('strong', {}, x.libelle || nomActivite(x.activite)), x.alt),
            h('div', { classe: 'photo-carte__actions' }, h('a', { classe: 'bouton bouton--gris bouton--petit', href: '#/galerie/' + x.id }, '✏️ Modifier'), bouton('←', 'bouton--gris bouton--petit', bouge(-1), { 'aria-label': 'Avancer : ' + x.alt, disabled: i === 0 }), bouton('→', 'bouton--gris bouton--petit', bouge(1), { 'aria-label': 'Reculer : ' + x.alt, disabled: i === v.length - 1 }))));
        });
      }
      var utiles = [], sel = h('select', { id: 'filtre-galerie' }, h('option', { value: '' }, 'Toutes les photos (' + l.length + ')'));
      l.forEach(function (x) { if (utiles.indexOf(x.activite) < 0) utiles.push(x.activite); });
      if (utiles.indexOf(filtre) < 0) filtre = '';
      utiles.forEach(function (a) { sel.appendChild(h('option', { value: a, selected: a === filtre }, nomActivite(a) + ' (' + l.filter(function (x) { return x.activite === a; }).length + ')')); });
      sel.addEventListener('change', function () { filtre = ECRANS.galerie.filtre = sel.value; dessiner(); });
      dessiner();
      ecran('Galerie photos', '#/', [h('p', { classe: 'intro' }, 'Les flèches changent l’ordre des photos.'), h('div', { classe: 'filtre' }, h('label', { 'for': 'filtre-galerie' }, 'Afficher :'), sel), grille], null, h('a', { classe: 'bouton bouton--bleu', href: '#/galerie/ajouter' }, '＋ Ajouter des photos'));
    },

    equipe: function (partie) {
      apercuSur('le-club.html');
      var E = S.schema.EQUIPE;
      if (!partie || !E[partie]) {
        return ecran('Équipe', '#/', [h('p', { classe: 'intro' }, 'Ces personnes s’affichent en bas de la page « Le club ».'), h('ul', { classe: 'tuiles' },
          tuile('🔑', 'Le bureau', S.sections.equipe.bureau.length + ' fonctions', '#/equipe/bureau', '#DA4725'), tuile('👥', "Le comité d'administration", S.sections.equipe.comite.length + ' personnes', '#/equipe/comite', '#50B848'),
          tuile('⭐', "Les responsables d'activités", S.sections.equipe.responsables.length + ' responsables', '#/equipe/responsables', '#FFC20E'), tuile('🖼️', 'Les photos des personnes', S.sections.equipe.photos.length + ' photos', '#/equipe/photos', '#0095DA'))]);
      }
      ecranFormulaire({ titre: E[partie].libelle, retour: '#/equipe', retourTexte: 'Retour à l’équipe', valeur: S.sections.equipe, champs: [Object.assign({}, E[partie], { sansTitre: true })],
        conseil: partie === 'photos' ? 'Publiez une photo seulement si la personne a donné son accord. Sans photo, le site affiche une silhouette. Une photo de visage bien centrée donne le meilleur résultat.' : partie === 'bureau' || partie === 'responsables' ? 'Cliquez sur un nom pour l’ouvrir et le modifier. Si la personne a une photo, vérifiez ensuite la rubrique « Les photos des personnes ».' : null,
        suite: function (v) { var e = copie(S.sections.equipe); e[partie] = v[partie]; return enregistrer('equipe', e); }, texteOk: 'L’équipe est enregistrée.' });
    },

    coordonnees: function () {
      apercuSur('contact.html');
      ecranFormulaire({ titre: 'Coordonnées', retour: '#/', valeur: S.sections.coordonnees, champs: S.schema.COORDONNEES, intro: 'Ces informations se mettent à jour partout sur le site en une seule fois.',
        conseil: 'Si vous avez écrit un téléphone ou un horaire dans une actualité, pensez à le corriger aussi dans cette actualité. Si l’adresse postale change, prévenez aussi AssoVisible pour déplacer le repère sur le plan.', suite: function (v) { return enregistrer('coordonnees', v); }, texteOk: 'Les coordonnées sont enregistrées.' });
    },

    textes: function (id) {
      var P = S.schema.PAGES_TEXTES, p = P.filter(function (x) { return x.id === id; })[0];
      if (!p) {
        apercuSur('index.html');
        return ecran('Textes des pages', '#/', [h('p', { classe: 'intro' }, 'Quelle page voulez-vous modifier ?'), h('ul', { classe: 'tuiles' }, P.map(function (x, i) { return tuile(x.icone, x.titre, x.champs.filter(function (c) { return c.type && c.type !== 'photo'; }).length + ' textes' + (x.champs.some(function (c) { return c.type === 'photo'; }) ? ' et des photos' : ''), '#/textes/' + x.id, ['#DA4725', '#0095DA', '#50B848', '#FFC20E'][i % 4]); }))]);
      }
      apercuSur(p.page);
      var v = {}, accolades = false;
      var champs = p.champs.map(function (c) {
        if (c.groupe) return c;
        v[c.cle] = c.cle in S.sections.textes ? S.sections.textes[c.cle] : c.valeur;
        if (/\{\w+\}/.test(c.valeur)) accolades = true;
        return Object.assign({}, c, { nom: c.cle, gras: c.type === 'long' });
      });
      var g = ecranFormulaire({ titre: p.titre, retour: '#/textes', retourTexte: 'Retour aux pages', valeur: v, champs: champs, texteOk: 'Les textes sont enregistrés.',
        conseil: accolades ? 'Les mots entre accolades, comme {permanence} ou {email}, se remplissent tout seuls avec les informations de la rubrique « Coordonnées ». Laissez-les tels quels.' : null,
        suite: function (x) { return enregistrer('textes', Object.assign({}, S.sections.textes, x)); } });
      // Retour au texte d'origine, champ par champ
      g.champs.forEach(function (x) {
        if (x.d.type === 'photo' || v[x.d.cle] === x.d.valeur) return;
        x.noeud.appendChild(h('button', { type: 'button', classe: 'lien-bouton lien-bouton--bleu', onclick: function () { x.ecrire(x.d.valeur); } }, '↩️ Remettre le texte d’origine'));
      });
    },

    themes: function (slug) {
      var l = S.sections.themes, t = l.filter(function (x) { return x.slug === slug; })[0];
      if (!t) return ecran('Les 5 thèmes', '#/', [h('p', { classe: 'intro' }, 'Quel thème voulez-vous modifier ?'), h('ul', { classe: 'tuiles' }, l.map(function (x) { return tuile('', x.nom, x.accroche || '', '#/themes/' + x.slug, x.couleur, x.image); }))]);
      apercuSur(t.page);
      ecranFormulaire({ titre: t.nom, retour: '#/themes', retourTexte: 'Retour aux thèmes', valeur: t, champs: S.schema.THEME, texteOk: 'Le thème est enregistré.',
        suite: function (v) { return enregistrer('themes', l.map(function (x) { return x.slug === slug ? v : x; })); } });
    },

    aide: function () {
      ecran('Aide', '#/', [h('div', { classe: 'carte aide-page' },
        h('h2', {}, 'Les 3 étapes à retenir'),
        h('ol', {}, h('li', {}, h('strong', {}, 'Je modifie'), ' : je choisis une rubrique, je change ce que je veux, je clique sur « 💾 Enregistrer ».'), h('li', {}, h('strong', {}, 'Je vérifie'), ' : je clique sur « 👁️ Voir l’aperçu » dans la barre jaune. Je suis seul à voir cette page.'), h('li', {}, h('strong', {}, 'Je mets en ligne'), ' : je clique une seule fois sur « 🚀 Mettre en ligne », quand j’ai tout terminé.')),
        h('h2', {}, 'Je me suis trompé'), h('p', {}, 'Tant que ce n’est pas en ligne, cliquez sur « Annuler ces modifications » dans la barre jaune : le site reste comme avant.'),
        h('h2', {}, 'Mettre un mot en gras'), h('p', {}, 'Sélectionnez le mot, puis cliquez sur « Mettre en gras le texte sélectionné ». Une étoile apparaît de chaque côté : *mot*. Elles ne se voient pas sur le site.'),
        h('h2', {}, 'Mes photos sont-elles trop lourdes ?'), h('p', {}, 'Non : elles sont réduites automatiquement. Utilisez-les telles qu’elles sortent du téléphone ou de l’appareil photo.'),
        h('h2', {}, 'Mon document ne part pas'), h('p', {}, 'Seuls les PDF (et les tracés GPX) sont acceptés, avec 4 Mo au maximum.'),
        h('h2', {}, 'Mot de passe oublié, ou autre question'), h('p', {}, 'Écrivez à AssoVisible : ', h('a', { href: CONTACT, target: '_blank', rel: 'noopener' }, 'assovisible.fr/contact'), '.'))]);
    }
  };

  function ecranActivite(slug, partie) {
    var a = activite(slug);
    if (!a) return introuvable('#/activites');
    apercuSur(pageActivite(a));
    var PARTIES = {
      presentation: ['📝', 'Présentation', 'Nom, thème et textes', ['titre', 'theme', 'icone', 'resume', 'descriptionTitre', 'description', 'pointsTitre', 'points', 'source']],
      horaires: ['🕒', 'Horaires, lieux et tarifs', (a.seances || []).length + ' séance' + ((a.seances || []).length > 1 ? 's' : ''), ['seances']],
      photos: ['📷', 'Photos', (a.photos || []).length + ' photo' + ((a.photos || []).length > 1 ? 's' : ''), ['photos']],
      documents: ['📄', 'Liens et documents', (a.liens || []).length + ' lien' + ((a.liens || []).length > 1 ? 's' : '') + ' ou document' + ((a.liens || []).length > 1 ? 's' : ''), ['liens']]
    };
    if (a.niveaux && a.niveaux.length) PARTIES.niveaux = ['📶', 'Niveaux', 'Les groupes de niveau', ['niveauxTitre', 'niveauxIntro', 'niveaux']];
    if (a.tableau) PARTIES.tableau = ['📋', 'Tableau des cours', 'Cours, animateurs, jours et salles', ['tableauTitre', 'tableau']];
    if (a.faits && a.faits.length) PARTIES.chiffres = ['🔢', 'Chiffres clés', 'Les grands chiffres de l’activité', ['faits']];
    if (a.participer) PARTIES.participer = ['🙋', 'Comment participer', 'Le cadre pour participer', ['participer']];
    var base = '#/activites/' + slug;
    if (partie && PARTIES[partie]) {
      var noms = PARTIES[partie][3];
      return ecranFormulaire({ titre: a.titre + ' : ' + PARTIES[partie][1].toLowerCase(), retour: base, retourTexte: 'Retour à ' + a.titre, valeur: a, texteOk: 'C’est enregistré.',
        champs: S.schema.ACTIVITE.filter(function (d) { return noms.indexOf(d.nom) >= 0; }).map(function (d) { return noms.length === 1 ? Object.assign({}, d, { sansTitre: true }) : d; }),
        conseil: { photos: 'La première photo est la plus importante : elle représente l’activité sur la page d’accueil. Utilisez les flèches pour changer l’ordre.', horaires: 'Cliquez sur une séance pour l’ouvrir. Une case laissée vide s’affiche « À compléter » sur le site.' }[partie],
        suite: function (v) { return enregistrer('activites', S.sections.activites.map(function (x) { return x.slug === slug ? Object.assign({}, x, v) : x; })); } });
    }
    ecran(a.titre, '#/activites', [
      a.masquee ? h('div', { classe: 'conseil' }, '🙈 Cette activité est masquée : les visiteurs ne la voient pas.') : null,
      h('p', { classe: 'intro' }, 'Que voulez-vous modifier ?'),
      h('ul', { classe: 'tuiles' }, Object.keys(PARTIES).map(function (k) { return tuile(PARTIES[k][0], PARTIES[k][1], PARTIES[k][2], base + '/' + k, theme(a.theme).couleur); })),
      h('div', { classe: 'danger' },
        bouton(a.masquee ? '👁️ Afficher de nouveau sur le site' : '🙈 Masquer sur le site', 'bouton--gris', function () { agir('activites', S.sections.activites.map(function (x) { return x.slug === slug ? Object.assign({}, x, { masquee: !a.masquee }) : x; }), a.masquee ? 'L’activité sera de nouveau affichée.' : 'L’activité sera masquée. Rien n’est perdu : vous pourrez l’afficher de nouveau.'); }),
        bouton('🗑️ Supprimer cette activité', 'bouton--rouge', function () {
          demander('Supprimer « ' + a.titre + ' » ?', 'Ses textes, ses horaires et ses photos seront supprimés. Si l’activité s’arrête seulement pour un temps, choisissez plutôt « Masquer sur le site ».', 'Oui, supprimer').then(function (ok) {
            if (ok) enregistrer('activites', S.sections.activites.filter(function (x) { return x.slug !== slug; })).then(function () { aller('#/activites'); dire('L’activité est supprimée.'); }).catch(erreur);
          });
        }))
    ], 'Retour aux activités');
  }

  // Ajout de plusieurs photos à la fois dans la galerie
  function ecranAjoutPhotos() {
    var P = S.schema.PHOTO_GALERIE, d = function (n) { return P.filter(function (x) { return x.nom === n; })[0]; };
    var g = groupe([Object.assign({}, d('activite'), { aide: 'Toutes les photos choisies seront rangées dans cette activité.' }), d('libelle')], { activite: ECRANS.galerie.filtre || '' });
    var photos = [], liste = h('div', {}), info = h('p', { role: 'status' });
    var fi = choixFichier('image/*', true, function (l) {
      var i = 0, rates = [];
      b1.disabled = b2.disabled = true;
      l.reduce(function (p, f) {
        return p.then(function () {
          info.textContent = '⏳ Envoi de la photo ' + (++i) + ' sur ' + l.length + '…';
          return envoyerPhoto(f).then(function (u) { photos.push({ src: u, alt: '' }); sale = true; dessiner(); }, function (e) { rates.push(e.message); });
        });
      }, Promise.resolve()).then(function () { b1.disabled = b2.disabled = false; info.textContent = rates.length ? '⚠️ ' + rates.join(' ') : '✅ ' + photos.length + (photos.length > 1 ? ' photos prêtes.' : ' photo prête.') + ' Vous pouvez écrire une description, puis enregistrer.'; });
    });
    function dessiner() {
      vider(liste);
      photos.forEach(function (p, i) {
        var idc = 'desc-' + i, t = h('input', { type: 'text', id: idc, maxlength: 300 });
        t.value = p.alt; t.addEventListener('input', function () { p.alt = t.value; });
        liste.appendChild(h('div', { classe: 'ligne champ' }, h('img', { classe: 'ligne__photo', src: photoUrl(p.src), alt: 'Photo ' + (i + 1) }), h('div', { classe: 'ligne__texte' }, h('label', { 'for': idc }, 'Ce que montre la photo ' + (i + 1)), t), bouton('Retirer', 'bouton--rouge bouton--petit', function () { photos.splice(i, 1); dessiner(); })));
      });
    }
    var b1 = bouton('📷 Choisir des photos', 'bouton--bleu bouton--grand', function () { fi.click(); });
    var b2 = bouton('💾 Enregistrer', 'bouton--vert bouton--grand', function () {
      var e = g.verifier();
      if (e) { e.scrollIntoView({ block: 'center' }); return; }
      if (!photos.length) { message('info', 'Choisissez d’abord une ou plusieurs photos.'); return; }
      var v = g.lire(); b2.disabled = true; b2.textContent = '⏳ Enregistrement…';
      enregistrer('galerie', photos.map(function (p) { return { id: nouvelId('photo'), src: p.src, activite: v.activite, libelle: v.libelle, alt: p.alt.trim() || v.libelle || nomActivite(v.activite) }; }).concat(S.sections.galerie)).then(function () {
        ECRANS.galerie.filtre = ''; aller('#/galerie'); dire(photos.length > 1 ? 'Les ' + photos.length + ' photos sont ajoutées au début de la galerie.' : 'La photo est ajoutée au début de la galerie.');
      }).catch(function (x) { b2.disabled = false; b2.textContent = '💾 Enregistrer'; erreur(x); });
    });
    ecran('Ajouter des photos', '#/galerie', [h('div', { classe: 'conseil' }, 'Publiez une photo seulement si les personnes reconnaissables sont d’accord.'), h('div', { classe: 'carte' }, g.noeud, h('div', { classe: 'champ' }, h('span', { classe: 'etiq' }, 'Vos photos'), h('span', { classe: 'aide' }, 'Vous pouvez en choisir plusieurs à la fois.'), b1, fi, info), liste, h('div', { classe: 'enregistrer' }, b2, bouton('Annuler', 'bouton--gris bouton--grand', function () { aller('#/galerie'); })))], 'Retour à la galerie');
  }
  function introuvable(retour) { ecran('Cet élément n’existe plus', retour, h('p', { classe: 'vide' }, 'Il a peut-être été supprimé.')); }

  /* ---------- navigation ---------- */
  // pushState ne déclenche pas « hashchange » : l'écran est prêt tout de suite, le message peut s'afficher ensuite
  function aller(hash) { if (location.hash !== hash) history.pushState(null, '', hash); afficher(); }
  function afficher(garderPosition) {
    hashCourant = location.hash || '#/';
    if (!garderPosition) vider(zoneMessage);
    sale = false;
    var m = hashCourant.replace(/^#\/?/, '').split('/').map(decodeURIComponent);
    (ECRANS[m[0]] || ECRANS[''])(m[1], m[2]);
    if (!garderPosition) { window.scrollTo(0, 0); var t = app.querySelector('h1'); if (t) t.focus({ preventScroll: true }); }
    document.title = (app.querySelector('h1') || {}).textContent + ' | Espace administrateur CLI';
  }
  window.addEventListener('hashchange', function () {
    if (!S) return;
    var voulu = location.hash || '#/';
    if (voulu === hashCourant) return;
    if (!sale && !envois) return afficher();
    history.replaceState(null, '', hashCourant);
    verifierSaisie().then(function (ok) { if (ok) { envois = 0; aller(voulu); } });
  });
  window.addEventListener('beforeunload', function (e) { if (sale || envois) { e.preventDefault(); e.returnValue = ''; } });

  /* ---------- connexion ---------- */
  function formulaireConnexion(suite, info) {
    var id = h('input', { type: 'text', id: 'identifiant', name: 'username', autocomplete: 'username', autocapitalize: 'none', autocorrect: 'off', spellcheck: 'false' });
    var mdp = h('input', { type: 'password', id: 'motdepasse', name: 'password', autocomplete: 'current-password' });
    var voir = bouton('👁️ Voir', 'bouton--gris', function () { var v = mdp.type === 'password'; mdp.type = v ? 'text' : 'password'; voir.textContent = v ? '🙈 Cacher' : '👁️ Voir'; voir.setAttribute('aria-pressed', String(v)); }, { 'aria-label': 'Voir ou cacher le mot de passe', 'aria-pressed': 'false' });
    var b = h('button', { type: 'submit', classe: 'bouton bouton--vert bouton--grand' }, 'Entrer');
    var err = h('div', { classe: 'message message--erreur', role: 'alert', hidden: true });
    var f = h('form', { novalidate: true }, info ? h('div', { classe: 'message message--info' }, info) : null, h('div', { classe: 'champ' }, h('label', { 'for': 'identifiant' }, 'Identifiant'), id), h('div', { classe: 'champ' }, h('label', { 'for': 'motdepasse' }, 'Mot de passe'), h('div', { classe: 'mdp' }, mdp, voir)), err, b);
    function rate(t) { err.textContent = '❌ ' + t; err.hidden = false; b.disabled = false; b.textContent = 'Entrer'; }
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (b.disabled) return;
      if (!id.value.trim() || !mdp.value.trim()) return rate('Merci de remplir les deux cases.');
      err.hidden = true; b.disabled = true; b.textContent = '⏳ Connexion…';
      appel('POST', '/api/connexion', { identifiant: id.value, motdepasse: mdp.value }).then(suite).catch(function (x) { rate(x.message + (/incorrect/.test(x.message) ? ' Vérifiez les majuscules et les tirets.' : '')); });
    });
    return f;
  }
  function ecranConnexion() {
    S = null; actions.hidden = true; barre.hidden = true; vider(app);
    app.appendChild(h('div', { classe: 'carte connexion' }, h('img', { classe: 'connexion__logo', src: '/img/logo-cli.png', alt: '' }), h('h1', {}, 'Bienvenue !'), formulaireConnexion(function () { return charger().then(function () { afficher(); }); }), h('p', { classe: 'petit' }, h('br'), 'Mot de passe oublié ? Écrivez à AssoVisible : ', h('a', { href: CONTACT, target: '_blank', rel: 'noopener' }, 'assovisible.fr/contact'), '.'), h('p', { classe: 'petit' }, h('a', { href: '/' }, '← Revenir au site'))));
  }
  var enCours = null;
  function reconnecter() {
    if (!enCours) enCours = new Promise(function (ok) {
      var fermer = ouvrirFenetre([h('h2', { id: 'titre-fenetre' }, 'Reconnectez-vous'), formulaireConnexion(function () { enCours = null; fermer(); ok(); }, 'Votre session a expiré. Ce que vous étiez en train d’écrire est toujours là.')]);
    });
    return enCours;
  }
  $('deconnexion').addEventListener('click', function () {
    verifierSaisie().then(function (ok) { if (ok) appel('POST', '/api/deconnexion').then(function () { history.replaceState(null, '', '/admin/'); ecranConnexion(); message('info', '👋 Vous êtes déconnecté.'); }).catch(erreur); });
  });

  appel('GET', '/api/session').then(function (r) { return r.connecte ? charger().then(function () { afficher(); }) : ecranConnexion(); }).catch(function (e) { vider(app); erreur(e); app.appendChild(bouton('🔄 Réessayer', 'bouton--bleu', function () { location.reload(); })); });
})();
