#!/usr/bin/env python3
"""Génère les pages HTML du site Toum Porte Océane (en-tête et pied de page communs).
Usage : python3 tpo-build/build.py   — les contenus se modifient dans tpo-site/data/data.js"""
import os, html
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "tpo-site")
SITE = "Toum Porte Océane"
E = html.escape
NT = '<span class="sr"> (nouvel onglet)</span>'

NAV = [("index.html", "Accueil"), ("association.html", "L'association"), ("tai-chi-chuan.html", "Le Tai Chi Chuan"),
       ("cours-planning.html", "Cours & planning"), ("tarifs-inscription.html", "Tarifs & inscription"),
       ("stages-evenements.html", "Stages & événements"), ("galerie.html", "Galerie"), ("actualites.html", "Actualités"),
       ("nous-rejoindre.html", "Nous rejoindre")]

CURVE = '<svg class="curve" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true"><path fill="currentColor" d="M0 60V34C240 2 480 2 720 28s480 30 720-4v36z"/></svg>'


def header(cur):
    items = ""
    for href, label in NAV:
        cta = ' class="cta"' if href == "nous-rejoindre.html" else ""
        ac = ' aria-current="page"' if href == cur else ""
        items += f'<li{cta}><a href="{href}"{ac}>{E(label)}</a></li>\n'
    return f'''<a class="skip" href="#contenu">Aller au contenu</a>
<header class="site-header"><div class="wrap nav">
<a class="brand" href="index.html" aria-label="{SITE}, accueil"><span class="logo"><img class="l-light" src="img/vague-claire.png" alt="" width="92" height="28"><img class="l-dark" src="img/vague.png" alt="" width="92" height="28"></span><b>{SITE}</b></a>
<button class="burger" aria-expanded="false" aria-controls="menu" aria-label="Ouvrir le menu"><i></i><i></i></button>
<nav class="main" aria-label="Navigation principale"><ul id="menu" class="menu">
{items}</ul></nav></div></header>'''


FOOTER = f'''<footer class="site-footer"><div class="wrap">
<p class="bigname" aria-hidden="true">Toum Porte Océane</p>
<div class="foot-grid">
<div><img class="foot-logo" src="img/vague-claire.png" alt="Toum Porte Océane" width="190" height="58" loading="lazy">
<p>Association de Taichi Chuan, style Yang de Maître Tung Kai Ying. Affiliée à la Fédération Française des Arts Énergétiques et Martiaux Chinois.</p></div>
<div><h2>Contact</h2><ul>
<li>Liliane Lapomme<br><a href="tel:+33689866484">06 89 86 64 84</a></li>
<li><a href="mailto:lilianelapomme@gmail.com">lilianelapomme@gmail.com</a></li>
<li>Trésorerie : Nathalie Ménakovski<br><a href="tel:+33619697959">06 19 69 79 59</a></li></ul></div>
<div><h2>Le site</h2><ul>
<li><a href="association.html">L'association</a></li><li><a href="tai-chi-chuan.html">Le Tai Chi Chuan</a></li>
<li><a href="cours-planning.html">Cours &amp; planning</a></li><li><a href="tarifs-inscription.html">Tarifs &amp; inscription</a></li>
<li><a href="stages-evenements.html">Stages &amp; événements</a></li><li><a href="galerie.html">Galerie</a></li>
<li><a href="actualites.html">Actualités</a></li><li><a href="nous-rejoindre.html">Nous rejoindre</a></li></ul></div>
<div><h2>Le réseau</h2><ul>
<li><a href="https://toum.asso.fr/" target="_blank" rel="noopener">Associations Toum{NT}</a></li>
<li><a href="https://www.tungkaiying.com" target="_blank" rel="noopener">Maître Tung Kai Ying{NT}</a></li>
<li><a href="https://www.ffaemc.fr" target="_blank" rel="noopener">FFAEMC{NT}</a></li>
<li><a href="mentions-legales.html">Mentions légales</a></li></ul>
<p style="margin-top:1rem;font-size:.92rem">Réseaux sociaux : liens à ajouter ici dès leur création.</p></div>
</div>
<div class="copy"><span>© 2026 Toum Porte Océane. Salles mises à disposition par les municipalités.</span><a href="mentions-legales.html">Mentions légales</a></div>
</div></footer>
<div class="mbar"><a href="tel:+33689866484">Appeler</a><a href="nous-rejoindre.html">Venir essayer</a></div>'''


