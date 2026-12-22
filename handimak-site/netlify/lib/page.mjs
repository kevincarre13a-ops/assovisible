import { createRequire as __cr } from 'node:module'; const require = __cr(import.meta.url);

// .pages/templates.json
var templates_default = { actualites: [`<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Actualit\xE9s | Les Amis d'HandiMak, Rognac</title>
<meta name="description" content="Les derni\xE8res nouvelles des Amis d'HandiMak : assembl\xE9e g\xE9n\xE9rale, projets, m\xE9dias et vie de l'association \xE0 Rognac.">
<meta name="theme-color" content="#16243b">
<meta property="og:title" content="Actualit\xE9s | Les Amis d'HandiMak, Rognac"><meta property="og:description" content="Les derni\xE8res nouvelles des Amis d'HandiMak : assembl\xE9e g\xE9n\xE9rale, projets, m\xE9dias et vie de l'association \xE0 Rognac."><meta property="og:type" content="website"><meta property="og:image" content="https://lesamisdhandimak.fr/assets/logo.png"><link rel="canonical" href="https://lesamisdhandimak.fr/actualites.html"><meta property="og:locale" content="fr_FR">
<link rel="icon" type="image/png" href="/assets/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Baloo+2:wght@600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/style.css?v=d1716596">
<script>document.documentElement.className="js"</script>
</head>
<body>
<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
<symbol id="i-coeur" viewBox="0 0 48 48"><path d="M24 41S6 30 6 17a9 9 0 0 1 18-3 9 9 0 0 1 18 3c0 13-18 24-18 24z"/></symbol>
<symbol id="i-ble" viewBox="0 0 48 48"><path d="M24 44V14M24 14c-5-1-7-5-7-9 5 0 7 4 7 9zm0 0c5-1 7-5 7-9-5 0-7 4-7 9zM24 26c-5-1-8-4-8-8 5 0 8 3 8 8zm0 0c5-1 8-4 8-8-5 0-8 3-8 8zM24 38c-5-1-8-4-8-8 5 0 8 3 8 8zm0 0c5-1 8-4 8-8-5 0-8 3-8 8z"/></symbol>
<symbol id="i-atelier" viewBox="0 0 48 48"><path d="M8 40c6 0 8-3 8-6a4 4 0 0 1 8 0c0 5-5 6-16 6zM22 30L40 8l3 3-18 22z"/></symbol>
<symbol id="i-sport" viewBox="0 0 48 48"><circle cx="24" cy="24" r="17"/><path d="M24 7v34M7 24h34M12 12c8 6 8 18 0 24M36 12c-8 6-8 18 0 24"/></symbol>
<symbol id="i-flashmob" viewBox="0 0 48 48"><circle cx="14" cy="12" r="4"/><circle cx="34" cy="12" r="4"/><circle cx="24" cy="20" r="4"/><path d="M6 26l8 6 6-8M42 26l-8 6-6-8M18 44l6-14 6 14"/></symbol>
<symbol id="i-animal" viewBox="0 0 48 48"><ellipse cx="24" cy="32" rx="10" ry="8"/><circle cx="10" cy="22" r="4"/><circle cx="19" cy="12" r="4"/><circle cx="29" cy="12" r="4"/><circle cx="38" cy="22" r="4"/></symbol>
<symbol id="i-femme" viewBox="0 0 48 48"><circle cx="24" cy="20" r="5"/><path d="M24 15c-2-8-10-8-10-2s6 7 10 7zM24 15c2-8 10-8 10-2s-6 7-10 7zM24 25c-2 8-10 8-10 2s6-7 10-7zM24 25c2 8 10 8 10 2s-6-7-10-7zM24 30v14"/></symbol>
<symbol id="i-arbre" viewBox="0 0 48 48"><path d="M24 44V28M24 30c-4-3-6-6-8-8M24 26c4-3 6-6 8-8"/><circle cx="24" cy="15" r="10"/><circle cx="19" cy="13" r="1.5"/><circle cx="28" cy="16" r="1.5"/></symbol>
<symbol id="i-fete" viewBox="0 0 48 48"><ellipse cx="24" cy="18" rx="12" ry="14"/><path d="M24 32l-3 5h6zM24 37c-3 3 3 5 0 8"/></symbol>
<symbol id="i-note" viewBox="0 0 48 48"><path d="M18 36V10l22-4v26"/><circle cx="12" cy="36" r="6"/><circle cx="34" cy="32" r="6"/></symbol>
<symbol id="i-mains" viewBox="0 0 48 48"><path d="M6 26l10-10 8 4 8-4 10 10-16 16z"/><path d="M24 20v10"/></symbol>
<symbol id="i-fusee" viewBox="0 0 48 48"><path d="M24 4c8 6 10 18 6 28H18C14 22 16 10 24 4zM18 32l-6 6 8-1M30 32l6 6-8-1"/><circle cx="24" cy="18" r="3"/></symbol>
<symbol id="i-pin" viewBox="0 0 48 48"><path d="M24 44S10 30 10 20a14 14 0 0 1 28 0c0 10-14 24-14 24z"/><circle cx="24" cy="20" r="5"/></symbol>
<symbol id="i-mail" viewBox="0 0 48 48"><rect x="6" y="10" width="36" height="28" rx="4"/><path d="M6 14l18 14 18-14"/></symbol>
<symbol id="i-tel" viewBox="0 0 48 48"><path d="M12 6l6 10-4 4c3 6 7 10 14 14l4-4 10 6-2 6c-14 2-34-18-30-32z"/></symbol>
<symbol id="i-chaise" viewBox="0 0 48 48"><path d="M14 6v22h20M14 28l-4 14M34 28l4 14M34 28v14M14 16h8"/></symbol>
<symbol id="i-sante" viewBox="0 0 48 48"><rect x="6" y="14" width="36" height="26" rx="5"/><path d="M18 14V9h12v5M24 21v12M18 27h12"/></symbol>
<symbol id="i-cafe" viewBox="0 0 48 48"><path d="M8 18h26v10a10 10 0 0 1-10 10h-6A10 10 0 0 1 8 28zM34 21h4a5 5 0 0 1 0 10h-4M14 6c-2 3 2 4 0 7M22 6c-2 3 2 4 0 7"/></symbol>
</defs></svg>
<a class="skip" href="#contenu">Aller au contenu</a>
<header class="hdr"><div class="wrap">
<a class="brand" href="/" aria-label="Les Amis d'HandiMak, accueil"><img src="/assets/logo.png" alt="Les Amis d'HandiMak" width="88" height="52"></a>
<nav class="nav" id="nav" aria-label="Navigation principale"><ul><li><a href="/">Accueil</a></li><li><a href="/association.html">L'association</a></li><li><a href="/notre-action.html">Notre action</a></li><li><a href="/evenements.html">\xC9v\xE9nements</a></li><li><a href="/galerie.html">Galerie</a></li><li><a href="/actualites.html" aria-current="page">Actualit\xE9s</a></li><li><a href="/partenaires.html">Partenaires</a></li><li><a href="/contact.html">Nous rejoindre</a></li><li class="only-mob"><a href="/faire-un-don.html">Faire un don</a></li><li class="only-mob"><a href="/mentions-legales.html">Mentions l\xE9gales</a></li></ul></nav>
<a class="btn coral sm" data-don href="/faire-un-don.html">\u2665 Faire un don</a>
<button class="burger" aria-expanded="false" aria-controls="nav" aria-label="Menu"><span></span><span></span><span></span></button>
</div></header>
<main id="contenu">
<div class="pagehead"><svg class="dots" viewBox="0 0 200 120" aria-hidden="true"><circle cx="30" cy="30" r="14" fill="#f6b81a"/><circle cx="90" cy="70" r="20" fill="#fff" opacity=".8"/><circle cx="160" cy="30" r="10" fill="#d23a2b"/><circle cx="150" cy="95" r="16" fill="#0b8a63" opacity=".8"/><circle cx="40" cy="95" r="9" fill="#b94a96"/></svg>
<div class="wrap"><p class="crumb"><a href="/">Accueil</a> \u203A Actualit\xE9s</p><h1`, { a: "9cbedb03" }, ">", { k: "9cbedb03", h: "Les derni\xE8res nouvelles" }, '</h1><p class="lead"', { a: "aad1dd6e" }, ">", { k: "aad1dd6e", h: "Assembl\xE9e g\xE9n\xE9rale, projets, m\xE9dias : suivez la vie de l'association." }, '</p></div></div>\n\n<section><div class="wrap"><div class="grid">', { s: "actus" }, '</div>\n<p style="margin-top:1.8rem">', { s: "facebook-actus" }, '</p></div></section>\n<section style="padding-top:0"><div class="wrap"><div class="strip reveal"><div><h2', { a: "cd3acb36" }, ">", { k: "cd3acb36", h: "Chaque geste compte : un don, du temps, un partage." }, "</h2><p", { a: "d1213dab" }, ">", { k: "d1213dab", h: "Ensemble, faisons vivre l'inclusion \xE0 Rognac." }, `</p></div>
<div class="cta" style="margin:0"><a class="btn" data-don href="/faire-un-don.html">\u2665 Faire un don</a><a class="btn alt" href="/contact.html#benevole">Devenir b\xE9n\xE9vole</a></div></div></div></section>
</main>
<footer class="ftr"><div class="wrap">
<div class="cols">
<div><img class="logo" src="/assets/logo.png" alt="Les Amis d'HandiMak" width="210" height="111" loading="lazy">
<p>\xAB La diff\xE9rence nous rend plus riches \xBB</p>
<a class="btn sm" data-don href="/faire-un-don.html">\u2665 Faire un don</a></div>
<div><h2>Nous contacter</h2>
`, { s: "coord-pied" }, "\n", { s: "facebook-pied" }, `</div>
<div><h2>Le site</h2><ul><li><a href="/">Accueil</a></li><li><a href="/association.html">L'association</a></li><li><a href="/notre-action.html">Notre action</a></li><li><a href="/evenements.html">\xC9v\xE9nements</a></li><li><a href="/galerie.html">Galerie</a></li><li><a href="/actualites.html">Actualit\xE9s</a></li><li><a href="/partenaires.html">Partenaires</a></li><li><a href="/contact.html">Nous rejoindre</a></li><li><a href="/mentions-legales.html">Mentions l\xE9gales</a></li></ul></div>
</div>
<small>\xA9 `, { s: "annee" }, ` Les Amis d'HandiMak \xB7 Association loi 1901 \xB7 RNA W134010967 \xB7 Rognac (Bouches-du-Rh\xF4ne) \xB7 <a href="/mentions-legales.html">Mentions l\xE9gales et confidentialit\xE9</a><a class="adm-link" href="/admin/" rel="nofollow">\u{1F512} Espace administrateur</a></small>
</div></footer>
<script src="/assets/app.js?v=d1716596" defer></script>
</body></html>
`], association: [`<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>L'association | Les Amis d'HandiMak, Rognac</title>
<meta name="description" content="Histoire, valeurs, missions et bureau des Amis d'HandiMak, association rognacaise cr\xE9\xE9e en 2023 pour les enfants en situation de handicap.">
<meta name="theme-color" content="#16243b">
<meta property="og:title" content="L'association | Les Amis d'HandiMak, Rognac"><meta property="og:description" content="Histoire, valeurs, missions et bureau des Amis d'HandiMak, association rognacaise cr\xE9\xE9e en 2023 pour les enfants en situation de handicap."><meta property="og:type" content="website"><meta property="og:image" content="https://lesamisdhandimak.fr/assets/logo.png"><link rel="canonical" href="https://lesamisdhandimak.fr/association.html"><meta property="og:locale" content="fr_FR">
<link rel="icon" type="image/png" href="/assets/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Baloo+2:wght@600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/style.css?v=d1716596">
<script>document.documentElement.className="js"</script>
</head>
<body>
<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
<symbol id="i-coeur" viewBox="0 0 48 48"><path d="M24 41S6 30 6 17a9 9 0 0 1 18-3 9 9 0 0 1 18 3c0 13-18 24-18 24z"/></symbol>
<symbol id="i-ble" viewBox="0 0 48 48"><path d="M24 44V14M24 14c-5-1-7-5-7-9 5 0 7 4 7 9zm0 0c5-1 7-5 7-9-5 0-7 4-7 9zM24 26c-5-1-8-4-8-8 5 0 8 3 8 8zm0 0c5-1 8-4 8-8-5 0-8 3-8 8zM24 38c-5-1-8-4-8-8 5 0 8 3 8 8zm0 0c5-1 8-4 8-8-5 0-8 3-8 8z"/></symbol>
<symbol id="i-atelier" viewBox="0 0 48 48"><path d="M8 40c6 0 8-3 8-6a4 4 0 0 1 8 0c0 5-5 6-16 6zM22 30L40 8l3 3-18 22z"/></symbol>
<symbol id="i-sport" viewBox="0 0 48 48"><circle cx="24" cy="24" r="17"/><path d="M24 7v34M7 24h34M12 12c8 6 8 18 0 24M36 12c-8 6-8 18 0 24"/></symbol>
<symbol id="i-flashmob" viewBox="0 0 48 48"><circle cx="14" cy="12" r="4"/><circle cx="34" cy="12" r="4"/><circle cx="24" cy="20" r="4"/><path d="M6 26l8 6 6-8M42 26l-8 6-6-8M18 44l6-14 6 14"/></symbol>
<symbol id="i-animal" viewBox="0 0 48 48"><ellipse cx="24" cy="32" rx="10" ry="8"/><circle cx="10" cy="22" r="4"/><circle cx="19" cy="12" r="4"/><circle cx="29" cy="12" r="4"/><circle cx="38" cy="22" r="4"/></symbol>
<symbol id="i-femme" viewBox="0 0 48 48"><circle cx="24" cy="20" r="5"/><path d="M24 15c-2-8-10-8-10-2s6 7 10 7zM24 15c2-8 10-8 10-2s-6 7-10 7zM24 25c-2 8-10 8-10 2s6-7 10-7zM24 25c2 8 10 8 10 2s-6-7-10-7zM24 30v14"/></symbol>
<symbol id="i-arbre" viewBox="0 0 48 48"><path d="M24 44V28M24 30c-4-3-6-6-8-8M24 26c4-3 6-6 8-8"/><circle cx="24" cy="15" r="10"/><circle cx="19" cy="13" r="1.5"/><circle cx="28" cy="16" r="1.5"/></symbol>
<symbol id="i-fete" viewBox="0 0 48 48"><ellipse cx="24" cy="18" rx="12" ry="14"/><path d="M24 32l-3 5h6zM24 37c-3 3 3 5 0 8"/></symbol>
<symbol id="i-note" viewBox="0 0 48 48"><path d="M18 36V10l22-4v26"/><circle cx="12" cy="36" r="6"/><circle cx="34" cy="32" r="6"/></symbol>
<symbol id="i-mains" viewBox="0 0 48 48"><path d="M6 26l10-10 8 4 8-4 10 10-16 16z"/><path d="M24 20v10"/></symbol>
<symbol id="i-fusee" viewBox="0 0 48 48"><path d="M24 4c8 6 10 18 6 28H18C14 22 16 10 24 4zM18 32l-6 6 8-1M30 32l6 6-8-1"/><circle cx="24" cy="18" r="3"/></symbol>
<symbol id="i-pin" viewBox="0 0 48 48"><path d="M24 44S10 30 10 20a14 14 0 0 1 28 0c0 10-14 24-14 24z"/><circle cx="24" cy="20" r="5"/></symbol>
<symbol id="i-mail" viewBox="0 0 48 48"><rect x="6" y="10" width="36" height="28" rx="4"/><path d="M6 14l18 14 18-14"/></symbol>
<symbol id="i-tel" viewBox="0 0 48 48"><path d="M12 6l6 10-4 4c3 6 7 10 14 14l4-4 10 6-2 6c-14 2-34-18-30-32z"/></symbol>
<symbol id="i-chaise" viewBox="0 0 48 48"><path d="M14 6v22h20M14 28l-4 14M34 28l4 14M34 28v14M14 16h8"/></symbol>
<symbol id="i-sante" viewBox="0 0 48 48"><rect x="6" y="14" width="36" height="26" rx="5"/><path d="M18 14V9h12v5M24 21v12M18 27h12"/></symbol>
<symbol id="i-cafe" viewBox="0 0 48 48"><path d="M8 18h26v10a10 10 0 0 1-10 10h-6A10 10 0 0 1 8 28zM34 21h4a5 5 0 0 1 0 10h-4M14 6c-2 3 2 4 0 7M22 6c-2 3 2 4 0 7"/></symbol>
</defs></svg>
<a class="skip" href="#contenu">Aller au contenu</a>
<header class="hdr"><div class="wrap">
<a class="brand" href="/" aria-label="Les Amis d'HandiMak, accueil"><img src="/assets/logo.png" alt="Les Amis d'HandiMak" width="88" height="52"></a>
<nav class="nav" id="nav" aria-label="Navigation principale"><ul><li><a href="/">Accueil</a></li><li><a href="/association.html" aria-current="page">L'association</a></li><li><a href="/notre-action.html">Notre action</a></li><li><a href="/evenements.html">\xC9v\xE9nements</a></li><li><a href="/galerie.html">Galerie</a></li><li><a href="/actualites.html">Actualit\xE9s</a></li><li><a href="/partenaires.html">Partenaires</a></li><li><a href="/contact.html">Nous rejoindre</a></li><li class="only-mob"><a href="/faire-un-don.html">Faire un don</a></li><li class="only-mob"><a href="/mentions-legales.html">Mentions l\xE9gales</a></li></ul></nav>
<a class="btn coral sm" data-don href="/faire-un-don.html">\u2665 Faire un don</a>
<button class="burger" aria-expanded="false" aria-controls="nav" aria-label="Menu"><span></span><span></span><span></span></button>
</div></header>
<main id="contenu">
<div class="pagehead"><svg class="dots" viewBox="0 0 200 120" aria-hidden="true"><circle cx="30" cy="30" r="14" fill="#f6b81a"/><circle cx="90" cy="70" r="20" fill="#fff" opacity=".8"/><circle cx="160" cy="30" r="10" fill="#d23a2b"/><circle cx="150" cy="95" r="16" fill="#0b8a63" opacity=".8"/><circle cx="40" cy="95" r="9" fill="#b94a96"/></svg>
<div class="wrap"><p class="crumb"><a href="/">Accueil</a> \u203A L'association</p><h1`, { a: "6f0b4152" }, ">", { k: "6f0b4152", h: "Une histoire de solidarit\xE9 n\xE9e \xE0 Rognac" }, '</h1><p class="lead"', { a: "bb0b8c8c" }, ">", { k: "bb0b8c8c", h: "Depuis le 5 janvier 2023, une poign\xE9e de b\xE9n\xE9voles transforment les petits gestes en grands soutiens pour les enfants en situation de handicap." }, '</p></div></div>\n\n<section><div class="wrap split">\n<div class="reveal"><p class="eyebrow"', { a: "22d5c877" }, ">", { k: "22d5c877", h: "Notre histoire" }, "</p><h2", { a: "52a824e5" }, ">", { k: "52a824e5", h: "De 2 membres \xE0 une vraie communaut\xE9" }, "</h2>\n<p", { a: "d2ad9a25" }, ">", { k: "d2ad9a25", h: "L'association Les Amis d'HandiMak est n\xE9e le <strong>5 janvier 2023</strong> \xE0 Rognac. Elle comptait deux membres de bureau la premi\xE8re ann\xE9e, quatre en 2024, et le bureau s'est \xE9toff\xE9 depuis." }, "</p>\n<p", { a: "45179488" }, ">", { k: "45179488", h: "D'une quarantaine d'adh\xE9rents en 2023, elle en compte <strong>116 sur la saison 2024/2025</strong>. Depuis septembre 2024, elle dispose d'un local municipal, accessible en fauteuil roulant, o\xF9 se d\xE9roulent ateliers et rencontres." }, "</p>\n<p", { a: "8a62c03b" }, ">", { k: "8a62c03b", h: "Notre association commence \xE0 \xEAtre reconnue : les parents ont moins de difficult\xE9s \xE0 venir demander de l'aide." }, '</p></div>\n<div class="reveal"><div class="card" style="background:var(--cream)"><div class="ico c1"><svg aria-hidden="true"><use href="#i-fusee"/></svg></div><h3', { a: "a6e071ae" }, ">", { k: "a6e071ae", h: "Un local pour tous" }, "</h3><p", { a: "165c8f24" }, ">", { k: "165c8f24", h: "88 boulevard Jean Jaur\xE8s \xE0 Rognac, notre local est accessible en fauteuil roulant et sa cour est s\xE9curis\xE9e. C'est l\xE0 que nous accueillons les familles et les enfants, dix par atelier." }, '</p></div></div>\n</div></section>\n\n<section class="sky"><div class="wrap"><p class="eyebrow"', { a: "57042e6e" }, ">", { k: "57042e6e", h: "Nos valeurs" }, "</p><h2", { a: "0b7d0aa0" }, ">", { k: "0b7d0aa0", h: "Ce qui nous guide" }, '</h2>\n<div class="grid">\n<article class="card reveal"><div class="ico c3"><svg aria-hidden="true"><use href="#i-coeur"/></svg></div><h3', { a: "a90e8381" }, ">", { k: "a90e8381", h: "Solidarit\xE9" }, "</h3><p", { a: "150d5674" }, ">", { k: "150d5674", h: "\xAB La solidarit\xE9 est notre mot d'ordre. \xBB Chaque petit geste apporte de l'espoir aux parents et des sourires aux enfants." }, '</p></article>\n<article class="card reveal"><div class="ico c2"><svg aria-hidden="true"><use href="#i-mains"/></svg></div><h3', { a: "1e8da40a" }, ">", { k: "1e8da40a", h: "Inclusion" }, "</h3><p", { a: "65abead4" }, ">", { k: "65abead4", h: "Des ateliers pour les enfants porteurs de handicap, leur fratrie et tous les enfants, pour d\xE9faire les id\xE9es re\xE7ues." }, '</p></article>\n<article class="card reveal"><div class="ico c4"><svg aria-hidden="true"><use href="#i-sante"/></svg></div><h3', { a: "92cad554" }, ">", { k: "92cad554", h: "Respect et discr\xE9tion" }, "</h3><p", { a: "bfe780ac" }, ">", { k: "bfe780ac", h: "Beaucoup d'actions sont men\xE9es \xE0 l'abri des regards pour pr\xE9server la pudeur des familles." }, '</p></article>\n<article class="card reveal"><div class="ico c1"><svg aria-hidden="true"><use href="#i-cafe"/></svg></div><h3', { a: "0f0fc0ab" }, ">", { k: "0f0fc0ab", h: "Bienveillance" }, "</h3><p", { a: "2868a4e8" }, ">", { k: "2868a4e8", h: "Un accueil sans jugement, de l'\xE9coute et de la convivialit\xE9 pour les parents comme pour les enfants." }, '</p></article>\n</div></div></section>\n\n<section><div class="wrap split">\n<div class="reveal"><p class="eyebrow"', { a: "a71cd88f" }, ">", { k: "a71cd88f", h: "Nos missions" }, "</p><h2", { a: "c2311de9" }, ">", { k: "c2311de9", h: "Ce que disent nos statuts" }, '</h2>\n<ul class="list"><li', { a: "d516c2f7" }, ">", { k: "d516c2f7", h: "Organiser des \xE9v\xE9nements, actions solidaires, manifestations et collectes pour permettre aux enfants porteurs de handicap de b\xE9n\xE9ficier d'une aide financi\xE8re : mat\xE9riel, \xE9quipements co\xFBteux, dispositifs facilitant l'autonomie." }, "</li>\n<li", { a: "377a18ef" }, ">", { k: "377a18ef", h: "Sensibiliser le public au handicap et \xE0 l'inclusion." }, "</li><li", { a: "4a445773" }, ">", { k: "4a445773", h: "D\xE9velopper des partenariats avec les acteurs publics et priv\xE9s qui poursuivent un objet compatible." }, "</li><li", { a: "bf0a53ba" }, ">", { k: "bf0a53ba", h: "Offrir ou recevoir des dons de produits et de services en lien avec l'objet de l'association." }, '</li></ul></div>\n<div class="reveal"><p class="eyebrow"', { a: "5412a99a" }, ">", { k: "5412a99a", h: "Parrain" }, "</p><h2", { a: "83e6d4ec" }, ">", { k: "83e6d4ec", h: "Un artiste \xE0 nos c\xF4t\xE9s" }, "</h2><p", { a: "7893adc2" }, ">", { k: "7893adc2", h: "Le chanteur <strong>Naestro</strong> est le parrain de l'association." }, '</p>\n<p class="quote"', { a: "314302f6" }, ">", { k: "314302f6", h: "\xAB La diff\xE9rence nous rend plus riches \xBB" }, '</p></div>\n</div></section>\n\n<section class="tint"><div class="wrap"><p class="eyebrow"', { a: "3a4a271b" }, ">", { k: "3a4a271b", h: "Bureau et \xE9quipe" }, "</p><h2", { a: "4e6e5319" }, ">", { k: "4e6e5319", h: "Celles qui font vivre l'association" }, '</h2>\n<div class="grid">\n<article class="card person reveal"><div class="ico c3"><svg aria-hidden="true"><use href="#i-coeur"/></svg></div><h3', { a: "ee57998a" }, ">", { k: "ee57998a", h: "Laurie Marafico" }, '</h3><p class="meta"', { a: "165a5f0f" }, ">", { k: "165a5f0f", h: "Pr\xE9sidente" }, '</p></article>\n<article class="card person reveal"><div class="ico c1"><svg aria-hidden="true"><use href="#i-atelier"/></svg></div><h3', { a: "9eb58197" }, ">", { k: "9eb58197", h: "Sabrina Gourre" }, '</h3><p class="meta"', { a: "33489b34" }, ">", { k: "33489b34", h: "Secr\xE9taire" }, '</p></article>\n<article class="card person reveal"><div class="ico c4"><svg aria-hidden="true"><use href="#i-sante"/></svg></div><h3', { a: "24ea130c" }, ">", { k: "24ea130c", h: "Laur\xE8ne Corral" }, '</h3><p class="meta"', { a: "f37b41db" }, ">", { k: "f37b41db", h: "Tr\xE9sori\xE8re" }, '</p></article>\n<article class="card person reveal"><div class="ico c2"><svg aria-hidden="true"><use href="#i-mains"/></svg></div><h3', { a: "19e487cc" }, ">", { k: "19e487cc", h: "Nos b\xE9n\xE9voles" }, '</h3><p class="meta"', { a: "7b2b49d9" }, ">", { k: "7b2b49d9", h: "Retrait\xE9es assidues et volontaires : confection d'objets d\xE9coratifs \xE0 partir de mat\xE9riel recycl\xE9, couture, sachets de bl\xE9." }, '</p></article>\n</div></div></section>\n<section style="padding-top:0"><div class="wrap"><div class="strip reveal"><div><h2', { a: "654f4988" }, ">", { k: "654f4988", h: "Chaque geste compte : un don, du temps, un partage." }, "</h2><p", { a: "c39c8e50" }, ">", { k: "c39c8e50", h: "Ensemble, faisons vivre l'inclusion \xE0 Rognac." }, `</p></div>
<div class="cta" style="margin:0"><a class="btn" data-don href="/faire-un-don.html">\u2665 Faire un don</a><a class="btn alt" href="/contact.html#benevole">Devenir b\xE9n\xE9vole</a></div></div></div></section>

</main>
<footer class="ftr"><div class="wrap">
<div class="cols">
<div><img class="logo" src="/assets/logo.png" alt="Les Amis d'HandiMak" width="210" height="111" loading="lazy">
<p>\xAB La diff\xE9rence nous rend plus riches \xBB</p>
<a class="btn sm" data-don href="/faire-un-don.html">\u2665 Faire un don</a></div>
<div><h2>Nous contacter</h2>
`, { s: "coord-pied" }, "\n", { s: "facebook-pied" }, `</div>
<div><h2>Le site</h2><ul><li><a href="/">Accueil</a></li><li><a href="/association.html">L'association</a></li><li><a href="/notre-action.html">Notre action</a></li><li><a href="/evenements.html">\xC9v\xE9nements</a></li><li><a href="/galerie.html">Galerie</a></li><li><a href="/actualites.html">Actualit\xE9s</a></li><li><a href="/partenaires.html">Partenaires</a></li><li><a href="/contact.html">Nous rejoindre</a></li><li><a href="/mentions-legales.html">Mentions l\xE9gales</a></li></ul></div>
</div>
<small>\xA9 `, { s: "annee" }, ` Les Amis d'HandiMak \xB7 Association loi 1901 \xB7 RNA W134010967 \xB7 Rognac (Bouches-du-Rh\xF4ne) \xB7 <a href="/mentions-legales.html">Mentions l\xE9gales et confidentialit\xE9</a><a class="adm-link" href="/admin/" rel="nofollow">\u{1F512} Espace administrateur</a></small>
</div></footer>
<script src="/assets/app.js?v=d1716596" defer></script>
</body></html>
`], contact: [`<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Nous rejoindre / Contact | Les Amis d'HandiMak, Rognac</title>
<meta name="description" content="Rejoignez Les Amis d'HandiMak \xE0 Rognac : b\xE9n\xE9volat, adh\xE9sion \xE0 10 \u20AC, formulaire de contact et coordonn\xE9es de l'association.">
<meta name="theme-color" content="#16243b">
<meta property="og:title" content="Nous rejoindre / Contact | Les Amis d'HandiMak, Rognac"><meta property="og:description" content="Rejoignez Les Amis d'HandiMak \xE0 Rognac : b\xE9n\xE9volat, adh\xE9sion \xE0 10 \u20AC, formulaire de contact et coordonn\xE9es de l'association."><meta property="og:type" content="website"><meta property="og:image" content="https://lesamisdhandimak.fr/assets/logo.png"><link rel="canonical" href="https://lesamisdhandimak.fr/contact.html"><meta property="og:locale" content="fr_FR">
<link rel="icon" type="image/png" href="/assets/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Baloo+2:wght@600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/style.css?v=d1716596">
<script>document.documentElement.className="js"</script>
</head>
<body>
<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
<symbol id="i-coeur" viewBox="0 0 48 48"><path d="M24 41S6 30 6 17a9 9 0 0 1 18-3 9 9 0 0 1 18 3c0 13-18 24-18 24z"/></symbol>
<symbol id="i-ble" viewBox="0 0 48 48"><path d="M24 44V14M24 14c-5-1-7-5-7-9 5 0 7 4 7 9zm0 0c5-1 7-5 7-9-5 0-7 4-7 9zM24 26c-5-1-8-4-8-8 5 0 8 3 8 8zm0 0c5-1 8-4 8-8-5 0-8 3-8 8zM24 38c-5-1-8-4-8-8 5 0 8 3 8 8zm0 0c5-1 8-4 8-8-5 0-8 3-8 8z"/></symbol>
<symbol id="i-atelier" viewBox="0 0 48 48"><path d="M8 40c6 0 8-3 8-6a4 4 0 0 1 8 0c0 5-5 6-16 6zM22 30L40 8l3 3-18 22z"/></symbol>
<symbol id="i-sport" viewBox="0 0 48 48"><circle cx="24" cy="24" r="17"/><path d="M24 7v34M7 24h34M12 12c8 6 8 18 0 24M36 12c-8 6-8 18 0 24"/></symbol>
<symbol id="i-flashmob" viewBox="0 0 48 48"><circle cx="14" cy="12" r="4"/><circle cx="34" cy="12" r="4"/><circle cx="24" cy="20" r="4"/><path d="M6 26l8 6 6-8M42 26l-8 6-6-8M18 44l6-14 6 14"/></symbol>
<symbol id="i-animal" viewBox="0 0 48 48"><ellipse cx="24" cy="32" rx="10" ry="8"/><circle cx="10" cy="22" r="4"/><circle cx="19" cy="12" r="4"/><circle cx="29" cy="12" r="4"/><circle cx="38" cy="22" r="4"/></symbol>
<symbol id="i-femme" viewBox="0 0 48 48"><circle cx="24" cy="20" r="5"/><path d="M24 15c-2-8-10-8-10-2s6 7 10 7zM24 15c2-8 10-8 10-2s-6 7-10 7zM24 25c-2 8-10 8-10 2s6-7 10-7zM24 25c2 8 10 8 10 2s-6-7-10-7zM24 30v14"/></symbol>
<symbol id="i-arbre" viewBox="0 0 48 48"><path d="M24 44V28M24 30c-4-3-6-6-8-8M24 26c4-3 6-6 8-8"/><circle cx="24" cy="15" r="10"/><circle cx="19" cy="13" r="1.5"/><circle cx="28" cy="16" r="1.5"/></symbol>
<symbol id="i-fete" viewBox="0 0 48 48"><ellipse cx="24" cy="18" rx="12" ry="14"/><path d="M24 32l-3 5h6zM24 37c-3 3 3 5 0 8"/></symbol>
<symbol id="i-note" viewBox="0 0 48 48"><path d="M18 36V10l22-4v26"/><circle cx="12" cy="36" r="6"/><circle cx="34" cy="32" r="6"/></symbol>
<symbol id="i-mains" viewBox="0 0 48 48"><path d="M6 26l10-10 8 4 8-4 10 10-16 16z"/><path d="M24 20v10"/></symbol>
<symbol id="i-fusee" viewBox="0 0 48 48"><path d="M24 4c8 6 10 18 6 28H18C14 22 16 10 24 4zM18 32l-6 6 8-1M30 32l6 6-8-1"/><circle cx="24" cy="18" r="3"/></symbol>
<symbol id="i-pin" viewBox="0 0 48 48"><path d="M24 44S10 30 10 20a14 14 0 0 1 28 0c0 10-14 24-14 24z"/><circle cx="24" cy="20" r="5"/></symbol>
<symbol id="i-mail" viewBox="0 0 48 48"><rect x="6" y="10" width="36" height="28" rx="4"/><path d="M6 14l18 14 18-14"/></symbol>
<symbol id="i-tel" viewBox="0 0 48 48"><path d="M12 6l6 10-4 4c3 6 7 10 14 14l4-4 10 6-2 6c-14 2-34-18-30-32z"/></symbol>
<symbol id="i-chaise" viewBox="0 0 48 48"><path d="M14 6v22h20M14 28l-4 14M34 28l4 14M34 28v14M14 16h8"/></symbol>
<symbol id="i-sante" viewBox="0 0 48 48"><rect x="6" y="14" width="36" height="26" rx="5"/><path d="M18 14V9h12v5M24 21v12M18 27h12"/></symbol>
<symbol id="i-cafe" viewBox="0 0 48 48"><path d="M8 18h26v10a10 10 0 0 1-10 10h-6A10 10 0 0 1 8 28zM34 21h4a5 5 0 0 1 0 10h-4M14 6c-2 3 2 4 0 7M22 6c-2 3 2 4 0 7"/></symbol>
</defs></svg>
<a class="skip" href="#contenu">Aller au contenu</a>
<header class="hdr"><div class="wrap">
<a class="brand" href="/" aria-label="Les Amis d'HandiMak, accueil"><img src="/assets/logo.png" alt="Les Amis d'HandiMak" width="88" height="52"></a>
<nav class="nav" id="nav" aria-label="Navigation principale"><ul><li><a href="/">Accueil</a></li><li><a href="/association.html">L'association</a></li><li><a href="/notre-action.html">Notre action</a></li><li><a href="/evenements.html">\xC9v\xE9nements</a></li><li><a href="/galerie.html">Galerie</a></li><li><a href="/actualites.html">Actualit\xE9s</a></li><li><a href="/partenaires.html">Partenaires</a></li><li><a href="/contact.html" aria-current="page">Nous rejoindre</a></li><li class="only-mob"><a href="/faire-un-don.html">Faire un don</a></li><li class="only-mob"><a href="/mentions-legales.html">Mentions l\xE9gales</a></li></ul></nav>
<a class="btn coral sm" data-don href="/faire-un-don.html">\u2665 Faire un don</a>
<button class="burger" aria-expanded="false" aria-controls="nav" aria-label="Menu"><span></span><span></span><span></span></button>
</div></header>
<main id="contenu">
<div class="pagehead"><svg class="dots" viewBox="0 0 200 120" aria-hidden="true"><circle cx="30" cy="30" r="14" fill="#f6b81a"/><circle cx="90" cy="70" r="20" fill="#fff" opacity=".8"/><circle cx="160" cy="30" r="10" fill="#d23a2b"/><circle cx="150" cy="95" r="16" fill="#0b8a63" opacity=".8"/><circle cx="40" cy="95" r="9" fill="#b94a96"/></svg>
<div class="wrap"><p class="crumb"><a href="/">Accueil</a> \u203A Nous rejoindre / Contact</p><h1`, { a: "e24c5e09" }, ">", { k: "e24c5e09", h: "Rejoignez l'aventure" }, '</h1><p class="lead"', { a: "3a4f680a" }, ">", { k: "3a4f680a", h: "B\xE9n\xE9vole, adh\xE9rent, partenaire ou simplement curieux : \xE9crivez-nous." }, '</p></div></div>\n\n<section id="benevole"><div class="wrap split">\n<div class="reveal"><p class="eyebrow"', { a: "44ff1fb5" }, ">", { k: "44ff1fb5", h: "B\xE9n\xE9volat" }, "</p><h2", { a: "01ab959d" }, ">", { k: "01ab959d", h: "Donnez le temps que vous voulez" }, "</h2>\n<p", { a: "71cd3ca0" }, ">", { k: "71cd3ca0", h: "Chacun est libre du temps et des actions qu'il veut donner. Les b\xE9n\xE9voles se retrouvent en semaine au local pour confectionner des objets d\xE9coratifs, coudre ou pr\xE9parer les sachets de bl\xE9." }, '</p>\n<ul class="list"><li', { a: "53e1c21a" }, ">", { k: "53e1c21a", h: "Ateliers du samedi apr\xE8s-midi" }, "</li><li", { a: "d49b4818" }, ">", { k: "d49b4818", h: "Confection et vente de sachets de bl\xE9" }, "</li><li", { a: "40e34d1f" }, ">", { k: "40e34d1f", h: "Organisation et logistique des \xE9v\xE9nements" }, '</li></ul>\n<div id="adhesion"><p class="eyebrow" style="margin-top:2rem"', { a: "d93290ec" }, ">", { k: "d93290ec", h: "Adh\xE9sion" }, "</p><h3", { a: "a90269a6" }, ">", { k: "a90269a6", h: "10 \u20AC par an, valable un an" }, "</h3>\n<p", { a: "05a3a03e" }, ">", { k: "05a3a03e", h: "L'adh\xE9sion est effective \xE0 partir de septembre. Elle permet d'\xEAtre inform\xE9 de chaque \xE9v\xE9nement, d'\xE9changer avec nous et de participer aux ateliers. Nous sommes pr\xE9sents chaque ann\xE9e au forum des associations de Rognac." }, "</p>\n", { s: "btn-adhesion" }, `
<p><a class="btn alt" href="%%ADH%%" download>T\xE9l\xE9charger le bulletin d'adh\xE9sion (PDF)</a></p>
<p class="meta"`, { a: "4ff8a04c" }, ">", { k: "4ff8a04c", h: "En ligne sur HelloAsso, ou sur papier : \xE0 imprimer, compl\xE9ter et remettre \xE0 l'association avec le r\xE8glement de 10 \u20AC." }, '</p></div></div>\n<div class="card reveal" id="contact"><h2', { a: "3625cb33" }, ">", { k: "3625cb33", h: "\xC9crire \xE0 l'association" }, `</h2>
<form name="contact" method="POST" action="/envoyer">
<p class="hp"><label>Ne pas remplir <input name="bot-field" tabindex="-1" autocomplete="off"></label></p>
<div><label for="nom">Nom et pr\xE9nom</label><input id="nom" name="nom" required autocomplete="name"></div>
<div><label for="email">Adresse e-mail</label><input id="email" name="email" type="email" required autocomplete="email"></div>
<div><label for="sujet">Sujet</label><select id="sujet" name="sujet"><option>Devenir b\xE9n\xE9vole</option><option>Adh\xE9rer</option><option>Devenir partenaire</option><option>Proposer un don en nature</option><option>Autre demande</option></select></div>
<div><label for="message">Votre message</label><textarea id="message" name="message" required></textarea></div>
<div style="display:flex;gap:12px;align-items:flex-start"><input id="rgpd" name="consentement" type="checkbox" required style="width:28px;min-height:28px;margin-top:4px"><label for="rgpd" style="font-weight:400">J'accepte que mes informations soient utilis\xE9es pour r\xE9pondre \xE0 ma demande (voir la <a href="/mentions-legales.html#confidentialite">politique de confidentialit\xE9</a>).</label></div>
<button class="btn" type="submit">Envoyer le message</button></form></div>
</div></section>
<section class="sky"><div class="wrap split">
<div class="reveal"><p class="eyebrow"`, { a: "810adbac" }, ">", { k: "810adbac", h: "Coordonn\xE9es" }, "</p><h2", { a: "6665ee2b" }, ">", { k: "6665ee2b", h: "Nous trouver" }, "</h2>\n", { s: "coord-contact" }, '\n<p class="meta"', { a: "542f916f" }, ">", { k: "542f916f", h: "Local accessible en fauteuil roulant, cour s\xE9curis\xE9e." }, '</p></div>\n<div class="map reveal"><iframe title="Plan de Rognac" loading="lazy" src="https://www.openstreetmap.org/export/embed.html?bbox=5.2150%2C43.4830%2C5.2420%2C43.4980&amp;layer=mapnik"></iframe>\n<p style="margin:10px 14px"', { a: "24547fda" }, ">", { k: "24547fda", h: '<a href="https://www.openstreetmap.org/search?query=88%20boulevard%20Jean%20Jaur%C3%A8s%2C%20Rognac" target="_blank" rel="noopener">Chercher le 88 boulevard Jean Jaur\xE8s sur le plan (nouvel onglet)</a>' }, `</p></div>
</div></section>
</main>
<footer class="ftr"><div class="wrap">
<div class="cols">
<div><img class="logo" src="/assets/logo.png" alt="Les Amis d'HandiMak" width="210" height="111" loading="lazy">
<p>\xAB La diff\xE9rence nous rend plus riches \xBB</p>
<a class="btn sm" data-don href="/faire-un-don.html">\u2665 Faire un don</a></div>
<div><h2>Nous contacter</h2>
`, { s: "coord-pied" }, "\n", { s: "facebook-pied" }, `</div>
<div><h2>Le site</h2><ul><li><a href="/">Accueil</a></li><li><a href="/association.html">L'association</a></li><li><a href="/notre-action.html">Notre action</a></li><li><a href="/evenements.html">\xC9v\xE9nements</a></li><li><a href="/galerie.html">Galerie</a></li><li><a href="/actualites.html">Actualit\xE9s</a></li><li><a href="/partenaires.html">Partenaires</a></li><li><a href="/contact.html">Nous rejoindre</a></li><li><a href="/mentions-legales.html">Mentions l\xE9gales</a></li></ul></div>
</div>
<small>\xA9 `, { s: "annee" }, ` Les Amis d'HandiMak \xB7 Association loi 1901 \xB7 RNA W134010967 \xB7 Rognac (Bouches-du-Rh\xF4ne) \xB7 <a href="/mentions-legales.html">Mentions l\xE9gales et confidentialit\xE9</a><a class="adm-link" href="/admin/" rel="nofollow">\u{1F512} Espace administrateur</a></small>
</div></footer>
<script src="/assets/app.js?v=d1716596" defer></script>
</body></html>
`], evenements: [`<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>\xC9v\xE9nements | Les Amis d'HandiMak, Rognac</title>
<meta name="description" content="Prochains \xE9v\xE9nements de collecte et archives des Amis d'HandiMak \xE0 Rognac : ateliers, bl\xE9 de la Sainte-Barbe, sensibilisation.">
<meta name="theme-color" content="#16243b">
<meta property="og:title" content="\xC9v\xE9nements | Les Amis d'HandiMak, Rognac"><meta property="og:description" content="Prochains \xE9v\xE9nements de collecte et archives des Amis d'HandiMak \xE0 Rognac : ateliers, bl\xE9 de la Sainte-Barbe, sensibilisation."><meta property="og:type" content="website"><meta property="og:image" content="https://lesamisdhandimak.fr/assets/logo.png"><link rel="canonical" href="https://lesamisdhandimak.fr/evenements.html"><meta property="og:locale" content="fr_FR">
<link rel="icon" type="image/png" href="/assets/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Baloo+2:wght@600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/style.css?v=d1716596">
<script>document.documentElement.className="js"</script>
</head>
<body>
<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
<symbol id="i-coeur" viewBox="0 0 48 48"><path d="M24 41S6 30 6 17a9 9 0 0 1 18-3 9 9 0 0 1 18 3c0 13-18 24-18 24z"/></symbol>
<symbol id="i-ble" viewBox="0 0 48 48"><path d="M24 44V14M24 14c-5-1-7-5-7-9 5 0 7 4 7 9zm0 0c5-1 7-5 7-9-5 0-7 4-7 9zM24 26c-5-1-8-4-8-8 5 0 8 3 8 8zm0 0c5-1 8-4 8-8-5 0-8 3-8 8zM24 38c-5-1-8-4-8-8 5 0 8 3 8 8zm0 0c5-1 8-4 8-8-5 0-8 3-8 8z"/></symbol>
<symbol id="i-atelier" viewBox="0 0 48 48"><path d="M8 40c6 0 8-3 8-6a4 4 0 0 1 8 0c0 5-5 6-16 6zM22 30L40 8l3 3-18 22z"/></symbol>
<symbol id="i-sport" viewBox="0 0 48 48"><circle cx="24" cy="24" r="17"/><path d="M24 7v34M7 24h34M12 12c8 6 8 18 0 24M36 12c-8 6-8 18 0 24"/></symbol>
<symbol id="i-flashmob" viewBox="0 0 48 48"><circle cx="14" cy="12" r="4"/><circle cx="34" cy="12" r="4"/><circle cx="24" cy="20" r="4"/><path d="M6 26l8 6 6-8M42 26l-8 6-6-8M18 44l6-14 6 14"/></symbol>
<symbol id="i-animal" viewBox="0 0 48 48"><ellipse cx="24" cy="32" rx="10" ry="8"/><circle cx="10" cy="22" r="4"/><circle cx="19" cy="12" r="4"/><circle cx="29" cy="12" r="4"/><circle cx="38" cy="22" r="4"/></symbol>
<symbol id="i-femme" viewBox="0 0 48 48"><circle cx="24" cy="20" r="5"/><path d="M24 15c-2-8-10-8-10-2s6 7 10 7zM24 15c2-8 10-8 10-2s-6 7-10 7zM24 25c-2 8-10 8-10 2s6-7 10-7zM24 25c2 8 10 8 10 2s-6-7-10-7zM24 30v14"/></symbol>
<symbol id="i-arbre" viewBox="0 0 48 48"><path d="M24 44V28M24 30c-4-3-6-6-8-8M24 26c4-3 6-6 8-8"/><circle cx="24" cy="15" r="10"/><circle cx="19" cy="13" r="1.5"/><circle cx="28" cy="16" r="1.5"/></symbol>
<symbol id="i-fete" viewBox="0 0 48 48"><ellipse cx="24" cy="18" rx="12" ry="14"/><path d="M24 32l-3 5h6zM24 37c-3 3 3 5 0 8"/></symbol>
<symbol id="i-note" viewBox="0 0 48 48"><path d="M18 36V10l22-4v26"/><circle cx="12" cy="36" r="6"/><circle cx="34" cy="32" r="6"/></symbol>
<symbol id="i-mains" viewBox="0 0 48 48"><path d="M6 26l10-10 8 4 8-4 10 10-16 16z"/><path d="M24 20v10"/></symbol>
<symbol id="i-fusee" viewBox="0 0 48 48"><path d="M24 4c8 6 10 18 6 28H18C14 22 16 10 24 4zM18 32l-6 6 8-1M30 32l6 6-8-1"/><circle cx="24" cy="18" r="3"/></symbol>
<symbol id="i-pin" viewBox="0 0 48 48"><path d="M24 44S10 30 10 20a14 14 0 0 1 28 0c0 10-14 24-14 24z"/><circle cx="24" cy="20" r="5"/></symbol>
<symbol id="i-mail" viewBox="0 0 48 48"><rect x="6" y="10" width="36" height="28" rx="4"/><path d="M6 14l18 14 18-14"/></symbol>
<symbol id="i-tel" viewBox="0 0 48 48"><path d="M12 6l6 10-4 4c3 6 7 10 14 14l4-4 10 6-2 6c-14 2-34-18-30-32z"/></symbol>
<symbol id="i-chaise" viewBox="0 0 48 48"><path d="M14 6v22h20M14 28l-4 14M34 28l4 14M34 28v14M14 16h8"/></symbol>
<symbol id="i-sante" viewBox="0 0 48 48"><rect x="6" y="14" width="36" height="26" rx="5"/><path d="M18 14V9h12v5M24 21v12M18 27h12"/></symbol>
<symbol id="i-cafe" viewBox="0 0 48 48"><path d="M8 18h26v10a10 10 0 0 1-10 10h-6A10 10 0 0 1 8 28zM34 21h4a5 5 0 0 1 0 10h-4M14 6c-2 3 2 4 0 7M22 6c-2 3 2 4 0 7"/></symbol>
</defs></svg>
<a class="skip" href="#contenu">Aller au contenu</a>
<header class="hdr"><div class="wrap">
<a class="brand" href="/" aria-label="Les Amis d'HandiMak, accueil"><img src="/assets/logo.png" alt="Les Amis d'HandiMak" width="88" height="52"></a>
<nav class="nav" id="nav" aria-label="Navigation principale"><ul><li><a href="/">Accueil</a></li><li><a href="/association.html">L'association</a></li><li><a href="/notre-action.html">Notre action</a></li><li><a href="/evenements.html" aria-current="page">\xC9v\xE9nements</a></li><li><a href="/galerie.html">Galerie</a></li><li><a href="/actualites.html">Actualit\xE9s</a></li><li><a href="/partenaires.html">Partenaires</a></li><li><a href="/contact.html">Nous rejoindre</a></li><li class="only-mob"><a href="/faire-un-don.html">Faire un don</a></li><li class="only-mob"><a href="/mentions-legales.html">Mentions l\xE9gales</a></li></ul></nav>
<a class="btn coral sm" data-don href="/faire-un-don.html">\u2665 Faire un don</a>
<button class="burger" aria-expanded="false" aria-controls="nav" aria-label="Menu"><span></span><span></span><span></span></button>
</div></header>
<main id="contenu">
<div class="pagehead"><svg class="dots" viewBox="0 0 200 120" aria-hidden="true"><circle cx="30" cy="30" r="14" fill="#f6b81a"/><circle cx="90" cy="70" r="20" fill="#fff" opacity=".8"/><circle cx="160" cy="30" r="10" fill="#d23a2b"/><circle cx="150" cy="95" r="16" fill="#0b8a63" opacity=".8"/><circle cx="40" cy="95" r="9" fill="#b94a96"/></svg>
<div class="wrap"><p class="crumb"><a href="/">Accueil</a> \u203A \xC9v\xE9nements</p><h1`, { a: "1f826cc3" }, ">", { k: "1f826cc3", h: "Des rendez-vous solidaires toute l'ann\xE9e" }, '</h1><p class="lead"', { a: "c363d758" }, ">", { k: "c363d758", h: "Ateliers, ventes, sensibilisation : venez partager un moment et soutenir les enfants." }, '</p></div></div>\n\n<section><div class="wrap"><p class="eyebrow"', { a: "aadec307" }, ">", { k: "aadec307", h: "Prochains \xE9v\xE9nements" }, "</p><h2", { a: "6bab729f" }, ">", { k: "6bab729f", h: "\xC0 venir" }, '</h2><div class="grid">', { s: "ev-avenir" }, "</div></div></section>\n", { s: "affiche" }, '\n<section><div class="wrap"><p class="eyebrow"', { a: "b995574c" }, ">", { k: "b995574c", h: "Archives" }, "</p><h2", { a: "0a078d5f" }, ">", { k: "0a078d5f", h: "Les \xE9ditions pass\xE9es" }, '</h2><div class="grid">', { s: "ev-passes" }, '</div></div></section>\n<section style="padding-top:0"><div class="wrap"><div class="strip reveal"><div><h2', { a: "d637ec66" }, ">", { k: "d637ec66", h: "Chaque geste compte : un don, du temps, un partage." }, "</h2><p", { a: "2f10005c" }, ">", { k: "2f10005c", h: "Ensemble, faisons vivre l'inclusion \xE0 Rognac." }, `</p></div>
<div class="cta" style="margin:0"><a class="btn" data-don href="/faire-un-don.html">\u2665 Faire un don</a><a class="btn alt" href="/contact.html#benevole">Devenir b\xE9n\xE9vole</a></div></div></div></section>
</main>
<footer class="ftr"><div class="wrap">
<div class="cols">
<div><img class="logo" src="/assets/logo.png" alt="Les Amis d'HandiMak" width="210" height="111" loading="lazy">
<p>\xAB La diff\xE9rence nous rend plus riches \xBB</p>
<a class="btn sm" data-don href="/faire-un-don.html">\u2665 Faire un don</a></div>
<div><h2>Nous contacter</h2>
`, { s: "coord-pied" }, "\n", { s: "facebook-pied" }, `</div>
<div><h2>Le site</h2><ul><li><a href="/">Accueil</a></li><li><a href="/association.html">L'association</a></li><li><a href="/notre-action.html">Notre action</a></li><li><a href="/evenements.html">\xC9v\xE9nements</a></li><li><a href="/galerie.html">Galerie</a></li><li><a href="/actualites.html">Actualit\xE9s</a></li><li><a href="/partenaires.html">Partenaires</a></li><li><a href="/contact.html">Nous rejoindre</a></li><li><a href="/mentions-legales.html">Mentions l\xE9gales</a></li></ul></div>
</div>
<small>\xA9 `, { s: "annee" }, ` Les Amis d'HandiMak \xB7 Association loi 1901 \xB7 RNA W134010967 \xB7 Rognac (Bouches-du-Rh\xF4ne) \xB7 <a href="/mentions-legales.html">Mentions l\xE9gales et confidentialit\xE9</a><a class="adm-link" href="/admin/" rel="nofollow">\u{1F512} Espace administrateur</a></small>
</div></footer>
<script src="/assets/app.js?v=d1716596" defer></script>
</body></html>
`], "faire-un-don": [`<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Faire un don | Les Amis d'HandiMak, Rognac</title>
<meta name="description" content="Soutenez Les Amis d'HandiMak \xE0 Rognac : don en ligne, dons en nature, b\xE9n\xE9volat et relais pour financer les \xE9quipements d'enfants en situation de handicap.">
<meta name="theme-color" content="#16243b">
<meta property="og:title" content="Faire un don | Les Amis d'HandiMak, Rognac"><meta property="og:description" content="Soutenez Les Amis d'HandiMak \xE0 Rognac : don en ligne, dons en nature, b\xE9n\xE9volat et relais pour financer les \xE9quipements d'enfants en situation de handicap."><meta property="og:type" content="website"><meta property="og:image" content="https://lesamisdhandimak.fr/assets/logo.png"><link rel="canonical" href="https://lesamisdhandimak.fr/faire-un-don.html"><meta property="og:locale" content="fr_FR">
<link rel="icon" type="image/png" href="/assets/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Baloo+2:wght@600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/style.css?v=d1716596">
<script>document.documentElement.className="js"</script>
</head>
<body>
<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
<symbol id="i-coeur" viewBox="0 0 48 48"><path d="M24 41S6 30 6 17a9 9 0 0 1 18-3 9 9 0 0 1 18 3c0 13-18 24-18 24z"/></symbol>
<symbol id="i-ble" viewBox="0 0 48 48"><path d="M24 44V14M24 14c-5-1-7-5-7-9 5 0 7 4 7 9zm0 0c5-1 7-5 7-9-5 0-7 4-7 9zM24 26c-5-1-8-4-8-8 5 0 8 3 8 8zm0 0c5-1 8-4 8-8-5 0-8 3-8 8zM24 38c-5-1-8-4-8-8 5 0 8 3 8 8zm0 0c5-1 8-4 8-8-5 0-8 3-8 8z"/></symbol>
<symbol id="i-atelier" viewBox="0 0 48 48"><path d="M8 40c6 0 8-3 8-6a4 4 0 0 1 8 0c0 5-5 6-16 6zM22 30L40 8l3 3-18 22z"/></symbol>
<symbol id="i-sport" viewBox="0 0 48 48"><circle cx="24" cy="24" r="17"/><path d="M24 7v34M7 24h34M12 12c8 6 8 18 0 24M36 12c-8 6-8 18 0 24"/></symbol>
<symbol id="i-flashmob" viewBox="0 0 48 48"><circle cx="14" cy="12" r="4"/><circle cx="34" cy="12" r="4"/><circle cx="24" cy="20" r="4"/><path d="M6 26l8 6 6-8M42 26l-8 6-6-8M18 44l6-14 6 14"/></symbol>
<symbol id="i-animal" viewBox="0 0 48 48"><ellipse cx="24" cy="32" rx="10" ry="8"/><circle cx="10" cy="22" r="4"/><circle cx="19" cy="12" r="4"/><circle cx="29" cy="12" r="4"/><circle cx="38" cy="22" r="4"/></symbol>
<symbol id="i-femme" viewBox="0 0 48 48"><circle cx="24" cy="20" r="5"/><path d="M24 15c-2-8-10-8-10-2s6 7 10 7zM24 15c2-8 10-8 10-2s-6 7-10 7zM24 25c-2 8-10 8-10 2s6-7 10-7zM24 25c2 8 10 8 10 2s-6-7-10-7zM24 30v14"/></symbol>
<symbol id="i-arbre" viewBox="0 0 48 48"><path d="M24 44V28M24 30c-4-3-6-6-8-8M24 26c4-3 6-6 8-8"/><circle cx="24" cy="15" r="10"/><circle cx="19" cy="13" r="1.5"/><circle cx="28" cy="16" r="1.5"/></symbol>
<symbol id="i-fete" viewBox="0 0 48 48"><ellipse cx="24" cy="18" rx="12" ry="14"/><path d="M24 32l-3 5h6zM24 37c-3 3 3 5 0 8"/></symbol>
<symbol id="i-note" viewBox="0 0 48 48"><path d="M18 36V10l22-4v26"/><circle cx="12" cy="36" r="6"/><circle cx="34" cy="32" r="6"/></symbol>
<symbol id="i-mains" viewBox="0 0 48 48"><path d="M6 26l10-10 8 4 8-4 10 10-16 16z"/><path d="M24 20v10"/></symbol>
<symbol id="i-fusee" viewBox="0 0 48 48"><path d="M24 4c8 6 10 18 6 28H18C14 22 16 10 24 4zM18 32l-6 6 8-1M30 32l6 6-8-1"/><circle cx="24" cy="18" r="3"/></symbol>
<symbol id="i-pin" viewBox="0 0 48 48"><path d="M24 44S10 30 10 20a14 14 0 0 1 28 0c0 10-14 24-14 24z"/><circle cx="24" cy="20" r="5"/></symbol>
<symbol id="i-mail" viewBox="0 0 48 48"><rect x="6" y="10" width="36" height="28" rx="4"/><path d="M6 14l18 14 18-14"/></symbol>
<symbol id="i-tel" viewBox="0 0 48 48"><path d="M12 6l6 10-4 4c3 6 7 10 14 14l4-4 10 6-2 6c-14 2-34-18-30-32z"/></symbol>
<symbol id="i-chaise" viewBox="0 0 48 48"><path d="M14 6v22h20M14 28l-4 14M34 28l4 14M34 28v14M14 16h8"/></symbol>
<symbol id="i-sante" viewBox="0 0 48 48"><rect x="6" y="14" width="36" height="26" rx="5"/><path d="M18 14V9h12v5M24 21v12M18 27h12"/></symbol>
<symbol id="i-cafe" viewBox="0 0 48 48"><path d="M8 18h26v10a10 10 0 0 1-10 10h-6A10 10 0 0 1 8 28zM34 21h4a5 5 0 0 1 0 10h-4M14 6c-2 3 2 4 0 7M22 6c-2 3 2 4 0 7"/></symbol>
</defs></svg>
<a class="skip" href="#contenu">Aller au contenu</a>
<header class="hdr"><div class="wrap">
<a class="brand" href="/" aria-label="Les Amis d'HandiMak, accueil"><img src="/assets/logo.png" alt="Les Amis d'HandiMak" width="88" height="52"></a>
<nav class="nav" id="nav" aria-label="Navigation principale"><ul><li><a href="/">Accueil</a></li><li><a href="/association.html">L'association</a></li><li><a href="/notre-action.html">Notre action</a></li><li><a href="/evenements.html">\xC9v\xE9nements</a></li><li><a href="/galerie.html">Galerie</a></li><li><a href="/actualites.html">Actualit\xE9s</a></li><li><a href="/partenaires.html">Partenaires</a></li><li><a href="/contact.html">Nous rejoindre</a></li><li class="only-mob"><a href="/faire-un-don.html" aria-current="page">Faire un don</a></li><li class="only-mob"><a href="/mentions-legales.html">Mentions l\xE9gales</a></li></ul></nav>
<a class="btn coral sm" data-don href="/faire-un-don.html" aria-current="page">\u2665 Faire un don</a>
<button class="burger" aria-expanded="false" aria-controls="nav" aria-label="Menu"><span></span><span></span><span></span></button>
</div></header>
<main id="contenu">
<div class="pagehead"><svg class="dots" viewBox="0 0 200 120" aria-hidden="true"><circle cx="30" cy="30" r="14" fill="#f6b81a"/><circle cx="90" cy="70" r="20" fill="#fff" opacity=".8"/><circle cx="160" cy="30" r="10" fill="#d23a2b"/><circle cx="150" cy="95" r="16" fill="#0b8a63" opacity=".8"/><circle cx="40" cy="95" r="9" fill="#b94a96"/></svg>
<div class="wrap"><p class="crumb"><a href="/">Accueil</a> \u203A Faire un don</p><h1`, { a: "b3b56675" }, ">", { k: "b3b56675", h: "Un don, un \xE9quipement, un sourire" }, '</h1><p class="lead"', { a: "f7a42d90" }, ">", { k: "f7a42d90", h: "Votre soutien finance directement du mat\xE9riel pour des enfants en situation de handicap." }, '</p></div></div>\n\n<section id="don"><div class="wrap split">\n<div class="card reveal" style="background:var(--cream)"><div class="ico c3"><svg aria-hidden="true"><use href="#i-coeur"/></svg></div><h2', { a: "20e32e29" }, ">", { k: "20e32e29", h: "Donner en ligne" }, "</h2>\n<p", { a: "12d6e2ab" }, ">", { k: "12d6e2ab", h: "Le don se fait sur HelloAsso, plateforme de paiement s\xE9curis\xE9e d\xE9di\xE9e aux associations. Aucun paiement n'est g\xE9r\xE9 sur ce site." }, "</p>\n", { s: "collecte" }, "\n", { s: "btn-don" }, `
<figure style="margin:1.4rem 0 0;text-align:center"><img src="/assets/qr-helloasso.png" alt="QR code vers la page HelloAsso des Amis d'HandiMak" width="200" height="200" loading="lazy" style="width:200px;height:auto;margin-inline:auto;border:3px solid var(--ink);border-radius:16px;background:#fff;padding:8px"><figcaption class="meta" style="margin-top:8px"`, { a: "9ac15e4b" }, ">", { k: "9ac15e4b", h: "Scannez avec votre t\xE9l\xE9phone pour donner ou adh\xE9rer sur HelloAsso." }, '</figcaption></figure></div>\n<div class="reveal"><p class="eyebrow"', { a: "9f1bc406" }, ">", { k: "9f1bc406", h: "Mention fiscale" }, "</p><h2", { a: "95895602" }, ">", { k: "95895602", h: "Pas de re\xE7u fiscal pour le moment" }, "</h2>\n<p", { a: "e33b3bf2" }, ">", { k: "e33b3bf2", h: "L'association a engag\xE9 une d\xE9marche pour \xEAtre reconnue d'int\xE9r\xEAt g\xE9n\xE9ral. En attendant la r\xE9ponse, elle ne d\xE9livre pas de re\xE7u fiscal et aucune r\xE9duction d'imp\xF4t n'est acquise." }, '</p>\n<p class="eyebrow" style="margin-top:2rem"', { a: "9f401a02" }, ">", { k: "9f401a02", h: "Par ch\xE8que, esp\xE8ces ou virement" }, "</p>\n<p", { a: "2317d2e2" }, ">", { k: "2317d2e2", h: "T\xE9l\xE9chargez le bulletin de don, compl\xE9tez-le et remettez-le \xE0 l'association avec votre don, ou envoyez-le \xE0 notre adresse postale, indiqu\xE9e en bas de page." }, '</p>\n<p><a class="btn alt" href="%%DON%%" download>T\xE9l\xE9charger le bulletin de don (PDF)</a></p>\n<p class="meta"', { a: "c27b2bb4" }, ">", { k: "c27b2bb4", h: "Ce bulletin constitue un justificatif de don, mais ne vaut pas re\xE7u fiscal." }, "</p>\n", { s: "cheque" }, '</div></div></section>\n<section class="sky"><div class="wrap"><p class="eyebrow"', { a: "f275e1a7" }, ">", { k: "f275e1a7", h: "Autres fa\xE7ons d'aider" }, "</p><h2", { a: "53c3824a" }, ">", { k: "53c3824a", h: "Il n'y a pas que l'argent" }, '</h2>\n<div class="grid">\n<article class="card reveal"><div class="ico c1"><svg aria-hidden="true"><use href="#i-ble"/></svg></div><h3', { a: "85057185" }, ">", { k: "85057185", h: "Dons en nature" }, "</h3><p", { a: "67f06fd4" }, ">", { k: "67f06fd4", h: "Mat\xE9riel recycl\xE9, tissus pour nos pochettes, lots pour les tombolas. Contactez-nous avant d'apporter." }, '</p></article>\n<article class="card reveal"><div class="ico c4"><svg aria-hidden="true"><use href="#i-mains"/></svg></div><h3', { a: "6b7e1985" }, ">", { k: "6b7e1985", h: "Devenir b\xE9n\xE9vole" }, "</h3><p", { a: "e3f637ab" }, ">", { k: "e3f637ab", h: "Quelques heures en semaine ou lors d'un \xE9v\xE9nement : chacun choisit le temps qu'il donne." }, `</p><a href="/contact.html#benevole">Je rejoins l'\xE9quipe</a></article>
<article class="card reveal"><div class="ico c2"><svg aria-hidden="true"><use href="#i-note"/></svg></div><h3`, { a: "66bd4ae1" }, ">", { k: "66bd4ae1", h: "Relayer" }, "</h3><p", { a: "351d3826" }, ">", { k: "351d3826", h: "Partagez nos \xE9v\xE9nements, parlez de nous \xE0 votre commerce, votre \xE9cole, votre association." }, '</p></article>\n<article class="card reveal"><div class="ico c3"><svg aria-hidden="true"><use href="#i-coeur"/></svg></div><h3', { a: "8a5144b4" }, ">", { k: "8a5144b4", h: "Adh\xE9rer" }, "</h3><p", { a: "9c1108c0" }, ">", { k: "9c1108c0", h: "10 \u20AC par an, valable un an, pour suivre chaque \xE9v\xE9nement et participer aux ateliers." }, `</p><a href="/contact.html#adhesion">Adh\xE9rer</a></article>
</div></div></section>
</main>
<footer class="ftr"><div class="wrap">
<div class="cols">
<div><img class="logo" src="/assets/logo.png" alt="Les Amis d'HandiMak" width="210" height="111" loading="lazy">
<p>\xAB La diff\xE9rence nous rend plus riches \xBB</p>
<a class="btn sm" data-don href="/faire-un-don.html">\u2665 Faire un don</a></div>
<div><h2>Nous contacter</h2>
`, { s: "coord-pied" }, "\n", { s: "facebook-pied" }, `</div>
<div><h2>Le site</h2><ul><li><a href="/">Accueil</a></li><li><a href="/association.html">L'association</a></li><li><a href="/notre-action.html">Notre action</a></li><li><a href="/evenements.html">\xC9v\xE9nements</a></li><li><a href="/galerie.html">Galerie</a></li><li><a href="/actualites.html">Actualit\xE9s</a></li><li><a href="/partenaires.html">Partenaires</a></li><li><a href="/contact.html">Nous rejoindre</a></li><li><a href="/mentions-legales.html">Mentions l\xE9gales</a></li></ul></div>
</div>
<small>\xA9 `, { s: "annee" }, ` Les Amis d'HandiMak \xB7 Association loi 1901 \xB7 RNA W134010967 \xB7 Rognac (Bouches-du-Rh\xF4ne) \xB7 <a href="/mentions-legales.html">Mentions l\xE9gales et confidentialit\xE9</a><a class="adm-link" href="/admin/" rel="nofollow">\u{1F512} Espace administrateur</a></small>
</div></footer>
<script src="/assets/app.js?v=d1716596" defer></script>
</body></html>
`], galerie: [`<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Galerie | Les Amis d'HandiMak, Rognac</title>
<meta name="description" content="Galerie des Amis d'HandiMak class\xE9e par \xE9v\xE9nement, dans le respect de la protection des enfants et des familles.">
<meta name="theme-color" content="#16243b">
<meta property="og:title" content="Galerie | Les Amis d'HandiMak, Rognac"><meta property="og:description" content="Galerie des Amis d'HandiMak class\xE9e par \xE9v\xE9nement, dans le respect de la protection des enfants et des familles."><meta property="og:type" content="website"><meta property="og:image" content="https://lesamisdhandimak.fr/assets/logo.png"><link rel="canonical" href="https://lesamisdhandimak.fr/galerie.html"><meta property="og:locale" content="fr_FR">
<link rel="icon" type="image/png" href="/assets/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Baloo+2:wght@600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/style.css?v=d1716596">
<script>document.documentElement.className="js"</script>
</head>
<body>
<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
<symbol id="i-coeur" viewBox="0 0 48 48"><path d="M24 41S6 30 6 17a9 9 0 0 1 18-3 9 9 0 0 1 18 3c0 13-18 24-18 24z"/></symbol>
<symbol id="i-ble" viewBox="0 0 48 48"><path d="M24 44V14M24 14c-5-1-7-5-7-9 5 0 7 4 7 9zm0 0c5-1 7-5 7-9-5 0-7 4-7 9zM24 26c-5-1-8-4-8-8 5 0 8 3 8 8zm0 0c5-1 8-4 8-8-5 0-8 3-8 8zM24 38c-5-1-8-4-8-8 5 0 8 3 8 8zm0 0c5-1 8-4 8-8-5 0-8 3-8 8z"/></symbol>
<symbol id="i-atelier" viewBox="0 0 48 48"><path d="M8 40c6 0 8-3 8-6a4 4 0 0 1 8 0c0 5-5 6-16 6zM22 30L40 8l3 3-18 22z"/></symbol>
<symbol id="i-sport" viewBox="0 0 48 48"><circle cx="24" cy="24" r="17"/><path d="M24 7v34M7 24h34M12 12c8 6 8 18 0 24M36 12c-8 6-8 18 0 24"/></symbol>
<symbol id="i-flashmob" viewBox="0 0 48 48"><circle cx="14" cy="12" r="4"/><circle cx="34" cy="12" r="4"/><circle cx="24" cy="20" r="4"/><path d="M6 26l8 6 6-8M42 26l-8 6-6-8M18 44l6-14 6 14"/></symbol>
<symbol id="i-animal" viewBox="0 0 48 48"><ellipse cx="24" cy="32" rx="10" ry="8"/><circle cx="10" cy="22" r="4"/><circle cx="19" cy="12" r="4"/><circle cx="29" cy="12" r="4"/><circle cx="38" cy="22" r="4"/></symbol>
<symbol id="i-femme" viewBox="0 0 48 48"><circle cx="24" cy="20" r="5"/><path d="M24 15c-2-8-10-8-10-2s6 7 10 7zM24 15c2-8 10-8 10-2s-6 7-10 7zM24 25c-2 8-10 8-10 2s6-7 10-7zM24 25c2 8 10 8 10 2s-6-7-10-7zM24 30v14"/></symbol>
<symbol id="i-arbre" viewBox="0 0 48 48"><path d="M24 44V28M24 30c-4-3-6-6-8-8M24 26c4-3 6-6 8-8"/><circle cx="24" cy="15" r="10"/><circle cx="19" cy="13" r="1.5"/><circle cx="28" cy="16" r="1.5"/></symbol>
<symbol id="i-fete" viewBox="0 0 48 48"><ellipse cx="24" cy="18" rx="12" ry="14"/><path d="M24 32l-3 5h6zM24 37c-3 3 3 5 0 8"/></symbol>
<symbol id="i-note" viewBox="0 0 48 48"><path d="M18 36V10l22-4v26"/><circle cx="12" cy="36" r="6"/><circle cx="34" cy="32" r="6"/></symbol>
<symbol id="i-mains" viewBox="0 0 48 48"><path d="M6 26l10-10 8 4 8-4 10 10-16 16z"/><path d="M24 20v10"/></symbol>
<symbol id="i-fusee" viewBox="0 0 48 48"><path d="M24 4c8 6 10 18 6 28H18C14 22 16 10 24 4zM18 32l-6 6 8-1M30 32l6 6-8-1"/><circle cx="24" cy="18" r="3"/></symbol>
<symbol id="i-pin" viewBox="0 0 48 48"><path d="M24 44S10 30 10 20a14 14 0 0 1 28 0c0 10-14 24-14 24z"/><circle cx="24" cy="20" r="5"/></symbol>
<symbol id="i-mail" viewBox="0 0 48 48"><rect x="6" y="10" width="36" height="28" rx="4"/><path d="M6 14l18 14 18-14"/></symbol>
<symbol id="i-tel" viewBox="0 0 48 48"><path d="M12 6l6 10-4 4c3 6 7 10 14 14l4-4 10 6-2 6c-14 2-34-18-30-32z"/></symbol>
<symbol id="i-chaise" viewBox="0 0 48 48"><path d="M14 6v22h20M14 28l-4 14M34 28l4 14M34 28v14M14 16h8"/></symbol>
<symbol id="i-sante" viewBox="0 0 48 48"><rect x="6" y="14" width="36" height="26" rx="5"/><path d="M18 14V9h12v5M24 21v12M18 27h12"/></symbol>
<symbol id="i-cafe" viewBox="0 0 48 48"><path d="M8 18h26v10a10 10 0 0 1-10 10h-6A10 10 0 0 1 8 28zM34 21h4a5 5 0 0 1 0 10h-4M14 6c-2 3 2 4 0 7M22 6c-2 3 2 4 0 7"/></symbol>
</defs></svg>
<a class="skip" href="#contenu">Aller au contenu</a>
<header class="hdr"><div class="wrap">
<a class="brand" href="/" aria-label="Les Amis d'HandiMak, accueil"><img src="/assets/logo.png" alt="Les Amis d'HandiMak" width="88" height="52"></a>
<nav class="nav" id="nav" aria-label="Navigation principale"><ul><li><a href="/">Accueil</a></li><li><a href="/association.html">L'association</a></li><li><a href="/notre-action.html">Notre action</a></li><li><a href="/evenements.html">\xC9v\xE9nements</a></li><li><a href="/galerie.html" aria-current="page">Galerie</a></li><li><a href="/actualites.html">Actualit\xE9s</a></li><li><a href="/partenaires.html">Partenaires</a></li><li><a href="/contact.html">Nous rejoindre</a></li><li class="only-mob"><a href="/faire-un-don.html">Faire un don</a></li><li class="only-mob"><a href="/mentions-legales.html">Mentions l\xE9gales</a></li></ul></nav>
<a class="btn coral sm" data-don href="/faire-un-don.html">\u2665 Faire un don</a>
<button class="burger" aria-expanded="false" aria-controls="nav" aria-label="Menu"><span></span><span></span><span></span></button>
</div></header>
<main id="contenu">
<div class="pagehead"><svg class="dots" viewBox="0 0 200 120" aria-hidden="true"><circle cx="30" cy="30" r="14" fill="#f6b81a"/><circle cx="90" cy="70" r="20" fill="#fff" opacity=".8"/><circle cx="160" cy="30" r="10" fill="#d23a2b"/><circle cx="150" cy="95" r="16" fill="#0b8a63" opacity=".8"/><circle cx="40" cy="95" r="9" fill="#b94a96"/></svg>
<div class="wrap"><p class="crumb"><a href="/">Accueil</a> \u203A Galerie</p><h1`, { a: "42416d48" }, ">", { k: "42416d48", h: "L'action en images" }, '</h1><p class="lead"', { a: "5b8fad36" }, ">", { k: "5b8fad36", h: "Ateliers, rencontres, \xE9v\xE9nements : la vie de l'association en images." }, `</p></div></div>

<section><div class="wrap"><div class="notice reveal"><div class="ico c1"><svg aria-hidden="true"><use href="#i-sante"/></svg></div><div><strong>Photos publi\xE9es avec l'autorisation des parents.</strong> Aucun pr\xE9nom ni information m\xE9dicale d'enfant n'est affich\xE9.</div></div>
<div style="margin-top:28px">`, { s: "galerie" }, '</div></div></section>\n<section style="padding-top:0"><div class="wrap"><div class="strip reveal"><div><h2', { a: "d754062a" }, ">", { k: "d754062a", h: "Chaque geste compte : un don, du temps, un partage." }, "</h2><p", { a: "aca126e0" }, ">", { k: "aca126e0", h: "Ensemble, faisons vivre l'inclusion \xE0 Rognac." }, `</p></div>
<div class="cta" style="margin:0"><a class="btn" data-don href="/faire-un-don.html">\u2665 Faire un don</a><a class="btn alt" href="/contact.html#benevole">Devenir b\xE9n\xE9vole</a></div></div></div></section>
</main>
<footer class="ftr"><div class="wrap">
<div class="cols">
<div><img class="logo" src="/assets/logo.png" alt="Les Amis d'HandiMak" width="210" height="111" loading="lazy">
<p>\xAB La diff\xE9rence nous rend plus riches \xBB</p>
<a class="btn sm" data-don href="/faire-un-don.html">\u2665 Faire un don</a></div>
<div><h2>Nous contacter</h2>
`, { s: "coord-pied" }, "\n", { s: "facebook-pied" }, `</div>
<div><h2>Le site</h2><ul><li><a href="/">Accueil</a></li><li><a href="/association.html">L'association</a></li><li><a href="/notre-action.html">Notre action</a></li><li><a href="/evenements.html">\xC9v\xE9nements</a></li><li><a href="/galerie.html">Galerie</a></li><li><a href="/actualites.html">Actualit\xE9s</a></li><li><a href="/partenaires.html">Partenaires</a></li><li><a href="/contact.html">Nous rejoindre</a></li><li><a href="/mentions-legales.html">Mentions l\xE9gales</a></li></ul></div>
</div>
<small>\xA9 `, { s: "annee" }, ` Les Amis d'HandiMak \xB7 Association loi 1901 \xB7 RNA W134010967 \xB7 Rognac (Bouches-du-Rh\xF4ne) \xB7 <a href="/mentions-legales.html">Mentions l\xE9gales et confidentialit\xE9</a><a class="adm-link" href="/admin/" rel="nofollow">\u{1F512} Espace administrateur</a></small>
</div></footer>
<script src="/assets/app.js?v=d1716596" defer></script>
</body></html>
`], index: [`<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Accueil | Les Amis d'HandiMak, Rognac</title>
<meta name="description" content="Les Amis d'HandiMak, association de Rognac : ateliers inclusifs, rencontres et partage entre enfants en situation de handicap et enfants valides.">
<meta name="theme-color" content="#16243b">
<meta property="og:title" content="Accueil | Les Amis d'HandiMak, Rognac"><meta property="og:description" content="Les Amis d'HandiMak, association de Rognac : ateliers inclusifs, rencontres et partage entre enfants en situation de handicap et enfants valides."><meta property="og:type" content="website"><meta property="og:image" content="https://lesamisdhandimak.fr/assets/logo.png"><link rel="canonical" href="https://lesamisdhandimak.fr/"><meta property="og:locale" content="fr_FR">
<link rel="icon" type="image/png" href="/assets/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Baloo+2:wght@600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/style.css?v=d1716596">
<script>document.documentElement.className="js"</script>
</head>
<body>
<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
<symbol id="i-coeur" viewBox="0 0 48 48"><path d="M24 41S6 30 6 17a9 9 0 0 1 18-3 9 9 0 0 1 18 3c0 13-18 24-18 24z"/></symbol>
<symbol id="i-ble" viewBox="0 0 48 48"><path d="M24 44V14M24 14c-5-1-7-5-7-9 5 0 7 4 7 9zm0 0c5-1 7-5 7-9-5 0-7 4-7 9zM24 26c-5-1-8-4-8-8 5 0 8 3 8 8zm0 0c5-1 8-4 8-8-5 0-8 3-8 8zM24 38c-5-1-8-4-8-8 5 0 8 3 8 8zm0 0c5-1 8-4 8-8-5 0-8 3-8 8z"/></symbol>
<symbol id="i-atelier" viewBox="0 0 48 48"><path d="M8 40c6 0 8-3 8-6a4 4 0 0 1 8 0c0 5-5 6-16 6zM22 30L40 8l3 3-18 22z"/></symbol>
<symbol id="i-sport" viewBox="0 0 48 48"><circle cx="24" cy="24" r="17"/><path d="M24 7v34M7 24h34M12 12c8 6 8 18 0 24M36 12c-8 6-8 18 0 24"/></symbol>
<symbol id="i-flashmob" viewBox="0 0 48 48"><circle cx="14" cy="12" r="4"/><circle cx="34" cy="12" r="4"/><circle cx="24" cy="20" r="4"/><path d="M6 26l8 6 6-8M42 26l-8 6-6-8M18 44l6-14 6 14"/></symbol>
<symbol id="i-animal" viewBox="0 0 48 48"><ellipse cx="24" cy="32" rx="10" ry="8"/><circle cx="10" cy="22" r="4"/><circle cx="19" cy="12" r="4"/><circle cx="29" cy="12" r="4"/><circle cx="38" cy="22" r="4"/></symbol>
<symbol id="i-femme" viewBox="0 0 48 48"><circle cx="24" cy="20" r="5"/><path d="M24 15c-2-8-10-8-10-2s6 7 10 7zM24 15c2-8 10-8 10-2s-6 7-10 7zM24 25c-2 8-10 8-10 2s6-7 10-7zM24 25c2 8 10 8 10 2s-6-7-10-7zM24 30v14"/></symbol>
<symbol id="i-arbre" viewBox="0 0 48 48"><path d="M24 44V28M24 30c-4-3-6-6-8-8M24 26c4-3 6-6 8-8"/><circle cx="24" cy="15" r="10"/><circle cx="19" cy="13" r="1.5"/><circle cx="28" cy="16" r="1.5"/></symbol>
<symbol id="i-fete" viewBox="0 0 48 48"><ellipse cx="24" cy="18" rx="12" ry="14"/><path d="M24 32l-3 5h6zM24 37c-3 3 3 5 0 8"/></symbol>
<symbol id="i-note" viewBox="0 0 48 48"><path d="M18 36V10l22-4v26"/><circle cx="12" cy="36" r="6"/><circle cx="34" cy="32" r="6"/></symbol>
<symbol id="i-mains" viewBox="0 0 48 48"><path d="M6 26l10-10 8 4 8-4 10 10-16 16z"/><path d="M24 20v10"/></symbol>
<symbol id="i-fusee" viewBox="0 0 48 48"><path d="M24 4c8 6 10 18 6 28H18C14 22 16 10 24 4zM18 32l-6 6 8-1M30 32l6 6-8-1"/><circle cx="24" cy="18" r="3"/></symbol>
<symbol id="i-pin" viewBox="0 0 48 48"><path d="M24 44S10 30 10 20a14 14 0 0 1 28 0c0 10-14 24-14 24z"/><circle cx="24" cy="20" r="5"/></symbol>
<symbol id="i-mail" viewBox="0 0 48 48"><rect x="6" y="10" width="36" height="28" rx="4"/><path d="M6 14l18 14 18-14"/></symbol>
<symbol id="i-tel" viewBox="0 0 48 48"><path d="M12 6l6 10-4 4c3 6 7 10 14 14l4-4 10 6-2 6c-14 2-34-18-30-32z"/></symbol>
<symbol id="i-chaise" viewBox="0 0 48 48"><path d="M14 6v22h20M14 28l-4 14M34 28l4 14M34 28v14M14 16h8"/></symbol>
<symbol id="i-sante" viewBox="0 0 48 48"><rect x="6" y="14" width="36" height="26" rx="5"/><path d="M18 14V9h12v5M24 21v12M18 27h12"/></symbol>
<symbol id="i-cafe" viewBox="0 0 48 48"><path d="M8 18h26v10a10 10 0 0 1-10 10h-6A10 10 0 0 1 8 28zM34 21h4a5 5 0 0 1 0 10h-4M14 6c-2 3 2 4 0 7M22 6c-2 3 2 4 0 7"/></symbol>
</defs></svg>
<a class="skip" href="#contenu">Aller au contenu</a>
<header class="hdr"><div class="wrap">
<a class="brand" href="/" aria-label="Les Amis d'HandiMak, accueil"><img src="/assets/logo.png" alt="Les Amis d'HandiMak" width="88" height="52"></a>
<nav class="nav" id="nav" aria-label="Navigation principale"><ul><li><a href="/" aria-current="page">Accueil</a></li><li><a href="/association.html">L'association</a></li><li><a href="/notre-action.html">Notre action</a></li><li><a href="/evenements.html">\xC9v\xE9nements</a></li><li><a href="/galerie.html">Galerie</a></li><li><a href="/actualites.html">Actualit\xE9s</a></li><li><a href="/partenaires.html">Partenaires</a></li><li><a href="/contact.html">Nous rejoindre</a></li><li class="only-mob"><a href="/faire-un-don.html">Faire un don</a></li><li class="only-mob"><a href="/mentions-legales.html">Mentions l\xE9gales</a></li></ul></nav>
<a class="btn coral sm" data-don href="/faire-un-don.html">\u2665 Faire un don</a>
<button class="burger" aria-expanded="false" aria-controls="nav" aria-label="Menu"><span></span><span></span><span></span></button>
</div></header>
<main id="contenu">
<section class="hero" aria-labelledby="h1"><svg class="scene" viewBox="0 0 1440 800" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
<circle cx="1230" cy="150" r="90" fill="#f6b81a"/><circle cx="1230" cy="150" r="125" fill="#f6b81a" opacity=".25"/>
<g class="cloud"><path d="M60 170h190a38 38 0 0 0-8-72 50 50 0 0 0-96-8 42 42 0 0 0-86 80z" fill="#fff" opacity=".95"/></g>
<g class="cloud b"><path d="M560 120h210a36 36 0 0 0-6-66 54 54 0 0 0-104-4 40 40 0 0 0-100 70z" fill="#fff" opacity=".9"/></g>
<path d="M0 640c180-60 360-40 560 10s420 60 880-30V800H0z" fill="#9be3c6"/>
<path d="M0 700c240-50 460-20 700 20s520 20 740-30V800H0z" fill="#0b8a63" opacity=".9"/>
<path d="M0 760c300-30 600-10 900 10s360 0 540-14V800H0z" fill="#fff"/>
<g fill="#b94a96"><circle cx="140" cy="690" r="9"/><circle cx="330" cy="720" r="7"/><circle cx="980" cy="715" r="8"/></g><g fill="#f6b81a"><circle cx="210" cy="705" r="7"/><circle cx="1180" cy="700" r="9"/></g>
<g fill="#d23a2b"><circle cx="620" cy="728" r="8"/><circle cx="1300" cy="722" r="7"/></g>
</svg>
<div class="wrap herogrid"><div>
<p class="eyebrow" style="background:#fff;display:inline-block;padding:.2rem .9rem;border-radius:999px"`, { a: "49e79b8d" }, ">", { k: "49e79b8d", h: "Association rognacaise \xB7 depuis 2023" }, '</p>\n<h1 id="h1"', { a: "2514a73a" }, ">", { k: "2514a73a", h: "Ensemble, vivons <em>l'inclusion</em> !" }, '</h1>\n<p class="lead"', { a: "9e99af22" }, ">", { k: "9e99af22", h: "Ateliers, rencontres et moments de partage entre enfants en situation de handicap et enfants valides, \xE0 Rognac." }, '</p>\n<div class="cta"><a class="btn coral" data-don href="/faire-un-don.html">\u2665 Faire un don</a><a class="btn" href="/contact.html#benevole">Devenir b\xE9n\xE9vole</a></div>\n</div><div class="herofig"><svg class="kids" viewBox="0 0 720 400" role="img" aria-label="Illustration : cinq enfants, dont deux en fauteuil roulant, se tiennent par la main sous un arc-en-ciel et des ballons"><g fill="none" stroke-width="20" stroke-linecap="round" opacity=".9"><path d="M40 380a320 320 0 0 1 640 0" stroke="#d23a2b"/><path d="M62 380a298 298 0 0 1 596 0" stroke="#f6b81a"/><path d="M84 380a276 276 0 0 1 552 0" stroke="#0b8a63"/><path d="M106 380a254 254 0 0 1 508 0" stroke="#1d5aa6"/></g><ellipse cx="150" cy="70" rx="26" ry="32" fill="#d23a2b" stroke="#16243b" stroke-width="5"/><path d="M150 102L150 268" stroke="#16243b" stroke-width="2.5" fill="none" opacity=".6"/><ellipse cx="280" cy="40" rx="26" ry="32" fill="#f6b81a" stroke="#16243b" stroke-width="5"/><path d="M280 72L280 268" stroke="#16243b" stroke-width="2.5" fill="none" opacity=".6"/><ellipse cx="420" cy="62" rx="26" ry="32" fill="#b94a96" stroke="#16243b" stroke-width="5"/><path d="M420 94L420 268" stroke="#16243b" stroke-width="2.5" fill="none" opacity=".6"/><ellipse cx="553" cy="38" rx="26" ry="32" fill="#1d5aa6" stroke="#16243b" stroke-width="5"/><path d="M553 70L553 268" stroke="#16243b" stroke-width="2.5" fill="none" opacity=".6"/><path d="M20 384h680" stroke="#16243b" stroke-width="0"/><path d="M112 268L188 268" stroke="#16243b" stroke-width="20" stroke-linecap="round"/><path d="M112 268L188 268" stroke="#c98b5e" stroke-width="11" stroke-linecap="round"/><path d="M232 268L323 268" stroke="#16243b" stroke-width="20" stroke-linecap="round"/><path d="M232 268L323 268" stroke="#f3c9a1" stroke-width="11" stroke-linecap="round"/><path d="M367 268L468 268" stroke="#16243b" stroke-width="20" stroke-linecap="round"/><path d="M367 268L468 268" stroke="#7a4a2b" stroke-width="11" stroke-linecap="round"/><path d="M512 268L593 268" stroke="#16243b" stroke-width="20" stroke-linecap="round"/><path d="M512 268L593 268" stroke="#f0b98d" stroke-width="11" stroke-linecap="round"/><g transform="translate(90 0)"><rect x="-17" y="300" width="14" height="74" rx="7" fill="#1d5aa6" stroke="#16243b" stroke-width="5"/><rect x="3" y="300" width="14" height="74" rx="7" fill="#1d5aa6" stroke="#16243b" stroke-width="5"/><rect x="-20" y="360" width="20" height="14" rx="7" fill="#16243b"/><rect x="2" y="360" width="20" height="14" rx="7" fill="#16243b"/><rect x="-24" y="244" width="48" height="66" rx="20" fill="#d23a2b" stroke="#16243b" stroke-width="5"/><circle cx="0" cy="214" r="28" fill="#c98b5e" stroke="#16243b" stroke-width="5"/><path d="M-29 210a29 29 0 0 1 58 0c-8-10-20-14-29-14s-21 4-29 14z" fill="#2a1b12" stroke="#16243b" stroke-width="5" stroke-linejoin="round"/><circle cx="-9" cy="212" r="3" fill="#16243b"/><circle cx="9" cy="212" r="3" fill="#16243b"/><path d="M-8 224q8 7 16 0" fill="none" stroke="#16243b" stroke-width="3" stroke-linecap="round"/></g><g transform="translate(210 0)"><rect x="-17" y="300" width="14" height="74" rx="7" fill="#b94a96" stroke="#16243b" stroke-width="5"/><rect x="3" y="300" width="14" height="74" rx="7" fill="#b94a96" stroke="#16243b" stroke-width="5"/><rect x="-20" y="360" width="20" height="14" rx="7" fill="#16243b"/><rect x="2" y="360" width="20" height="14" rx="7" fill="#16243b"/><rect x="-24" y="244" width="48" height="66" rx="20" fill="#f6b81a" stroke="#16243b" stroke-width="5"/><circle cx="0" cy="214" r="28" fill="#f3c9a1" stroke="#16243b" stroke-width="5"/><path d="M-29 212a29 29 0 0 1 58 0c-8-10-20-14-29-14s-21 4-29 14z" fill="#8a4b1f" stroke="#16243b" stroke-width="5" stroke-linejoin="round"/><circle cx="-34" cy="220" r="10" fill="#8a4b1f" stroke="#16243b" stroke-width="4"/><circle cx="34" cy="220" r="10" fill="#8a4b1f" stroke="#16243b" stroke-width="4"/><circle cx="-9" cy="212" r="3" fill="#16243b"/><circle cx="9" cy="212" r="3" fill="#16243b"/><path d="M-8 224q8 7 16 0" fill="none" stroke="#16243b" stroke-width="3" stroke-linecap="round"/></g><g transform="translate(345 0)"><path d="M-30 236V312H46" fill="none" stroke="#16243b" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><rect x="-20" y="246" width="40" height="62" rx="16" fill="#1d5aa6" stroke="#16243b" stroke-width="5"/><rect x="-14" y="296" width="62" height="22" rx="10" fill="#0b8a63" stroke="#16243b" stroke-width="5"/><rect x="38" y="304" width="20" height="62" rx="9" fill="#0b8a63" stroke="#16243b" stroke-width="5"/><rect x="32" y="360" width="36" height="14" rx="7" fill="#16243b"/><circle cx="-6" cy="332" r="46" fill="#fff" fill-opacity=".55" stroke="#16243b" stroke-width="7"/><circle cx="-6" cy="332" r="38" fill="none" stroke="#16243b" stroke-width="3" opacity=".5"/><circle cx="-6" cy="332" r="6" fill="#16243b"/><circle cx="62" cy="372" r="11" fill="#16243b"/><circle cx="0" cy="214" r="28" fill="#7a4a2b" stroke="#16243b" stroke-width="5"/><circle cx="-22" cy="202" r="11" fill="#16243b" stroke="#16243b" stroke-width="4"/><circle cx="-8" cy="188" r="11" fill="#16243b" stroke="#16243b" stroke-width="4"/><circle cx="8" cy="188" r="11" fill="#16243b" stroke="#16243b" stroke-width="4"/><circle cx="22" cy="202" r="11" fill="#16243b" stroke="#16243b" stroke-width="4"/><circle cx="-26" cy="216" r="11" fill="#16243b" stroke="#16243b" stroke-width="4"/><circle cx="26" cy="216" r="11" fill="#16243b" stroke="#16243b" stroke-width="4"/><circle cx="-9" cy="212" r="3" fill="#16243b"/><circle cx="9" cy="212" r="3" fill="#16243b"/><path d="M-8 224q8 7 16 0" fill="none" stroke="#16243b" stroke-width="3" stroke-linecap="round"/></g><g transform="translate(490 0)"><rect x="-17" y="300" width="14" height="74" rx="7" fill="#1d5aa6" stroke="#16243b" stroke-width="5"/><rect x="3" y="300" width="14" height="74" rx="7" fill="#1d5aa6" stroke="#16243b" stroke-width="5"/><rect x="-20" y="360" width="20" height="14" rx="7" fill="#16243b"/><rect x="2" y="360" width="20" height="14" rx="7" fill="#16243b"/><rect x="-24" y="244" width="48" height="66" rx="20" fill="#0b8a63" stroke="#16243b" stroke-width="5"/><circle cx="0" cy="214" r="28" fill="#f0b98d" stroke="#16243b" stroke-width="5"/><path d="M-29 212a29 29 0 0 1 58 0c-8-10-20-14-29-14s-21 4-29 14z" fill="#e0a526" stroke="#16243b" stroke-width="5" stroke-linejoin="round"/><path d="M26 202q22 6 12 34q-12-10-14-24z" fill="#e0a526" stroke="#16243b" stroke-width="4" stroke-linejoin="round"/><circle cx="-9" cy="212" r="3" fill="#16243b"/><circle cx="9" cy="212" r="3" fill="#16243b"/><path d="M-8 224q8 7 16 0" fill="none" stroke="#16243b" stroke-width="3" stroke-linecap="round"/></g><g transform="translate(615 0)"><path d="M-30 236V312H46" fill="none" stroke="#16243b" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><rect x="-20" y="246" width="40" height="62" rx="16" fill="#b94a96" stroke="#16243b" stroke-width="5"/><rect x="-14" y="296" width="62" height="22" rx="10" fill="#16243b" stroke="#16243b" stroke-width="5"/><rect x="38" y="304" width="20" height="62" rx="9" fill="#16243b" stroke="#16243b" stroke-width="5"/><rect x="32" y="360" width="36" height="14" rx="7" fill="#16243b"/><circle cx="-6" cy="332" r="46" fill="#fff" fill-opacity=".55" stroke="#16243b" stroke-width="7"/><circle cx="-6" cy="332" r="38" fill="none" stroke="#16243b" stroke-width="3" opacity=".5"/><circle cx="-6" cy="332" r="6" fill="#16243b"/><circle cx="62" cy="372" r="11" fill="#16243b"/><circle cx="0" cy="214" r="28" fill="#e2a77a" stroke="#16243b" stroke-width="5"/><path d="M-29 212a29 29 0 0 1 58 0c-8-10-20-14-29-14s-21 4-29 14z" fill="#5a3320" stroke="#16243b" stroke-width="5" stroke-linejoin="round"/><circle cx="0" cy="178" r="12" fill="#5a3320" stroke="#16243b" stroke-width="4"/><circle cx="-9" cy="212" r="3" fill="#16243b"/><circle cx="9" cy="212" r="3" fill="#16243b"/><path d="M-8 224q8 7 16 0" fill="none" stroke="#16243b" stroke-width="3" stroke-linecap="round"/></g></svg></div></div></section>\n\n', { s: "prochain" }, '\n\n<section class="sky"><div class="wrap">\n<p class="eyebrow"', { a: "80c6d4fc" }, ">", { k: "80c6d4fc", h: "Ce que nous faisons" }, "</p><h2", { a: "4c364c10" }, ">", { k: "4c364c10", h: "Vivre l'inclusion, tout au long de l'ann\xE9e" }, '</h2>\n<div class="grid">\n<article class="card reveal"><div class="ico c1"><svg aria-hidden="true"><use href="#i-atelier"/></svg></div><h3', { a: "4c483549" }, ">", { k: "4c483549", h: "Ateliers en inclusion" }, "</h3><p", { a: "614a82f0" }, ">", { k: "614a82f0", h: "Un samedi apr\xE8s-midi par mois, des ateliers cr\xE9atifs pour tous les enfants, leur fratrie et leurs parents." }, '</p><a href="/evenements.html">Voir les ateliers</a></article>\n<article class="card reveal"><div class="ico c3"><svg aria-hidden="true"><use href="#i-cafe"/></svg></div><h3', { a: "1ad95998" }, ">", { k: "1ad95998", h: "Un espace pour les parents" }, "</h3><p", { a: "a370b192" }, ">", { k: "a370b192", h: "\xC9coute, \xE9changes, caf\xE9 offert, aide aux dossiers MDPH : un lieu bienveillant, sans jugement." }, `</p><a href="/association.html">L'association</a></article>
<article class="card reveal"><div class="ico c4"><svg aria-hidden="true"><use href="#i-ble"/></svg></div><h3`, { a: "8839c34c" }, ">", { k: "8839c34c", h: "Bl\xE9 de la Sainte-Barbe" }, "</h3><p", { a: "9e4b963d" }, ">", { k: "9e4b963d", h: "Des sachets confectionn\xE9s par nos b\xE9n\xE9voles et vendus dans les commerces de Rognac." }, '</p><a href="/evenements.html">En savoir plus</a></article>\n<article class="card reveal"><div class="ico c2"><svg aria-hidden="true"><use href="#i-chaise"/></svg></div><h3', { a: "ffab9510" }, ">", { k: "ffab9510", h: "Financer des \xE9quipements" }, "</h3><p", { a: "1d1a6232" }, ">", { k: "1d1a6232", h: "Si\xE8ge de bain, assise adapt\xE9e, attelles, stages d'ergoth\xE9rapie : du mat\xE9riel peu ou pas pris en charge." }, '</p><a href="/notre-action.html">D\xE9couvrir notre action</a></article>\n</div></div></section>\n\n<section><div class="wrap"><p class="eyebrow"', { a: "b62796d5" }, ">", { k: "b62796d5", h: "En chiffres" }, "</p><h2", { a: "a64d20ac" }, ">", { k: "a64d20ac", h: "Une communaut\xE9 qui grandit" }, '</h2><div class="stats">', { s: "chiffres" }, '</div></div></section>\n\n<section class="tint"><div class="wrap"><p class="eyebrow"', { a: "a47551a1" }, ">", { k: "a47551a1", h: "\xC0 venir" }, "</p><h2", { a: "8ca8e386" }, ">", { k: "8ca8e386", h: "Les prochains projets" }, '</h2><div class="grid">', { s: "ev-accueil" }, '</div>\n<p style="margin-top:1.5rem"><a class="btn alt" href="/evenements.html">Voir tous les \xE9v\xE9nements</a></p></div></section>\n\n<section><div class="wrap"><p class="eyebrow"', { a: "141e7d92" }, ">", { k: "141e7d92", h: "Actualit\xE9s" }, "</p><h2", { a: "8ffdd603" }, ">", { k: "8ffdd603", h: "Les derni\xE8res nouvelles" }, '</h2><div class="grid">', { s: "actus-3" }, '</div>\n<p style="margin-top:1.5rem"><a class="btn alt" href="/actualites.html">Toutes les actualit\xE9s</a></p></div></section>\n\n<section class="sky"><div class="wrap"><p class="eyebrow"', { a: "6f140351" }, ">", { k: "6f140351", h: "Ils nous soutiennent" }, "</p><h2", { a: "6ff41046" }, ">", { k: "6ff41046", h: "Partenaires et relais" }, '</h2><div class="card reveal" style="background:var(--cream)"><div class="ico c4"><svg aria-hidden="true"><use href="#i-flashmob"/></svg></div><p class="eyebrow"', { a: "4733af36" }, ">", { k: "4733af36", h: "Partenaire \xE0 l'honneur" }, "</p><h3", { a: "25d4cec4" }, ">", { k: "25d4cec4", h: "AEPH \u2013 Association Ensemble pour le Handicap" }, "</h3>\n<p", { a: "75d0b88d" }, ">", { k: "75d0b88d", h: "Association rognacaise engag\xE9e aupr\xE8s des <strong>adultes en situation de handicap</strong>, deuxi\xE8me association de Rognac consacr\xE9e \xE0 ce public. Nos deux associations se retrouvent et collaborent <strong>fr\xE9quemment</strong> : une m\xEAme envie de faire reculer les id\xE9es re\xE7ues et de faire vivre l'inclusion, de l'enfance \xE0 l'\xE2ge adulte." }, '</p></div><div class="grid" style="margin-top:22px">', { s: "part-3" }, '</div>\n<p style="margin-top:1.5rem"><a class="btn alt" href="/partenaires.html">Tous nos partenaires</a></p></div></section>\n<section style="padding-top:0"><div class="wrap"><div class="strip reveal"><div><h2', { a: "b372d9a5" }, ">", { k: "b372d9a5", h: "Chaque geste compte : un don, du temps, un partage." }, "</h2><p", { a: "b047008f" }, ">", { k: "b047008f", h: "Ensemble, faisons vivre l'inclusion \xE0 Rognac." }, `</p></div>
<div class="cta" style="margin:0"><a class="btn" data-don href="/faire-un-don.html">\u2665 Faire un don</a><a class="btn alt" href="/contact.html#benevole">Devenir b\xE9n\xE9vole</a></div></div></div></section>

</main>
<footer class="ftr"><div class="wrap">
<div class="cols">
<div><img class="logo" src="/assets/logo.png" alt="Les Amis d'HandiMak" width="210" height="111" loading="lazy">
<p>\xAB La diff\xE9rence nous rend plus riches \xBB</p>
<a class="btn sm" data-don href="/faire-un-don.html">\u2665 Faire un don</a></div>
<div><h2>Nous contacter</h2>
`, { s: "coord-pied" }, "\n", { s: "facebook-pied" }, `</div>
<div><h2>Le site</h2><ul><li><a href="/">Accueil</a></li><li><a href="/association.html">L'association</a></li><li><a href="/notre-action.html">Notre action</a></li><li><a href="/evenements.html">\xC9v\xE9nements</a></li><li><a href="/galerie.html">Galerie</a></li><li><a href="/actualites.html">Actualit\xE9s</a></li><li><a href="/partenaires.html">Partenaires</a></li><li><a href="/contact.html">Nous rejoindre</a></li><li><a href="/mentions-legales.html">Mentions l\xE9gales</a></li></ul></div>
</div>
<small>\xA9 `, { s: "annee" }, ` Les Amis d'HandiMak \xB7 Association loi 1901 \xB7 RNA W134010967 \xB7 Rognac (Bouches-du-Rh\xF4ne) \xB7 <a href="/mentions-legales.html">Mentions l\xE9gales et confidentialit\xE9</a><a class="adm-link" href="/admin/" rel="nofollow">\u{1F512} Espace administrateur</a></small>
</div></footer>
<script src="/assets/app.js?v=d1716596" defer></script>
</body></html>
`], "mentions-legales": [`<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Mentions l\xE9gales | Les Amis d'HandiMak, Rognac</title>
<meta name="description" content="Mentions l\xE9gales, informations r\xE9glementaires (RNA W134010967) et politique de confidentialit\xE9 des Amis d'HandiMak, Rognac.">
<meta name="theme-color" content="#16243b">
<meta property="og:title" content="Mentions l\xE9gales | Les Amis d'HandiMak, Rognac"><meta property="og:description" content="Mentions l\xE9gales, informations r\xE9glementaires (RNA W134010967) et politique de confidentialit\xE9 des Amis d'HandiMak, Rognac."><meta property="og:type" content="website"><meta property="og:image" content="https://lesamisdhandimak.fr/assets/logo.png"><link rel="canonical" href="https://lesamisdhandimak.fr/mentions-legales.html"><meta property="og:locale" content="fr_FR">
<link rel="icon" type="image/png" href="/assets/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Baloo+2:wght@600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/style.css?v=d1716596">
<script>document.documentElement.className="js"</script>
</head>
<body>
<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
<symbol id="i-coeur" viewBox="0 0 48 48"><path d="M24 41S6 30 6 17a9 9 0 0 1 18-3 9 9 0 0 1 18 3c0 13-18 24-18 24z"/></symbol>
<symbol id="i-ble" viewBox="0 0 48 48"><path d="M24 44V14M24 14c-5-1-7-5-7-9 5 0 7 4 7 9zm0 0c5-1 7-5 7-9-5 0-7 4-7 9zM24 26c-5-1-8-4-8-8 5 0 8 3 8 8zm0 0c5-1 8-4 8-8-5 0-8 3-8 8zM24 38c-5-1-8-4-8-8 5 0 8 3 8 8zm0 0c5-1 8-4 8-8-5 0-8 3-8 8z"/></symbol>
<symbol id="i-atelier" viewBox="0 0 48 48"><path d="M8 40c6 0 8-3 8-6a4 4 0 0 1 8 0c0 5-5 6-16 6zM22 30L40 8l3 3-18 22z"/></symbol>
<symbol id="i-sport" viewBox="0 0 48 48"><circle cx="24" cy="24" r="17"/><path d="M24 7v34M7 24h34M12 12c8 6 8 18 0 24M36 12c-8 6-8 18 0 24"/></symbol>
<symbol id="i-flashmob" viewBox="0 0 48 48"><circle cx="14" cy="12" r="4"/><circle cx="34" cy="12" r="4"/><circle cx="24" cy="20" r="4"/><path d="M6 26l8 6 6-8M42 26l-8 6-6-8M18 44l6-14 6 14"/></symbol>
<symbol id="i-animal" viewBox="0 0 48 48"><ellipse cx="24" cy="32" rx="10" ry="8"/><circle cx="10" cy="22" r="4"/><circle cx="19" cy="12" r="4"/><circle cx="29" cy="12" r="4"/><circle cx="38" cy="22" r="4"/></symbol>
<symbol id="i-femme" viewBox="0 0 48 48"><circle cx="24" cy="20" r="5"/><path d="M24 15c-2-8-10-8-10-2s6 7 10 7zM24 15c2-8 10-8 10-2s-6 7-10 7zM24 25c-2 8-10 8-10 2s6-7 10-7zM24 25c2 8 10 8 10 2s-6-7-10-7zM24 30v14"/></symbol>
<symbol id="i-arbre" viewBox="0 0 48 48"><path d="M24 44V28M24 30c-4-3-6-6-8-8M24 26c4-3 6-6 8-8"/><circle cx="24" cy="15" r="10"/><circle cx="19" cy="13" r="1.5"/><circle cx="28" cy="16" r="1.5"/></symbol>
<symbol id="i-fete" viewBox="0 0 48 48"><ellipse cx="24" cy="18" rx="12" ry="14"/><path d="M24 32l-3 5h6zM24 37c-3 3 3 5 0 8"/></symbol>
<symbol id="i-note" viewBox="0 0 48 48"><path d="M18 36V10l22-4v26"/><circle cx="12" cy="36" r="6"/><circle cx="34" cy="32" r="6"/></symbol>
<symbol id="i-mains" viewBox="0 0 48 48"><path d="M6 26l10-10 8 4 8-4 10 10-16 16z"/><path d="M24 20v10"/></symbol>
<symbol id="i-fusee" viewBox="0 0 48 48"><path d="M24 4c8 6 10 18 6 28H18C14 22 16 10 24 4zM18 32l-6 6 8-1M30 32l6 6-8-1"/><circle cx="24" cy="18" r="3"/></symbol>
<symbol id="i-pin" viewBox="0 0 48 48"><path d="M24 44S10 30 10 20a14 14 0 0 1 28 0c0 10-14 24-14 24z"/><circle cx="24" cy="20" r="5"/></symbol>
<symbol id="i-mail" viewBox="0 0 48 48"><rect x="6" y="10" width="36" height="28" rx="4"/><path d="M6 14l18 14 18-14"/></symbol>
<symbol id="i-tel" viewBox="0 0 48 48"><path d="M12 6l6 10-4 4c3 6 7 10 14 14l4-4 10 6-2 6c-14 2-34-18-30-32z"/></symbol>
<symbol id="i-chaise" viewBox="0 0 48 48"><path d="M14 6v22h20M14 28l-4 14M34 28l4 14M34 28v14M14 16h8"/></symbol>
<symbol id="i-sante" viewBox="0 0 48 48"><rect x="6" y="14" width="36" height="26" rx="5"/><path d="M18 14V9h12v5M24 21v12M18 27h12"/></symbol>
<symbol id="i-cafe" viewBox="0 0 48 48"><path d="M8 18h26v10a10 10 0 0 1-10 10h-6A10 10 0 0 1 8 28zM34 21h4a5 5 0 0 1 0 10h-4M14 6c-2 3 2 4 0 7M22 6c-2 3 2 4 0 7"/></symbol>
</defs></svg>
<a class="skip" href="#contenu">Aller au contenu</a>
<header class="hdr"><div class="wrap">
<a class="brand" href="/" aria-label="Les Amis d'HandiMak, accueil"><img src="/assets/logo.png" alt="Les Amis d'HandiMak" width="88" height="52"></a>
<nav class="nav" id="nav" aria-label="Navigation principale"><ul><li><a href="/">Accueil</a></li><li><a href="/association.html">L'association</a></li><li><a href="/notre-action.html">Notre action</a></li><li><a href="/evenements.html">\xC9v\xE9nements</a></li><li><a href="/galerie.html">Galerie</a></li><li><a href="/actualites.html">Actualit\xE9s</a></li><li><a href="/partenaires.html">Partenaires</a></li><li><a href="/contact.html">Nous rejoindre</a></li><li class="only-mob"><a href="/faire-un-don.html">Faire un don</a></li><li class="only-mob"><a href="/mentions-legales.html" aria-current="page">Mentions l\xE9gales</a></li></ul></nav>
<a class="btn coral sm" data-don href="/faire-un-don.html">\u2665 Faire un don</a>
<button class="burger" aria-expanded="false" aria-controls="nav" aria-label="Menu"><span></span><span></span><span></span></button>
</div></header>
<main id="contenu">
<div class="pagehead"><svg class="dots" viewBox="0 0 200 120" aria-hidden="true"><circle cx="30" cy="30" r="14" fill="#f6b81a"/><circle cx="90" cy="70" r="20" fill="#fff" opacity=".8"/><circle cx="160" cy="30" r="10" fill="#d23a2b"/><circle cx="150" cy="95" r="16" fill="#0b8a63" opacity=".8"/><circle cx="40" cy="95" r="9" fill="#b94a96"/></svg>
<div class="wrap"><p class="crumb"><a href="/">Accueil</a> \u203A Mentions l\xE9gales</p><h1`, { a: "828874ff" }, ">", { k: "828874ff", h: "Mentions l\xE9gales et confidentialit\xE9" }, '</h1><p class="lead"', { a: "3ad4c980" }, ">", { k: "3ad4c980", h: "Informations r\xE9glementaires de l'association." }, '</p></div></div>\n\n<section><div class="wrap" style="max-width:860px">\n<h2', { a: "a489cf72" }, ">", { k: "a489cf72", h: "\xC9diteur du site" }, '</h2>\n<ul class="list"><li', { a: "4e756920" }, ">", { k: "4e756920", h: "<strong>D\xE9nomination :</strong> Les Amis d'HandiMak" }, "</li><li", { a: "865d6aa9" }, ">", { k: "865d6aa9", h: "<strong>Forme :</strong> association loi 1901, cr\xE9\xE9e le 5 janvier 2023" }, "</li><li", { a: "f4b5aede" }, ">", { k: "f4b5aede", h: "<strong>Num\xE9ro RNA :</strong> W134010967" }, "</li>\n", { s: "coord-mentions" }, "\n<li", { a: "c0126f8f" }, ">", { k: "c0126f8f", h: "<strong>Directrice de la publication :</strong> Laurie Marafico, pr\xE9sidente" }, '</li></ul>\n<h2 style="margin-top:2rem"', { a: "dc2c9eab" }, ">", { k: "dc2c9eab", h: "H\xE9bergement" }, "</h2><p", { a: "f31f6e8b" }, ">", { k: "f31f6e8b", h: "Site h\xE9berg\xE9 par Netlify, Inc., 512 2nd Street, Suite 200, San Francisco, CA 94107, \xC9tats-Unis." }, "</p>\n<h2", { a: "9fcfde72" }, ">", { k: "9fcfde72", h: "Conception" }, "</h2><p", { a: "8cb52595" }, ">", { k: "8cb52595", h: 'Site r\xE9alis\xE9 par <a href="https://www.assovisible.fr" target="_blank" rel="noopener">AssoVisible</a>, Kevin Carr\xE9 Knafo.' }, "</p>\n<h2", { a: "582a7514" }, ">", { k: "582a7514", h: "Propri\xE9t\xE9 intellectuelle" }, "</h2><p", { a: "13e209fc" }, ">", { k: "13e209fc", h: "Le logo et les contenus appartiennent \xE0 l'association. Toute reproduction n\xE9cessite son accord." }, "</p>\n<h2", { a: "0e8f0e71" }, ">", { k: "0e8f0e71", h: "Protection des enfants et des familles" }, "</h2><p", { a: "aa1e6200" }, ">", { k: "aa1e6200", h: "Ce site ne publie aucun nom ni aucune information m\xE9dicale concernant un enfant. Les photos ne sont publi\xE9es qu'avec l'autorisation des parents." }, '</p>\n<h2 id="confidentialite" style="margin-top:2rem"', { a: "a4d47088" }, ">", { k: "a4d47088", h: "Politique de confidentialit\xE9" }, '</h2>\n<ul class="list"><li', { a: "2786b8d0" }, ">", { k: "2786b8d0", h: "<strong>Responsable du traitement :</strong> Les Amis d'HandiMak." }, "</li>\n<li", { a: "51434c8e" }, ">", { k: "51434c8e", h: "<strong>Donn\xE9es collect\xE9es :</strong> nom, adresse e-mail, sujet et message saisis dans le formulaire de contact, conserv\xE9s chez notre h\xE9bergeur Netlify et lus par le bureau de l'association." }, "</li>\n<li", { a: "67311349" }, ">", { k: "67311349", h: "<strong>Finalit\xE9 :</strong> r\xE9pondre \xE0 votre demande. Les donn\xE9es ne sont ni vendues ni utilis\xE9es \xE0 d'autres fins." }, "</li>\n<li", { a: "7b1682dd" }, ">", { k: "7b1682dd", h: "<strong>Dur\xE9e de conservation :</strong> 12 mois au maximum apr\xE8s le dernier \xE9change." }, "</li>\n<li><strong>Vos droits :</strong> acc\xE8s, rectification, effacement : \xE9crivez \xE0 ", { s: "email" }, ".</li>\n<li", { a: "e94c7c7f" }, ">", { k: "e94c7c7f", h: "<strong>Cookies :</strong> ce site n'utilise aucun traceur publicitaire. Les visites sont compt\xE9es de fa\xE7on anonyme, sans cookie et sans conserver d'adresse IP. Il charge des polices Google Fonts et, sur la page Contact, un plan OpenStreetMap, qui peuvent recevoir votre adresse IP." }, "</li>\n<li", { a: "b3e9d602" }, ">", { k: "b3e9d602", h: "<strong>Dons :</strong> trait\xE9s sur la plateforme externe indiqu\xE9e sur la page \xAB Faire un don \xBB, qui a sa propre politique." }, `</li></ul>
</div></section>
</main>
<footer class="ftr"><div class="wrap">
<div class="cols">
<div><img class="logo" src="/assets/logo.png" alt="Les Amis d'HandiMak" width="210" height="111" loading="lazy">
<p>\xAB La diff\xE9rence nous rend plus riches \xBB</p>
<a class="btn sm" data-don href="/faire-un-don.html">\u2665 Faire un don</a></div>
<div><h2>Nous contacter</h2>
`, { s: "coord-pied" }, "\n", { s: "facebook-pied" }, `</div>
<div><h2>Le site</h2><ul><li><a href="/">Accueil</a></li><li><a href="/association.html">L'association</a></li><li><a href="/notre-action.html">Notre action</a></li><li><a href="/evenements.html">\xC9v\xE9nements</a></li><li><a href="/galerie.html">Galerie</a></li><li><a href="/actualites.html">Actualit\xE9s</a></li><li><a href="/partenaires.html">Partenaires</a></li><li><a href="/contact.html">Nous rejoindre</a></li><li><a href="/mentions-legales.html">Mentions l\xE9gales</a></li></ul></div>
</div>
<small>\xA9 `, { s: "annee" }, ` Les Amis d'HandiMak \xB7 Association loi 1901 \xB7 RNA W134010967 \xB7 Rognac (Bouches-du-Rh\xF4ne) \xB7 <a href="/mentions-legales.html">Mentions l\xE9gales et confidentialit\xE9</a><a class="adm-link" href="/admin/" rel="nofollow">\u{1F512} Espace administrateur</a></small>
</div></footer>
<script src="/assets/app.js?v=d1716596" defer></script>
</body></html>
`], merci: [`<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Message envoy\xE9 | Les Amis d'HandiMak, Rognac</title>
<meta name="description" content="Votre message a \xE9t\xE9 envoy\xE9 aux Amis d'HandiMak.">
<meta name="theme-color" content="#16243b">
<meta property="og:title" content="Message envoy\xE9 | Les Amis d'HandiMak, Rognac"><meta property="og:description" content="Votre message a \xE9t\xE9 envoy\xE9 aux Amis d'HandiMak."><meta property="og:type" content="website"><meta property="og:image" content="https://lesamisdhandimak.fr/assets/logo.png"><link rel="canonical" href="https://lesamisdhandimak.fr/merci.html"><meta property="og:locale" content="fr_FR">
<link rel="icon" type="image/png" href="/assets/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Baloo+2:wght@600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/style.css?v=d1716596">
<script>document.documentElement.className="js"</script>
</head>
<body>
<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
<symbol id="i-coeur" viewBox="0 0 48 48"><path d="M24 41S6 30 6 17a9 9 0 0 1 18-3 9 9 0 0 1 18 3c0 13-18 24-18 24z"/></symbol>
<symbol id="i-ble" viewBox="0 0 48 48"><path d="M24 44V14M24 14c-5-1-7-5-7-9 5 0 7 4 7 9zm0 0c5-1 7-5 7-9-5 0-7 4-7 9zM24 26c-5-1-8-4-8-8 5 0 8 3 8 8zm0 0c5-1 8-4 8-8-5 0-8 3-8 8zM24 38c-5-1-8-4-8-8 5 0 8 3 8 8zm0 0c5-1 8-4 8-8-5 0-8 3-8 8z"/></symbol>
<symbol id="i-atelier" viewBox="0 0 48 48"><path d="M8 40c6 0 8-3 8-6a4 4 0 0 1 8 0c0 5-5 6-16 6zM22 30L40 8l3 3-18 22z"/></symbol>
<symbol id="i-sport" viewBox="0 0 48 48"><circle cx="24" cy="24" r="17"/><path d="M24 7v34M7 24h34M12 12c8 6 8 18 0 24M36 12c-8 6-8 18 0 24"/></symbol>
<symbol id="i-flashmob" viewBox="0 0 48 48"><circle cx="14" cy="12" r="4"/><circle cx="34" cy="12" r="4"/><circle cx="24" cy="20" r="4"/><path d="M6 26l8 6 6-8M42 26l-8 6-6-8M18 44l6-14 6 14"/></symbol>
<symbol id="i-animal" viewBox="0 0 48 48"><ellipse cx="24" cy="32" rx="10" ry="8"/><circle cx="10" cy="22" r="4"/><circle cx="19" cy="12" r="4"/><circle cx="29" cy="12" r="4"/><circle cx="38" cy="22" r="4"/></symbol>
<symbol id="i-femme" viewBox="0 0 48 48"><circle cx="24" cy="20" r="5"/><path d="M24 15c-2-8-10-8-10-2s6 7 10 7zM24 15c2-8 10-8 10-2s-6 7-10 7zM24 25c-2 8-10 8-10 2s6-7 10-7zM24 25c2 8 10 8 10 2s-6-7-10-7zM24 30v14"/></symbol>
<symbol id="i-arbre" viewBox="0 0 48 48"><path d="M24 44V28M24 30c-4-3-6-6-8-8M24 26c4-3 6-6 8-8"/><circle cx="24" cy="15" r="10"/><circle cx="19" cy="13" r="1.5"/><circle cx="28" cy="16" r="1.5"/></symbol>
<symbol id="i-fete" viewBox="0 0 48 48"><ellipse cx="24" cy="18" rx="12" ry="14"/><path d="M24 32l-3 5h6zM24 37c-3 3 3 5 0 8"/></symbol>
<symbol id="i-note" viewBox="0 0 48 48"><path d="M18 36V10l22-4v26"/><circle cx="12" cy="36" r="6"/><circle cx="34" cy="32" r="6"/></symbol>
<symbol id="i-mains" viewBox="0 0 48 48"><path d="M6 26l10-10 8 4 8-4 10 10-16 16z"/><path d="M24 20v10"/></symbol>
<symbol id="i-fusee" viewBox="0 0 48 48"><path d="M24 4c8 6 10 18 6 28H18C14 22 16 10 24 4zM18 32l-6 6 8-1M30 32l6 6-8-1"/><circle cx="24" cy="18" r="3"/></symbol>
<symbol id="i-pin" viewBox="0 0 48 48"><path d="M24 44S10 30 10 20a14 14 0 0 1 28 0c0 10-14 24-14 24z"/><circle cx="24" cy="20" r="5"/></symbol>
<symbol id="i-mail" viewBox="0 0 48 48"><rect x="6" y="10" width="36" height="28" rx="4"/><path d="M6 14l18 14 18-14"/></symbol>
<symbol id="i-tel" viewBox="0 0 48 48"><path d="M12 6l6 10-4 4c3 6 7 10 14 14l4-4 10 6-2 6c-14 2-34-18-30-32z"/></symbol>
<symbol id="i-chaise" viewBox="0 0 48 48"><path d="M14 6v22h20M14 28l-4 14M34 28l4 14M34 28v14M14 16h8"/></symbol>
<symbol id="i-sante" viewBox="0 0 48 48"><rect x="6" y="14" width="36" height="26" rx="5"/><path d="M18 14V9h12v5M24 21v12M18 27h12"/></symbol>
<symbol id="i-cafe" viewBox="0 0 48 48"><path d="M8 18h26v10a10 10 0 0 1-10 10h-6A10 10 0 0 1 8 28zM34 21h4a5 5 0 0 1 0 10h-4M14 6c-2 3 2 4 0 7M22 6c-2 3 2 4 0 7"/></symbol>
</defs></svg>
<a class="skip" href="#contenu">Aller au contenu</a>
<header class="hdr"><div class="wrap">
<a class="brand" href="/" aria-label="Les Amis d'HandiMak, accueil"><img src="/assets/logo.png" alt="Les Amis d'HandiMak" width="88" height="52"></a>
<nav class="nav" id="nav" aria-label="Navigation principale"><ul><li><a href="/">Accueil</a></li><li><a href="/association.html">L'association</a></li><li><a href="/notre-action.html">Notre action</a></li><li><a href="/evenements.html">\xC9v\xE9nements</a></li><li><a href="/galerie.html">Galerie</a></li><li><a href="/actualites.html">Actualit\xE9s</a></li><li><a href="/partenaires.html">Partenaires</a></li><li><a href="/contact.html">Nous rejoindre</a></li><li class="only-mob"><a href="/faire-un-don.html">Faire un don</a></li><li class="only-mob"><a href="/mentions-legales.html">Mentions l\xE9gales</a></li></ul></nav>
<a class="btn coral sm" data-don href="/faire-un-don.html">\u2665 Faire un don</a>
<button class="burger" aria-expanded="false" aria-controls="nav" aria-label="Menu"><span></span><span></span><span></span></button>
</div></header>
<main id="contenu">
<div class="pagehead"><svg class="dots" viewBox="0 0 200 120" aria-hidden="true"><circle cx="30" cy="30" r="14" fill="#f6b81a"/><circle cx="90" cy="70" r="20" fill="#fff" opacity=".8"/><circle cx="160" cy="30" r="10" fill="#d23a2b"/><circle cx="150" cy="95" r="16" fill="#0b8a63" opacity=".8"/><circle cx="40" cy="95" r="9" fill="#b94a96"/></svg>
<div class="wrap"><p class="crumb"><a href="/">Accueil</a> \u203A Merci</p><h1`, { a: "da8eff18" }, ">", { k: "da8eff18", h: "Merci pour votre message !" }, '</h1><p class="lead"', { a: "c6c6f04e" }, ">", { k: "c6c6f04e", h: "Nous vous r\xE9pondrons d\xE8s que possible." }, '</p></div></div>\n\n<section><div class="wrap"><div class="card" style="max-width:640px"><div class="ico c3"><svg aria-hidden="true"><use href="#i-coeur"/></svg></div><p', { a: "1227981a" }, ">", { k: "1227981a", h: "Votre message a bien \xE9t\xE9 envoy\xE9 \xE0 l'association." }, `</p><p><a class="btn" href="/">Retour \xE0 l'accueil</a></p></div></div></section>
</main>
<footer class="ftr"><div class="wrap">
<div class="cols">
<div><img class="logo" src="/assets/logo.png" alt="Les Amis d'HandiMak" width="210" height="111" loading="lazy">
<p>\xAB La diff\xE9rence nous rend plus riches \xBB</p>
<a class="btn sm" data-don href="/faire-un-don.html">\u2665 Faire un don</a></div>
<div><h2>Nous contacter</h2>
`, { s: "coord-pied" }, "\n", { s: "facebook-pied" }, `</div>
<div><h2>Le site</h2><ul><li><a href="/">Accueil</a></li><li><a href="/association.html">L'association</a></li><li><a href="/notre-action.html">Notre action</a></li><li><a href="/evenements.html">\xC9v\xE9nements</a></li><li><a href="/galerie.html">Galerie</a></li><li><a href="/actualites.html">Actualit\xE9s</a></li><li><a href="/partenaires.html">Partenaires</a></li><li><a href="/contact.html">Nous rejoindre</a></li><li><a href="/mentions-legales.html">Mentions l\xE9gales</a></li></ul></div>
</div>
<small>\xA9 `, { s: "annee" }, ` Les Amis d'HandiMak \xB7 Association loi 1901 \xB7 RNA W134010967 \xB7 Rognac (Bouches-du-Rh\xF4ne) \xB7 <a href="/mentions-legales.html">Mentions l\xE9gales et confidentialit\xE9</a><a class="adm-link" href="/admin/" rel="nofollow">\u{1F512} Espace administrateur</a></small>
</div></footer>
<script src="/assets/app.js?v=d1716596" defer></script>
</body></html>
`], "notre-action": [`<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Notre action | Les Amis d'HandiMak, Rognac</title>
<meta name="description" content="Comment Les Amis d'HandiMak financent des \xE9quipements pour les enfants en situation de handicap : choix des projets, exemples et transparence.">
<meta name="theme-color" content="#16243b">
<meta property="og:title" content="Notre action | Les Amis d'HandiMak, Rognac"><meta property="og:description" content="Comment Les Amis d'HandiMak financent des \xE9quipements pour les enfants en situation de handicap : choix des projets, exemples et transparence."><meta property="og:type" content="website"><meta property="og:image" content="https://lesamisdhandimak.fr/assets/logo.png"><link rel="canonical" href="https://lesamisdhandimak.fr/notre-action.html"><meta property="og:locale" content="fr_FR">
<link rel="icon" type="image/png" href="/assets/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Baloo+2:wght@600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/style.css?v=d1716596">
<script>document.documentElement.className="js"</script>
</head>
<body>
<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
<symbol id="i-coeur" viewBox="0 0 48 48"><path d="M24 41S6 30 6 17a9 9 0 0 1 18-3 9 9 0 0 1 18 3c0 13-18 24-18 24z"/></symbol>
<symbol id="i-ble" viewBox="0 0 48 48"><path d="M24 44V14M24 14c-5-1-7-5-7-9 5 0 7 4 7 9zm0 0c5-1 7-5 7-9-5 0-7 4-7 9zM24 26c-5-1-8-4-8-8 5 0 8 3 8 8zm0 0c5-1 8-4 8-8-5 0-8 3-8 8zM24 38c-5-1-8-4-8-8 5 0 8 3 8 8zm0 0c5-1 8-4 8-8-5 0-8 3-8 8z"/></symbol>
<symbol id="i-atelier" viewBox="0 0 48 48"><path d="M8 40c6 0 8-3 8-6a4 4 0 0 1 8 0c0 5-5 6-16 6zM22 30L40 8l3 3-18 22z"/></symbol>
<symbol id="i-sport" viewBox="0 0 48 48"><circle cx="24" cy="24" r="17"/><path d="M24 7v34M7 24h34M12 12c8 6 8 18 0 24M36 12c-8 6-8 18 0 24"/></symbol>
<symbol id="i-flashmob" viewBox="0 0 48 48"><circle cx="14" cy="12" r="4"/><circle cx="34" cy="12" r="4"/><circle cx="24" cy="20" r="4"/><path d="M6 26l8 6 6-8M42 26l-8 6-6-8M18 44l6-14 6 14"/></symbol>
<symbol id="i-animal" viewBox="0 0 48 48"><ellipse cx="24" cy="32" rx="10" ry="8"/><circle cx="10" cy="22" r="4"/><circle cx="19" cy="12" r="4"/><circle cx="29" cy="12" r="4"/><circle cx="38" cy="22" r="4"/></symbol>
<symbol id="i-femme" viewBox="0 0 48 48"><circle cx="24" cy="20" r="5"/><path d="M24 15c-2-8-10-8-10-2s6 7 10 7zM24 15c2-8 10-8 10-2s-6 7-10 7zM24 25c-2 8-10 8-10 2s6-7 10-7zM24 25c2 8 10 8 10 2s-6-7-10-7zM24 30v14"/></symbol>
<symbol id="i-arbre" viewBox="0 0 48 48"><path d="M24 44V28M24 30c-4-3-6-6-8-8M24 26c4-3 6-6 8-8"/><circle cx="24" cy="15" r="10"/><circle cx="19" cy="13" r="1.5"/><circle cx="28" cy="16" r="1.5"/></symbol>
<symbol id="i-fete" viewBox="0 0 48 48"><ellipse cx="24" cy="18" rx="12" ry="14"/><path d="M24 32l-3 5h6zM24 37c-3 3 3 5 0 8"/></symbol>
<symbol id="i-note" viewBox="0 0 48 48"><path d="M18 36V10l22-4v26"/><circle cx="12" cy="36" r="6"/><circle cx="34" cy="32" r="6"/></symbol>
<symbol id="i-mains" viewBox="0 0 48 48"><path d="M6 26l10-10 8 4 8-4 10 10-16 16z"/><path d="M24 20v10"/></symbol>
<symbol id="i-fusee" viewBox="0 0 48 48"><path d="M24 4c8 6 10 18 6 28H18C14 22 16 10 24 4zM18 32l-6 6 8-1M30 32l6 6-8-1"/><circle cx="24" cy="18" r="3"/></symbol>
<symbol id="i-pin" viewBox="0 0 48 48"><path d="M24 44S10 30 10 20a14 14 0 0 1 28 0c0 10-14 24-14 24z"/><circle cx="24" cy="20" r="5"/></symbol>
<symbol id="i-mail" viewBox="0 0 48 48"><rect x="6" y="10" width="36" height="28" rx="4"/><path d="M6 14l18 14 18-14"/></symbol>
<symbol id="i-tel" viewBox="0 0 48 48"><path d="M12 6l6 10-4 4c3 6 7 10 14 14l4-4 10 6-2 6c-14 2-34-18-30-32z"/></symbol>
<symbol id="i-chaise" viewBox="0 0 48 48"><path d="M14 6v22h20M14 28l-4 14M34 28l4 14M34 28v14M14 16h8"/></symbol>
<symbol id="i-sante" viewBox="0 0 48 48"><rect x="6" y="14" width="36" height="26" rx="5"/><path d="M18 14V9h12v5M24 21v12M18 27h12"/></symbol>
<symbol id="i-cafe" viewBox="0 0 48 48"><path d="M8 18h26v10a10 10 0 0 1-10 10h-6A10 10 0 0 1 8 28zM34 21h4a5 5 0 0 1 0 10h-4M14 6c-2 3 2 4 0 7M22 6c-2 3 2 4 0 7"/></symbol>
</defs></svg>
<a class="skip" href="#contenu">Aller au contenu</a>
<header class="hdr"><div class="wrap">
<a class="brand" href="/" aria-label="Les Amis d'HandiMak, accueil"><img src="/assets/logo.png" alt="Les Amis d'HandiMak" width="88" height="52"></a>
<nav class="nav" id="nav" aria-label="Navigation principale"><ul><li><a href="/">Accueil</a></li><li><a href="/association.html">L'association</a></li><li><a href="/notre-action.html" aria-current="page">Notre action</a></li><li><a href="/evenements.html">\xC9v\xE9nements</a></li><li><a href="/galerie.html">Galerie</a></li><li><a href="/actualites.html">Actualit\xE9s</a></li><li><a href="/partenaires.html">Partenaires</a></li><li><a href="/contact.html">Nous rejoindre</a></li><li class="only-mob"><a href="/faire-un-don.html">Faire un don</a></li><li class="only-mob"><a href="/mentions-legales.html">Mentions l\xE9gales</a></li></ul></nav>
<a class="btn coral sm" data-don href="/faire-un-don.html">\u2665 Faire un don</a>
<button class="burger" aria-expanded="false" aria-controls="nav" aria-label="Menu"><span></span><span></span><span></span></button>
</div></header>
<main id="contenu">
<div class="pagehead"><svg class="dots" viewBox="0 0 200 120" aria-hidden="true"><circle cx="30" cy="30" r="14" fill="#f6b81a"/><circle cx="90" cy="70" r="20" fill="#fff" opacity=".8"/><circle cx="160" cy="30" r="10" fill="#d23a2b"/><circle cx="150" cy="95" r="16" fill="#0b8a63" opacity=".8"/><circle cx="40" cy="95" r="9" fill="#b94a96"/></svg>
<div class="wrap"><p class="crumb"><a href="/">Accueil</a> \u203A Notre action</p><h1`, { a: "eb028bdd" }, ">", { k: "eb028bdd", h: "Du mat\xE9riel qui change le quotidien" }, '</h1><p class="lead"', { a: "50e46936" }, ">", { k: "50e46936", h: "Les \xE9quipements n\xE9cessaires aux enfants en situation de handicap sont peu ou pas pris en charge. Nous aidons les familles \xE0 y acc\xE9der." }, '</p></div></div>\n\n<section><div class="wrap"><p class="eyebrow"', { a: "74982ab5" }, ">", { k: "74982ab5", h: "Deux fa\xE7ons d'aider" }, "</p><h2", { a: "70f11cdc" }, ">", { k: "70f11cdc", h: "Comment l'association agit" }, '</h2>\n<div class="grid">\n<article class="card reveal"><div class="ico c1"><svg aria-hidden="true"><use href="#i-mains"/></svg></div><h3', { a: "e7e79552" }, ">", { k: "e7e79552", h: "Participer \xE0 l'achat pour un enfant" }, "</h3><p", { a: "eb0aaf28" }, ">", { k: "eb0aaf28", h: "Nous contribuons directement \xE0 l'achat du mat\xE9riel dont un enfant a besoin : un appareil d'aide \xE0 l'autonomie, des soins non rembours\xE9s, un stage d'ergoth\xE9rapie\u2026" }, '</p></article>\n<article class="card reveal"><div class="ico c2"><svg aria-hidden="true"><use href="#i-chaise"/></svg></div><h3', { a: "93c5df07" }, ">", { k: "93c5df07", h: "Acheter du mat\xE9riel au nom de l'association" }, "</h3><p", { a: "f8807451" }, ">", { k: "f8807451", h: "Le mat\xE9riel est ensuite pr\xEAt\xE9, selon l'\xE2ge et le profil, \xE0 plusieurs enfants, tant qu'ils en ont besoin. Ainsi un si\xE8ge de bain de 600 \u20AC a d\xE9j\xE0 servi \xE0 plusieurs enfants." }, '</p></article>\n</div></div></section>\n\n<section class="sky"><div class="wrap"><p class="eyebrow"', { a: "c809d0ef" }, ">", { k: "c809d0ef", h: "\xC9quipements financ\xE9s" }, "</p><h2", { a: "447b65b1" }, ">", { k: "447b65b1", h: "Exemples de mat\xE9riel" }, '</h2>\n<div class="grid">\n<article class="card reveal"><div class="ico c2"><svg aria-hidden="true"><use href="#i-chaise"/></svg></div><h3', { a: "3930a0cd" }, ">", { k: "3930a0cd", h: "Si\xE8ge de bain" }, "</h3><p", { a: "b3cf8ad5" }, ">", { k: "b3cf8ad5", h: "Achet\xE9 en 2024 pour 600 \u20AC, pr\xEAt\xE9 \xE0 tour de r\xF4le." }, '</p></article>\n<article class="card reveal"><div class="ico c4"><svg aria-hidden="true"><use href="#i-chaise"/></svg></div><h3', { a: "036395a2" }, ">", { k: "036395a2", h: "Assise, si\xE8ge toilette, attelles" }, "</h3><p", { a: "e7d4282e" }, ">", { k: "e7d4282e", h: "Assise de type \xAB Laloo \xBB, si\xE8ge toilette enfant, attelles adapt\xE9es." }, '</p></article>\n<article class="card reveal"><div class="ico c3"><svg aria-hidden="true"><use href="#i-sante"/></svg></div><h3', { a: "b684f8c0" }, ">", { k: "b684f8c0", h: "Stages et soins" }, "</h3><p", { a: "84225f5b" }, ">", { k: "84225f5b", h: "Stage intensif d'ergoth\xE9rapie (400 \u20AC), stage pluridisciplinaire, soins non pris en charge." }, '</p></article>\n<article class="card reveal"><div class="ico c1"><svg aria-hidden="true"><use href="#i-coeur"/></svg></div><h3', { a: "7cd2e2ef" }, ">", { k: "7cd2e2ef", h: "Aide \xE0 l'autonomie" }, "</h3><p", { a: "bb0f790d" }, ">", { k: "bb0f790d", h: "Participation de 200 \u20AC \xE0 l'achat d'un appareil pour gagner en autonomie lors des d\xE9placements." }, '</p></article>\n</div>\n<p class="meta" style="margin-top:1rem"', { a: "36d1c0cd" }, ">", { k: "36d1c0cd", h: "Pour respecter les familles, aucun nom ni aucune information m\xE9dicale d'enfant n'est publi\xE9 sur ce site." }, '</p></div></section>\n\n<section><div class="wrap split">\n<div class="reveal"><p class="eyebrow"', { a: "a85cc521" }, ">", { k: "a85cc521", h: "Comment les projets sont choisis" }, "</p><h2", { a: "b1413fe1" }, ">", { k: "b1413fe1", h: "\xC9couter d'abord, puis agir" }, '</h2>\n<ul class="list"><li', { a: "1df5a604" }, ">", { k: "1df5a604", h: "Chaque situation familiale est accueillie par les membres, dans une relation de confiance." }, "</li><li", { a: "6c6a97f8" }, ">", { k: "6c6a97f8", h: "Nous \xE9tudions chaque besoin de fa\xE7on individuelle et la fa\xE7on d'y r\xE9pondre." }, "</li><li", { a: "4cb08522" }, ">", { k: "4cb08522", h: "Nous nous engageons dans le respect et la discr\xE9tion : aucune famille ne doit se sentir redevable." }, "</li></ul>\n<p", { a: "d8d1ac10" }, ">", { k: "d8d1ac10", h: `Vous \xEAtes parent et vous avez besoin d'aide ? <a href="/contact.html#contact">\xC9crivez-nous</a> ou appelez-nous : l'\xE9change reste confidentiel.` }, '</p></div>\n<div class="reveal"><p class="eyebrow"', { a: "aa846dfa" }, ">", { k: "aa846dfa", h: "Au-del\xE0 du mat\xE9riel" }, "</p><h2", { a: "f1064e4a" }, ">", { k: "f1064e4a", h: "Un soutien aux parents" }, '</h2>\n<ul class="list"><li', { a: "631fe967" }, ">", { k: "631fe967", h: "Un espace d'\xE9coute et d'\xE9change, caf\xE9 offert, sans jugement." }, "</li><li", { a: "4106c51f" }, ">", { k: "4106c51f", h: "Partage de contacts, th\xE9rapeutes, m\xE9thodes et outils." }, "</li><li", { a: "6f53d2e7" }, ">", { k: "6f53d2e7", h: "Aide pour les dossiers MDPH par une maman exp\xE9riment\xE9e dans ce domaine." }, "</li><li", { a: "480f5642" }, ">", { k: "480f5642", h: "Don de couches \xE0 des familles dans le besoin, pour les enfants plus grands." }, '</li></ul></div>\n</div></section>\n\n<section class="tint"><div class="wrap split">\n<div class="reveal"><p class="eyebrow"', { a: "f13872ba" }, ">", { k: "f13872ba", h: "Transparence" }, "</p><h2", { a: "6a5e1d82" }, ">", { k: "6a5e1d82", h: "L'utilisation des fonds" }, "</h2>\n<p", { a: "166004f2" }, ">", { k: "166004f2", h: "Les comptes sont pr\xE9sent\xE9s chaque ann\xE9e \xE0 l'assembl\xE9e g\xE9n\xE9rale. Les fonds collect\xE9s par les ventes et les \xE9v\xE9nements sont revers\xE9s \xE0 l'association, qui les consacre aux \xE9quipements et aux actions pour les enfants." }, "</p>\n<p", { a: "64edeaae" }, ">", { k: "64edeaae", h: "Les comptes ont \xE9t\xE9 pr\xE9sent\xE9s \xE0 l'assembl\xE9e g\xE9n\xE9rale du 14 mars 2026." }, "</p></div>\n", { s: "collecte" }, '\n</div></section>\n<section style="padding-top:0"><div class="wrap"><div class="strip reveal"><div><h2', { a: "ee3eb6be" }, ">", { k: "ee3eb6be", h: "Chaque geste compte : un don, du temps, un partage." }, "</h2><p", { a: "6077994d" }, ">", { k: "6077994d", h: "Ensemble, faisons vivre l'inclusion \xE0 Rognac." }, `</p></div>
<div class="cta" style="margin:0"><a class="btn" data-don href="/faire-un-don.html">\u2665 Faire un don</a><a class="btn alt" href="/contact.html#benevole">Devenir b\xE9n\xE9vole</a></div></div></div></section>

</main>
<footer class="ftr"><div class="wrap">
<div class="cols">
<div><img class="logo" src="/assets/logo.png" alt="Les Amis d'HandiMak" width="210" height="111" loading="lazy">
<p>\xAB La diff\xE9rence nous rend plus riches \xBB</p>
<a class="btn sm" data-don href="/faire-un-don.html">\u2665 Faire un don</a></div>
<div><h2>Nous contacter</h2>
`, { s: "coord-pied" }, "\n", { s: "facebook-pied" }, `</div>
<div><h2>Le site</h2><ul><li><a href="/">Accueil</a></li><li><a href="/association.html">L'association</a></li><li><a href="/notre-action.html">Notre action</a></li><li><a href="/evenements.html">\xC9v\xE9nements</a></li><li><a href="/galerie.html">Galerie</a></li><li><a href="/actualites.html">Actualit\xE9s</a></li><li><a href="/partenaires.html">Partenaires</a></li><li><a href="/contact.html">Nous rejoindre</a></li><li><a href="/mentions-legales.html">Mentions l\xE9gales</a></li></ul></div>
</div>
<small>\xA9 `, { s: "annee" }, ` Les Amis d'HandiMak \xB7 Association loi 1901 \xB7 RNA W134010967 \xB7 Rognac (Bouches-du-Rh\xF4ne) \xB7 <a href="/mentions-legales.html">Mentions l\xE9gales et confidentialit\xE9</a><a class="adm-link" href="/admin/" rel="nofollow">\u{1F512} Espace administrateur</a></small>
</div></footer>
<script src="/assets/app.js?v=d1716596" defer></script>
</body></html>
`], partenaires: [`<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Partenaires & m\xE9c\xE8nes | Les Amis d'HandiMak, Rognac</title>
<meta name="description" content="Partenaires, commerces et m\xE9c\xE8nes des Amis d'HandiMak \xE0 Rognac, et comment devenir partenaire de l'association.">
<meta name="theme-color" content="#16243b">
<meta property="og:title" content="Partenaires & m\xE9c\xE8nes | Les Amis d'HandiMak, Rognac"><meta property="og:description" content="Partenaires, commerces et m\xE9c\xE8nes des Amis d'HandiMak \xE0 Rognac, et comment devenir partenaire de l'association."><meta property="og:type" content="website"><meta property="og:image" content="https://lesamisdhandimak.fr/assets/logo.png"><link rel="canonical" href="https://lesamisdhandimak.fr/partenaires.html"><meta property="og:locale" content="fr_FR">
<link rel="icon" type="image/png" href="/assets/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Baloo+2:wght@600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/style.css?v=d1716596">
<script>document.documentElement.className="js"</script>
</head>
<body>
<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
<symbol id="i-coeur" viewBox="0 0 48 48"><path d="M24 41S6 30 6 17a9 9 0 0 1 18-3 9 9 0 0 1 18 3c0 13-18 24-18 24z"/></symbol>
<symbol id="i-ble" viewBox="0 0 48 48"><path d="M24 44V14M24 14c-5-1-7-5-7-9 5 0 7 4 7 9zm0 0c5-1 7-5 7-9-5 0-7 4-7 9zM24 26c-5-1-8-4-8-8 5 0 8 3 8 8zm0 0c5-1 8-4 8-8-5 0-8 3-8 8zM24 38c-5-1-8-4-8-8 5 0 8 3 8 8zm0 0c5-1 8-4 8-8-5 0-8 3-8 8z"/></symbol>
<symbol id="i-atelier" viewBox="0 0 48 48"><path d="M8 40c6 0 8-3 8-6a4 4 0 0 1 8 0c0 5-5 6-16 6zM22 30L40 8l3 3-18 22z"/></symbol>
<symbol id="i-sport" viewBox="0 0 48 48"><circle cx="24" cy="24" r="17"/><path d="M24 7v34M7 24h34M12 12c8 6 8 18 0 24M36 12c-8 6-8 18 0 24"/></symbol>
<symbol id="i-flashmob" viewBox="0 0 48 48"><circle cx="14" cy="12" r="4"/><circle cx="34" cy="12" r="4"/><circle cx="24" cy="20" r="4"/><path d="M6 26l8 6 6-8M42 26l-8 6-6-8M18 44l6-14 6 14"/></symbol>
<symbol id="i-animal" viewBox="0 0 48 48"><ellipse cx="24" cy="32" rx="10" ry="8"/><circle cx="10" cy="22" r="4"/><circle cx="19" cy="12" r="4"/><circle cx="29" cy="12" r="4"/><circle cx="38" cy="22" r="4"/></symbol>
<symbol id="i-femme" viewBox="0 0 48 48"><circle cx="24" cy="20" r="5"/><path d="M24 15c-2-8-10-8-10-2s6 7 10 7zM24 15c2-8 10-8 10-2s-6 7-10 7zM24 25c-2 8-10 8-10 2s6-7 10-7zM24 25c2 8 10 8 10 2s-6-7-10-7zM24 30v14"/></symbol>
<symbol id="i-arbre" viewBox="0 0 48 48"><path d="M24 44V28M24 30c-4-3-6-6-8-8M24 26c4-3 6-6 8-8"/><circle cx="24" cy="15" r="10"/><circle cx="19" cy="13" r="1.5"/><circle cx="28" cy="16" r="1.5"/></symbol>
<symbol id="i-fete" viewBox="0 0 48 48"><ellipse cx="24" cy="18" rx="12" ry="14"/><path d="M24 32l-3 5h6zM24 37c-3 3 3 5 0 8"/></symbol>
<symbol id="i-note" viewBox="0 0 48 48"><path d="M18 36V10l22-4v26"/><circle cx="12" cy="36" r="6"/><circle cx="34" cy="32" r="6"/></symbol>
<symbol id="i-mains" viewBox="0 0 48 48"><path d="M6 26l10-10 8 4 8-4 10 10-16 16z"/><path d="M24 20v10"/></symbol>
<symbol id="i-fusee" viewBox="0 0 48 48"><path d="M24 4c8 6 10 18 6 28H18C14 22 16 10 24 4zM18 32l-6 6 8-1M30 32l6 6-8-1"/><circle cx="24" cy="18" r="3"/></symbol>
<symbol id="i-pin" viewBox="0 0 48 48"><path d="M24 44S10 30 10 20a14 14 0 0 1 28 0c0 10-14 24-14 24z"/><circle cx="24" cy="20" r="5"/></symbol>
<symbol id="i-mail" viewBox="0 0 48 48"><rect x="6" y="10" width="36" height="28" rx="4"/><path d="M6 14l18 14 18-14"/></symbol>
<symbol id="i-tel" viewBox="0 0 48 48"><path d="M12 6l6 10-4 4c3 6 7 10 14 14l4-4 10 6-2 6c-14 2-34-18-30-32z"/></symbol>
<symbol id="i-chaise" viewBox="0 0 48 48"><path d="M14 6v22h20M14 28l-4 14M34 28l4 14M34 28v14M14 16h8"/></symbol>
<symbol id="i-sante" viewBox="0 0 48 48"><rect x="6" y="14" width="36" height="26" rx="5"/><path d="M18 14V9h12v5M24 21v12M18 27h12"/></symbol>
<symbol id="i-cafe" viewBox="0 0 48 48"><path d="M8 18h26v10a10 10 0 0 1-10 10h-6A10 10 0 0 1 8 28zM34 21h4a5 5 0 0 1 0 10h-4M14 6c-2 3 2 4 0 7M22 6c-2 3 2 4 0 7"/></symbol>
</defs></svg>
<a class="skip" href="#contenu">Aller au contenu</a>
<header class="hdr"><div class="wrap">
<a class="brand" href="/" aria-label="Les Amis d'HandiMak, accueil"><img src="/assets/logo.png" alt="Les Amis d'HandiMak" width="88" height="52"></a>
<nav class="nav" id="nav" aria-label="Navigation principale"><ul><li><a href="/">Accueil</a></li><li><a href="/association.html">L'association</a></li><li><a href="/notre-action.html">Notre action</a></li><li><a href="/evenements.html">\xC9v\xE9nements</a></li><li><a href="/galerie.html">Galerie</a></li><li><a href="/actualites.html">Actualit\xE9s</a></li><li><a href="/partenaires.html" aria-current="page">Partenaires</a></li><li><a href="/contact.html">Nous rejoindre</a></li><li class="only-mob"><a href="/faire-un-don.html">Faire un don</a></li><li class="only-mob"><a href="/mentions-legales.html">Mentions l\xE9gales</a></li></ul></nav>
<a class="btn coral sm" data-don href="/faire-un-don.html">\u2665 Faire un don</a>
<button class="burger" aria-expanded="false" aria-controls="nav" aria-label="Menu"><span></span><span></span><span></span></button>
</div></header>
<main id="contenu">
<div class="pagehead"><svg class="dots" viewBox="0 0 200 120" aria-hidden="true"><circle cx="30" cy="30" r="14" fill="#f6b81a"/><circle cx="90" cy="70" r="20" fill="#fff" opacity=".8"/><circle cx="160" cy="30" r="10" fill="#d23a2b"/><circle cx="150" cy="95" r="16" fill="#0b8a63" opacity=".8"/><circle cx="40" cy="95" r="9" fill="#b94a96"/></svg>
<div class="wrap"><p class="crumb"><a href="/">Accueil</a> \u203A Partenaires</p><h1`, { a: "055da152" }, ">", { k: "055da152", h: "Merci \xE0 celles et ceux qui nous soutiennent" }, '</h1><p class="lead"', { a: "c17d3c57" }, ">", { k: "c17d3c57", h: "Institutions, associations, commer\xE7ants et artistes : sans eux, rien ne serait possible." }, '</p></div></div>\n\n<section><div class="wrap"><div class="card reveal" style="background:var(--cream)"><div class="ico c4"><svg aria-hidden="true"><use href="#i-flashmob"/></svg></div><p class="eyebrow"', { a: "df97edf8" }, ">", { k: "df97edf8", h: "Partenaire \xE0 l'honneur" }, "</p><h3", { a: "7fac609f" }, ">", { k: "7fac609f", h: "AEPH \u2013 Association Ensemble pour le Handicap" }, "</h3>\n<p", { a: "1368b6ec" }, ">", { k: "1368b6ec", h: "Association rognacaise engag\xE9e aupr\xE8s des <strong>adultes en situation de handicap</strong>, deuxi\xE8me association de Rognac consacr\xE9e \xE0 ce public. Nos deux associations se retrouvent et collaborent <strong>fr\xE9quemment</strong> : une m\xEAme envie de faire reculer les id\xE9es re\xE7ues et de faire vivre l'inclusion, de l'enfance \xE0 l'\xE2ge adulte." }, '</p></div><div class="grid" style="margin-top:22px">', { s: "part" }, '</div></div></section>\n<section class="tint"><div class="wrap split"><div class="reveal"><p class="eyebrow"', { a: "46dfc3eb" }, ">", { k: "46dfc3eb", h: "Devenir partenaire" }, "</p><h2", { a: "b1838025" }, ">", { k: "b1838025", h: "Entreprises, commerces, m\xE9c\xE8nes" }, "</h2>\n<p", { a: "33e1dd01" }, ">", { k: "33e1dd01", h: "Nous avons beaucoup d'id\xE9es, mais nous manquons parfois de moyens. Les partenariats sont les bienvenus : relais de nos ventes, soutien d'un \xE9v\xE9nement, don de lots ou de mat\xE9riel." }, '</p>\n<p><a class="btn" href="/contact.html#contact">Nous contacter</a></p></div>\n<div class="reveal"><div class="card"><h3', { a: "989f0ce6" }, ">", { k: "989f0ce6", h: "Ce que vous pouvez apporter" }, '</h3><ul class="list"><li', { a: "0171d57d" }, ">", { k: "0171d57d", h: "Relayer nos ventes dans votre commerce" }, "</li><li", { a: "417abb7f" }, ">", { k: "417abb7f", h: "Offrir des lots, du tissu ou du mat\xE9riel" }, "</li><li", { a: "5ac84419" }, ">", { k: "5ac84419", h: "Soutenir un atelier ou un \xE9v\xE9nement" }, '</li></ul></div></div></div></section>\n<section style="padding-top:0"><div class="wrap"><div class="strip reveal"><div><h2', { a: "0fa60867" }, ">", { k: "0fa60867", h: "Chaque geste compte : un don, du temps, un partage." }, "</h2><p", { a: "32e8dff8" }, ">", { k: "32e8dff8", h: "Ensemble, faisons vivre l'inclusion \xE0 Rognac." }, `</p></div>
<div class="cta" style="margin:0"><a class="btn" data-don href="/faire-un-don.html">\u2665 Faire un don</a><a class="btn alt" href="/contact.html#benevole">Devenir b\xE9n\xE9vole</a></div></div></div></section>
</main>
<footer class="ftr"><div class="wrap">
<div class="cols">
<div><img class="logo" src="/assets/logo.png" alt="Les Amis d'HandiMak" width="210" height="111" loading="lazy">
<p>\xAB La diff\xE9rence nous rend plus riches \xBB</p>
<a class="btn sm" data-don href="/faire-un-don.html">\u2665 Faire un don</a></div>
<div><h2>Nous contacter</h2>
`, { s: "coord-pied" }, "\n", { s: "facebook-pied" }, `</div>
<div><h2>Le site</h2><ul><li><a href="/">Accueil</a></li><li><a href="/association.html">L'association</a></li><li><a href="/notre-action.html">Notre action</a></li><li><a href="/evenements.html">\xC9v\xE9nements</a></li><li><a href="/galerie.html">Galerie</a></li><li><a href="/actualites.html">Actualit\xE9s</a></li><li><a href="/partenaires.html">Partenaires</a></li><li><a href="/contact.html">Nous rejoindre</a></li><li><a href="/mentions-legales.html">Mentions l\xE9gales</a></li></ul></div>
</div>
<small>\xA9 `, { s: "annee" }, ` Les Amis d'HandiMak \xB7 Association loi 1901 \xB7 RNA W134010967 \xB7 Rognac (Bouches-du-Rh\xF4ne) \xB7 <a href="/mentions-legales.html">Mentions l\xE9gales et confidentialit\xE9</a><a class="adm-link" href="/admin/" rel="nofollow">\u{1F512} Espace administrateur</a></small>
</div></footer>
<script src="/assets/app.js?v=d1716596" defer></script>
</body></html>
`] };

