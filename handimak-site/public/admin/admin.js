/* Espace administrateur Les Amis d'HandiMak */
(function () {
  'use strict';
  const app = document.getElementById('app');
  let S = null, dirty = false; // S : état du site
  const PICTOS = [['atelier', '🎨', 'Atelier'], ['fete', '🎈', 'Fête'], ['ble', '🌾', 'Blé'], ['sport', '⚽', 'Sport'], ['flashmob', '👫', 'Rencontre'], ['animal', '🐾', 'Animaux'], ['femme', '🌸', 'Fleur'], ['arbre', '🌳', 'Nature'], ['note', '🎵', 'Musique'], ['cafe', '☕', 'Café'], ['mains', '🤝', 'Entraide'], ['coeur', '❤️', 'Cœur']];
  const PAGES = [['index', 'Accueil', '/'], ['association', "L'association"], ['notre-action', 'Notre action'], ['evenements', 'Événements'], ['galerie', 'Galerie'], ['actualites', 'Actualités'], ['faire-un-don', 'Faire un don'], ['partenaires', 'Partenaires'], ['contact', 'Nous rejoindre / Contact'], ['mentions-legales', 'Mentions légales']];

  /* ---- outils ---- */
  function h(tag, p, ...kids) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(p || {})) { if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'value') e.value = v; else if (v === true) e.setAttribute(k, ''); else if (v !== false && v != null) e.setAttribute(k, v); }
    e.append(...kids.flat(9).filter((x) => x != null && x !== false)); return e;
  }
  const uid = () => 'n' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
  const copy = (x) => JSON.parse(JSON.stringify(x));
  const fdate = (d) => (d ? new Date(d.length === 10 ? d + 'T12:00:00' : d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) : '');
  const fheure = (d) => new Date(d).toLocaleString('fr-FR', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
  const today = () => new Intl.DateTimeFormat('fr-CA', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());

  async function api(a, body) {
    let r;
    try { r = await fetch('/api/admin?a=' + a, { method: body ? 'POST' : 'GET', credentials: 'same-origin', headers: { 'X-Requested-With': 'handimak-admin', ...(body ? { 'Content-Type': 'application/json' } : {}) }, body: body ? JSON.stringify(body) : undefined }); }
    catch { return { ok: false, error: 'Pas de connexion Internet. Vérifiez votre connexion, puis réessayez.' }; }
    let j; try { j = await r.json(); } catch { j = { ok: false, error: 'Le site ne répond pas. Réessayez dans un instant.' }; }
    if (r.status === 401 && a !== 'connexion' && a !== 'etat') { j.error = null; await reconnect(); }
    return j;
  }
  function reconnect() {
    return new Promise((done) => { const f = loginForm(() => { v.remove(); toast('Vous êtes reconnecté. Cliquez de nouveau sur le bouton vert.'); done(); }); const v = h('div', { class: 'veil' }, h('div', { class: 'dlg', role: 'dialog', 'aria-modal': 'true' }, h('h2', {}, 'Reconnectez-vous'), h('p', {}, 'Votre connexion a expiré. Votre travail est conservé.'), f)); document.body.append(v); f.querySelector('input').focus(); });
  }
  let tt; function toast(m, bad) { if (!m) return; document.querySelectorAll('.toast').forEach((x) => x.remove()); const e = h('div', { class: 'toast' + (bad ? ' bad' : ''), role: bad ? 'alert' : 'status' }, m); document.body.append(e); clearTimeout(tt); tt = setTimeout(() => e.remove(), bad ? 9000 : 4500); }
  function ask(title, body, yes, cls, no) {
    return new Promise((res) => {
      const end = (x) => { v.remove(); document.removeEventListener('keydown', k); res(x); }, k = (e) => { if (e.key === 'Escape') end(false); };
      const ok = h('button', { class: 'btn ' + (cls || 'main'), type: 'button', onclick: () => end(true) }, yes);
      const v = h('div', { class: 'veil' }, h('div', { class: 'dlg', role: 'dialog', 'aria-modal': 'true' }, h('h2', {}, title), typeof body === 'string' ? h('p', {}, body) : body, h('div', { class: 'row' }, no === null ? null : h('button', { class: 'btn', type: 'button', onclick: () => end(false) }, no || 'Non, annuler'), ok)));
      document.addEventListener('keydown', k); document.body.append(v); ok.focus();
    });
  }
  const leave = async () => !dirty || (await ask('Quitter sans enregistrer ?', 'Vos derniers changements ne sont pas enregistrés. Si vous quittez, ils seront perdus.', 'Quitter sans enregistrer', 'red', 'Rester ici'));
  window.onbeforeunload = () => (dirty ? 'Changements non enregistrés' : undefined);
  const go = async (f) => { if (!(await leave())) return; dirty = false; await f(); window.scrollTo(0, 0); };
  function screen(title, intro, body, opts = {}) {
    app.replaceChildren(
      h('div', { class: 'top' }, h('img', { src: '/assets/logo.png', alt: "Les Amis d'HandiMak" }), h('div', {}, h('b', {}, 'Espace administrateur'), h('small', {}, 'lesamisdhandimak.fr')), h('div', { class: 'sp' }, opts.home ? h('button', { class: 'btn s', type: 'button', onclick: logout }, 'Se déconnecter') : h('button', { class: 'btn s', type: 'button', id: 'menu', onclick: () => go(opts.back || home) }, opts.back ? '← Retour à la liste' : '← Retour au menu'))),
      h('div', { class: 'wrap' }, h('h1', { tabindex: '-1' }, title), intro ? h('p', {}, intro) : null, body), opts.bar || '');
  }

  /* ---- connexion ---- */
  function loginForm(done) {
    const u = h('input', { type: 'text', id: 'user', autocomplete: 'username', autocapitalize: 'none', spellcheck: 'false', required: true }), p = h('input', { type: 'password', id: 'pass', autocomplete: 'current-password', required: true });
    const e = h('div', { class: 'err', role: 'alert', hidden: true }), b = h('button', { class: 'btn main', type: 'submit', style: 'width:100%;margin-top:10px' }, 'Entrer');
    return h('form', { onsubmit: async (ev) => { ev.preventDefault(); b.disabled = true; const r = await api('connexion', { user: u.value, password: p.value }); b.disabled = false; if (r.ok) done(); else { e.textContent = r.error; e.hidden = false; p.focus(); } } },
      h('label', { class: 'l', for: 'user' }, 'Identifiant'), u, h('label', { class: 'l', for: 'pass' }, 'Mot de passe'), p,
      h('label', { class: 'chk', style: 'font-weight:400' }, h('input', { type: 'checkbox', id: 'show', onchange: (x) => { p.type = x.target.checked ? 'text' : 'password'; } }), 'Afficher le mot de passe'), e, b);
  }
  function login() { app.replaceChildren(h('div', { class: 'login' }, h('img', { src: '/assets/logo.png', alt: "Les Amis d'HandiMak" }), h('div', { class: 'card' }, h('h1', {}, 'Espace administrateur'), loginForm(home)), h('p', {}, h('a', { href: '/' }, '← Retourner sur le site')))); document.getElementById('user').focus(); }
  async function logout() { await api('deconnexion', {}); S = null; login(); }

  /* ---- menu ---- */
  async function home() {
    const r = await api('etat');
    if (!r.ok) { if (r.error && !/connecter/.test(r.error)) { app.replaceChildren(h('div', { class: 'login' }, h('div', { class: 'err' }, r.error), h('button', { class: 'btn', onclick: home }, 'Réessayer'))); return; } login(); return; }
    S = r;
    const t = (icon, color, title, sub, f, n) => h('button', { class: 'tile', type: 'button', onclick: () => go(f) }, h('i', { style: '--c:' + color, 'aria-hidden': 'true' }, icon), h('span', {}, h('b', {}, title, n ? h('span', { class: 'badge' }, n) : null), h('small', {}, sub)));
    screen('Bonjour ! Que voulez-vous faire ?', 'Choisissez une rubrique. Quand vous enregistrez, le site est mis à jour tout de suite.', [
      h('div', { class: 'tiles' },
        t('📅', '#fdeec2', 'Événements', 'Ateliers, ventes, fêtes, tournois', () => listScreen('evenements')),
        t('📰', '#d9ecfb', 'Actualités', 'Annoncer une nouvelle', () => listScreen('actualites')),
        t('📷', '#fbdcd8', 'Photos', 'Les albums de la galerie', () => listScreen('galerie')),
        t('📣', '#e2f3e6', 'Affiche à la une', 'La grande affiche de la page Événements', () => formScreen('affiche')),
        t('🤝', '#f3def0', 'Partenaires', 'Ajouter ou modifier un partenaire', () => listScreen('partenaires')),
        t('✉️', '#fdeec2', 'Messages reçus', 'Envoyés depuis le site', messages, r.messages)),
      h('h2', {}, 'Autres réglages'),
      h('div', { class: 'tiles' },
        t('✏️', '#d9ecfb', 'Textes des pages', 'Corriger un titre ou un paragraphe', pagesScreen),
        t('🔢', '#fbdcd8', 'Chiffres clés', 'Adhérents, sachets de blé…', () => listScreen('chiffres')),
        t('☎️', '#e2f3e6', 'Coordonnées et liens', 'Téléphones, e-mail, HelloAsso', () => formScreen('infos')),
        t('📄', '#f3def0', 'Bulletins PDF', "Bulletins d'adhésion et de don", () => formScreen('documents')),
        t('📈', '#fdeec2', 'Visites du site', 'Combien de personnes viennent', visites),
        h('a', { class: 'tile', href: '/', target: '_blank', rel: 'noopener' }, h('i', { style: '--c:#d9ecfb', 'aria-hidden': 'true' }, '👁️'), h('span', {}, h('b', {}, 'Voir le site'), h('small', {}, "S'ouvre dans un nouvel onglet"))))],
      { home: true });
  }

  /* ---- fichiers ---- */
  const b64 = (blob) => new Promise((ok, no) => { const f = new FileReader(); f.onload = () => ok(f.result.split(',')[1]); f.onerror = no; f.readAsDataURL(blob); });
  async function shrink(file) {
    const im = new Image(), u = URL.createObjectURL(file);
    try {
      await new Promise((ok, no) => { im.onload = ok; im.onerror = no; im.src = u; });
      const k = Math.min(1, 1600 / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement('canvas');
      c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k);
      const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height);
      return await new Promise((ok) => c.toBlob(ok, 'image/jpeg', 0.84));
    } finally { URL.revokeObjectURL(u); }
  }
  async function send(file, type) {
    let blob = file;
    if (type !== 'pdf') { try { blob = await shrink(file); } catch { toast('Cette photo ne peut pas être lue. Choisissez une photo JPG ou PNG.', true); return null; } }
    else if (file.size > 4 * 1024 * 1024) { toast('Ce document est trop lourd (4 Mo maximum).', true); return null; }
    const r = await api('fichier', { type, nom: file.name, data: await b64(blob) });
    if (!r.ok) { toast(r.error, true); return null; }
    return r.url;
  }
  function picker(label, type, multiple, done) {
    const inp = h('input', { type: 'file', accept: type === 'pdf' ? 'application/pdf' : 'image/*', multiple, hidden: true, onchange: async () => {
      const fs = [...inp.files]; if (!fs.length) return; b.disabled = true; const t0 = b.textContent, urls = [];
      for (let i = 0; i < fs.length; i++) { b.textContent = fs.length > 1 ? `Envoi ${i + 1} sur ${fs.length}…` : 'Envoi en cours…'; const u = await send(fs[i], type); if (u) urls.push(u); }
      b.disabled = false; b.textContent = t0; inp.value = ''; if (urls.length) done(urls);
    } });
    const b = h('button', { class: 'btn s', type: 'button', onclick: () => inp.click() }, label);
    return h('span', {}, b, inp);
  }

  /* ---- champs ---- */
  let fid = 0;
  function field(o, f, changed) {
    const id = 'f' + ++fid, lab = (el) => h('div', { 'data-champ': f.k }, h('label', { class: 'l', for: id }, f.l, f.h ? h('small', {}, f.h) : null), el);
    const set = (v) => { o[f.k] = v; changed(); };
    if (f.t === 'photo') {
      const box = h('div', { class: 'photo' }), draw = () => box.replaceChildren(...[o[f.k] ? h('img', { src: o[f.k], alt: 'Photo choisie' }) : h('span', {}, 'Aucune photo'), picker(o[f.k] ? '🔄 Changer la photo' : '📷 Choisir une photo', 'image', false, ([u]) => { set(u); draw(); }), o[f.k] ? h('button', { class: 'btn s red', type: 'button', onclick: () => { set(''); draw(); } }, 'Retirer') : null].filter(Boolean));
      draw(); return h('div', { 'data-champ': f.k }, h('div', { class: 'l', style: 'font-weight:700;margin:18px 0 6px' }, f.l, f.h ? h('small', { class: 'hint' }, f.h) : null), box);
    }
    if (f.t === 'pdf') {
      const box = h('div', { class: 'photo' }), draw = () => box.replaceChildren(h('a', { class: 'btn s', href: o[f.k], target: '_blank', rel: 'noopener' }, '👁️ Voir le document actuel'), picker('🔄 Remplacer par un autre PDF', 'pdf', false, ([u]) => { set(u); draw(); toast('Document prêt. Cliquez sur « Enregistrer ».'); }));
      draw(); return h('div', { 'data-champ': f.k }, h('h2', {}, f.l), box);
    }
    if (f.t === 'picto') {
      const box = h('div', { class: 'picks', role: 'group', 'aria-label': f.l }), draw = () => box.replaceChildren(...PICTOS.map(([k, e, n]) => h('button', { type: 'button', 'aria-pressed': String(o[f.k] === k), onclick: () => { set(k); draw(); } }, h('span', { 'aria-hidden': 'true' }, e), n)));
      draw(); return h('div', { 'data-champ': f.k }, h('div', { style: 'font-weight:700;margin:18px 0 6px' }, f.l, f.h ? h('small', { class: 'hint' }, f.h) : null), box);
    }
    if (f.t === 'check') return h('label', { class: 'chk', 'data-champ': f.k }, h('input', { type: 'checkbox', ...(o[f.k] ? { checked: true } : {}), onchange: (e) => set(e.target.checked) }), f.l);
    if (f.t === 'photos') {
      const box = h('div', { class: 'phs' }), draw = () => box.replaceChildren(...o.photos.map((p, i) => h('figure', {}, h('img', { src: p.src, alt: '' }), h('input', { type: 'text', value: p.alt, placeholder: 'Que voit-on ?', 'aria-label': 'Description de la photo ' + (i + 1), oninput: (e) => { p.alt = e.target.value; changed(); } }), h('div', { class: 'row' }, h('button', { class: 'btn s', type: 'button', disabled: !i, 'aria-label': 'Mettre avant', onclick: () => { o.photos.splice(i - 1, 0, o.photos.splice(i, 1)[0]); changed(); draw(); } }, '←'), h('button', { class: 'btn s red', type: 'button', onclick: () => { o.photos.splice(i, 1); changed(); draw(); } }, 'Retirer')))));
      draw(); return h('div', { 'data-champ': 'photos' }, h('h2', {}, 'Photos de l’album'), h('div', { class: 'note' }, '⚠️ Ne mettez que des photos pour lesquelles vous avez l’', h('b', {}, 'autorisation écrite des parents'), '. N’écrivez jamais le prénom d’un enfant.'), h('div', { style: 'margin-bottom:14px' }, picker('📷 Ajouter des photos', 'image', true, (us) => { us.forEach((u) => o.photos.push({ src: u, alt: '' })); changed(); draw(); toast(us.length > 1 ? us.length + ' photos ajoutées. Pensez à enregistrer.' : 'Photo ajoutée. Pensez à enregistrer.'); })), box);
    }
    if (f.t === 'contacts') {
      const box = h('div', {}), draw = () => box.replaceChildren(...o.contacts.map((c, i) => h('div', { class: 'card' }, h('b', {}, 'Personne ' + (i + 1)), field(c, { k: 'nom', l: 'Nom et prénom' }, changed), h('div', { class: 'two' }, field(c, { k: 'role', l: 'Rôle' }, changed), field(c, { k: 'tel', l: 'Téléphone', t: 'tel' }, changed)), h('button', { class: 'btn s red', type: 'button', style: 'margin-top:12px', onclick: () => { o.contacts.splice(i, 1); changed(); draw(); } }, 'Retirer cette personne'))), o.contacts.length < 6 ? h('button', { class: 'btn s', type: 'button', onclick: () => { o.contacts.push({ nom: '', role: '', tel: '' }); changed(); draw(); } }, '+ Ajouter une personne') : '');
      draw(); return h('div', { 'data-champ': 'contacts' }, h('h2', {}, 'Personnes à contacter'), box);
    }
    if (f.t === 'titre') return h('h2', {}, f.l);
    const el = f.t === 'long' ? h('textarea', { id, value: o[f.k] || '' }) : h('input', { id, type: f.t || 'text', value: o[f.k] || '', placeholder: f.p || '' });
    el.addEventListener('input', () => set(el.value));
    return lab(el);
  }

  /* ---- description des rubriques ---- */
  const passe = (e) => e.passe || (e.date && e.date < today());
  const DEF = {
    evenements: { title: 'Événements', one: 'cet événement', add: '+ Ajouter un événement', intro: 'Un événement dont la date est passée va tout seul dans « Les éditions passées ».', page: '/evenements.html',
      neuf: () => ({ id: uid(), titre: '', date: '', heure: '', quand: '', lieu: '', texte: '', picto: 'atelier', image: '', lien: '', passe: false }),
      name: (e) => e.titre, sub: (e) => (e.date ? fdate(e.date) + (e.heure ? ' à ' + e.heure.replace(':', ' h ') : '') : e.quand || 'Pas de date'), img: (e) => e.image, ico: (e) => (PICTOS.find((p) => p[0] === e.picto) || PICTOS[11])[1],
      groups: (l) => [['À venir', l.filter((e) => !passe(e)).sort((a, b) => (a.date || '9999').localeCompare(b.date || '9999'))], ['Passés', [...l.filter((e) => passe(e) && e.date).sort((a, b) => b.date.localeCompare(a.date)), ...l.filter((e) => passe(e) && !e.date)]]],
      fields: [{ k: 'titre', l: 'Titre', p: 'Exemple : Atelier de Pâques' }, [{ k: 'date', l: 'Date', t: 'date', h: 'Laissez vide si elle n’est pas fixée' }, { k: 'heure', l: 'Heure (facultatif)', t: 'time', h: 'Heure de début' }], { k: 'quand', l: 'Pas de date précise ?', h: 'Écrivez-le ici. Exemple : Un samedi par mois. Ce texte ne s’affiche que si la date est vide.' }, { k: 'lieu', l: 'Lieu', p: 'Exemple : 88 boulevard Jean Jaurès, Rognac' }, { k: 'texte', l: 'Description', t: 'long' }, { k: 'image', l: 'Photo ou affiche (facultatif)', t: 'photo' }, { k: 'picto', l: 'Petit dessin', t: 'picto', h: 'Il s’affiche s’il n’y a pas de photo.' }, { k: 'lien', l: 'Lien d’inscription HelloAsso (facultatif)', t: 'url', h: 'Collez ici le lien de la billetterie. Un bouton « S’inscrire » apparaîtra.', p: 'https://www.helloasso.com/…' }, { k: 'passe', l: 'Cet événement est terminé (le ranger dans le passé)', t: 'check' }] },
    actualites: { title: 'Actualités', one: 'cette actualité', add: '+ Ajouter une actualité', intro: 'La plus récente s’affiche en premier.', page: '/actualites.html', neuf: () => ({ id: uid(), titre: '', date: today(), texte: '', image: '', lien: '' }), name: (n) => n.titre, sub: (n) => fdate(n.date), img: (n) => n.image, ico: () => '📰', groups: (l) => [['', [...l].sort((a, b) => b.date.localeCompare(a.date))]],
      fields: [{ k: 'titre', l: 'Titre' }, { k: 'date', l: 'Date', t: 'date' }, { k: 'texte', l: 'Texte', t: 'long', h: 'Laissez une ligne vide pour commencer un nouveau paragraphe.' }, { k: 'image', l: 'Photo (facultatif)', t: 'photo' }, { k: 'lien', l: 'Lien « En savoir plus » (facultatif)', t: 'url', p: 'https://…' }] },
    galerie: { title: 'Photos', one: 'cet album', add: '+ Créer un album', intro: 'Les photos sont rangées par album, un par événement.', page: '/galerie.html', neuf: () => ({ id: uid(), titre: '', texte: '', photos: [] }), name: (g) => g.titre, sub: (g) => (g.photos.length ? g.photos.length + ' photo' + (g.photos.length > 1 ? 's' : '') : 'Vide : non affiché sur le site'), img: (g) => g.photos[0] && g.photos[0].src, ico: () => '📷', move: true,
      fields: [{ k: 'titre', l: 'Nom de l’album', p: 'Exemple : Atelier de Pâques 2027' }, { k: 'texte', l: 'Petite phrase (facultatif)' }, { k: 'photos', t: 'photos' }] },
    partenaires: { title: 'Partenaires', one: 'ce partenaire', add: '+ Ajouter un partenaire', intro: 'Les trois premiers s’affichent aussi sur la page d’accueil. L’AEPH a déjà son cadre à part : son texte se change dans « Textes des pages ».', page: '/partenaires.html', neuf: () => ({ id: uid(), nom: '', type: '', texte: '', image: '', lien: '' }), name: (p) => p.nom, sub: (p) => p.type, img: (p) => p.image, ico: () => '🤝', move: true, hide: (p) => /^AEPH/.test(p.nom),
      fields: [{ k: 'nom', l: 'Nom' }, { k: 'type', l: 'Type', p: 'Exemple : Commerce, Association, Entreprise' }, { k: 'texte', l: 'Description', t: 'long' }, { k: 'image', l: 'Logo (facultatif)', t: 'photo', h: 'Demandez l’accord du partenaire.' }, { k: 'lien', l: 'Site internet (facultatif)', t: 'url', p: 'https://…' }] },
    chiffres: { title: 'Chiffres clés', one: 'ce chiffre', add: '+ Ajouter un chiffre', intro: 'Ils s’affichent sur la page d’accueil.', page: '/', neuf: () => ({ id: uid(), valeur: '', libelle: '', note: '' }), name: (c) => (c.valeur === 'auto' ? 'Années' : c.valeur) + ' ' + c.libelle, sub: (c) => (c.valeur === 'auto' ? 'Se met à jour tout seul' : c.note), ico: () => '🔢', move: true, max: 8,
      fields: [{ k: 'valeur', l: 'Le chiffre', h: 'Écrivez « auto » pour les années d’existence : elles se calculent toutes seules.' }, { k: 'libelle', l: 'Ce qu’il compte', p: 'Exemple : adhérents en 2026' }, { k: 'note', l: 'Précision (facultatif)' }] },
    affiche: { title: 'Affiche à la une', intro: 'La grande affiche au milieu de la page Événements. Changez-la à chaque nouvelle opération.', page: '/evenements.html', fields: [{ k: 'visible', l: 'Afficher cette affiche sur le site', t: 'check' }, { k: 'image', l: 'L’affiche', t: 'photo' }, { k: 'surtitre', l: 'Petit titre', p: 'Exemple : Sainte-Barbe' }, { k: 'titre', l: 'Grand titre' }, { k: 'texte', l: 'Texte', t: 'long' }, { k: 'phrase', l: 'Phrase mise en valeur (facultatif)' }, { k: 'alt', l: 'Ce qui est écrit sur l’affiche', h: 'Lu à voix haute aux personnes malvoyantes.' }] },
    infos: { title: 'Coordonnées et liens', intro: 'Changez une information ici : elle change partout sur le site.', page: '/contact.html', fields: [{ t: 'titre', l: 'HelloAsso' }, { k: 'lienDon', l: 'Lien pour les dons', t: 'url', h: 'Collez le lien du formulaire de don HelloAsso.' }, { k: 'lienAdhesion', l: 'Lien pour les adhésions', t: 'url', h: 'Collez le lien du formulaire d’adhésion HelloAsso.' }, { t: 'titre', l: 'Coordonnées' }, { k: 'email', l: 'Adresse e-mail', t: 'email' }, { k: 'local', l: 'Adresse du local' }, { k: 'postale', l: 'Adresse postale' }, { k: 'facebook', l: 'Page Facebook', t: 'url' }, { k: 'contacts', t: 'contacts' }, { t: 'titre', l: 'Dons' }, { k: 'cheque', l: 'Ordre du chèque', h: 'Laissez vide pour ne rien afficher.' }, [{ k: 'collecteObjectif', l: 'Objectif de la collecte (€)', h: 'Laissez vide s’il n’y a pas de collecte' }, { k: 'collecteMontant', l: 'Déjà réuni (€)', h: 'Fait avancer la barre' }]] },
    documents: { title: 'Bulletins PDF', intro: 'Les visiteurs les téléchargent sur le site. Seuls les documents PDF sont acceptés.', page: '/contact.html#adhesion', fields: [{ k: 'adhesion', l: 'Bulletin d’adhésion', t: 'pdf' }, { k: 'don', l: 'Bulletin de don', t: 'pdf' }] },
  };

  async function store(section, value, message) {
    const r = await api('enregistrer', { section, valeur: value, rev: S.rev[section] });
    if (r.conflit) { if (await ask('Modifié sur un autre appareil', 'Quelqu’un vient de changer cette rubrique ailleurs. Pour ne pas effacer son travail, rechargez la rubrique, puis refaites votre changement.', 'Recharger', 'main')) { dirty = false; const e = await api('etat'); if (e.ok) { S = e; (DEF[section].neuf ? listScreen : formScreen)(section); } } return false; }
    if (!r.ok) { toast(r.error, true); if (/^Il manque le titre|^Il manque le nom/.test(r.error || '')) window.scrollTo(0, 0); return false; }
    S.contenu[section] = r.valeur; S.rev[section] = r.rev; dirty = false; toast(message || '✔ Enregistré. Le site est à jour.'); return true;
  }
  const foot = (d) => h('div', { class: 'row', style: 'margin-top:26px' }, h('a', { class: 'btn s', href: d.page, target: '_blank', rel: 'noopener' }, '👁️ Voir la page'), h('button', { class: 'btn s', type: 'button', onclick: () => versions(d.key) }, '↶ Revenir en arrière'));
  for (const k of Object.keys(DEF)) DEF[k].key = k;

  function listScreen(key) {
    const d = DEF[key], l = S.contenu[key], shown = d.hide ? l.filter((x) => !d.hide(x)) : l;
    const line = (x) => {
      const i = l.indexOf(x), vi = shown.indexOf(x), img = d.img && d.img(x);
      const mv = async (to) => { const c = copy(l), j = l.indexOf(shown[to]); c.splice(j, 0, c.splice(i, 1)[0]); if (await store(key, c, '✔ Ordre changé.')) listScreen(key); };
      return h('div', { class: 'card item' }, img ? h('img', { class: 'pic', src: img, alt: '' }) : h('div', { class: 'pic', 'aria-hidden': 'true' }, d.ico(x)), h('div', { class: 't' }, h('b', {}, d.name(x)), h('small', {}, d.sub(x))),
        h('div', { class: 'row' }, d.move ? [h('button', { class: 'btn s', type: 'button', disabled: !vi, 'aria-label': 'Monter ' + d.name(x), onclick: () => mv(vi - 1) }, '↑'), h('button', { class: 'btn s', type: 'button', disabled: vi === shown.length - 1, 'aria-label': 'Descendre ' + d.name(x), onclick: () => mv(vi + 1) }, '↓')] : null, h('button', { class: 'btn s', type: 'button', onclick: () => itemScreen(key, i) }, '✏️ Modifier'), h('button', { class: 'btn s red', type: 'button', onclick: async () => { if (!(await ask('Supprimer ' + d.one + ' ?', '« ' + d.name(x) + ' » disparaîtra du site.', 'Oui, supprimer', 'red'))) return; if (await store(key, l.filter((y) => y !== x), '✔ Supprimé. Le site est à jour.')) listScreen(key); } }, 'Supprimer')));
    };
    const groups = d.groups ? d.groups(shown) : [['', shown]];
    screen(d.title, d.intro, [d.max && l.length >= d.max ? null : h('button', { class: 'btn main add', type: 'button', onclick: () => { itemScreen(key, -1); window.scrollTo(0, 0); } }, d.add), groups.filter((g) => g[1].length).map(([t, xs]) => [t ? h('h2', {}, t + ' (' + xs.length + ')') : null, xs.map(line)]), foot(d)]);
  }
  function form(o, d, onsave, back) {
    dirty = false; const ch = () => { dirty = true; };
    const err = h('div', { class: 'err', role: 'alert', hidden: true });
    const save = h('button', { class: 'btn main', type: 'button', id: 'save', onclick: async () => { save.disabled = true; save.textContent = 'Enregistrement…'; const ok = await onsave(o); if (save.isConnected) { save.disabled = false; save.textContent = '✔ Enregistrer'; } return ok; } }, '✔ Enregistrer');
    return { body: [h('div', { class: 'card' }, d.fields.map((f) => (Array.isArray(f) ? h('div', { class: 'two' }, f.map((x) => field(o, x, ch))) : field(o, f, ch)))), err], bar: h('div', { class: 'save' }, h('button', { class: 'btn', type: 'button', onclick: () => go(back) }, 'Annuler'), save) };
  }
  function itemScreen(key, i) {
    const d = DEF[key], o = i < 0 ? d.neuf() : copy(S.contenu[key][i]), back = () => listScreen(key);
    const f = form(o, d, async (v) => { const l = copy(S.contenu[key]); if (i < 0) { if (d.move) l.push(v); else l.unshift(v); } else l[i] = v; if (await store(key, l)) { back(); window.scrollTo(0, 0); } }, back);
    screen(i < 0 ? d.add.replace('+ ', '') : 'Modifier ' + d.one, null, f.body, { bar: f.bar, back });
    window.scrollTo(0, 0);
  }
  function formScreen(key) { const d = DEF[key], f = form(copy(S.contenu[key]), d, async (v) => { if (await store(key, v)) { home(); window.scrollTo(0, 0); } }, home); screen(d.title, d.intro, [f.body, foot(d)], { bar: f.bar }); }

  /* ---- revenir en arrière ---- */
  async function versions(section, after) {
    const r = await api('historique', { section }); if (!r.ok) return toast(r.error, true);
    if (!r.versions.length) return ask('Revenir en arrière', 'Il n’y a pas encore d’ancienne version : rien n’a été modifié ici.', 'D’accord', 'main', null);
    let close; const v = h('div', { class: 'veil' }, h('div', { class: 'dlg', role: 'dialog', 'aria-modal': 'true' }, h('h2', {}, 'Revenir en arrière'), h('p', {}, 'Choisissez le moment auquel revenir. Votre version actuelle est gardée : vous pourrez changer d’avis.'), r.versions.map((x) => h('div', { class: 'hist' }, h('span', {}, 'Avant le changement du ', h('b', {}, fheure(x.jusque))), h('button', { class: 'btn s', type: 'button', onclick: async () => { const y = await api('retablir', { section, id: x.id }); if (!y.ok) return toast(y.error, true); v.remove(); dirty = false; toast('✔ C’est rétabli. Le site est à jour.'); if (after) after(); else { S.contenu[section] = y.valeur; S.rev[section] = y.rev; (DEF[section].neuf ? listScreen : formScreen)(section); } } }, 'Revenir ici'))), h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', onclick: () => v.remove() }, 'Fermer'))));
    document.body.append(v);
  }

  /* ---- messages ---- */
  async function messages() {
    const r = await api('messages'); if (!r.ok) return toast(r.error, true);
    screen('Messages reçus', 'Les messages envoyés avec le formulaire du site. Ils s’effacent tout seuls au bout d’un an.', r.messages.length ? r.messages.map((m) => {
      const c = h('div', { class: 'card msg' + (m.lu ? '' : ' new') }, h('b', {}, m.nom), m.lu ? null : h('span', { class: 'badge', style: 'background:var(--green)' }, 'Nouveau'), h('div', {}, h('small', {}, fheure(m.at) + ' · ' + m.sujet)), h('p', {}, m.message), h('div', { class: 'row' },
        h('a', { class: 'btn s main', href: 'mailto:' + encodeURIComponent(m.email).replace('%40', '@') + '?subject=' + encodeURIComponent('Re : ' + m.sujet) }, '↩ Répondre à ' + m.email),
        m.lu ? null : h('button', { class: 'btn s', type: 'button', onclick: async () => { const x = await api('message-lu', { id: m.id, lu: true }); if (x.ok) messages(); else toast(x.error, true); } }, 'Marquer comme lu'),
        h('button', { class: 'btn s red', type: 'button', onclick: async () => { if (await ask('Supprimer ce message ?', 'Il sera effacé pour toujours.', 'Oui, supprimer', 'red')) { const x = await api('message-supprimer', { id: m.id }); if (x.ok) messages(); else toast(x.error, true); } } }, 'Supprimer')));
      return c;
    }) : h('div', { class: 'card' }, 'Aucun message pour le moment.'));
  }

  /* ---- visites ---- */
  async function visites() {
    const r = await api('visites'); if (!r.ok) return toast(r.error, true);
    const c = (t, v) => h('div', { class: 'card' }, h('small', {}, t), h('b', {}, v.visitors.toLocaleString('fr-FR')), h('span', {}, v.visitors > 1 ? 'visites' : 'visite', ' · ', String(v.views), v.views > 1 ? ' pages vues' : ' page vue'));
    const nom = (k) => (PAGES.find((p) => p[0] === k) || [0, k])[1];
    screen('Visites du site', 'Une visite = une personne dans la journée. Vos propres passages ne sont pas comptés quand vous êtes connecté.', [h('div', { class: 'sts' }, c('Aujourd’hui', r.today), c('7 derniers jours', r.d7), c('30 derniers jours', r.d30), c('Depuis le début', r.total)), r.top.length ? [h('h2', {}, 'Pages les plus vues (30 jours)'), h('div', { class: 'card' }, r.top.filter((t) => t.page !== 'merci').map((t) => h('div', { class: 'hist' }, nom(t.page), h('b', {}, String(t.views)))))] : null]);
  }

  /* ---- textes des pages ---- */
  function pagesScreen() { screen('Textes des pages', 'Choisissez la page à corriger. Elle s’ouvre comme sur le site : il suffit de cliquer sur un texte.', h('div', { class: 'tiles' }, PAGES.map((p) => h('button', { class: 'tile', type: 'button', onclick: () => editor(p) }, h('i', { 'aria-hidden': 'true' }, '📄'), h('b', {}, p[1]))))); }
  function editor(p) {
    const [key, name] = p, url = p[2] || '/' + key + '.html', ch = new Map(); dirty = false;
    const save = h('button', { class: 'btn main', type: 'button', id: 'save', disabled: true, onclick: async () => {
      save.disabled = true; const r = await api('textes', { page: key, textes: Object.fromEntries([...ch].map(([e, k]) => [k, e.innerHTML])) });
      if (r.ok) { ch.clear(); dirty = false; toast('✔ Enregistré. Le site est à jour.'); } else { save.disabled = false; toast(r.error, true); }
    } }, '✔ Enregistrer');
    const fr = h('iframe', { title: 'Page ' + name, src: url + '?edit=1&t=' + Date.now() });
    fr.addEventListener('load', () => {
      const D = fr.contentDocument; if (!D || !D.querySelector('[data-k]')) { dirty = false; toast('Votre connexion a expiré. Reconnectez-vous.', true); return login(); }
      D.head.append(Object.assign(D.createElement('style'), { textContent: '.hdr{position:absolute!important}.js .reveal,.reveal{opacity:1!important;transform:none!important}*{animation:none!important}[data-k]{outline:2px dashed #1d5aa6;outline-offset:4px;border-radius:4px;cursor:text;min-width:1em}[data-k]:hover{background:#fff3b8!important;color:#16243b!important}[data-k]:focus{outline:4px solid #1f7a3f;background:#fff!important;color:#16243b!important}[data-de]>*{cursor:pointer}[data-k] a{pointer-events:none}' }));
      D.querySelectorAll('[data-k]').forEach((e) => {
        e.contentEditable = 'true'; e.spellcheck = true; e.setAttribute('role', 'textbox'); const o = e.innerHTML;
        e.addEventListener('input', () => { if (e.innerHTML === o) ch.delete(e); else ch.set(e, e.dataset.k); dirty = ch.size > 0; save.disabled = !dirty; });
        e.addEventListener('keydown', (x) => { if (x.key === 'Enter') { x.preventDefault(); D.execCommand('insertLineBreak'); } });
        e.addEventListener('paste', (x) => { x.preventDefault(); D.execCommand('insertText', false, x.clipboardData.getData('text/plain').replace(/\s*\n\s*/g, ' ')); });
        e.addEventListener('drop', (x) => x.preventDefault());
      });
      D.addEventListener('submit', (x) => x.preventDefault(), true);
      D.addEventListener('click', async (x) => {
        if (x.target.closest('[data-k]')) { if (x.target.closest('a')) x.preventDefault(); return; }
        x.preventDefault(); x.stopPropagation(); const z = x.target.closest('[data-de]'); if (!z) return;
        const k = z.dataset.de, d = DEF[k];
        if (await ask('Ça se modifie ailleurs', 'Cette partie se change dans la rubrique « ' + d.title + ' ».', 'Ouvrir « ' + d.title + ' »', 'main', 'Rester ici')) go(() => (d.neuf ? listScreen : formScreen)(k));
      }, true);
    });
    app.replaceChildren(h('div', { class: 'ed' }, h('div', { class: 'bar' }, h('button', { class: 'btn s', type: 'button', id: 'menu', onclick: () => go(pagesScreen) }, '← Retour'), h('b', {}, name), h('button', { class: 'btn s', type: 'button', onclick: () => versions('textes-' + key, () => editor(p)) }, '↶ Revenir en arrière'), save), h('div', { class: 'tip' }, h('b', {}, 'Cliquez sur un texte entouré de pointillés'), ', corrigez-le, puis cliquez sur « Enregistrer ».'), fr));
  }

  home();
})();
