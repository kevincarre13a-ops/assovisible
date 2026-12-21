# -*- coding: utf-8 -*-
# Maquette v4 Erquy en Scène : version compacte demandée le 11 décembre 2026.
# Pas de bandeaux de titre, pas de compte à rebours, fiches spectacle tenant sur un écran,
# alternance noir / grenat / bleu, et une page exemple sur fond clair.
import os, sys, html, datetime
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from erquy_data import S

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "erquy-enscene")
HELLO = "https://www.helloasso.com/associations/erquy-en-scene"
OT = "https://www.capderquy-valandre.com/"
MAIRIE = "https://www.ville-erquy.com/"
CRI = "https://cridelormeau.com/"
PASS = "https://pass.culture.fr/"
TEL = "02 57 25 22 22"; TELHREF = "tel:+33257252222"
AUJOURDHUI = datetime.date(2026, 12, 11)

def esc(s): return html.escape(s, quote=True)

RULE = "Pour bénéficier du tarif réduit de 17 € et de 22 € par et selon le spectacle, il faut en choisir 3 en dehors de celui du Festival du Théâtre des Amateurs."
VERRE = "Après chaque spectacle, nous partageons le verre de l'amitié, sauf pour les spectacles du Festival du Théâtre des Amateurs."
RESA = f"""<div class="resa"><p><strong>Réservations :</strong> Office de tourisme d'Erquy, <a href="{TELHREF}">{TEL}</a><br>3, rue du 19 mars 1962, BP 81, 22430 Erquy · <a href="mailto:info@cela.bzh">info@cela.bzh</a></p>
<p style="margin:0"><strong>Internet :</strong> <a class="btn btn-or" style="margin-left:6px;min-height:38px;padding:5px 16px" href="{HELLO}" target="_blank" rel="noopener">Réserver sur HelloAsso</a></p></div>"""

for s in S:
    s.setdefault("lieu", "L'Ancre des Mots, Erquy")
    s["passe"] = datetime.date.fromisoformat(s["iso"]) < AUJOURDHUI
    if s["id"] == "divine-lemon":
        s["img"] = "affiche-divine-lemon.jpg"
    if s["type"] == "spectacle":
        s["page"] = "spectacle-" + s["id"] + ".html"
SPEC = [s for s in S if s["type"] == "spectacle"]
PROCHAIN = next(s for s in SPEC if not s["passe"])
PROCHAIN["prochain"] = True

NAV = [
 ("index.html", "Accueil"),
 (PROCHAIN["page"], "Prochain spectacle"),
 ("saison-2026-2027.html", "Saison 2026-2027"),
 ("qui-sommes-nous.html", "Qui sommes-nous"),
 ("en-pratique.html", "En pratique"),
 ("contact.html", "Contact"),
]

LOGOS = """<div class="logos-partenaires">
 <img src="img/logo-erquy.png" alt="Ville d'Erquy — L'air qu'il vous faut !" width="500" height="329">
 <img src="img/logo-lamballe-terre-mer.png" alt="Lamballe Terre &amp; Mer, communauté d'agglomération" width="400" height="376">
 <img src="img/logo-ancre-des-mots.png" alt="L'Ancre des Mots, scène culturelle d'Erquy" width="500" height="272">
 <img src="img/logo-avignon-off.png" alt="Avignon Festival &amp; Cies — le OFF" width="125" height="120">
</div>"""

def head(title, desc, og="img/etsicetaitelle.jpg", clair=False):
    return f"""<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{esc(title)} | Erquy en Scène</title>
<meta name="description" content="{esc(desc)}">
<meta property="og:title" content="{esc(title)} | Erquy en Scène">
<meta property="og:description" content="{esc(desc)}">
<meta property="og:image" content="{og}">
<link rel="icon" href="img/logo-hd.jpg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&family=Playfair+Display:ital,wght@0,600;0,700;1,500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="css/style.css">
</head>
<body{' class="clair"' if clair else ''}>
<a class="skip" href="#contenu">Aller au contenu</a>
"""