// contenu.json
var contenu_default = {
  evenements: [
    {
      id: "ateliers",
      titre: "Ateliers cr\xE9atifs et r\xE9cr\xE9atifs",
      date: "",
      heure: "",
      quand: "Un samedi apr\xE8s-midi par mois",
      lieu: "Local de l\u2019association, 88 boulevard Jean Jaur\xE8s, Rognac",
      texte: "Pl\xE2tre, peinture, coloriage, activit\xE9s artistiques et go\xFBter partag\xE9. Local accessible en fauteuil roulant, cour s\xE9curis\xE9e, 10 enfants par atelier.",
      picto: "atelier",
      image: "",
      lien: "",
      passe: false
    },
    {
      id: "tournoi",
      titre: "Tournoi de football",
      date: "",
      heure: "",
      quand: "Date \xE0 venir",
      lieu: "",
      texte: "Un tournoi solidaire pour se retrouver autour du sport et de l\u2019inclusion.",
      picto: "sport",
      image: "",
      lien: "",
      passe: false
    },
    {
      id: "flashmob",
      titre: "Journ\xE9e flashmob \xAB handicap visible et invisible \xBB",
      date: "",
      heure: "",
      quand: "Date \xE0 venir",
      lieu: "",
      texte: "Une journ\xE9e organis\xE9e avec d\u2019autres associations pour sensibiliser au handicap, visible ou non.",
      picto: "flashmob",
      image: "",
      lien: "",
      passe: false
    },
    {
      id: "mediation",
      titre: "M\xE9diation animale",
      date: "",
      heure: "",
      quand: "Date \xE0 venir",
      lieu: "",
      texte: "Avec Ga\xEBlle Olivares, des ateliers autour de la m\xE9diation animale et de la bonne conduite \xE0 tenir face \xE0 un chien.",
      picto: "animal",
      image: "",
      lien: "",
      passe: false
    },
    {
      id: "ble-2026",
      titre: "Pochon de bl\xE9 de la Sainte-Barbe avec l\u2019AEPH",
      date: "2026-12-04",
      heure: "",
      quand: "D\xE9cembre 2026",
      lieu: "Rognac",
      texte: "\xAB Un petit brin de bl\xE9, un grand \xE9lan de solidarit\xE9. \xBB Avec l\u2019AEPH, des pochons de bl\xE9 \xE0 1 \u20AC, confectionn\xE9s par nos b\xE9n\xE9voles, pour soutenir nos projets d\u2019inclusion.",
      picto: "ble",
      image: "/assets/affiche-sainte-barbe.webp",
      lien: "",
      passe: true
    },
    {
      id: "arch6",
      titre: "Bl\xE9 de la Sainte-Barbe 2023, 2024, 2025",
      date: "",
      heure: "",
      quand: "Chaque d\xE9cembre",
      lieu: "",
      texte: "600 sachets en 2023, 900 en 2024, 1 300 attendus en 2025. Cette action a financ\xE9 un stage intensif d'ergoth\xE9rapie de 400 \u20AC en juin 2025.",
      picto: "ble",
      image: "",
      lien: "",
      passe: true
    },
    {
      id: "arch5",
      titre: "Appel aux dons pour des soins non rembours\xE9s",
      date: "",
      heure: "",
      quand: "Juin 2025",
      lieu: "",
      texte: "Objectif de 1 800 \u20AC : gr\xE2ce \xE0 la g\xE9n\xE9rosit\xE9 de toutes et tous, 2 300 \u20AC ont pu \xEAtre attribu\xE9s \xE0 la famille.",
      picto: "coeur",
      image: "",
      lien: "",
      passe: true
    },
    {
      id: "arch4",
      titre: "Kermesse",
      date: "",
      heure: "",
      quand: "2025",
      lieu: "",
      texte: "Une kermesse organis\xE9e par l\u2019association en 2025.",
      picto: "fete",
      image: "",
      lien: "",
      passe: true
    },
    {
      id: "arch3",
      titre: "M\xE9diation animale",
      date: "",
      heure: "",
      quand: "Avril 2025",
      lieu: "",
      texte: "Ga\xEBlle Olivares est venue avec deux chiots pour une s\xE9ance de m\xE9diation animale tr\xE8s appr\xE9ci\xE9e des enfants.",
      picto: "animal",
      image: "",
      lien: "",
      passe: true
    },
    {
      id: "arch2",
      titre: "Ateliers des f\xEAtes : grands-m\xE8res, m\xE8res, p\xE8res",
      date: "",
      heure: "",
      quand: "2024-2025",
      lieu: "",
      texte: "Des ateliers cr\xE9atifs en inclusion, ouverts aux enfants, \xE0 leur fratrie et \xE0 leurs parents, suivis d'un go\xFBter offert.",
      picto: "atelier",
      image: "",
      lien: "",
      passe: true
    },
    {
      id: "arch1",
      titre: "Un cerisier au port de Rognac",
      date: "",
      heure: "",
      quand: "Mai 2024",
      lieu: "",
      texte: "Sollicit\xE9s par l'association Nostamar, nous avons un cerisier \xE0 l'effigie de l'association, le long de la balade accessible PMR au bord de l'\xE9tang. Un article de La Provence a mis l'action en avant.",
      picto: "arbre",
      image: "",
      lien: "",
      passe: true
    },
    {
      id: "arch0",
      titre: "Journ\xE9e de la femme : beaut\xE9 et bien-\xEAtre",
      date: "",
      heure: "",
      quand: "Mars 2024",
      lieu: "",
      texte: "Des intervenants du bien-\xEAtre, de la coiffure et du maquillage se sont r\xE9unis pour mettre les femmes \xE0 l'honneur. Les fonds, avec une tombola et des dons, ont financ\xE9 un si\xE8ge de bain de 600 \u20AC, pr\xEAt\xE9 aux enfants qui en ont besoin.",
      picto: "femme",
      image: "",
      lien: "",
      passe: true
    }
  ],
  actualites: [
    {
      id: "nsite",
      titre: "Notre site internet est en ligne",
      date: "2026-12-09",
      texte: "Retrouvez ici nos \xE9v\xE9nements, nos actualit\xE9s, les bulletins d\u2019adh\xE9sion et de don, et toutes les fa\xE7ons de nous soutenir.",
      image: "",
      lien: ""
    },
    {
      id: "n0",
      titre: "Assembl\xE9e g\xE9n\xE9rale du 14 mars 2026",
      date: "2026-03-14",
      texte: "Les statuts et le r\xE8glement int\xE9rieur ont \xE9t\xE9 vot\xE9s \xE0 l'unanimit\xE9. L'adresse postale est le CAM, 120 boulevard des Jeunes. Le bureau compte une pr\xE9sidente, une secr\xE9taire et une tr\xE9sori\xE8re. Au programme des projets : ateliers cr\xE9atifs, tournoi de football, journ\xE9e flashmob et partenariat m\xE9diation animale.",
      image: "",
      lien: ""
    },
    {
      id: "n1",
      titre: "Invitation \xE0 la radio Zinzine (88.1)",
      date: "2026-03-14",
      texte: "L'association est invit\xE9e \xE0 participer \xE0 une \xE9mission de radio Zinzine, 88.1, \xE0 Aix-en-Provence, pour parler de ses projets inclusifs.",
      image: "",
      lien: ""
    },
    {
      id: "n2",
      titre: "116 adh\xE9rents sur la saison 2024/2025",
      date: "2025-09-01",
      texte: "La communaut\xE9 grandit : une quarantaine d'adh\xE9rents en 2023, 116 sur la saison 2024/2025. L'adh\xE9sion est de 10 \u20AC par an, valable \xE0 partir de septembre.",
      image: "",
      lien: ""
    },
    {
      id: "n3",
      titre: "Un local municipal et des ateliers en inclusion",
      date: "2024-09-01",
      texte: "Depuis septembre 2024, l'association dispose d'un local municipal o\xF9 se tiennent ateliers cr\xE9atifs, rencontres entre parents et permanences des b\xE9n\xE9voles.",
      image: "",
      lien: ""
    }
  ],
  galerie: [
    {
      id: "g0",
      titre: "Bl\xE9 de la Sainte-Barbe",
      texte: "L\u2019op\xE9ration \xAB Pochon de bl\xE9 \xBB men\xE9e avec l\u2019AEPH.",
      photos: [
        {
          src: "/assets/affiche-sainte-barbe.webp",
          alt: "Affiche de l\u2019op\xE9ration Pochon de bl\xE9, avec l\u2019AEPH"
        }
      ]
    }
  ],
  affiche: {
    visible: true,
    surtitre: "Sainte-Barbe",
    titre: "Un petit brin de bl\xE9, un grand \xE9lan de solidarit\xE9",
    texte: "Nos associations, l\u2019AEPH (Association Ensemble Pour le Handicap) et Les Amis d\u2019HandiMak, unissent leurs forces pour faire grandir de beaux projets, favoriser l\u2019inclusion et apporter du soutien aux personnes en situation de handicap et \xE0 leurs familles.\n\nLe pochon de bl\xE9 : 1 \u20AC, confectionn\xE9 par nos b\xE9n\xE9voles.",
    phrase: "Un petit geste aujourd\u2019hui peut faire pousser de grandes choses demain !",
    image: "/assets/affiche-sainte-barbe.webp",
    alt: "Affiche : La diff\xE9rence nous rend plus riche. Un petit brin de bl\xE9, un grand \xE9lan de solidarit\xE9. Pochon de bl\xE9, 1 euro, par l\u2019AEPH et Les Amis d\u2019HandiMak."
  },
  partenaires: [
    {
      id: "p0",
      nom: "AEPH \u2013 Association Ensemble pour le Handicap",
      type: "Partenaire fr\xE9quent",
      texte: "Association rognacaise pour les adultes en situation de handicap. Partenaire fr\xE9quent, notamment pour l'op\xE9ration \xAB Pochon de bl\xE9 \xBB de la Sainte-Barbe.",
      image: "",
      lien: ""
    },
    {
      id: "p1",
      nom: "Mairie de Rognac",
      type: "Institution",
      texte: "Mise \xE0 disposition du local municipal (Centre d'Animation Municipal) pour les ateliers et rencontres.",
      image: "",
      lien: ""
    },
    {
      id: "p2",
      nom: "Association Nostamar",
      type: "Association",
      texte: "\xC0 l'origine du cerisier plant\xE9 au port de Rognac.",
      image: "",
      lien: ""
    },
    {
      id: "p3",
      nom: "Ga\xEBlle Olivares",
      type: "Intervenante",
      texte: "M\xE9diation animale lors des ateliers.",
      image: "",
      lien: ""
    },
    {
      id: "p4",
      nom: "M\xE9diath\xE8que de Rognac",
      type: "\xC9quipement public",
      texte: "Accueil et soutien de l'\xE9quipe de la m\xE9diath\xE8que.",
      image: "",
      lien: ""
    },
    {
      id: "p5",
      nom: "Commer\xE7ants de Rognac et alentours",
      type: "Commerces",
      texte: "Relais de la vente des sachets de bl\xE9 de la Sainte-Barbe.",
      image: "",
      lien: ""
    },
    {
      id: "p6",
      nom: "Association de parents d'\xE9l\xE8ves",
      type: "Association",
      texte: "Relais de la vente des sachets de bl\xE9.",
      image: "",
      lien: ""
    },
    {
      id: "p7",
      nom: "Naestro",
      type: "Parrain",
      texte: "Chanteur, parrain de l'association.",
      image: "",
      lien: ""
    }
  ],
  chiffres: [
    {
      id: "c0",
      valeur: "116",
      libelle: "adh\xE9rents en 2024/2025",
      note: "Contre une quarantaine la premi\xE8re ann\xE9e"
    },
    {
      id: "c1",
      valeur: "1300",
      libelle: "sachets de bl\xE9 pr\xE9vus en 2025",
      note: "600 en 2023, 900 en 2024"
    },
    {
      id: "c2",
      valeur: "10",
      libelle: "enfants accueillis par atelier",
      note: "En inclusion, un samedi apr\xE8s-midi par mois"
    },
    {
      id: "c9",
      valeur: "auto",
      libelle: "ans d'existence",
      note: "Depuis le 5 janvier 2023"
    }
  ],
  infos: {
    email: "l.a.d.handimak@gmail.com",
    local: "88 boulevard Jean Jaur\xE8s, 13340 Rognac",
    postale: "CAM, 120 boulevard des Jeunes, 13340 Rognac",
    contacts: [
      {
        nom: "Laurie Marafico",
        role: "Pr\xE9sidente",
        tel: "06 51 86 13 35"
      },
      {
        nom: "Laur\xE8ne Corral",
        role: "Tr\xE9sori\xE8re",
        tel: "06 31 84 05 21"
      }
    ],
    facebook: "https://www.facebook.com/p/Les-Amis-dHandiMak-100090082867432/",
    lienDon: "https://www.helloasso.com/associations/les-amis-d-handimak",
    lienAdhesion: "https://www.helloasso.com/associations/les-amis-d-handimak",
    cheque: "",
    collecteMontant: "",
    collecteObjectif: ""
  },
  documents: {
    adhesion: "/assets/bulletin-adhesion.pdf",
    don: "/assets/bulletin-don.pdf"
  }
};