def page(fname, title, desc, body, hero=None, img=None, extra_end=""):
    top = ""
    if hero:
        eyebrow, h1, lead = hero
        ph = f'<div class="ph"><img src="{img}" alt=""></div>' if img else ""
        top = f'''<div class="page-hero dark"><canvas data-ribbons="16" aria-hidden="true"></canvas>
<img class="calli" src="img/calligraphie.png" alt="" aria-hidden="true">
<div class="wrap"><span class="eyebrow">{eyebrow}</span><h1 data-split>{h1}</h1><p>{lead}</p></div>{ph}{CURVE}</div>'''
    return f'''<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{E(title)}</title>
<meta name="description" content="{E(desc)}">
<meta property="og:title" content="{E(title)}"><meta property="og:description" content="{E(desc)}"><meta property="og:type" content="website"><meta property="og:image" content="img/groupe-parc.jpg">
<meta name="theme-color" content="#0b1b2e">
<link rel="icon" type="image/png" href="img/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Fraunces:ital,opsz,wght@0,9..144,300..600;1,9..144,300..600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="css/style.css">
</head><body>
{header(fname)}
<main id="contenu">
{top}{body}
</main>
{FOOTER}
{extra_end}
<script src="data/data.js"></script><script src="js/main.js"></script>
</body></html>'''


def write(name, content):
    with open(os.path.join(OUT, name), "w", encoding="utf-8") as f:
        f.write(content)


CTA = '''<section class="cta dark"><img class="ros" src="img/rosace.png" alt="" aria-hidden="true">
<div class="narrow rv"><span class="eyebrow">Première séance</span><h2>Venez <em>essayer.</em></h2>
<p class="lead">Une tenue souple, un peu de curiosité, et c'est tout. Contactez-nous pour convenir d'une séance dans l'un de nos trois lieux.</p>
<div class="btn-row"><a class="btn btn-primary" href="nous-rejoindre.html">Demander une séance d'essai</a><a class="btn btn-ghost" href="cours-planning.html">Voir les horaires</a></div></div></section>'''

MARQUEE_WORDS = ["Lenteur", "Souffle", "Équilibre", "Patience", "Geste juste", "Yin & Yang", "Présence", "Fluidité"]
MARQUEE = '<div class="marquee" aria-hidden="true"><div>' + "".join(f"<span>{w}</span>" for w in MARQUEE_WORDS * 2) + "</div></div>"

MAP = '''<div class="map rv" id="territoire">
<svg viewBox="0 0 600 420" role="group" aria-label="Carte stylisée des trois lieux de pratique, de la forêt de Chizé à l'océan">
<defs><linearGradient id="sea" x1="0" x2="1"><stop offset="0" stop-color="#2a6aa0"/><stop offset="1" stop-color="#7dbbd9"/></linearGradient></defs>
<rect width="600" height="420" fill="url(#sea)"/>
<g class="sea"><path d="M-10 60q20-10 40 0t40 0t40 0t40 0"/><path d="M-10 130q20-10 40 0t40 0t40 0"/><path d="M-10 210q20-10 40 0t40 0t40 0t40 0"/><path d="M-10 290q20-10 40 0t40 0t40 0"/><path d="M-10 370q20-10 40 0t40 0t40 0t40 0"/></g>
<path d="M600 0H178C150 55 92 105 106 168c10 46 46 80 32 132-10 38 12 82 22 120h440z" fill="#f1ead8"/>
<path d="M106 168c10 46 46 80 32 132-10 38 12 82 22 120" fill="none" stroke="#fff" stroke-width="5" opacity=".7"/>
<path d="M452 112C380 92 300 120 236 96 190 80 150 92 128 108" fill="none" stroke="#8cc3de" stroke-width="3" stroke-linecap="round" opacity=".8"/>
<g fill="#2f6b52" opacity=".85"><circle cx="486" cy="268" r="11"/><circle cx="508" cy="282" r="14"/><circle cx="534" cy="266" r="12"/><circle cx="522" cy="300" r="10"/><circle cx="548" cy="290" r="9"/><circle cx="494" cy="296" r="8"/></g>
<path class="route" d="M150 316C240 300 330 190 452 112c40 30 56 80 56 124"/>
<text class="lbl sea-l" x="44" y="250" transform="rotate(-90 44 250)">Océan Atlantique</text>
<text class="lbl" x="250" y="76">Marais poitevin</text>
<g id="pins"></g>
</svg></div>'''