def header(actif):
    cur = ' aria-current="page"'
    items = "".join(f'<li><a href="{f}"{cur if f == actif else ""}>{l}</a></li>' for f, l in NAV)
    return f"""<header class="site-header">
<div class="wrap">
  <a class="logo" href="index.html" aria-label="Erquy en Scène — accueil"><img src="img/logo-hd.jpg" alt="Erquy en Scène" width="720" height="343"></a>
  <nav aria-label="Navigation principale"><ul class="menu" id="menu">{items}</ul></nav>
  <div class="header-droite">
    <a class="btn btn-or" href="{HELLO}" target="_blank" rel="noopener">Réserver</a>
    <button class="burger" aria-expanded="false" aria-controls="menu" aria-label="Ouvrir le menu"><span></span></button>
  </div>
</div>
</header>
<main id="contenu">
<div class="ruban-maquette">Maquette de refonte, version 4 (compacte) — éléments à compléter signalés « À compléter ».</div>
"""

def footer():
    spect = "".join(f'<li><a href="{s["page"]}">{esc(s["titre"])}</a></li>' for s in SPEC)
    return f"""</main>
<footer class="site-footer">
<div class="wrap">
 <div class="pied-grille">
  <div>
   <h4>Erquy en Scène</h4>
   <p>Association loi 1901 — Mairie d'Erquy, 11 Square de l'Hôtel de Ville, 22430 Erquy</p>
   <p>Tél. <a href="tel:+33781211204">07 81 21 12 04</a> · <a href="mailto:contact@erquy-enscene.fr">contact@erquy-enscene.fr</a></p>
   <p>{esc(VERRE)}</p>
  </div>
  <div>
   <h4>Les spectacles</h4>
   <ul>{spect}</ul>
  </div>
  <div>
   <h4>Réserver &amp; liens</h4>
   <ul>
    <li>Office de tourisme d'Erquy : <a href="{TELHREF}">{TEL}</a></li>
    <li><a href="{HELLO}" target="_blank" rel="noopener">HelloAsso — billetterie</a></li>
    <li><a href="{CRI}" target="_blank" rel="noopener">Le Cri de l'Ormeau — agenda</a></li>
    <li><a href="{MAIRIE}" target="_blank" rel="noopener">Mairie d'Erquy</a></li>
    <li><a href="{PASS}" target="_blank" rel="noopener">Pass Culture</a></li>
    <li><a href="en-pratique.html">En pratique</a> · <a href="contact.html">Contact</a> · <a href="mentions-legales.html">Mentions légales</a></li>
   </ul>
  </div>
  <div>
   <h4>Ils nous soutiennent</h4>
   {LOGOS}
   <p style="margin-top:8px"><a href="https://www.facebook.com/erquy.enscene" target="_blank" rel="noopener">Suivez-nous sur Facebook</a> · <span class="attente-tag">À compléter</span>Instagram</p>
  </div>
 </div>
 <div class="pied-bas"><span>© 2026 Erquy en Scène — association loi 1901</span><span>Maquette de refonte</span></div>
</div>
</footer>
<script src="js/main.js"></script>
</body>
</html>
"""

def lien(s):
    return s.get("page")

def frise():
    li = ""
    for s in S:
        cls = "passe" if s["passe"] else ("prochain" if s.get("prochain") else "")
        cible = lien(s) or "saison-2026-2027.html#affiches"
        li += f'<li class="{cls}"><a href="{cible}"><time datetime="{s["iso"]}">{s["court"]}</time><strong>{esc(s["titre"])}</strong></a></li>'
    return f'<ol class="frise" aria-label="Frise de la saison 2026-2027">{li}</ol>'

def affiches(cls="dix"):
    out = ""
    for s in S:
        alt = f'Affiche : {s["titre"]}, {s["date"]}'
        img = f'<img src="img/{s["img"]}" alt="{esc(alt)}" loading="lazy" width="617" height="861">'
        if lien(s):
            out += f'<a href="{lien(s)}">{img}</a>'
        else:
            out += f'<button data-zoom="img/{s["img"]}" data-alt="{esc(alt)}">{img}</button>'
    return f'<div class="affiches {cls}">{out}</div>'

LIGHTBOX = '<dialog id="lightbox" aria-label="Visionneuse"><button class="fermer" aria-label="Fermer">×</button><div class="lb"><img src="" alt=""><p></p></div></dialog>'

def infos_dl(s):
    duree = esc(s["duree"]) if s.get("duree") else '<span class="attente-tag">À confirmer</span>'
    prix = f'Plein {s["prix"][0]} · Réduit {s["prix"][1]}'
    return f"""<dl>
 <dt>Date</dt><dd>{esc(s["date"])}</dd>
 <dt>Heure</dt><dd>{esc(s["heure"])}</dd>
 <dt>Lieu</dt><dd>{esc(s["lieu"])}</dd>
 <dt>Tarifs</dt><dd>{prix}</dd>
 <dt>Durée</dt><dd>{duree}</dd>
</dl>"""