// node_modules/@netlify/runtime-utils/dist/main.js
var getString = (input) => typeof input === "string" ? input : JSON.stringify(input);
var base64Decode = globalThis.Buffer ? (input) => Buffer.from(input, "base64").toString() : (input) => atob(input);
var base64Encode = globalThis.Buffer ? (input) => Buffer.from(getString(input)).toString("base64") : (input) => btoa(getString(input));
var UNIT_TO_MS = { ms: 1, s: 1e3, m: 60 * 1e3, h: 60 * 60 * 1e3, d: 24 * 60 * 60 * 1e3 };
var getEnvironment = () => {
  const { Deno, Netlify, process: process2 } = globalThis;
  return Netlify?.env ?? Deno?.env ?? {
    delete: (key) => delete process2?.env[key],
    get: (key) => process2?.env[key],
    has: (key) => Boolean(process2?.env[key]),
    set: (key, value) => {
      if (process2?.env) {
        process2.env[key] = value;
      }
    },
    toObject: () => process2?.env ?? {}
  };
};

// node_modules/@netlify/otel/dist/main.js
var GET_TRACER = "__netlify__getTracer";
var getTracer = (name, version) => {
  return globalThis[GET_TRACER]?.(name, version);
};
function withActiveSpan(tracer, name, optionsOrFn, contextOrFn, fn) {
  const func = typeof contextOrFn === "function" ? contextOrFn : typeof optionsOrFn === "function" ? optionsOrFn : fn;
  if (!func) {
    throw new Error("function to execute with active span is missing");
  }
  if (!tracer) {
    return func();
  }
  return tracer.withActiveSpan(name, optionsOrFn, contextOrFn, func);
}