# ---------------- ACCUEIL ----------------
home = f'''<section class="hero dark"><canvas data-ribbons="30" aria-hidden="true"></canvas>
<span class="side-note" aria-hidden="true">Niort · Forêt de Chizé · Châtelaillon-Plage</span>
<div class="wrap hero-grid">
<div><span class="eyebrow">Taichi Chuan · style Yang, école Tung</span>
<h1 data-split>Entre forêt et océan, l'art du <em>geste lent.</em></h1>
<p class="lead">Depuis plus de 40 ans, Toum Porte Océane transmet le Taichi Chuan à Niort, en forêt de Chizé et à Châtelaillon-Plage. À tout âge, à son rythme.</p>
<div class="btn-row"><a class="btn btn-primary" href="nous-rejoindre.html">Venir essayer</a><a class="btn btn-ghost" href="cours-planning.html">Cours et horaires</a></div></div>
<div class="hero-art" aria-hidden="true"><img class="calli" src="img/calligraphie.png" alt="">
<div class="moon"><img class="ph" src="img/groupe-parc.jpg" alt=""><img class="ros" src="img/rosace.png" alt=""></div></div>
</div>
<div class="next" id="next"><div class="wrap">
<span class="lbl" id="next-label">Prochaine séance</span>
<div><h2 id="next-title">…</h2><p id="next-sub"></p></div>
<div class="countdown" role="timer" aria-label="Temps restant avant la prochaine séance"><div><b id="cd-d">00</b><span>jours</span></div><div><b id="cd-h">00</b><span>heures</span></div><div><b id="cd-m">00</b><span>min</span></div><div><b id="cd-s">00</b><span>sec</span></div></div>
<a id="next-link" class="link" href="cours-planning.html">Détails</a>
</div></div></section>
{MARQUEE}

<section class="manifesto"><div class="wrap split">
<div><span class="eyebrow">L'esprit de la pratique</span>
<p class="big">C'est une école de patience et de découverte de soi, qui apprend à se centrer et à s'ouvrir à l'autre à travers les infinies richesses de la quête du geste juste.</p>
<cite>Brochure de l'association</cite>
<div class="btn-row"><a class="btn btn-ghost" href="tai-chi-chuan.html">Découvrir le Tai Chi Chuan</a></div></div>
<div class="pair rv"><img class="float-ros" src="img/rosace.png" alt="" aria-hidden="true">
<div class="arch"><img src="img/pratique-4.jpg" alt="Pratiquante en posture basse dans un jardin de bambous" loading="lazy"></div>
<div class="arch"><img src="img/pratique-2.jpg" alt="Pratiquante, les mains en position de garde" loading="lazy"></div></div>
</div></section>

<section class="breath dark" aria-labelledby="br-t"><div class="narrow">
<span class="eyebrow">Une minute pour ralentir</span><h2 id="br-t">Et si vous commenciez <em>maintenant&nbsp;?</em></h2>
<p class="lead">Suivez le cercle. Inspirez quand il grandit, expirez quand il revient. Six respirations, pas plus.</p>
<div class="stage"><span class="ring"></span><span class="ring"></span><span class="orb"><img src="img/rosace.png" alt=""></span><span class="word" aria-live="polite">Prenez une minute</span></div>
<button class="btn btn-primary plain" id="breath-btn" aria-pressed="false">Commencer</button>
<small>Un simple moment de calme, sans prétention médicale.</small></div></section>

<section><div class="wrap">
<div class="head rv"><span class="eyebrow">Trois lieux, un même geste</span><h2>De la forêt <em>à l'océan</em></h2><p class="lead">Choisissez un lieu sur la carte pour voir ses cours de la semaine.</p></div>
<div class="territory">{MAP}
<div><div class="place-tabs chips" id="place-tabs" role="group" aria-label="Choisir un lieu"></div><div class="place" id="place" aria-live="polite"></div></div></div>
</div></section>

<section class="tint"><div class="wrap">
<div class="head rv"><span class="eyebrow">Les cours</span><h2>Chacun <em>son rythme</em></h2><p class="lead">Du premier pas au perfectionnement, trois niveaux pour avancer sans se presser.</p></div>
<div class="panels rv" id="panels"></div>
</div></section>

<section class="dark" style="overflow:hidden"><img class="wm" src="img/calligraphie.png" alt="" aria-hidden="true"><div class="wrap">
<div class="stats">
<div class="stat rv"><b data-anim data-from="1940" data-to="1985">1985</b><span>création à Niort</span></div>
<div class="stat rv d1"><b data-anim data-count="lieux" data-to="3">3</b><span>lieux de pratique</span></div>
<div class="stat rv d2"><b data-anim data-count="cours" data-to="12">12</b><span>cours par semaine</span></div>
<div class="stat rv d3"><b data-anim data-count="ens" data-to="4">4</b><span>enseignantes diplômées</span></div></div>
<figure class="quote rv" id="citation" style="margin:clamp(3rem,7vw,6rem) 0 0"><blockquote></blockquote><figcaption></figcaption></figure>
</div></section>

<section><div class="wrap"><div class="head rv"><span class="eyebrow">Actualités</span><h2>Dernières <em>nouvelles</em></h2></div>
<div class="grid g3" id="news-home"></div>
<p style="margin-top:2.5rem"><a class="link" href="actualites.html">Toutes les actualités</a></p></div></section>

<section class="tint"><div class="wrap"><div class="head rv"><span class="eyebrow">Aller plus loin</span><h2>Explorer <em>le site</em></h2></div>
<div class="grid g4">
<a class="card lift rv" href="association.html"><span class="n">01</span><h3>L'association</h3><p>Une histoire, une lignée, quatre enseignantes.</p></a>
<a class="card lift rv d1" href="tarifs-inscription.html"><span class="n">02</span><h3>Tarifs</h3><p>Adhésion, licence, cours : tout est détaillé.</p></a>
<a class="card lift rv d2" href="stages-evenements.html"><span class="n">03</span><h3>Stages</h3><p>Matinées de pratique, stages, démonstrations.</p></a>
<a class="card lift rv d3" href="galerie.html"><span class="n">04</span><h3>Galerie</h3><p>La pratique en images, au parc comme en salle.</p></a></div></div></section>
{CTA}'''
write("index.html", page("index.html", "Toum Porte Océane — Taichi Chuan à Niort et Châtelaillon-Plage",
      "Association de Taichi Chuan (style Yang, Maître Tung Kai Ying) à Niort, Châtelaillon-Plage et en forêt de Chizé. Cours pour tous les âges, essai possible.", home))