def write(fn, content):
    with open(os.path.join(OUT, fn), "w", encoding="utf-8") as f: f.write(content)

# ================= ACCUEIL =================
def accueil(clair=False, fichier="index.html"):
    p = PROCHAIN
    o = head("Théâtre à Erquy — Saison 2026-2027", f"Erquy en Scène programme le théâtre de l'Ancre des Mots à Erquy. Prochain spectacle : « {p['titre']} », {p['date'].lower()}.", "img/" + p["img"], clair)
    o += header("index.html")
    o += f"""<section class="hero">
  <div class="fond" style="background-image:url('img/{p["img"]}')"></div>
  <div class="rideau g" aria-hidden="true"></div><div class="rideau d" aria-hidden="true"></div>
  <div class="wrap hero-grille">
    <a class="affiche" href="{p["page"]}"><img src="img/{p["img"]}" alt="Affiche de {esc(p["titre"])}" width="617" height="861"></a>
    <div>
      <span class="kicker">Prochain spectacle</span>
      <h1>{esc(p["titre"])}</h1>
      <p class="sous">{esc(p["genre"])} — {esc(p["chapo"])}</p>
      <ul class="ligne-infos"><li><strong>{esc(p["date"])}</strong> à {esc(p["heure"])}</li><li>{esc(p["lieu"])}</li><li>Plein {p["prix"][0]} · Réduit {p["prix"][1]}</li><li>Durée {esc(p.get("duree", "à confirmer"))}</li></ul>
      <p class="resa-ligne"><span><strong>Réservations :</strong> Office de tourisme d'Erquy, <a href="{TELHREF}">{TEL}</a> · 3, rue du 19 mars 1962, BP 81, 22430 Erquy · <a href="mailto:info@cela.bzh">info@cela.bzh</a></span></p>
      <div class="btn-groupe" style="display:flex;flex-wrap:wrap;gap:10px"><a class="btn btn-or" href="{HELLO}" target="_blank" rel="noopener">Réserver sur HelloAsso</a><a class="btn btn-ligne" href="{p["page"]}">Tout sur le spectacle</a></div>
    </div>
  </div>
</section>

<section class="grenat" id="saison">
 <div class="wrap">
  <h2>Saison 2026-2027 : dix dates à retenir</h2>
  {affiches("dix")}
  <div style="margin-top:14px">{frise()}</div>
 </div>
</section>
{LIGHTBOX}
"""
    o += footer(); write(fichier, o)