// node_modules/@netlify/blobs/dist/chunk-SQCJ2S3G.js
var getEnvironmentContext = () => {
  const context = globalThis.netlifyBlobsContext || getEnvironment().get("NETLIFY_BLOBS_CONTEXT");
  if (typeof context !== "string" || !context) {
    return {};
  }
  const data = base64Decode(context);
  try {
    return JSON.parse(data);
  } catch {
  }
  return {};
};
var MissingBlobsEnvironmentError = class extends Error {
  constructor(requiredProperties) {
    super(
      `The environment has not been configured to use Netlify Blobs. To use it manually, supply the following properties when creating a store: ${requiredProperties.join(
        ", "
      )}`
    );
    this.name = "MissingBlobsEnvironmentError";
  }
};
var BASE64_PREFIX = "b64;";
var METADATA_HEADER_INTERNAL = "x-amz-meta-user";
var METADATA_HEADER_EXTERNAL = "netlify-blobs-metadata";
var METADATA_MAX_SIZE = 2 * 1024;
var encodeMetadata = (metadata) => {
  if (!metadata) {
    return null;
  }
  const encodedObject = base64Encode(JSON.stringify(metadata));
  const payload = `b64;${encodedObject}`;
  if (METADATA_HEADER_EXTERNAL.length + payload.length > METADATA_MAX_SIZE) {
    throw new Error("Metadata object exceeds the maximum size");
  }
  return payload;
};
var decodeMetadata = (header) => {
  if (!header?.startsWith(BASE64_PREFIX)) {
    return {};
  }
  const encodedData = header.slice(BASE64_PREFIX.length);
  const decodedData = base64Decode(encodedData);
  const metadata = JSON.parse(decodedData);
  return metadata;
};
var getMetadataFromResponse = (response) => {
  if (!response.headers) {
    return {};
  }
  const value = response.headers.get(METADATA_HEADER_EXTERNAL) || response.headers.get(METADATA_HEADER_INTERNAL);
  try {
    return decodeMetadata(value);
  } catch {
    throw new Error(
      "An internal error occurred while trying to retrieve the metadata for an entry. Please try updating to the latest version of the Netlify Blobs client."
    );
  }
};
var NF_ERROR = "x-nf-error";
var NF_REQUEST_ID = "x-nf-request-id";
var DEPLOY_STORE_PREFIX = "deploy:";
var SITE_STORE_PREFIX = "site:";
var isDeniedWrite = (res, { method, storeName }) => (res.status === 401 || res.status === 403) && (method === "put" || method === "delete") && storeName !== void 0 && !storeName.startsWith(DEPLOY_STORE_PREFIX);
var blobsErrorMessage = (res, context, responseBody) => {
  let details = res.headers.get(NF_ERROR) || `${res.status} status code`;
  if (res.headers.has(NF_REQUEST_ID)) {
    details += `, ID: ${res.headers.get(NF_REQUEST_ID)}`;
  }
  if (isDeniedWrite(res, context)) {
    const storeName = context.storeName?.startsWith(SITE_STORE_PREFIX) ? context.storeName.slice(SITE_STORE_PREFIX.length) : context.storeName;
    const summary = `Netlify Blobs could not write to store '${storeName}' (${details}).`;
    if (context.edgeAccess) {
      return summary;
    }
    return `${summary} Builds and build plugins can only write to deploy-specific stores: use 'getDeployStore' instead of 'getStore', or pass a 'token' with write access to the store. If this code is not running in a build, check that the token and site ID are valid. See https://docs.netlify.com/build/data-and-storage/netlify-blobs/#deploy-specific-stores`;
  }
  let message = `Netlify Blobs has generated an internal error (${details})`;
  if (!res.headers.get(NF_ERROR) && responseBody) {
    message += `: ${responseBody}`;
  }
  return message;
};
var BlobsInternalError = class extends Error {
  constructor(res, context = {}, responseBody) {
    super(blobsErrorMessage(res, context, responseBody));
    this.name = "BlobsInternalError";
    this.status = res.status;
    this.responseBody = responseBody;
  }
};
var createBlobsInternalError = async (res, context = {}) => {
  const responseBody = await res.clone().text().catch(() => void 0);
  return new BlobsInternalError(res, context, responseBody);
};
var discardBody = async (res) => {
  await res.body?.cancel().catch(() => {
  });
};
var collectIterator = async (iterator) => {
  const result = [];
  for await (const item of iterator) {
    result.push(item);
  }
  return result;
};
function withSpan(span, name, fn) {
  if (span) return fn(span);
  return withActiveSpan(getTracer(), name, (span2) => {
    return fn(span2);
  });
}
var BlobsConsistencyError = class extends Error {
  constructor() {
    super(
      `Netlify Blobs has failed to perform a read using strong consistency because the environment has not been configured with a 'uncachedEdgeURL' property`
    );
    this.name = "BlobsConsistencyError";
  }
};
var REGION_AUTO = "auto";
var regions = {
  "us-east-1": true,
  "us-east-2": true,
  "eu-central-1": true,
  "ap-southeast-1": true,
  "ap-southeast-2": true
};
var isValidRegion = (input) => Object.keys(regions).includes(input);
var InvalidBlobsRegionError = class extends Error {
  constructor(region) {
    super(
      `${region} is not a supported Netlify Blobs region. Supported values are: ${Object.keys(regions).join(", ")}.`
    );
    this.name = "InvalidBlobsRegionError";
  }
};
var DEFAULT_RETRY_DELAY = getEnvironment().get("NODE_ENV") === "test" ? 1 : 5e3;
var MIN_RETRY_DELAY = 1e3;
var MAX_RETRY = 5;
var RATE_LIMIT_HEADER = "X-RateLimit-Reset";
var fetchAndRetry = async (fetch, url, options, attemptsLeft = MAX_RETRY, getRetryUrl) => {
  try {
    const res = await fetch(url, options);
    const isRetryable = res.status === 429 || res.status >= 500 || getRetryUrl !== void 0 && res.status === 403;
    if (attemptsLeft > 0 && isRetryable) {
      await discardBody(res);
      const delay = getDelay(res.headers.get(RATE_LIMIT_HEADER));
      await sleep(delay);
      const retryUrl = getRetryUrl ? await getRetryUrl() : url;
      return fetchAndRetry(fetch, retryUrl, options, attemptsLeft - 1, getRetryUrl);
    }
    return res;
  } catch (error) {
    if (attemptsLeft === 0) {
      throw error;
    }
    const delay = getDelay();
    await sleep(delay);
    const retryUrl = getRetryUrl ? await getRetryUrl() : url;
    return fetchAndRetry(fetch, retryUrl, options, attemptsLeft - 1, getRetryUrl);
  }
};
var getDelay = (rateLimitReset) => {
  if (!rateLimitReset) {
    return DEFAULT_RETRY_DELAY;
  }
  return Math.max(Number(rateLimitReset) * 1e3 - Date.now(), MIN_RETRY_DELAY);
};
var sleep = (ms) => new Promise((resolve2) => {
  setTimeout(resolve2, ms);
});
var SIGNED_URL_ACCEPT_HEADER = "application/json;type=signed-url";
var Client = class {
  /**
   * Whether requests reach Blobs through the edge rather than the API. Only
   * runtime environments are given an edge URL.
   */
  get edgeAccess() {
    return this.edgeURL !== void 0;
  }
  constructor({ apiURL, consistency, edgeURL, fetch, region, siteID, token, uncachedEdgeURL }) {
    this.apiURL = apiURL;
    this.consistency = consistency ?? "eventual";
    this.edgeURL = edgeURL;
    this.fetch = fetch ?? globalThis.fetch;
    this.region = region;
    this.siteID = siteID;
    this.token = token;
    this.uncachedEdgeURL = uncachedEdgeURL;
    if (!this.fetch) {
      throw new Error(
        "Netlify Blobs could not find a `fetch` client in the global scope. You can either update your runtime to a version that includes `fetch` (like Node.js 18.0.0 or above), or you can supply your own implementation using the `fetch` property."
      );
    }
  }
  async getFinalRequest({
    consistency: opConsistency,
    key,
    metadata,
    method,
    parameters = {},
    storeName
  }) {
    const encodedMetadata = encodeMetadata(metadata);
    const consistency = opConsistency ?? this.consistency;
    let urlPath = `/${this.siteID}`;
    if (storeName) {
      urlPath += `/${storeName}`;
    }
    if (key) {
      urlPath += `/${key}`;
    }
    if (this.edgeURL) {
      if (consistency === "strong" && !this.uncachedEdgeURL) {
        throw new BlobsConsistencyError();
      }
      const headers = {
        authorization: `Bearer ${this.token}`
      };
      if (encodedMetadata) {
        headers[METADATA_HEADER_INTERNAL] = encodedMetadata;
      }
      if (this.region) {
        urlPath = `/region:${this.region}${urlPath}`;
      }
      const url2 = new URL(urlPath, consistency === "strong" ? this.uncachedEdgeURL : this.edgeURL);
      for (const key2 in parameters) {
        url2.searchParams.set(key2, parameters[key2]);
      }
      return {
        headers,
        url: url2.toString()
      };
    }
    const apiHeaders = { authorization: `Bearer ${this.token}` };
    const url = new URL(`/api/v1/blobs${urlPath}`, this.apiURL ?? "https://api.netlify.com");
    for (const key2 in parameters) {
      url.searchParams.set(key2, parameters[key2]);
    }
    if (this.region) {
      url.searchParams.set("region", this.region);
    }
    if (storeName === void 0 || key === void 0) {
      return {
        headers: apiHeaders,
        url: url.toString()
      };
    }
    if (encodedMetadata) {
      apiHeaders[METADATA_HEADER_EXTERNAL] = encodedMetadata;
    }
    if (method === "head" || method === "delete") {
      return {
        headers: apiHeaders,
        url: url.toString()
      };
    }
    const res = await this.fetch(url.toString(), {
      headers: { ...apiHeaders, accept: SIGNED_URL_ACCEPT_HEADER },
      method
    });
    if (res.status !== 200) {
      throw await createBlobsInternalError(res, { edgeAccess: this.edgeAccess, method, storeName });
    }
    const { url: signedURL } = await res.json();
    const userHeaders = encodedMetadata ? { [METADATA_HEADER_INTERNAL]: encodedMetadata } : void 0;
    return {
      headers: userHeaders,
      url: signedURL
    };
  }
  async makeRequest({
    body,
    conditions = {},
    consistency,
    headers: extraHeaders,
    key,
    metadata,
    method,
    parameters,
    storeName
  }) {
    const { headers: baseHeaders = {}, url } = await this.getFinalRequest({
      consistency,
      key,
      metadata,
      method,
      parameters,
      storeName
    });
    const headers = {
      ...baseHeaders,
      ...extraHeaders
    };
    if (method === "put") {
      headers["cache-control"] = "max-age=0, stale-while-revalidate=60";
    }
    if ("onlyIfMatch" in conditions && conditions.onlyIfMatch) {
      headers["if-match"] = conditions.onlyIfMatch;
    } else if ("onlyIfNew" in conditions && conditions.onlyIfNew) {
      headers["if-none-match"] = "*";
    }
    const options = {
      body,
      headers,
      method
    };
    if (body instanceof ReadableStream) {
      options.duplex = "half";
    }
    const usesSignedUrl = !this.edgeURL && key !== void 0 && storeName !== void 0 && method !== "head" && method !== "delete";
    let getRetryUrl;
    if (usesSignedUrl) {
      getRetryUrl = async () => {
        const finalRequest = await this.getFinalRequest({ consistency, key, metadata, method, parameters, storeName });
        return finalRequest.url;
      };
    }
    return fetchAndRetry(this.fetch, url, options, void 0, getRetryUrl);
  }
};
var getClientOptions = (options, contextOverride) => {
  const context = contextOverride ?? getEnvironmentContext();
  const siteID = context.siteID ?? options.siteID;
  const token = context.token ?? options.token;
  if (!siteID || !token) {
    throw new MissingBlobsEnvironmentError(["siteID", "token"]);
  }
  if (options.region !== void 0 && !isValidRegion(options.region)) {
    throw new InvalidBlobsRegionError(options.region);
  }
  const clientOptions = {
    apiURL: context.apiURL ?? options.apiURL,
    consistency: options.consistency,
    edgeURL: context.edgeURL ?? options.edgeURL,
    fetch: options.fetch,
    region: options.region,
    siteID,
    token,
    uncachedEdgeURL: context.uncachedEdgeURL ?? options.uncachedEdgeURL
  };
  return clientOptions;
};