# ---------------- ASSOCIATION ----------------
assoc = f'''<section><div class="wrap split">
<div><span class="eyebrow">Notre histoire</span><h2 class="rv">Plus de 40 ans <em>de pratique</em></h2>
<p class="lead rv">Toum Porte Océane transmet le Taichi Chuan à Niort et dans plusieurs villes et villages de Poitou-Charentes.</p>
<div class="timeline" id="histoire"></div>
<p class="note" style="margin-top:1.5rem">Dates issues de la brochure, du réseau Toum et de l'annuaire des associations : à valider par le bureau.</p></div>
<div class="pair rv"><img class="float-ros" src="img/rosace.png" alt="" aria-hidden="true">
<div class="arch"><img src="img/pratique-1.jpg" alt="Pratiquante de Taichi Chuan dans un parc" loading="lazy" style="object-position:center top"></div>
<div class="arch"><img src="img/duo.jpg" alt="Deux pratiquantes en exercice à deux" loading="lazy"></div></div>
</div></section>
{MARQUEE}
<section class="dark" style="overflow:hidden"><img class="wm" src="img/calligraphie.png" alt="" aria-hidden="true"><div class="wrap">
<div class="head rv"><span class="eyebrow">La lignée</span><h2>De maître <em>à élève</em></h2>
<p class="lead">Les associations Toum diffusent le style Yang de Maître Tung Kai Ying. Voici le fil qui relie cette école à nos cours.</p></div>
<ol class="lineage" id="lignee"></ol>
<div class="btn-row"><a class="btn btn-ghost" href="https://toum.asso.fr/" target="_blank" rel="noopener">toum.asso.fr{NT}</a><a class="btn btn-ghost" href="https://www.tungkaiying.com" target="_blank" rel="noopener">tungkaiying.com{NT}</a></div>
</div></section>

<section><div class="wrap split rev">
<div class="rv"><span class="eyebrow">Le réseau Toum</span><h2>Accueillis <em>partout</em></h2>
<p class="lead">Toum Paris, fondée par Anya Méot en 1983, a donné naissance à plusieurs associations Toum en France et à l'étranger.</p>
<p>Au cours de leurs voyages, les pratiquants Toum peuvent être accueillis, pour une soirée de pratique, par une autre association Toum. Toum Porte Océane est affiliée à la Fédération Française des Arts Énergétiques et Martiaux Chinois (FFAEMC) et soutenue par les municipalités de Niort et de Châtelaillon-Plage.</p></div>
<div class="arch wide duo rv"><img src="img/file-parc.jpg" alt="Pratiquants alignés dans un parc, dans le même mouvement" loading="lazy"></div></div></section>

<section class="tint"><div class="wrap"><div class="head center rv"><span class="eyebrow">Ce qui nous réunit</span><h2>Nos <em>valeurs</em></h2></div>
<div class="grid g3">
<div class="card lift rv"><span class="n">01</span><h3>Patience</h3><p>« Une école de patience et de découverte de soi » : on progresse à son rythme, avec plaisir.</p></div>
<div class="card lift rv d1"><span class="n">02</span><h3>Ouverture</h3><p>Une pratique qui apprend à se centrer et à s'ouvrir à l'autre, ouverte à tous les âges.</p></div>
<div class="card lift rv d2"><span class="n">03</span><h3>Transmission</h3><p>Des enseignantes diplômées et une pratique fidèle au style Tung.</p></div></div></div></section>

<section><div class="wrap"><div class="head center rv"><span class="eyebrow">L'équipe</span><h2>Les <em>enseignantes</em></h2><p class="lead">Toutes les enseignantes de Toum Porte Océane ont un diplôme de Taichi Chuan reconnu par l'État.</p></div>
<div class="grid g4" id="team"></div></div></section>

<section class="tint"><div class="narrow rv"><span class="eyebrow">Bureau</span><h2>Le <em>bureau</em></h2>
<ul class="list" id="bureau"></ul>
<p class="note" style="margin-top:1.5rem">Composition du bureau : à compléter par l'association.</p></div></section>
{CTA}'''
write("association.html", page("association.html", "L'association — Toum Porte Océane",
      "Histoire, lignée du style Tung, lien avec l'école Toum, enseignantes et bureau de l'association Toum Porte Océane (Niort, Châtelaillon-Plage).", assoc,
      ("L'association", "Une pratique <em>partagée</em>", "Plus de 40 ans de Taichi Chuan à Niort et en Poitou-Charentes."), "img/file-parc.jpg"))