# ================= FICHE SPECTACLE =================
def fiche(s, i, clair=False, fichier=None):
    prec = SPEC[i-1] if i > 0 else None
    suiv = SPEC[i+1] if i < len(SPEC)-1 else None
    o = head(f"{s['titre']} — {s['date']}", f"{s['titre']}, {s['genre'].lower()}, {s['date'].lower()} à {s['heure']} à l'Ancre des Mots d'Erquy. {s['chapo']}", "img/" + s["img"], clair)
    o += header(PROCHAIN["page"] if s.get("prochain") else "saison-2026-2027.html")
    presse = "".join(f'<li>« {esc(t)} »<cite>{esc(src)}</cite></li>' for t, src in s["citations"])
    dist = ""
    if s.get("distribution"):
        dist = '<p class="distribution">' + " · ".join(f"<strong>{esc(k)}</strong> : {esc(v)}" for k, v in s["distribution"]) + "</p>"
    badge = '<span class="pastille passe">Déjà joué</span> ' if s["passe"] else ('<span class="pastille">Prochain spectacle</span> ' if s.get("prochain") else "")
    resa = '<p class="meta" style="margin:0">Ce spectacle a déjà eu lieu. Merci aux spectateurs !</p>' if s["passe"] else RESA
    if s.get("yt"):
        teaser = f"""<button class="photo-teaser" data-yt="{s["yt"]}" aria-label="Lire le teaser de {esc(s["titre"])}"><img src="img/{s["photo"]}" alt="" loading="lazy"><span class="play"></span></button>
<p class="legende-teaser">▶ Cliquez sur la photo pour voir le teaser</p>"""
    else:
        teaser = f"""<img class="photo" style="margin-top:12px;aspect-ratio:16/10" src="img/{s["photo"]}" alt="{esc(s["titre"])}" loading="lazy">
<p class="legende-teaser">Teaser de la compagnie à venir</p>"""
    if s.get("yt"):
        affiche_html = (f'<button class="affiche-teaser" data-yt-modal="{s["yt"]}" aria-label="Voir la bande-annonce de {esc(s["titre"])}">'
                        f'<img src="img/{s["img"]}" alt="Affiche de {esc(s["titre"])}" width="617" height="861"><span class="play"></span></button>'
                        '<p class="legende-affiche">▶ Cliquez sur l\'affiche pour voir la bande-annonce</p>')
    else:
        affiche_html = f'<img src="img/{s["img"]}" alt="Affiche de {esc(s["titre"])}" width="617" height="861">'
    nav_p = f'<a href="{prec["page"]}">← {esc(prec["titre"])}</a>' if prec else '<a href="saison-2026-2027.html">← Toute la saison</a>'
    nav_s = f'<a href="{suiv["page"]}">{esc(suiv["titre"])} →</a>' if suiv else '<a href="saison-2026-2027.html">Toute la saison →</a>'
    o += f"""<section>
 <div class="wrap">
  <div class="fiche">
   <div class="affiche">{affiche_html}</div>
   <div>
    {badge}<span class="kicker" style="display:inline">{esc(s["genre"])}</span>
    <h1>{esc(s["titre"])}</h1>
    <p class="chapo">{esc(s["chapo"])}</p>
    <p class="recit">{esc(s["recit"])}</p>
    {dist}
    <ul class="presse">{presse}</ul>
   </div>
  </div>
  <div class="paves">
   <div class="pave"><h2>Horaires et tarifs</h2>{infos_dl(s)}</div>
   <div class="pave"><h2>Réservation</h2>{resa}</div>
   <div class="pave pave-teaser">{teaser}</div>
  </div>
  <nav class="nav-fiches" aria-label="Autres spectacles">{nav_p}<a href="saison-2026-2027.html">Toute la saison</a>{nav_s}</nav>
 </div>
</section>
<dialog id="bande-annonce" aria-label="Bande-annonce"><button class="fermer" aria-label="Fermer">×</button><div class="ba-cadre"></div></dialog>
"""
    o += footer(); write(fichier or s["page"], o)

# ================= SAISON =================
def saison():
    o = head("Saison 2026-2027", "La saison 2026-2027 d'Erquy en Scène en un coup d'œil : dix dates d'octobre à mai à l'Ancre des Mots, tarif réduit et verre de l'amitié.")
    o += header("saison-2026-2027.html")
    o += f"""<section class="saison-filigrane">
 <div class="wrap">
  <h1>La saison 2026-2027 en un coup d'œil</h1>
  {frise()}
 </div>
</section>
<section class="noir" id="affiches">
 <div class="wrap">
  {affiches("cinq")}
 </div>
</section>
<section class="bleu">
 <div class="wrap deux">
  <div class="encadre-saison"><h2>Le tarif réduit, comment ça marche ?</h2><p>{esc(RULE)}</p><p style="margin:0">Il s'applique aussi, sur justificatif, aux moins de 25 ans, aux étudiants, aux demandeurs d'emploi, aux abonnés d'Erquy en Scène et du Festival d'Avignon OFF 2026. <a href="en-pratique.html#tarifs">Tous les tarifs</a></p></div>
  <div class="encadre-saison"><h2>Le verre de l'amitié</h2><p style="margin:0">{esc(VERRE)}</p></div>
 </div>
</section>
{LIGHTBOX}
"""
    o += footer(); write("saison-2026-2027.html", o)

