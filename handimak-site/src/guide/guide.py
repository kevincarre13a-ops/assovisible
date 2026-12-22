# Compose le guide PDF. IDENT=<ident.json> python3 guide/guide.py <dossier-captures> <sortie.html> [pages.json]
import sys, json, os
D, OUT = sys.argv[1:3]; PG = json.load(open(sys.argv[3])) if len(sys.argv) > 3 else {}
PW = json.load(open(os.environ['IDENT']))['pw']
LOGO = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', 'public', 'assets', 'logo.png'))
def fig(n, *leg, w=100): return f'<div class="blk"><img class="cap" src="{n}.jpg" style="width:{w}%">' + ('<ol class="leg">' + ''.join(f'<li><span class="n">{i+1}</span><div>{t}</div></li>' for i, t in enumerate(leg)) + '</ol>' if leg else '') + '</div>'
tip = lambda t: f'<div class="tip"><b>💡 Bon à savoir.</b> {t}</div>'
warn = lambda t: f'<div class="warn"><b>⚠️ Important.</b> {t}</div>'
C = [
("Se connecter", f"""<p>Allez sur <b>lesamisdhandimak.fr</b> et descendez <b>tout en bas</b> de n'importe quelle page.</p>
{fig('pied', "Cliquez sur <b>« Espace administrateur »</b>.")}
{fig('connexion', "Écrivez l'<b>identifiant</b> : <code>handimak</code>", f"Écrivez le <b>mot de passe</b> : <code>{PW}</code>", "Cliquez sur <b>« Entrer »</b>.", w=66)}
{tip("Le mot de passe s'écrit en minuscules, sans accent, avec les tirets. Cochez « Afficher le mot de passe » pour vérifier. Après 5 erreurs, il faut patienter un quart d'heure.")}"""),
("Le menu", f"""<p>Tout part d'ici. Chaque carré ouvre une rubrique.</p>
{fig('menu', "<b>Les rubriques de tous les jours</b> : événements, actualités, photos, affiche, partenaires, messages.", "<b>Les réglages</b>, dont vous aurez besoin moins souvent.", "<b>Voir le site</b>, comme un visiteur.", "<b>Se déconnecter</b> quand vous avez fini.")}
<div class="rule"><b>La règle à retenir</b><br>Je remplis → je clique sur le bouton vert <span class="gb">✔ Enregistrer</span> → c'est en ligne.</div>"""),
("Ajouter un événement", f"""<p>Dans le menu, cliquez sur <b>« Événements »</b>.</p>
{fig('ev-liste', "Cliquez sur <b>« + Ajouter un événement »</b>.", "« Modifier » change un événement existant.", "« Supprimer » l'enlève.")}
{fig('ev-form', "Écrivez le <b>titre</b>.", "Choisissez la <b>date</b> (et l'heure). Pas encore de date ? Laissez vide et écrivez par exemple « Au printemps » dans la case du dessous.", "Écrivez le <b>lieu</b>.", "Descendez dans la page pour remplir la suite, puis cliquez sur <b>« Enregistrer »</b>.")}
{fig('ev-form2', "Écrivez la <b>description</b>.", "Ajoutez une <b>photo ou une affiche</b> si vous en avez une.", "Sinon, choisissez un <b>petit dessin</b>.")}
{fig('ev-ok', "Ce message vert confirme que <b>le site est à jour</b>.", "Votre événement est dans la liste.", w=78)}
<p>Voici ce que voient les visiteurs sur la page d'accueil. Le compte à rebours se met en route tout seul :</p>
{fig('ev-site', w=78)}
{tip("Une fois la date passée, l'événement va tout seul dans « Les éditions passées ». Pour un atelier avec réservation, collez le lien de la billetterie HelloAsso dans « Lien d'inscription » : un bouton « S'inscrire » apparaît.")}"""),
("Modifier ou supprimer", f"""<p>Dans une liste, cliquez sur <b>« Modifier »</b>, changez ce que vous voulez, puis <b>« Enregistrer »</b>.</p><p>Pour enlever un élément, cliquez sur <b>« Supprimer »</b>. Le site vous demande toujours de confirmer :</p>
{fig('supprimer', "<b>« Oui, supprimer »</b> : l'élément disparaît du site.", "<b>« Non, annuler »</b> : rien ne change.")}
{tip("Supprimé par erreur ? Tout se récupère : voyez le chapitre « Je me suis trompé ».")}"""),
("Publier une actualité", f"""<p>Dans le menu, cliquez sur <b>« Actualités »</b>, puis sur <b>« + Ajouter une actualité »</b>.</p>
{fig('actu', "Le <b>titre</b>.", "La <b>date</b> (celle du jour est déjà mise).", "Le <b>texte</b>. Laissez une ligne vide pour faire un nouveau paragraphe.", "Cliquez sur <b>« Enregistrer »</b>.")}
{tip("L'actualité la plus récente s'affiche en premier. Les trois dernières apparaissent aussi sur la page d'accueil.")}"""),
("Ajouter des photos", f"""<p>Les photos sont rangées par <b>album</b> : un album par événement. Dans le menu, cliquez sur <b>« Photos »</b>.</p>
{warn("Ne mettez que des photos pour lesquelles vous avez l'<b>autorisation écrite des parents</b>. N'écrivez jamais le prénom d'un enfant.")}
{fig('ph-liste', "<b>« + Créer un album »</b> pour un nouvel événement.", "<b>« Modifier »</b> pour ajouter des photos à un album existant.")}
{fig('ph-form', "Cliquez sur <b>« Ajouter des photos »</b>. Vous pouvez en choisir plusieurs à la fois.", "Dites en quelques mots <b>ce que l'on voit</b> : c'est lu aux personnes malvoyantes.", "« Retirer » enlève une photo.", "Cliquez sur <b>« Enregistrer »</b>.")}
{tip("Inutile de réduire vos photos avant : le site s'en occupe.")}"""),
("Changer l'affiche à la une", f"""<p>C'est la grande affiche au milieu de la page « Événements ». Changez-la à chaque nouvelle opération : dans le menu, cliquez sur <b>« Affiche à la une »</b>.</p>
{fig('affiche', "Cochez pour <b>afficher</b> l'affiche, décochez pour la <b>cacher</b>.", "Cliquez sur <b>« Changer la photo »</b> et choisissez la nouvelle affiche.", "Changez les <b>titres et le texte</b>.", "Cliquez sur <b>« Enregistrer »</b>.")}"""),
("Corriger un texte du site", f"""<p>Dans le menu, cliquez sur <b>« Textes des pages »</b>.</p>
{fig('tx-liste', "Choisissez la <b>page</b> à corriger.", w=68)}
{fig('tx-edit', "Cliquez sur un <b>texte entouré de pointillés</b> et corrigez-le, comme dans une lettre.", "Cliquez sur <b>« Enregistrer »</b>.", "« Retour » ramène à la liste des pages.", w=88)}
{tip("Si vous cliquez sur une partie sans pointillés, le site vous dit dans quelle rubrique elle se change, et vous y emmène.")}"""),
("Coordonnées, HelloAsso et bulletins", f"""<p>Un nouveau téléphone, un nouveau lien HelloAsso ? Cliquez sur <b>« Coordonnées et liens »</b>. Vous changez une seule fois, et c'est corrigé <b>partout</b> sur le site.</p>
{fig('infos', "Le lien HelloAsso pour les <b>dons</b>.", "Le lien HelloAsso pour les <b>adhésions</b>.", "E-mail, adresses, téléphones, Facebook, ordre du chèque, objectif de collecte : descendez dans la page.", "Cliquez sur <b>« Enregistrer »</b>.", w=90)}
<p>Pour remplacer un bulletin à télécharger, cliquez sur <b>« Bulletins PDF »</b> :</p>
{fig('pdf', "Cliquez sur <b>« Remplacer par un autre PDF »</b> et choisissez le document.", "Cliquez sur <b>« Enregistrer »</b>.", w=80)}"""),
("Lire les messages reçus", f"""<p>Les messages envoyés avec le formulaire du site arrivent dans <b>« Messages reçus »</b>. Dans le menu, un chiffre rouge indique les nouveaux messages. <b>Pensez à regarder une fois par semaine.</b></p>
{fig('messages', "<b>« Répondre »</b> ouvre votre messagerie avec l'adresse déjà remplie.", "<b>« Marquer comme lu »</b> enlève le chiffre rouge du menu.")}
{tip("Les messages s'effacent tout seuls au bout d'un an, pour respecter la vie privée des personnes.")}"""),
("Je me suis trompé", f"""<p>Pas de panique : le site garde les <b>20 dernières versions</b> de chaque rubrique.</p>
{fig('retour1', "Tout en bas de la rubrique, cliquez sur <b>« Revenir en arrière »</b>.")}
{fig('retour2', "Repérez la date et l'heure de votre erreur, puis cliquez sur <b>« Revenir ici »</b>.")}
{tip("Pour les « Textes des pages », le bouton « Revenir en arrière » est en haut de l'écran.")}"""),
("Sur téléphone, et questions fréquentes", f"""<p>Tout fonctionne aussi sur téléphone et tablette, avec les mêmes boutons. Pratique pour ajouter une photo juste après un atelier.</p>
<div class="tels"><img class="cap" src="tel1.jpg"><img class="cap" src="tel2.jpg"></div>
<div class="faq"><p><b>Je ne vois pas mon changement sur le site.</b><br>Vérifiez que le message vert « Enregistré » est apparu, puis rechargez la page du site (touche F5 sur ordinateur).</p>
<p><b>« Votre connexion a expiré ».</b><br>C'est normal après 12 heures. Entrez de nouveau l'identifiant et le mot de passe : ce que vous aviez écrit est conservé.</p>
<p><b>« Modifié sur un autre appareil ».</b><br>Une autre personne a changé la même rubrique en même temps. Cliquez sur « Recharger », puis refaites votre changement.</p>
<p><b>Puis-je casser le site ?</b><br>Non. Vous changez les contenus, jamais la mise en page, et tout peut être annulé.</p>
<p><b>Mot de passe perdu, ou autre question ?</b><br>Kevin Carré Knafo, AssoVisible : 06 47 47 45 81 · contact@assovisible.fr</p></div>"""),
]
toc = ''.join(f'<li><span class="n b">{i+1}</span><span>{t}</span><i></i><b>{PG.get(str(i+1), "")}</b></li>' for i, (t, _) in enumerate(C))
body = ''.join(f'<section><h1><span class="num">{i+1}</span>{t}</h1>{h}</section>' for i, (t, h) in enumerate(C))
css = """@page{size:A4;margin:14mm 15mm 17mm}*{box-sizing:border-box}
body{margin:0;font:12.5pt/1.5 'Atkinson Hyperlegible','Inter','Segoe UI',Arial,sans-serif;color:#16243b}
h1,.cover h2{font-family:'Baloo 2','Atkinson Hyperlegible',Arial,sans-serif;line-height:1.15}p{margin:0 0 3.5mm}
code{font:700 1.02em Consolas,'DejaVu Sans Mono',monospace;background:#fff3cf;border:1px solid #e2c15e;border-radius:5px;padding:0 6px;white-space:nowrap}
.cover{height:264mm;text-align:center;display:flex;flex-direction:column;align-items:center;justify-content:center;page-break-after:always}
.cover img{width:112mm}.cover h2{font-size:35pt;margin:12mm 0 3mm}.cover p{font-size:16pt;color:#43536b}.stripe{width:112mm;height:3.5mm;margin:10mm 0;border-radius:3mm;background:linear-gradient(90deg,#d23a2b 0 20%,#f6b81a 20% 40%,#0b8a63 40% 60%,#1d5aa6 60% 80%,#b94a96 80%)}
.acc{page-break-after:always}.acc h1{margin:0 0 5mm}.box{border:3px solid #16243b;border-radius:14px;background:#fff9ec;padding:5mm 8mm;font-size:14pt}.box div{display:flex;margin:2.4mm 0}.box div>b{width:44mm;flex:none}
.toc{list-style:none;padding:0;margin:0;font-size:13.5pt}.toc li{display:flex;align-items:center;gap:4mm;margin:2.7mm 0}.toc i{flex:1;border-bottom:2px dotted #9fb0c4}
section{page-break-before:always}section:first-of-type{page-break-before:auto}section h1{font-size:23pt;display:flex;align-items:center;gap:5mm;margin:0 0 5mm;padding-bottom:3mm;border-bottom:4px solid #f6b81a}.num{width:14mm;height:14mm;border-radius:50%;background:#16243b;color:#fff;display:grid;place-items:center;font-size:19pt;flex:none}
.blk{break-inside:avoid;margin:0 0 6mm;text-align:center}.cap{border:1.5px solid #b9c7d8;border-radius:9px;display:inline-block}
.leg{list-style:none;text-align:left;margin:3mm 0 0;padding:0}.leg li{display:flex;gap:3.5mm;margin:1.9mm 0;align-items:flex-start}.n{flex:none;width:8mm;height:8mm;border-radius:50%;background:#e0342b;color:#fff;font:700 12pt/8mm Arial;text-align:center}.n.b{background:#1d5aa6}
.tip,.warn{border-radius:10px;padding:3.5mm 5mm;margin:0 0 5mm;break-inside:avoid}.tip{background:#e8f4ec;border-left:7px solid #1f7a3f}.warn{background:#fff3cf;border:2.5px solid #e0a800}
.rule{border:3px solid #1f7a3f;border-radius:14px;padding:5mm;text-align:center;font-size:14.5pt;margin-top:4mm;break-inside:avoid}.gb{background:#1f7a3f;color:#fff;border-radius:7px;padding:1mm 3.5mm;font-weight:700;white-space:nowrap}
.tels{text-align:center;margin-bottom:5mm}.tels img{width:49mm;margin:0 5mm}.faq p{margin:0 0 3mm;break-inside:avoid}"""
html = (f"""<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>Guide de l'espace administrateur – Les Amis d'HandiMak</title>
<link href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Baloo+2:wght@700;800&display=swap" rel="stylesheet"><style>{css}</style></head><body>
<div class="cover"><img src="file://{LOGO}"><div class="stripe"></div><h2>Mon site,<br>pas à pas</h2><p>Le guide simple de l'espace administrateur</p><p style="margin-top:16mm;font-size:12.5pt">Réalisé par AssoVisible · Décembre 2026</p></div>
<div class="acc"><h1>Vos accès</h1><div class="box"><div><b>Votre site</b><span>lesamisdhandimak.fr</span></div><div><b>Espace admin</b><span>lesamisdhandimak.fr/admin</span></div><div><b>Identifiant</b><code>handimak</code></div><div><b>Mot de passe</b><code>{PW}</code></div></div>
<p style="margin:4mm 0 7mm">🔒 Gardez cette page pour vous. Ne donnez le mot de passe qu'aux personnes qui s'occupent du site.</p><h1>Sommaire</h1><ol class="toc">{toc}</ol></div>{body}</body></html>""")
import re
html = re.sub(r'>[^<]+', lambda m: m.group(0).replace('« ', '«\u00a0').replace(' »', '\u00a0»').replace(' ?', '\u00a0?').replace(' !', '\u00a0!').replace(' :', '\u00a0:'), html)
open(OUT, 'w', encoding='utf-8').write(html)