# ---------------- TAI CHI CHUAN ----------------
tcc = f'''<section><div class="wrap split">
<div class="rv"><span class="eyebrow">La discipline</span><h2>Un art martial <em>interne</em></h2>
<p class="lead">Le Taichi Chuan est un art martial chinois interne. Art du mouvement, il se pratique à tout âge.</p>
<p>Vous pouvez croiser ses pratiquants seuls ou en groupe dans les parcs ; il se pratique également en salle. La pratique repose sur l'enchaînement de mouvements lents ou rapides, sans interruption, selon l'alternance du Yin et du Yang. Les mouvements ressemblent à un combat au ralenti, chaque geste ayant une application martiale.</p>
<p>À partir du <b>Tao Lu</b>, forme lente et base de l'apprentissage, le Taichi Chuan est riche de multiples pratiques à mains nues et avec armes, en solo, en groupe ou en jeux à deux.</p></div>
<div class="pair rv"><img class="float-ros" src="img/rosace.png" alt="" aria-hidden="true">
<div class="arch"><img src="img/eventail.jpg" alt="Pratiquante avec un éventail bleu" loading="lazy"></div>
<div class="arch"><img src="img/mains.jpg" alt="Mains en mouvement devant un plan d'eau" loading="lazy"></div></div></div></section>

<section class="tint"><div class="wrap split">
<div class="rv"><span class="eyebrow">L'alternance</span><h2>Yin <em>&amp; Yang</em></h2>
<p class="lead">Tout le Taichi Chuan tient dans ce va-et-vient entre deux pôles qui se complètent.</p></div>
<div class="yy rv" role="list">
<div role="listitem"><span>Lent</span><span>Rapide</span></div>
<div role="listitem"><span>Seul</span><span>En groupe</span></div>
<div role="listitem"><span>Mains nues</span><span>Avec armes</span></div>
<div role="listitem"><span>Au parc</span><span>En salle</span></div>
<div role="listitem"><span>Se centrer</span><span>S'ouvrir à l'autre</span></div></div>
</div></section>

<section class="dark" style="overflow:hidden"><img class="wm" src="img/calligraphie.png" alt="" aria-hidden="true"><div class="wrap">
<span class="eyebrow">Notre style</span><h2 class="rv">Yang, école de Maître <em>Tung Kai Ying</em></h2>
<p class="lead rv" style="max-width:44rem">Le style Tung est riche d'une grande diversité de pratiques, pour le plaisir et l'approfondissement du Taichi Chuan. L'accent est mis sur la circulation de l'énergie qui développe la conscience du corps, l'équilibre et la vitalité.</p>
<figure class="quote rv" id="citation" style="margin:clamp(2.5rem,6vw,5rem) 0 0"><blockquote></blockquote><figcaption></figcaption></figure>
<div class="btn-row"><a class="btn btn-ghost" href="association.html">Voir la lignée du style</a></div></div></section>

<section><div class="narrow"><div class="rv"><span class="eyebrow">Ce que l'on y cherche</span><h2>Des bienfaits, <em>avec prudence</em></h2>
<p class="lead">Dans le plaisir et l'approfondissement de la pratique, chacun peut chercher aisance et mobilité corporelle, détente et relaxation, méditation en mouvement, disponibilité à l'action, qualité de relation aux autres.</p>
<p class="note">Le Taichi Chuan est proposé ici comme une discipline de bien-être et de souplesse. Les ressentis varient d'une personne à l'autre et la pratique ne remplace pas un avis médical. Un certificat médical est demandé à la première inscription.</p></div></div></section>

<section class="tint"><div class="wrap"><div class="head center rv"><span class="eyebrow">À qui s'adresse-t-il ?</span><h2>À tout âge, <em>à tout niveau</em></h2></div>
<div class="grid g3">
<div class="card lift rv"><span class="n">01</span><h3>Aux débutants</h3><p>Aucun prérequis. Des cours « Débutants et bases » existent sur chaque lieu.</p></div>
<div class="card lift rv d1"><span class="n">02</span><h3>Aux seniors comme aux plus jeunes</h3><p>La pratique se déroule à son rythme : mouvements lents, enchaînés, sans compétition.</p></div>
<div class="card lift rv d2"><span class="n">03</span><h3>Aux pratiquants confirmés</h3><p>Approfondissement, perfectionnement, armes et jeux à deux pour poursuivre.</p></div></div></div></section>

<section><div class="narrow"><div class="rv"><span class="eyebrow">En pratique</span><h2>Déroulé <em>d'un cours</em></h2>
<p class="placeholder">Texte d'attente : le déroulé détaillé sera rédigé avec les enseignantes. En général, un cours alterne mise en train, travail de la forme (Tao Lu), pratiques complémentaires et retour au calme. À confirmer.</p>
<p>Tenue souple et confortable conseillée. La durée varie de 1h à 1h30 selon les cours, voir le <a href="cours-planning.html">planning</a>.</p></div></div></section>
{CTA}'''
write("tai-chi-chuan.html", page("tai-chi-chuan.html", "Le Tai Chi Chuan — Toum Porte Océane",
      "Découvrez le Taichi Chuan style Yang (école Tung) : art du mouvement lent, pour tous les âges. À qui il s'adresse et comment se déroule un cours.", tcc,
      ("La discipline", "Le Tai Chi <em>Chuan</em>", "Un art du mouvement, lent et continu, qui se pratique à tout âge."), "img/pratique-3.jpg"))