# ================= QUI SOMMES-NOUS =================
def qui():
    def g(img, alt):
        return f'<button data-zoom="img/{img}" data-alt="{esc(alt)}"><img src="img/{img}" alt="{esc(alt)}" loading="lazy"><span class="leg">{esc(alt)}</span></button>'
    o = head("Qui sommes-nous ?", "Depuis 2004, Erquy en Scène diffuse le spectacle vivant professionnel à Erquy, au théâtre de l'Ancre des Mots, d'octobre à mai.")
    o += header("qui-sommes-nous.html")
    o += f"""<section>
 <div class="wrap">
  <h1>Erquy en Scène, association loi 1901</h1>
  <div class="deux large-gauche">
   <div>
    <p>Depuis 2004, Erquy en Scène diffuse le spectacle vivant professionnel à Erquy. Son équipe de bénévoles met en œuvre l'ensemble de la saison, d'octobre à mai, au rythme d'un spectacle par mois.</p>
    <p>Le programme est choisi collégialement, à partir des retours du Festival d'Avignon, de la cérémonie des Molières ou de spectacles appréciés par les bénévoles : théâtre, musique, chant, danse, humour… Une fois la programmation établie, la billetterie est mise en place à l'office de tourisme d'Erquy et sur internet (HelloAsso). Pour chaque spectacle, Erquy en Scène assure la communication dans les médias : affichage, distribution de flyers sur les marchés, presse quotidienne et hebdomadaire locale, réseaux sociaux (Facebook et Instagram).</p>
    <p>À chaque représentation, l'association accueille les artistes et les équipes techniques, et gère la salle les jours de spectacle.</p>
    <p>La municipalité soutient financièrement Erquy en Scène et met à sa disposition le théâtre de l'Ancre des Mots. Le Festival de théâtre amateur est également parrainé par la communauté d'agglomération.</p>
   </div>
   <div>
    <img class="photo" src="img/avignon-rue-des-lices.jpg" alt="Avignon, la rue des Lices pendant le Festival" width="1200" height="900">
    <h2 style="margin-top:14px">Ce qui nous anime</h2>
    <p><strong>Le choix collectif.</strong> Chaque spectacle est sélectionné pour sa qualité : texte, mise en scène, interprétation. Les choix de programmation font l'objet d'une concertation de l'ensemble des bénévoles.</p>
    <p><strong>Le plaisir du public.</strong> Notre programmation éclectique permet d'offrir des spectacles variés et souvent originaux. La salle de l'Ancre des Mots accueille jusqu'à 300 spectateurs. Au terme de chaque représentation, spectateurs, comédiens et bénévoles se rencontrent autour d'un verre de l'amitié.</p>
   </div>
  </div>
 </div>
</section>

<section class="grenat">
 <div class="wrap">
  <h2>Quelques spectacles joués à l'Ancre des Mots ces dernières années</h2>
  <div class="galerie">{g("saison-2025-2026.jpg","Saison 2025-2026")}{g("saison-2024-2025.jpg","Saison 2024-2025")}{g("saison-2021-2022.jpg","Saison 2021-2022")}{g("saison-2020-2021.jpg","Saison 2020-2021")}</div>
 </div>
</section>

<section>
 <div class="wrap deux large-gauche">
  <div>
   <h2>L'Ancre des Mots</h2>
   <p>Scène culturelle de la ville, l'Ancre des Mots accueille théâtre, musique, danse, chanson et humour dans le centre d'Erquy, Square de la mairie. C'est là que se jouent tous les spectacles de la saison.</p>
   <p>L'actuelle salle de spectacle fut construite en 1954 sur proposition d'André Cornu (1892-1980). Fils d'un préfet des Côtes-d'Armor, il fut député de Saint-Brieuc de 1932 à 1936, conseiller général de 1945 à 1948, puis, ami de René Pleven et membre du même parti de la gauche démocratique, sénateur de 1948 à 1971, maire d'Erquy de 1953 à 1971 et, de 1951 à 1954, secrétaire d'État aux Beaux-Arts. Il en confia la réalisation à Jean Fauny, architecte briochin, qui conçut le complexe salle de théâtre, salle des fêtes et mairie que l'on connaît encore aujourd'hui.</p>
   <p>C'est lors de la rénovation de la salle en 2004 que l'association Erquy en Scène, créée à cette époque pour y programmer des spectacles, a proposé le nom d'Ancre des Mots.</p>
   <p>Au cœur de la commune, attenante à la mairie, l'Ancre des Mots est un point central de la vie culturelle locale. Équipée d'un matériel de qualité en son, lumière, audio et vidéo, elle est un lieu privilégié pour les spectacles, séminaires et conférences. La salle peut accueillir aujourd'hui plus de 300 spectateurs, dont quatre emplacements pour fauteuils roulants en parterre.</p>
  </div>
  <div style="display:grid;gap:12px">
   <img class="photo" src="img/ancre-facade.jpg" alt="Façade de l'Ancre des Mots" width="1600" height="1200" loading="lazy" style="aspect-ratio:3/2">
   <img class="photo" src="img/ancre-salle.jpg" alt="La salle de l'Ancre des Mots, ses fauteuils bleus et son balcon" width="711" height="476" loading="lazy">
  </div>
 </div>
</section>

<section class="bleu">
 <div class="wrap">
  <h2>Les bénévoles d'Erquy en Scène</h2>
  <div class="attente" style="color:#f1e6d6"><span class="attente-tag">À compléter</span>Photo de groupe des bénévoles, sur la scène de l'Ancre des Mots ou sur la plage.</div>
 </div>
</section>
{LIGHTBOX}
"""
    o += footer(); write("qui-sommes-nous.html", o)