// node_modules/@netlify/blobs/dist/main.js
var LEGACY_STORE_INTERNAL_PREFIX = "netlify-internal/legacy-namespace/";
var STATUS_OK = 200;
var STATUS_PRE_CONDITION_FAILED = 412;
var STATUS_CONFLICT = 409;
var Store = class _Store {
  constructor(options) {
    this.client = options.client;
    if ("deployID" in options) {
      _Store.validateDeployID(options.deployID);
      let name = DEPLOY_STORE_PREFIX + options.deployID;
      if (options.name) {
        name += `:${options.name}`;
      }
      this.name = name;
    } else if (options.name.startsWith(LEGACY_STORE_INTERNAL_PREFIX)) {
      const storeName = options.name.slice(LEGACY_STORE_INTERNAL_PREFIX.length);
      _Store.validateStoreName(storeName);
      this.name = storeName;
    } else {
      _Store.validateStoreName(options.name);
      this.name = SITE_STORE_PREFIX + options.name;
    }
  }
  async delete(key) {
    const res = await this.client.makeRequest({ key, method: "delete", storeName: this.name });
    await discardBody(res);
    if (![200, 204, 404].includes(res.status)) {
      throw new BlobsInternalError(res, {
        edgeAccess: this.client.edgeAccess,
        method: "delete",
        storeName: this.name
      });
    }
  }
  async deleteAll() {
    let totalDeletedBlobs = 0;
    let hasMore = true;
    while (hasMore) {
      const res = await this.client.makeRequest({ method: "delete", storeName: this.name });
      if (res.status !== 200) {
        await discardBody(res);
        throw new BlobsInternalError(res, {
          edgeAccess: this.client.edgeAccess,
          method: "delete",
          storeName: this.name
        });
      }
      const data = await res.json();
      if (typeof data.blobs_deleted !== "number") {
        throw new BlobsInternalError(res);
      }
      totalDeletedBlobs += data.blobs_deleted;
      hasMore = typeof data.has_more === "boolean" && data.has_more;
    }
    return {
      deletedBlobs: totalDeletedBlobs
    };
  }
  async get(key, options) {
    return withSpan(options?.span, "blobs.get", async (span) => {
      const { consistency, type } = options ?? {};
      span?.setAttributes({
        "blobs.store": this.name,
        "blobs.key": key,
        "blobs.type": type,
        "blobs.method": "GET",
        "blobs.consistency": consistency
      });
      const res = await this.client.makeRequest({
        consistency,
        key,
        method: "get",
        storeName: this.name
      });
      span?.setAttributes({
        "blobs.response.body.size": res.headers.get("content-length") ?? void 0,
        "blobs.response.status": res.status
      });
      if (res.status === 404) {
        await discardBody(res);
        return null;
      }
      if (res.status !== 200) {
        await discardBody(res);
        throw new BlobsInternalError(res);
      }
      if (type === void 0 || type === "text") {
        return res.text();
      }
      if (type === "arrayBuffer") {
        return res.arrayBuffer();
      }
      if (type === "blob") {
        return res.blob();
      }
      if (type === "json") {
        return res.json();
      }
      if (type === "stream") {
        return res.body;
      }
      await discardBody(res);
      throw new BlobsInternalError(res);
    });
  }
  async getMetadata(key, options = {}) {
    return withSpan(options?.span, "blobs.getMetadata", async (span) => {
      span?.setAttributes({
        "blobs.store": this.name,
        "blobs.key": key,
        "blobs.method": "HEAD",
        "blobs.consistency": options.consistency
      });
      const res = await this.client.makeRequest({
        consistency: options.consistency,
        key,
        method: "head",
        storeName: this.name
      });
      span?.setAttributes({
        "blobs.response.status": res.status
      });
      if (res.status === 404) {
        return null;
      }
      if (res.status !== 200 && res.status !== 304) {
        throw new BlobsInternalError(res);
      }
      const etag = res?.headers.get("etag") ?? void 0;
      const metadata = getMetadataFromResponse(res);
      const result = {
        etag,
        metadata
      };
      return result;
    });
  }
  async getWithMetadata(key, options) {
    return withSpan(options?.span, "blobs.getWithMetadata", async (span) => {
      const { consistency, etag: requestETag, type } = options ?? {};
      const headers = requestETag ? { "if-none-match": requestETag } : void 0;
      span?.setAttributes({
        "blobs.store": this.name,
        "blobs.key": key,
        "blobs.method": "GET",
        "blobs.consistency": options?.consistency,
        "blobs.type": type,
        "blobs.request.etag": requestETag
      });
      const res = await this.client.makeRequest({
        consistency,
        headers,
        key,
        method: "get",
        storeName: this.name
      });
      const responseETag = res?.headers.get("etag") ?? void 0;
      span?.setAttributes({
        "blobs.response.body.size": res.headers.get("content-length") ?? void 0,
        "blobs.response.etag": responseETag,
        "blobs.response.status": res.status
      });
      if (res.status === 404) {
        await discardBody(res);
        return null;
      }
      if (res.status !== 200 && res.status !== 304) {
        await discardBody(res);
        throw new BlobsInternalError(res);
      }
      const metadata = getMetadataFromResponse(res);
      const result = {
        etag: responseETag,
        metadata
      };
      if (res.status === 304 && requestETag) {
        return { data: null, ...result };
      }
      if (type === void 0 || type === "text") {
        return { data: await res.text(), ...result };
      }
      if (type === "arrayBuffer") {
        return { data: await res.arrayBuffer(), ...result };
      }
      if (type === "blob") {
        return { data: await res.blob(), ...result };
      }
      if (type === "json") {
        return { data: await res.json(), ...result };
      }
      if (type === "stream") {
        return { data: res.body, ...result };
      }
      await discardBody(res);
      throw new Error(`Invalid 'type' property: ${type}. Expected: arrayBuffer, blob, json, stream, or text.`);
    });
  }
  list(options = {}) {
    return withSpan(options.span, "blobs.list", (span) => {
      span?.setAttributes({
        "blobs.store": this.name,
        "blobs.method": "GET",
        "blobs.list.paginate": options.paginate ?? false
      });
      const iterator = this.getListIterator(options);
      if (options.paginate) {
        return iterator;
      }
      return collectIterator(iterator).then(
        (items) => items.reduce(
          (acc, item) => ({
            blobs: [...acc.blobs, ...item.blobs],
            directories: [...acc.directories, ...item.directories]
          }),
          { blobs: [], directories: [] }
        )
      );
    });
  }
  async set(key, data, options = {}) {
    return withSpan(options.span, "blobs.set", async (span) => {
      span?.setAttributes({
        "blobs.store": this.name,
        "blobs.key": key,
        "blobs.method": "PUT",
        "blobs.data.size": typeof data == "string" ? data.length : data instanceof Blob ? data.size : data.byteLength,
        "blobs.data.type": typeof data == "string" ? "string" : data instanceof Blob ? "blob" : "arrayBuffer",
        "blobs.atomic": Boolean(options.onlyIfMatch ?? options.onlyIfNew)
      });
      _Store.validateKey(key);
      const conditions = _Store.getConditions(options);
      const res = await this.client.makeRequest({
        conditions,
        body: data,
        key,
        metadata: options.metadata,
        method: "put",
        storeName: this.name
      });
      const etag = res.headers.get("etag") ?? "";
      span?.setAttributes({
        "blobs.response.etag": etag,
        "blobs.response.status": res.status
      });
      if (conditions) {
        if (res.status === STATUS_PRE_CONDITION_FAILED || res.status === STATUS_CONFLICT) {
          await discardBody(res);
          return { modified: false };
        }
        if (res.ok) {
          await discardBody(res);
          return { etag, modified: true };
        }
        throw await createBlobsInternalError(res, {
          edgeAccess: this.client.edgeAccess,
          method: "put",
          storeName: this.name
        });
      }
      if (res.status === STATUS_OK) {
        await discardBody(res);
        return {
          etag,
          modified: true
        };
      }
      throw await createBlobsInternalError(res, {
        edgeAccess: this.client.edgeAccess,
        method: "put",
        storeName: this.name
      });
    });
  }
  async setJSON(key, data, options = {}) {
    return withSpan(options.span, "blobs.setJSON", async (span) => {
      span?.setAttributes({
        "blobs.store": this.name,
        "blobs.key": key,
        "blobs.method": "PUT",
        "blobs.data.type": "json",
        "blobs.atomic": Boolean(options.onlyIfMatch ?? options.onlyIfNew)
      });
      _Store.validateKey(key);
      const conditions = _Store.getConditions(options);
      const payload = JSON.stringify(data);
      const headers = {
        "content-type": "application/json"
      };
      const res = await this.client.makeRequest({
        conditions,
        body: payload,
        headers,
        key,
        metadata: options.metadata,
        method: "put",
        storeName: this.name
      });
      const etag = res.headers.get("etag") ?? "";
      span?.setAttributes({
        "blobs.response.etag": etag,
        "blobs.response.status": res.status
      });
      if (conditions) {
        if (res.status === STATUS_PRE_CONDITION_FAILED || res.status === STATUS_CONFLICT) {
          await discardBody(res);
          return { modified: false };
        }
        if (res.ok) {
          await discardBody(res);
          return { etag, modified: true };
        }
        throw await createBlobsInternalError(res, {
          edgeAccess: this.client.edgeAccess,
          method: "put",
          storeName: this.name
        });
      }
      if (res.status === STATUS_OK) {
        await discardBody(res);
        return {
          etag,
          modified: true
        };
      }
      throw await createBlobsInternalError(res, {
        edgeAccess: this.client.edgeAccess,
        method: "put",
        storeName: this.name
      });
    });
  }
  static formatListResultBlob(result) {
    if (!result.key) {
      return null;
    }
    return {
      etag: result.etag,
      key: result.key
    };
  }
  static getConditions(options) {
    if ("onlyIfMatch" in options && "onlyIfNew" in options) {
      throw new Error(
        `The 'onlyIfMatch' and 'onlyIfNew' options are mutually exclusive. Using 'onlyIfMatch' will make the write succeed only if there is an entry for the key with the given content, while 'onlyIfNew' will make the write succeed only if there is no entry for the key.`
      );
    }
    if ("onlyIfMatch" in options && options.onlyIfMatch) {
      if (typeof options.onlyIfMatch !== "string") {
        throw new Error(`The 'onlyIfMatch' property expects a string representing an ETag.`);
      }
      return {
        onlyIfMatch: options.onlyIfMatch
      };
    }
    if ("onlyIfNew" in options && options.onlyIfNew) {
      if (typeof options.onlyIfNew !== "boolean") {
        throw new Error(
          `The 'onlyIfNew' property expects a boolean indicating whether the write should fail if an entry for the key already exists.`
        );
      }
      return {
        onlyIfNew: true
      };
    }
  }
  static validateKey(key) {
    if (key === "") {
      throw new Error("Blob key must not be empty.");
    }
    if (key.startsWith("/") || key.startsWith("%2F")) {
      throw new Error("Blob key must not start with forward slash (/).");
    }
    if (new TextEncoder().encode(key).length > 600) {
      throw new Error(
        "Blob key must be a sequence of Unicode characters whose UTF-8 encoding is at most 600 bytes long."
      );
    }
  }
  static validateDeployID(deployID) {
    if (!/^\w{1,24}$/.test(deployID)) {
      throw new Error(`'${deployID}' is not a valid Netlify deploy ID.`);
    }
  }
  static validateStoreName(name) {
    if (name.includes("/") || name.includes("%2F")) {
      throw new Error("Store name must not contain forward slashes (/).");
    }
    if (new TextEncoder().encode(name).length > 64) {
      throw new Error(
        "Store name must be a sequence of Unicode characters whose UTF-8 encoding is at most 64 bytes long."
      );
    }
  }
  getListIterator(options) {
    const { client, name: storeName } = this;
    const parameters = {};
    if (options?.prefix) {
      parameters.prefix = options.prefix;
    }
    if (options?.directories) {
      parameters.directories = "true";
    }
    return {
      [Symbol.asyncIterator]() {
        let currentCursor = null;
        let done = false;
        return {
          async next() {
            return withSpan(options?.span, "blobs.list.next", async (span) => {
              span?.setAttributes({
                "blobs.store": storeName,
                "blobs.method": "GET",
                "blobs.list.paginate": options?.paginate ?? false,
                "blobs.list.done": done,
                "blobs.list.cursor": currentCursor ?? void 0
              });
              if (done) {
                return { done: true, value: void 0 };
              }
              const nextParameters = { ...parameters };
              if (currentCursor !== null) {
                nextParameters.cursor = currentCursor;
              }
              const res = await client.makeRequest({
                method: "get",
                parameters: nextParameters,
                storeName
              });
              span?.setAttributes({
                "blobs.response.status": res.status
              });
              let blobs = [];
              let directories = [];
              if (![200, 204, 404].includes(res.status)) {
                await discardBody(res);
                throw new BlobsInternalError(res);
              }
              if (res.status === 404) {
                await discardBody(res);
                done = true;
              } else {
                const page = await res.json();
                if (page.next_cursor) {
                  currentCursor = page.next_cursor;
                } else {
                  done = true;
                }
                blobs = (page.blobs ?? []).map(_Store.formatListResultBlob).filter(Boolean);
                directories = page.directories ?? [];
              }
              return {
                done: false,
                value: {
                  blobs,
                  directories
                }
              };
            });
          }
        };
      }
    };
  }
};
var getDeployStoreRegion = (clientOptions, context) => {
  if (clientOptions.region) {
    return clientOptions.region;
  }
  if (clientOptions.edgeURL || clientOptions.uncachedEdgeURL) {
    if (!context.primaryRegion) {
      throw new Error(
        "When accessing a deploy store, the Netlify Blobs client needs to be configured with a region, and one was not found in the environment. To manually set the region, set the `region` property in the store options. If you are using the Netlify CLI, you may have an outdated version; run `npm install -g netlify-cli@latest` to update and try again."
      );
    }
    return context.primaryRegion;
  }
  return REGION_AUTO;
};
var getStore = (input, options) => {
  if (typeof input === "string") {
    const contextOverride = options?.siteID && options?.token ? { siteID: options?.siteID, token: options?.token } : void 0;
    const clientOptions = getClientOptions(options ?? {}, contextOverride);
    const client = new Client(clientOptions);
    return new Store({ client, name: input });
  }
  if (typeof input?.name === "string") {
    const { name } = input;
    const contextOverride = input?.siteID && input?.token ? { siteID: input?.siteID, token: input?.token } : void 0;
    const clientOptions = getClientOptions(input, contextOverride);
    if (!name) {
      throw new MissingBlobsEnvironmentError(["name"]);
    }
    const client = new Client(clientOptions);
    return new Store({ client, name });
  }
  if (typeof input?.deployID === "string") {
    const context = getEnvironmentContext();
    const clientOptions = getClientOptions(input, context);
    const { deployID } = input;
    if (!deployID) {
      throw new MissingBlobsEnvironmentError(["deployID"]);
    }
    clientOptions.region = getDeployStoreRegion(clientOptions, context);
    const client = new Client(clientOptions);
    return new Store({ client, deployID });
  }
  throw new Error(
    "The `getStore` method requires the name of the store as a string or as the `name` property of an options object"
  );
};