# ---------------- COURS & PLANNING ----------------
cours = f'''<section><div class="wrap"><div class="head rv"><span class="eyebrow">Saison 2026-2027</span><h2>La semaine <em>en un coup d'œil</em></h2>
<p class="lead">Touchez un créneau pour voir le lieu, le public et le niveau.</p></div>
<div class="chips" role="group" aria-label="Filtrer par lieu">
<button class="chip" data-lieu="tous" aria-pressed="true">Tous les lieux</button><button class="chip" data-lieu="niort" aria-pressed="false">Niort</button>
<button class="chip" data-lieu="vaubalier" aria-pressed="false">Forêt de Chizé</button><button class="chip" data-lieu="chatelaillon" aria-pressed="false">Châtelaillon-Plage</button></div>
<div class="plan" id="planning" aria-live="polite"><noscript>Le planning interactif nécessite JavaScript : consultez le <a href="docs/lieux-et-horaires-2026-2027.pdf">PDF des horaires</a>.</noscript></div>
<div class="legend"><span><i style="background:#1f4e8c"></i>Niort</span><span><i style="background:#2f6b52"></i>Forêt de Chizé</span><span><i style="background:#c2382c"></i>Châtelaillon-Plage</span></div>
<div class="btn-row"><a class="btn btn-ghost" href="docs/lieux-et-horaires-2026-2027.pdf" target="_blank" rel="noopener">Télécharger les horaires (PDF){NT}</a></div></div>
<dialog id="slot-dialog" aria-label="Détail du cours"></dialog></section>

<section class="tint"><div class="wrap"><div class="head rv"><span class="eyebrow">Les fiches</span><h2>Un cours pour <em>chaque niveau</em></h2>
<p class="note">Enseignante par créneau : à confirmer. Les quatre enseignantes (Françoise, Liliane, Monique, Nathalie) interviennent selon les cours.</p></div>
<div class="grid g2" id="fiches"></div></div></section>

<section><div class="wrap"><div class="head rv"><span class="eyebrow">Où pratiquer</span><h2>Nos <em>trois lieux</em></h2><p class="lead">Salles mises à disposition par les municipalités.</p></div>
<div class="grid g3" id="lieux"></div></div></section>
{CTA}'''
write("cours-planning.html", page("cours-planning.html", "Cours & planning — Toum Porte Océane",
      "Cours de Taichi Chuan à Niort, en forêt de Chizé (Vaubalier) et à Châtelaillon-Plage : horaires, lieux, niveaux. Planning hebdomadaire 2026-2027.", cours,
      ("Saison 2026-2027", "Cours <em>&amp; planning</em>", "Douze cours par semaine, sur trois lieux, du débutant au perfectionnement."), "img/pratique-1.jpg"))

# ---------------- TARIFS ----------------
tarifs = f'''<section id="tarifs"><div class="wrap"><div class="head rv"><span class="eyebrow">Saison 2026-2027</span><h2>Des tarifs <em>clairs</em></h2>
<p class="lead">Un tarif annuel, composé de l'adhésion, de la licence fédérale et du cours.</p></div>
<div class="prices">
<div class="card price rv"><span class="date">Adhésion</span><div class="amt"><span id="t-adh">15</span><small> €</small></div><p>à l'association</p></div>
<div class="card price rv d1"><span class="date">Licence FFAEMC</span><div class="amt"><span id="t-lic">37</span><small> €</small></div><p>assurance comprise</p></div>
<div class="card price rv d2"><span class="date">Cours, plein tarif</span><div class="amt"><span id="t-plein">210</span><small> €</small></div><p>pour l'année</p></div>
<div class="card price hl rv d3"><span class="date" style="color:var(--jade-l)">Cours, tarif réduit</span><div class="amt"><span id="t-reduit">170</span><small> €</small></div><p>couples, familles, étudiants ; autre cas : sur demande</p></div></div>
<p class="total rv">Soit, adhésion et licence comprises, <b><span id="t-total-plein">262</span> €</b> l'année en plein tarif, ou <b><span id="t-total-reduit">222</span> €</b> en tarif réduit.</p>
<p class="note">Aucun paiement n'est géré sur ce site. Le règlement se fait <b>par chèque bancaire</b>, avec le bulletin d'inscription.</p></div></section>

<section class="tint"><div class="wrap split" style="align-items:start">
<div class="rv"><span class="eyebrow">Marche à suivre</span><h2>S'inscrire en <em>4 étapes</em></h2>
<div class="btn-row"><a class="btn btn-primary" href="docs/bulletin-inscription-2026-2027.pdf" target="_blank" rel="noopener">Bulletin d'inscription (PDF){NT}</a></div>
<p class="placeholder" style="margin-top:1.5rem">À compléter : où et quand remettre le bulletin et le chèque (en début de cours ou par courrier).</p></div>
<ol class="steps">
<li class="rv"><div><b>Venir essayer</b>Contactez-nous pour une séance d'essai.</div></li>
<li class="rv"><div><b>Télécharger le bulletin</b>Choisissez le ou les lieux, les jours et l'enseignante, et indiquez votre accord (ou non) pour le droit à l'image.</div></li>
<li class="rv"><div><b>Réunir les pièces</b>Pour une nouvelle inscription : un certificat médical de l'année en cours et 2 photos d'identité.</div></li>
<li class="rv"><div><b>Régler par chèque</b>Le règlement se fait par chèque bancaire (adhésion, licence, cours).</div></li></ol>
</div></section>

<section><div class="narrow rv"><span class="eyebrow">Séance d'essai</span><h2>D'abord, <em>essayer</em></h2>
<p class="placeholder">Texte d'attente : modalités de la séance d'essai (gratuité, nombre de séances, tenue) à confirmer par l'association. Contactez Liliane Lapomme au 06 89 86 64 84.</p>
<div class="btn-row"><a class="btn btn-primary" href="nous-rejoindre.html">Demander une séance d'essai</a></div></div></section>'''
write("tarifs-inscription.html", page("tarifs-inscription.html", "Tarifs & inscription — Toum Porte Océane",
      "Tarifs 2026-2027 : adhésion 15 €, licence 37 €, cours 210 € (170 € en tarif réduit). Modalités d'inscription et bulletin à télécharger.", tarifs,
      ("Saison 2026-2027", "Tarifs <em>&amp; inscription</em>", "Un bulletin simple, un chèque, et une séance d'essai pour commencer."), "img/pratique-4.jpg"))