# ================= EN PRATIQUE =================
def pratique():
    o = head("En pratique : accès, tarifs, billetterie", "Accès à l'Ancre des Mots d'Erquy, parkings, accessibilité, tarifs de la saison 2026-2027, abonnement et réservations.")
    o += header("en-pratique.html")
    o += f"""<section>
 <div class="wrap deux">
  <div>
   <h1>Accès et horaires</h1>
   <ul class="liste">
    <li><strong>Lieu :</strong> salle de l'Ancre des Mots, Square de la mairie, 22430 Erquy (Murder Party : domaine de Roz Armor).</li>
    <li><strong>Ouverture du hall :</strong> une demi-heure avant le début de la représentation. Placement libre.</li>
    <li><strong>Retardataires :</strong> l'entrée peut être refusée, même avec un billet. Les réservations non retirées ne sont plus garanties 15 minutes avant le début.</li>
    <li><strong>Dans la salle :</strong> téléphones éteints, enregistrements interdits, ni nourriture ni boisson.</li>
    <li><strong>Parkings :</strong> parking de la mairie, de la poste et du marché.</li>
    <li><strong>Accessibilité :</strong> la salle dispose d'un accès PMR et de quatre emplacements pour fauteuils roulants ; elle n'est pas équipée de boucle magnétique.</li>
   </ul>
  </div>
  <div>
   <iframe class="carte-osm" title="Carte : Ancre des Mots, Erquy" loading="lazy" src="https://www.openstreetmap.org/export/embed.html?bbox=-2.4720%2C48.6270%2C-2.4520%2C48.6380&amp;layer=mapnik"></iframe>
   <p class="meta" style="margin-top:6px"><a href="https://www.openstreetmap.org/search?query=Ancre%20des%20Mots%20Erquy" target="_blank" rel="noopener">Ouvrir la carte en grand</a></p>
  </div>
 </div>
</section>

<section class="grenat" id="tarifs">
 <div class="wrap deux">
  <div>
   <h2>Tarifs 2026-2027</h2>
   <div class="table-scroll"><table>
    <tr><td>Tout ce que vous voulez, Contre-temps, Et si c'était elle ?, L'Affaire Buckingham, À pile ou face</td><td>20 € · réduit 17 €</td></tr>
    <tr><td>Terreur, Rose Royal</td><td>25 € · réduit 22 €</td></tr>
    <tr><td>Murder Party</td><td>10 € par joueur</td></tr>
    <tr><td>Festival de théâtre amateur</td><td>7 € par jour · pass 2 jours 10 €</td></tr>
   </table></div>
  </div>
  <div>
   <p><strong>Tarif réduit :</strong> {esc(RULE)} Il s'applique aussi, sur justificatif, aux moins de 25 ans, aux étudiants, aux demandeurs d'emploi, aux abonnés d'Erquy en Scène 2026-2027 et du Festival d'Avignon OFF 2026.</p>
   <p><strong>Abonnement :</strong> nominatif, à partir de trois spectacles (hors Festival et Murder Party) ; il donne droit au tarif réduit pour les autres spectacles de la saison.</p>
   <p><strong>Réservations :</strong> office de tourisme d'Erquy (<a href="{TELHREF}">{TEL}</a>, 3, rue du 19 mars 1962, <a href="mailto:info@cela.bzh">info@cela.bzh</a>), en ligne sur <a href="{HELLO}" target="_blank" rel="noopener">HelloAsso</a>, par courrier (chèque et enveloppe timbrée) ou sur place s'il reste des places. Pass Culture accepté.</p>
  </div>
 </div>
</section>

<section>
 <div class="wrap deux">
  <p style="margin:0"><strong>Verre de l'amitié :</strong> {esc(VERRE)}</p>
  <p style="margin:0"><strong>Séjourner à Erquy :</strong> hébergements et restaurants sur le site de l'<a href="{OT}" target="_blank" rel="noopener">office de tourisme Cap d'Erquy – Val-André</a>.</p>
 </div>
</section>
"""
    o += footer(); write("en-pratique.html", o)