// fn/base.mjs
var env = (k, d = "") => typeof process !== "undefined" && process.env && process.env[k] || d;
function openStore(name) {
  const f = globalThis.__STORE_FACTORY__;
  return f ? f(name) : getStore({ name, consistency: "strong" });
}
var contentStore = () => openStore("handimak-contenu");
var todayParis = (d = /* @__PURE__ */ new Date()) => new Intl.DateTimeFormat("fr-CA", { timeZone: "Europe/Paris", year: "numeric", month: "2-digit", day: "2-digit" }).format(d);

// fn/contenu.mjs
var SECTIONS = Object.keys(contenu_default);
async function readDoc() {
  return await contentStore().get("site", { type: "json" }) || { sections: {}, textes: {} };
}
function resolve(doc) {
  const out = {};
  for (const s of SECTIONS) out[s] = doc.sections[s] ? doc.sections[s].v : contenu_default[s];
  return out;
}

// fn/rendu.mjs
var esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
var paras = (t) => String(t || "").split(/\n{2,}/).filter((x) => x.trim()).map((x) => `<p>${esc(x.trim()).replace(/\n/g, "<br>")}</p>`).join("");
var COL = ["c1", "c2", "c3", "c4", "c5"];
var icon = (n, i) => `<div class="ico ${COL[i % 5]}"><svg aria-hidden="true"><use href="#i-${esc(n)}"/></svg></div>`;
var D = (iso, o) => (/* @__PURE__ */ new Date(iso + "T12:00:00Z")).toLocaleDateString("fr-FR", { timeZone: "UTC", ...o });
var cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
var longDate = (iso) => cap(D(iso, { weekday: "long", day: "numeric", month: "long", year: "numeric" })).replace(/ 1 /, " 1er ");
var heure = (h) => h ? ` \xE0 ${+h.slice(0, 2)} h${h.slice(3) === "00" ? "" : " " + h.slice(3)}` : "";
var ext = (u) => /^https?:/.test(u) ? ' target="_blank" rel="noopener"' : "";
var tel = (t) => {
  const d = String(t).replace(/\D/g, "");
  return /^0\d{9}$/.test(d) ? "+33" + d.slice(1) : (String(t).trim().startsWith("+") ? "+" : "") + d;
};
var mail = (e) => `<a href="mailto:${esc(e)}">${esc(e)}</a>`;
var photo = (src, alt, cls = "cardimg") => src ? `<a class="${cls}" href="${esc(src)}" data-zoom><img src="${esc(src)}" alt="${esc(alt)}" loading="lazy"></a>` : "";
var isPast = (e, now = /* @__PURE__ */ new Date()) => e.passe || !!e.date && e.date < todayParis(now);
function split(evs, now = /* @__PURE__ */ new Date()) {
  const next = evs.filter((e) => !isPast(e, now)).sort((a, b) => (a.date || "9999").localeCompare(b.date || "9999"));
  const past = evs.filter((e) => isPast(e, now));
  const dated = past.filter((e) => e.date).sort((a, b) => b.date.localeCompare(a.date));
  return { next, past: [...dated, ...past.filter((e) => !e.date)] };
}
var quand = (e) => e.date ? longDate(e.date) + heure(e.heure) : e.quand;
function evCard(e, i, past) {
  const when = past && e.date ? cap(D(e.date, { month: "long", year: "numeric" })) : quand(e);
  return `<article class="card reveal">${e.image ? photo(e.image, e.titre) : icon(e.picto, i)}${when ? `<span class="tag">${esc(when)}</span>` : ""}<h3>${esc(e.titre)}</h3>${!past && e.lieu ? `<p class="meta">\u{1F4CD} ${esc(e.lieu)}</p>` : ""}${paras(e.texte)}${!past && e.lien ? `<p><a class="btn sm" href="${esc(e.lien)}" target="_blank" rel="noopener">S'inscrire</a></p>` : ""}</article>`;
}
var newsCard = (n) => `<article class="card reveal">${photo(n.image, n.titre)}<span class="tag">${esc(longDate(n.date).replace(/^\S+ /, ""))}</span><h3>${esc(n.titre)}</h3>${paras(n.texte)}${n.lien ? `<p><a href="${esc(n.lien)}"${ext(n.lien)}>En savoir plus</a></p>` : ""}</article>`;
var partCard = (p, i) => `<article class="card reveal">${p.image ? `<img class="plogo" src="${esc(p.image)}" alt="Logo ${esc(p.nom)}" loading="lazy">` : icon(/parrain/i.test(p.type) ? "note" : /commer/i.test(p.type) ? "ble" : "coeur", i)}${p.type ? `<span class="tag">${esc(p.type)}</span>` : ""}<h3>${esc(p.nom)}</h3>${paras(p.texte)}${p.lien ? `<p><a href="${esc(p.lien)}" target="_blank" rel="noopener">Voir le site</a></p>` : ""}</article>`;
var newsSorted = (c) => [...c.actualites].sort((a, b) => b.date.localeCompare(a.date));
function collecte(c) {
  const m = +c.infos.collecteMontant, o = +c.infos.collecteObjectif;
  if (!o) return "";
  const pct = Math.min(100, Math.round(m / o * 100));
  return `<div class="collecte"><h3>Collecte en cours</h3><div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" aria-label="Avancement de la collecte"><i style="width:${pct}%"></i></div><p><strong>${m.toLocaleString("fr-FR")} \u20AC</strong> r\xE9unis sur ${o.toLocaleString("fr-FR")} \u20AC (${pct} %)</p></div>`;
}
function prochain(c, now) {
  const { next } = split(c.evenements, now);
  if (!next.length) return "";
  const e = next[0], a = c.affiche, col = collecte(c);
  let count = "";
  if (e.date) {
    const guess = /* @__PURE__ */ new Date(`${e.date}T${e.heure || "00:00"}:00Z`);
    const shown = /* @__PURE__ */ new Date(guess.toLocaleString("en-US", { timeZone: "Europe/Paris" }) + " UTC");
    const at = new Date(guess.getTime() - (shown.getTime() - guess.getTime()));
    if (at > now) count = `<div class="countdown" data-to="${at.toISOString()}" role="timer" aria-label="Compte \xE0 rebours avant l'\xE9v\xE9nement">${["jours", "heures", "minutes", "secondes"].map((x) => `<div><b>--</b><span>${x}</span></div>`).join("")}</div>`;
  }
  const side = col ? `<div class="card reveal" style="background:var(--cream)">${icon("coeur", 2)}${col}<p><a class="btn sm" href="/faire-un-don.html">\u2665 Participer \xE0 la collecte</a></p></div>` : e.image ? `<div class="reveal">${photo(e.image, e.titre, "poster")}</div>` : `<div class="card reveal" style="background:var(--cream)">${icon("coeur", 2)}<h3>Soutenez nos actions</h3><p>Un don, une adh\xE9sion \xE0 10 \u20AC ou quelques heures de votre temps : chaque geste compte.</p><p><a class="btn sm" href="/faire-un-don.html">\u2665 Je soutiens l'association</a></p></div>`;
  return `<section><div class="wrap next"><div class="reveal"><p class="eyebrow">Prochain rendez-vous</p><h2>${esc(e.titre)}</h2><p class="meta">${[quand(e), e.lieu].filter(Boolean).map(esc).join(" \xB7 ")}</p>${count}${paras(e.texte)}<p class="cta">${e.lien ? `<a class="btn sm" href="${esc(e.lien)}" target="_blank" rel="noopener">S'inscrire</a>` : ""}<a class="btn alt sm" href="/evenements.html">Tous les \xE9v\xE9nements</a></p></div>${side}</div></section>`;
}
function affiche(c) {
  const a = c.affiche;
  if (!a.visible) return "";
  return `<section class="tint"><div class="wrap ${a.image ? "split" : ""}" style="align-items:center">${a.image ? `<figure class="reveal" style="margin:0">${photo(a.image, a.alt || a.titre, "poster")}<figcaption class="meta">Cliquez sur l'affiche pour l'agrandir</figcaption></figure>` : ""}<div class="reveal">${a.surtitre ? `<p class="eyebrow">${esc(a.surtitre)}</p>` : ""}<h2>${esc(a.titre)}</h2>${paras(a.texte)}${a.phrase ? `<p class="quote" style="font-size:1.4rem">${esc(a.phrase)}</p>` : ""}<p class="cta"><a class="btn" href="/faire-un-don.html">\u2665 Soutenir l'association</a></p></div></div></section>`;
}
function galerie(c) {
  const g = c.galerie.filter((x) => x.photos.length);
  if (!g.length) return '<p class="lead">Les photos arrivent bient\xF4t.</p>';
  return g.map((x) => `<section class="album"><h2>${esc(x.titre)}</h2>${paras(x.texte)}<div class="photos">${x.photos.map((p) => photo(p.src, p.alt || x.titre, "shot")).join("")}</div></section>`).join("");
}
var contacts = (c, sep) => c.infos.contacts.map((k) => `${esc(k.nom)}${k.role ? ", " + esc(k.role.toLowerCase()) : ""}${k.tel ? ` : <a href="tel:${esc(tel(k.tel))}">${esc(k.tel)}</a>` : ""}`).join(sep);
var annees = (now) => {
  const [y, m, d] = todayParis(now).split("-").map(Number);
  return y - 2023 - (m === 1 && d < 5 ? 1 : 0);
};
var helloasso = (u, t) => u ? `<p><a class="btn coral" href="${esc(u)}" target="_blank" rel="noopener">${t}</a></p>` : "";
var SLOTS = {
  prochain: ["evenements", prochain],
  "ev-accueil": ["evenements", (c, n) => split(c.evenements, n).next.slice(1, 4).map((e, i) => evCard(e, i)).join("") || "<p>Suivez nos actualit\xE9s : de nouveaux projets arrivent bient\xF4t.</p>"],
  "ev-avenir": ["evenements", (c, n) => split(c.evenements, n).next.map((e, i) => evCard(e, i)).join("") || "<p>De nouveaux \xE9v\xE9nements arrivent bient\xF4t.</p>"],
  "ev-passes": ["evenements", (c, n) => split(c.evenements, n).past.map((e, i) => evCard(e, i, true)).join("")],
  "actus-3": ["actualites", (c) => newsSorted(c).slice(0, 3).map(newsCard).join("")],
  actus: ["actualites", (c) => newsSorted(c).map(newsCard).join("") || "<p>Les actualit\xE9s arrivent bient\xF4t.</p>"],
  affiche: ["affiche", affiche],
  galerie: ["galerie", galerie],
  "part-3": ["partenaires", (c) => c.partenaires.filter((p) => !/^AEPH/.test(p.nom)).slice(0, 3).map(partCard).join("")],
  part: ["partenaires", (c) => c.partenaires.filter((p) => !/^AEPH/.test(p.nom)).map(partCard).join("")],
  chiffres: ["chiffres", (c, n) => c.chiffres.map((k) => {
    const v = k.valeur === "auto" ? String(annees(n)) : k.valeur;
    return `<div class="stat reveal"><b${/^\d+$/.test(v) ? ` data-n="${v}"` : ""}>${/^\d+$/.test(v) ? (+v).toLocaleString("fr-FR") : esc(v)}</b><strong>${esc(k.libelle)}</strong><small>${esc(k.note)}</small></div>`;
  }).join("")],
  collecte: ["infos", collecte],
  annee: ["", (c, n) => todayParis(n).slice(0, 4)],
  email: ["infos", (c) => mail(c.infos.email)],
  cheque: ["infos", (c) => c.infos.cheque ? `<p><strong>Ch\xE8que \xE0 l'ordre de :</strong> ${esc(c.infos.cheque)}</p>` : ""],
  "btn-don": ["infos", (c) => helloasso(c.infos.lienDon, "Donner en ligne sur HelloAsso")],
  "btn-adhesion": ["infos", (c) => helloasso(c.infos.lienAdhesion, "Adh\xE9rer en ligne sur HelloAsso")],
  "facebook-pied": ["infos", (c) => c.infos.facebook ? `<h2 style="margin-top:1rem">Suivez-nous</h2><ul><li><a href="${esc(c.infos.facebook)}" rel="noopener" target="_blank">Facebook (nouvel onglet)</a></li></ul>` : ""],
  "facebook-actus": ["infos", (c) => c.infos.facebook ? `<a class="btn alt" href="${esc(c.infos.facebook)}" target="_blank" rel="noopener">Suivez-nous sur Facebook</a>` : ""],
  "coord-pied": ["infos", (c) => `<address style="font-style:normal"><strong>Local et rencontres :</strong><br>${esc(c.infos.local)}<br><strong>Adresse postale :</strong><br>${esc(c.infos.postale)}<br>${mail(c.infos.email)}<br>${contacts(c, "<br>")}</address>`],
  "coord-contact": ["infos", (c) => `<ul class="list"><li><strong>Local et rencontres :</strong> ${esc(c.infos.local)} (ateliers et accueil des familles)</li><li><strong>Adresse postale :</strong> ${esc(c.infos.postale)} (pas de bo\xEEte aux lettres au local)</li><li><strong>E-mail :</strong> ${mail(c.infos.email)}</li>${c.infos.contacts.map((k) => `<li><strong>${esc(k.nom)}${k.role ? ", " + esc(k.role.toLowerCase()) : ""} :</strong> <a href="tel:${esc(tel(k.tel))}">${esc(k.tel)}</a></li>`).join("")}${c.infos.facebook ? `<li><strong>Facebook :</strong> <a href="${esc(c.infos.facebook)}" target="_blank" rel="noopener">Notre page (nouvel onglet)</a></li>` : ""}</ul>`],
  "coord-mentions": ["infos", (c) => `<li><strong>Si\xE8ge et adresse postale :</strong> ${esc(c.infos.postale)}</li><li><strong>Local :</strong> ${esc(c.infos.local)}</li><li><strong>Contact :</strong> ${mail(c.infos.email)}</li>`]
};
function renderPage(tpl, contenu, textes, { edit = false, now = /* @__PURE__ */ new Date() } = {}) {
  let out = "";
  for (const t of tpl) {
    if (typeof t === "string") out += t;
    else if (t.a) out += edit ? ` data-k="${t.a}"` : "";
    else if (t.k) out += Object.prototype.hasOwnProperty.call(textes, t.k) ? textes[t.k] : t.h;
    else {
      const [de, f] = SLOTS[t.s];
      const h = f(contenu, now);
      out += edit && de ? `<div data-de="${de}" style="display:contents">${h}</div>` : h;
    }
  }
  if (!edit) out = out.replace(/>[^<]+</g, (m) => m.replace(/ (?=[»:;!?€])/g, "\xA0").replace(/« /g, "\xAB\xA0"));
  return out.replaceAll("%%DON%%", esc(contenu.documents.don)).replaceAll("%%ADH%%", esc(contenu.documents.adhesion));
}