# ---------------- STAGES ----------------
stages = f'''<section><div class="narrow"><div class="head rv"><span class="eyebrow">À venir</span><h2>Pratiquer <em>autrement</em></h2>
<p class="note">Les dates ne sont pas encore communiquées : elles apparaîtront ici dès qu'elles seront confirmées (texte d'attente).</p></div>
<div class="grid" id="events-up" style="gap:1.2rem"></div></div></section>
<section class="tint"><div class="narrow"><div class="head rv"><span class="eyebrow">Archives</span><h2>Événements <em>passés</em></h2></div>
<div class="grid" id="events-arch" style="gap:1.2rem"></div>
<p style="margin-top:2rem">Stages nationaux et régionaux du réseau Toum : <a href="https://toum.asso.fr/" target="_blank" rel="noopener">toum.asso.fr{NT}</a></p></div></section>
{CTA}'''
write("stages-evenements.html", page("stages-evenements.html", "Stages & événements — Toum Porte Océane",
      "Matinées de pratique mensuelles, stages, démonstrations et portes ouvertes de l'association Toum Porte Océane.", stages,
      ("Rendez-vous", "Stages <em>&amp; événements</em>", "Matinées thématiques, stages, démonstrations et portes ouvertes."), "img/eventail.jpg"))

# ---------------- GALERIE ----------------
lb = '<div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="Photo agrandie"><button type="button" aria-label="Fermer">✕</button><img src="" alt=""><p></p></div>'
gal = '''<section><div class="wrap"><div class="head rv"><span class="eyebrow">Photos</span><h2>La pratique <em>en images</em></h2></div>
<div class="chips" id="gal-filters" role="group" aria-label="Filtrer les photos"></div>
<div class="gallery" id="gallery"></div></div></section>
<section class="tint"><div class="narrow"><div class="head rv"><span class="eyebrow">Vidéos</span><h2>En <em>mouvement</em></h2></div><div id="videos"></div></div></section>'''
write("galerie.html", page("galerie.html", "Galerie — Toum Porte Océane",
      "Photos des cours et de la pratique du Taichi Chuan avec Toum Porte Océane : parc, jardin, éventail, salle.", gal,
      ("Galerie", "En <em>images</em>", "Des moments de pratique, en plein air et en salle."), "img/pratique-2.jpg", lb))

# ---------------- ACTUALITES ----------------
act = '<section><div class="wrap"><div class="grid g3" id="news-all"></div></div></section>' + CTA
write("actualites.html", page("actualites.html", "Actualités — Toum Porte Océane",
      "Les dernières nouvelles de l'association de Taichi Chuan Toum Porte Océane.", act,
      ("Actualités", "Dernières <em>nouvelles</em>", "La vie de l'association, saison après saison."), "img/duo.jpg"))