# ================= CONTACT / MERCI / MENTIONS =================
def contact():
    o = head("Contact", "Contacter Erquy en Scène : formulaire de contact et coordonnées.")
    o += header("contact.html")
    o += f"""<section>
 <div class="wrap deux">
  <div>
   <h1>Nous écrire</h1>
   <form name="contact" method="POST" action="merci.html" data-netlify="true" netlify-honeypot="bot-field">
    <input type="hidden" name="form-name" value="contact">
    <p class="cache"><label>Ne pas remplir : <input name="bot-field"></label></p>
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
    <li><strong>Adresse :</strong> Mairie d'Erquy, 11 Square de l'Hôtel de Ville, 22430 Erquy</li>
    <li><strong>Téléphone :</strong> <a href="tel:+33781211204">07 81 21 12 04</a></li>
    <li><strong>E-mail :</strong> <a href="mailto:contact@erquy-enscene.fr">contact@erquy-enscene.fr</a></li>
   </ul>
   <div class="encart">{RESA}</div>
  </div>
 </div>
</section>
"""
    o += footer(); write("contact.html", o)

def merci():
    o = head("Message envoyé", "Merci pour votre message.")
    o += header("contact.html")
    o += '<section><div class="wrap"><h1>Merci !</h1><p>Votre message a bien été envoyé. Nous vous répondrons dès que possible.</p><a class="btn btn-or" href="index.html">Retour à l\'accueil</a></div></section>\n'
    o += footer(); write("merci.html", o)

def mentions():
    o = head("Mentions légales", "Mentions légales du site d'Erquy en Scène.")
    o += header("mentions-legales.html")
    o += """<section><div class="wrap" style="max-width:820px">
 <h1>Mentions légales</h1>
 <h2>Éditeur</h2>
 <p>Erquy en Scène, association loi 1901. Siège : Mairie d'Erquy, 11 Square de l'Hôtel de Ville, 22430 Erquy. Licence d'entrepreneur de spectacles : PLATESV-R-2022-006714. Contact : <a href="mailto:contact@erquy-enscene.fr">contact@erquy-enscene.fr</a> · 07 81 21 12 04.</p>
 <p>Directeur de la publication : <span class="attente-tag">À compléter</span></p>
 <h2>Hébergement</h2>
 <p><span class="attente-tag">À compléter</span>Hébergeur du site définitif.</p>
 <h2>Données personnelles</h2>
 <p>Les messages envoyés depuis la page Contact servent uniquement à vous répondre ; ils ne sont ni cédés ni utilisés à d'autres fins. Les teasers YouTube ne se chargent qu'au clic.</p>
 <h2>Crédits</h2>
 <p>Logo, affiches et photographies : Erquy en Scène et les compagnies concernées. Logos partenaires : Ville d'Erquy, Lamballe Terre &amp; Mer, L'Ancre des Mots, Avignon Festival &amp; Cies. Cartographie : © contributeurs OpenStreetMap.</p>
</div></section>
"""
    o += footer(); write("mentions-legales.html", o)

# ================= EXEMPLE FOND CLAIR =================
def exemple_clair():
    i = SPEC.index(PROCHAIN)
    fiche(PROCHAIN, i, clair=True, fichier="exemple-fond-clair.html")

for old in ("prochain-spectacle.html", "festival-theatre-amateur-2027.html", "murder-party-2027.html", "galerie-videos.html"):
    p = os.path.join(OUT, old)
    if os.path.exists(p): os.remove(p)
with open(os.path.join(OUT, "_redirects"), "w") as f:
    f.write(f"/prochain-spectacle.html  /{PROCHAIN['page']}  301\n/festival-theatre-amateur-2027.html  /saison-2026-2027.html  301\n/murder-party-2027.html  /saison-2026-2027.html  301\n/galerie-videos.html  /saison-2026-2027.html  301\n")

accueil(); accueil(clair=True, fichier="accueil-fond-clair.html"); saison(); qui(); pratique(); contact(); merci(); mentions()
for i, s in enumerate(SPEC): fiche(s, i)
exemple_clair()
print("ok — prochain :", PROCHAIN["titre"])