// fn/auth.mjs
import { createHmac, randomBytes, scrypt as _scrypt, timingSafeEqual, createHash } from "node:crypto";
import { promisify } from "node:util";
var scrypt = promisify(_scrypt);
var COOKIE = "handimak_admin";
var SESSION_MS = 12 * 60 * 60 * 1e3;
var sign = (secret, data) => createHmac("sha256", secret).update(data).digest("base64url");
function readSession(req) {
  const secret = env("SESSION_SECRET");
  if (!secret) return null;
  const cookie = req.headers.get("cookie") || "";
  const m = cookie.match(new RegExp(`(?:^|;\\s*)${COOKIE}=([^;]+)`));
  if (!m) return null;
  const [payload, sig] = m[1].split(".");
  if (!payload || !sig) return null;
  const good = sign(secret, payload);
  const a = Buffer.from(sig), b = Buffer.from(good);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  try {
    const s = JSON.parse(Buffer.from(payload, "base64url").toString());
    return s.exp > Date.now() ? s : null;
  } catch {
    return null;
  }
}
var WINDOW_MS = 15 * 60 * 1e3;
var clientIp = (req, context) => context && context.ip || req.headers.get("x-nf-client-connection-ip") || (req.headers.get("x-forwarded-for") || "").split(",")[0].trim();