# ---------------- CONTACT ----------------
contact = f'''<section><div class="wrap split" style="align-items:start">
<div class="rv"><span class="eyebrow">Séance d'essai</span><h2>Écrivez-<em>nous</em></h2>
<p class="lead">Une question, une envie d'essayer ? Remplissez ce formulaire, nous vous répondrons.</p>
<p id="sent" class="note" hidden role="status">Merci, votre message a bien été envoyé.</p>
<form name="contact" method="POST" action="nous-rejoindre.html?envoye=1" data-netlify="true" netlify-honeypot="bot-field">
<input type="hidden" name="form-name" value="contact">
<p class="hp"><label>Ne pas remplir : <input name="bot-field" tabindex="-1" autocomplete="off"></label></p>
<div><label for="nom">Nom et prénom</label><input id="nom" name="nom" autocomplete="name" required></div>
<div><label for="email">Courriel</label><input id="email" name="email" type="email" autocomplete="email" required></div>
<div><label for="tel">Téléphone (facultatif)</label><input id="tel" name="telephone" type="tel" autocomplete="tel"></div>
<div><label for="sujet">Votre demande</label><select id="sujet" name="sujet"><option>Séance d'essai</option><option>Renseignements sur les cours</option><option>Inscription</option><option>Autre</option></select></div>
<div><label for="lieu">Lieu qui vous intéresse</label><select id="lieu" name="lieu"><option>Niort</option><option>Forêt de Chizé (Vaubalier)</option><option>Châtelaillon-Plage</option><option>Je ne sais pas encore</option></select></div>
<div><label for="msg">Message</label><textarea id="msg" name="message" required></textarea></div>
<label class="check"><input type="checkbox" name="consentement" required><span>J'accepte que mes informations soient utilisées pour répondre à ma demande (voir <a href="mentions-legales.html">mentions légales</a>).</span></label>
<div><button class="btn btn-primary" type="submit">Envoyer ma demande</button></div></form></div>
<div class="rv d1"><div class="contact-card">
<span class="eyebrow" style="color:var(--jade-l)">Par téléphone</span>
<p style="margin:0">Liliane Lapomme</p><a class="big" href="tel:+33689866484">06 89 86 64 84</a>
<a href="mailto:lilianelapomme@gmail.com">lilianelapomme@gmail.com</a>
<hr><p style="margin:0">Trésorerie : Nathalie Ménakovski</p><a class="big" href="tel:+33619697959">06 19 69 79 59</a>
<hr><h3>Où nous trouver</h3><div class="maplinks" id="map-links"></div>
</div><p class="placeholder" style="margin-top:1rem">Adresse postale du siège : à compléter.</p></div></div></section>'''
write("nous-rejoindre.html", page("nous-rejoindre.html", "Nous rejoindre / Contact — Toum Porte Océane",
      "Contactez Toum Porte Océane pour une séance d'essai de Taichi Chuan à Niort, Châtelaillon-Plage ou en forêt de Chizé.", contact,
      ("Nous rejoindre", "Venez <em>essayer</em>", "Une séance pour découvrir, sans engagement."), "img/pratique-1.jpg"))

# ---------------- MENTIONS ----------------
ment = '''<section class="legal"><div class="narrow">
<p class="note">Les informations marquées « à compléter » ou « à confirmer » sont des textes d'attente à valider par l'association.</p>
<h2>Éditeur du site</h2><p>Association Toum Porte Océane, association loi 1901 déclarée à Niort (Deux-Sèvres).<br>
N° RNA : W792004731 <span class="vide">(à confirmer)</span><br>
Siège social : <span class="placeholder">à compléter</span><br>
Directeur de la publication : <span class="placeholder">à compléter</span><br>
Contact : Liliane Lapomme, 06 89 86 64 84, <a href="mailto:lilianelapomme@gmail.com">lilianelapomme@gmail.com</a></p>
<h2>Hébergement</h2><p>Netlify, Inc., 512 2nd Street, Suite 200, San Francisco, CA 94107, États-Unis.</p>
<h2>Données personnelles</h2><p>Le formulaire de contact collecte nom, courriel, téléphone (facultatif) et message, uniquement pour répondre à votre demande. Ils sont traités via Netlify Forms et ne sont pas cédés. Vous pouvez demander leur accès, rectification ou suppression en écrivant à l'adresse de contact ci-dessus. Ce site n'utilise pas de cookies de suivi publicitaire.</p>
<h2>Images</h2><p>Les photographies, le logo et la calligraphie du site proviennent de la brochure de l'association. Les adhérents peuvent refuser l'utilisation de leur image sur le bulletin d'inscription. Pour demander le retrait d'une photo, contactez l'association.</p>
<h2>Sources</h2><p>Textes de présentation : brochure 2026-2027 de l'association. Histoire et lignée du style Tung : toum.asso.fr, toumdespertuis.net et annuaire public des associations.</p>
<h2>Santé</h2><p>Le Taichi Chuan est présenté comme discipline de bien-être et de souplesse ; il ne remplace pas un avis médical.</p>
<h2>Liens externes</h2><p>L'association n'est pas responsable du contenu des sites vers lesquels pointent les liens (toum.asso.fr, tungkaiying.com, ffaemc.fr, cartes en ligne).</p>
</div></section>'''
write("mentions-legales.html", page("mentions-legales.html", "Mentions légales — Toum Porte Océane",
      "Mentions légales du site de l'association Toum Porte Océane.", ment,
      ("Informations", "Mentions <em>légales</em>", "Éditeur, hébergement et données personnelles.")))

write("404.html", page("404.html", "Page introuvable — Toum Porte Océane", "Page introuvable.", "",
      ("Erreur 404", "Page <em>introuvable</em>", 'Cette page n\'existe pas. <a href="index.html">Retour à l\'accueil</a>')))
print("ok")