// fn/stats.mjs
import { createHash as createHash2 } from "node:crypto";
var statsStore = () => openStore("handimak-visites");
var BOT = /bot|crawl|spider|slurp|scan|curl|wget|python|java\/|go-http|axios|node-fetch|headless|phantom|preview|facebookexternalhit|embedly|monitor|uptime|lighthouse|pingdom|semrush|ahrefs|bytespider|gptbot|claude|perplexity|chatgpt|petalbot|yandex|baidu/i;
var dayKey = (d = /* @__PURE__ */ new Date()) => new Intl.DateTimeFormat("fr-CA", { timeZone: "Europe/Paris", year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
function isHuman(req) {
  const ua = req.headers.get("user-agent") || "";
  if (!/^Mozilla\//.test(ua) || BOT.test(ua)) return false;
  if (!req.headers.get("accept-language")) return false;
  const mode = req.headers.get("sec-fetch-mode");
  if (mode && mode !== "navigate") return false;
  return req.method === "GET";
}
async function recordView({ req, ip, page }) {
  const day = dayKey();
  const fp = createHash2("sha256").update(`${day}|${ip || ""}|${req.headers.get("user-agent") || ""}|${env("SESSION_SECRET") || "handimak"}`).digest("hex").slice(0, 10);
  const st = statsStore();
  const key = `v:${day}`;
  const rec = await st.get(key, { type: "json" }) || { views: 0, pages: {}, fp: [] };
  rec.views += 1;
  const k = page;
  rec.pages[k] = (rec.pages[k] || 0) + 1;
  if (!rec.fp.includes(fp)) rec.fp.push(fp);
  await st.setJSON(key, rec);
}

// fn/page.mjs
var pageKey = (path) => path.replace(/\/+$/, "").replace(/^\//, "").replace(/\.html$/, "") || "index";
var page_default = async (req, context) => {
  const u = new URL(req.url), key = pageKey(u.pathname), tpl = Object.prototype.hasOwnProperty.call(templates_default, key) ? templates_default[key] : null;
  if (!tpl) return new Response("Page introuvable", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  const admin = !!readSession(req), edit = admin && u.searchParams.get("edit") === "1";
  let doc = { sections: {}, textes: {} };
  try {
    doc = await readDoc();
  } catch (e) {
    console.error("Contenu illisible, version d\u2019origine affich\xE9e :", e && e.message);
  }
  const html = renderPage(tpl, resolve(doc), doc.textes[key] || {}, { edit });
  if (!admin && isHuman(req)) {
    const job = recordView({ req, ip: clientIp(req, context), page: key }).catch((e) => console.error("Comptage impossible :", e && e.message));
    if (context && typeof context.waitUntil === "function") context.waitUntil(job);
    else await job;
  }
  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": edit ? "no-store" : "public, max-age=0, must-revalidate", "X-Content-Type-Options": "nosniff", "X-Frame-Options": "SAMEORIGIN", "Referrer-Policy": "strict-origin-when-cross-origin" } });
};
export {
  page_default as default,
  pageKey
};
