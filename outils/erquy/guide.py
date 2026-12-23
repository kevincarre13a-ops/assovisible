# Compose le guide PDF : python3 outils/erquy/guide.py <dossier-captures>
# Les accès sont lus dans livrables/acces-erquy.json (hors dépôt) ; le PDF va dans livrables/ (hors dépôt).
import sys, os, json, re, subprocess, shutil
D = os.path.abspath(sys.argv[1]); R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
A = json.load(open(R + '/livrables/acces-erquy.json')); ID, PW = A['identifiant'], A['mdp']
SITE = 'erquy-en-scene-maquette.netlify.app'
shutil.copy(R + '/erquy-enscene/public/img/logo-hd.jpg', D + '/_logo.jpg'); shutil.copy(R + '/erquy-enscene/public/img/plage-erquy.jpg', D + '/_plage.jpg')
def fig(i, *leg, h=None):
    l = ''.join(f'<li><span class="n">{k}</span><div>{t}</div></li>' for k, t in enumerate(leg, 1))
    return f'<div class="blk"><figure><img src="{i}.jpg"{f" style=max-height:{h}mm" if h else ""} alt=""></figure>' + (f'<ol class="leg">{l}</ol>' if l else '') + '</div>'
tip = lambda t: f'<div class="tip"><b>Astuce.</b> {t}</div>'
warn = lambda t: f'<div class="warn"><b>Important.</b> {t}</div>'
rappel = '<div class="rappel"><b>À la fin :</b> « Enregistrer », puis « Mettre en ligne » en haut de l\'écran (chapitre 4).</div>'
CH = []
add = lambda t, h: CH.append((t, h))
add("Le principe : trois gestes", f"""<p class="lead">Quoi que vous vouliez changer sur le site, c'est toujours la même chose.</p>
<div class="trois"><div><b class="g">1</b><h3>Modifiez</h3><p>Ouvrez une rubrique et changez ce que vous voulez.</p></div><div><b class="g">2</b><h3>Enregistrez</h3><p>C'est gardé, mais les visiteurs ne voient encore rien.</p></div><div class="v"><b class="g">3</b><h3>Mettez en ligne</h3><p>Une seule fois, à la fin : tout apparaît d'un coup sur le site.</p></div></div>
{warn("Tant que vous n'avez pas cliqué sur « Mettre en ligne », le site ne bouge pas. Vous pouvez donc essayer sans crainte.")}
<h3>Ce que vous pouvez faire</h3><ul><li>Ajouter, modifier ou retirer un spectacle : date, affiche, texte, bande-annonce, critiques</li><li>Signaler un spectacle complet, reporté ou annulé</li><li>Changer les textes, les photos, les images de fond et les logos</li><li>Changer les tarifs, les horaires, les coordonnées et les liens</li><li>Préparer une nouvelle saison et suivre la fréquentation du site</li></ul>
<h3>Ce que le site fait tout seul</h3><ul><li>Il range les spectacles par date.</li><li>Il met le prochain spectacle en page d'accueil, et passe au suivant le lendemain de la représentation.</li><li>Il réduit vos photos, même très lourdes.</li></ul>
<h3>Ce qui passe par AssoVisible</h3><ul><li>Changer le mot de passe, créer une nouvelle page ou modifier le design : <b>assovisible.fr/contact</b></li></ul>""")
add("Se connecter", f"""<h3>Étape 1 : le lien en bas de page</h3><p>Allez sur le site et descendez tout en bas de n'importe quelle page.</p>{fig('pied', "Cliquez sur <b>« Espace administrateur »</b>.")}
<h3>Étape 2 : vos accès</h3>{fig('connexion', f"Identifiant : <code>{ID}</code>", f"Mot de passe : <code>{PW}</code>. Tout en petites lettres, avec les deux tirets. Le bouton « Afficher » montre ce que vous tapez.", "Cliquez sur <b>« Se connecter »</b>.", h=80)}
{tip("Après plusieurs erreurs de suite, l'accès se bloque un moment par sécurité. Patientez un quart d'heure, puis réessayez.")}""")
add("Le menu", f"""<p class="lead">Une fois connecté, vous voyez toutes les rubriques. Cliquez sur celle que vous voulez modifier.</p>{fig('menu', "Cette ligne dit si tout est en ligne ou s'il reste des modifications à publier.", "<b>Les spectacles</b> : la rubrique dont vous vous servirez le plus.", "Les autres rubriques sont rangées par thème.", "Quand vous avez fini, cliquez sur <b>« Se déconnecter »</b>.", h=150)}""")
add("Modifier un spectacle et le mettre en ligne", f"""<p class="lead">Exemple : l'heure de « Rose Royal » passe à 21h. Ces gestes sont les mêmes partout.</p>
<h3>Étape 1 : choisir le spectacle</h3><p>Dans le menu, cliquez sur <b>« Les spectacles »</b>.</p>{fig('liste', "Ajouter un spectacle (chapitre 5).", "<b>Modifier</b> : ouvre la fiche du spectacle.", "<b>Supprimer</b> : une question vous est toujours posée avant.", h=88)}
<h3>Étape 2 : changer, puis enregistrer</h3>{fig('modifier', "Changez ce que vous voulez, ici l'heure.", "Cliquez sur <b>« Enregistrer »</b>. Ce bouton reste toujours visible en bas de l'écran.", h=98)}
<h3>Étape 3 : relire dans l'aperçu</h3>{fig('enregistre', "Un message confirme que c'est gardé.", "<b>« Voir l'aperçu »</b> montre le futur site. Vous seul pouvez le voir.", "Tout est bon ? Cliquez sur <b>« Mettre en ligne »</b>.")}
<h3>Étape 4 : mettre en ligne</h3>{fig('question', "Confirmez avec <b>« Oui, mettre en ligne »</b>.", h=62)}{fig('en-ligne', "La ligne du haut redevient verte.", "Vos changements sont visibles par tout le monde.", h=50)}
{tip("Vous avez dix choses à changer ? Enregistrez-les une par une, puis mettez en ligne une seule fois à la fin.")}
<h3>Vous avez changé d'avis ?</h3><p>Avant la mise en ligne, le lien <b>« Tout annuler »</b>, dans la barre jaune, efface les modifications en attente.</p>""")
add("Ajouter un spectacle", f"""<p class="lead">Dans « Les spectacles », cliquez sur « Ajouter un spectacle ». Seuls le titre, la date et l'affiche sont obligatoires : vous pourrez compléter plus tard.</p>
{fig('ajout-1', "Le titre.", "Le genre.", "Gardez <b>« Avec sa propre page »</b>. Choisissez « Avec l'affiche seule » pour la Murder Party ou le Festival.")}
{fig('ajout-2', "La date : cliquez sur le petit calendrier.", "L'heure.", "Le tarif plein. Écrivez « 20 », le signe € s'ajoute tout seul.", "Le tarif réduit. Laissez vide s'il n'y en a pas.")}
{fig('ajout-3', "Cliquez, puis choisissez l'affiche sur votre ordinateur. Elle s'affiche aussitôt.")}
{fig('ajout-4', "Une phrase courte, affichée sous le titre.", "Le résumé, en une centaine de mots.")}
{fig('ajout-5', "La bande-annonce : ouvrez la vidéo sur YouTube, copiez l'adresse en haut de la page et collez-la ici. « Vidéo reconnue » s'affiche.", "Les critiques de presse, quatre au maximum. N'écrivez pas les guillemets, le site les ajoute.")}
<p>Cliquez sur <b>« Enregistrer »</b>, puis sur <b>« Voir l'aperçu »</b> : la page du spectacle est déjà prête.</p>{fig('apercu', "La bande bleue rappelle que cette page n'est visible que par vous.", h=95)}{rappel}""")
add("Spectacle complet, reporté ou annulé", f"""<p class="lead">Ouvrez la fiche du spectacle et descendez jusqu'à la dernière partie.</p>{fig('statut', "Choisissez la situation. Un bandeau s'affiche sur l'affiche, et la page du spectacle explique au public ce qu'il doit faire.", h=80)}
<ul><li><b>Complet</b> : le bouton de réservation de la page du spectacle est remplacé par le téléphone de l'office de tourisme.</li><li><b>Reporté</b> ou <b>Annulé</b> : l'accueil met en avant le spectacle suivant.</li></ul>
{warn("Ce choix ne ferme pas la vente sur HelloAsso. Pensez à la fermer aussi sur votre compte HelloAsso.")}{rappel}""")
add("Afficher un message urgent", f"""<p class="lead">Changement d'heure, ouverture des réservations… La rubrique « Message d'accueil » affiche une bande dorée en haut de la page d'accueil.</p>{fig('message', "Choisissez <b>« Oui, afficher le message »</b>.", "Écrivez votre message.", "Enregistrez.", h=82)}{fig('message-site', "Le message sur le site.", h=54)}
{tip("Quand le message n'est plus utile, revenez ici et choisissez « Non, ne pas afficher de message ». Le texte reste gardé pour une prochaine fois.")}{rappel}""")
add("Coordonnées, textes et logos", f"""<h3>Coordonnées et liens</h3><p>Changées une seule fois ici, elles se mettent à jour sur toutes les pages.</p>{fig('coordonnees', "Le téléphone des réservations.", "La page HelloAsso, où mènent tous les boutons « Réserver ».", h=88)}
<h3>Les listes : accès, saisons passées, partenaires</h3>{fig('listes', "Les flèches changent l'ordre.", "Modifier un élément.", "En ajouter un nouveau.", h=88)}
<h3>L'association et L'Ancre des Mots</h3><p>Ces deux rubriques contiennent les textes et les photos de la page « Qui sommes-nous ». Pour commencer un nouveau paragraphe, laissez une ligne vide. La partie « Les bénévoles » apparaît sur le site dès que vous y mettez une photo ou un texte.</p>{rappel}""")
add("Changer les images de fond", f"""<p class="lead">Pour donner un air nouveau au site, à chaque début de saison par exemple.</p>{fig('fonds', "Choisir une image pour le fond de l'accueil. Sans image, le site reprend les couleurs de l'affiche du prochain spectacle.", "Changer l'image de fond de la page Saison.", "Retirer l'image.", h=118)}{tip("Prenez une photo large, dans le sens de la longueur, et sans texte dessus.")}{rappel}""")
add("Préparer une nouvelle saison", f"""<p class="lead">À faire une fois par an. Le site actuel reste en ligne pendant toute la préparation.</p>{fig('saison', "Écrivez le nom de la nouvelle saison.", "Choisissez <b>« Repartir d'une liste vide »</b>.", "Enregistrez, puis confirmez.", h=105)}
<ol class="steps"><li>Ajoutez les nouveaux spectacles, un par un (chapitre 5), en enregistrant à chaque fois.</li><li>Changez les images de fond si vous le souhaitez (chapitre 9).</li><li>Relisez les règles du <b>tarif réduit</b> : elles citent des prix et des années.</li><li>Ajoutez l'ancienne saison dans <b>« Saisons passées »</b>.</li><li>Relisez l'aperçu, puis <b>mettez en ligne</b>.</li></ol>
{tip("Vous pouvez préparer la saison en plusieurs jours : vos modifications restent gardées, même si vous vous déconnectez.")}
{warn("Pendant la préparation, évitez de cliquer sur « Mettre en ligne » : la saison incomplète deviendrait visible.")}""")
add("Revenir en arrière et suivre les visites", f"""<h3>Revenir en arrière</h3><p>Une erreur a été mise en ligne ? Le site garde ses 15 dernières versions.</p>{fig('versions', "Reprendre une version précédente. Relisez-la dans l'aperçu, puis mettez en ligne.", "Retrouver le site tel qu'il vous a été livré.", h=72)}
<h3>Fréquentation du site</h3>{fig('frequentation', "Les visites des 30 derniers jours.", "Les clics vers la réservation.", "Les visites de chaque jour. Les chiffres de cette image sont des exemples.", h=98)}""")
add("Questions fréquentes", """<div class="faq">""" + ''.join(f'<div><h3>{q}</h3><p>{a}</p></div>' for q, a in [
 ("J'ai enregistré, mais je ne vois rien sur le site.", "C'est normal : il reste à cliquer sur « Mettre en ligne » (chapitre 4)."),
 ("J'ai mis en ligne, mais je vois encore l'ancienne page.", "Rechargez la page avec la touche F5, ou fermez-la et rouvrez-la."),
 ("Un champ est entouré de rouge.", "Il manque une information ou elle n'est pas correcte. Le message rouge en dessous explique quoi faire."),
 ("On me dit que ma connexion a expiré.", "Reconnectez-vous dans le nouvel onglet, revenez sur le premier, puis cliquez de nouveau sur « Enregistrer ». Votre saisie est toujours là."),
 ("Ma photo est refusée.", "Utilisez une photo au format JPG ou PNG. Pour une affiche en PDF, demandez une version image."),
 ("Pouvons-nous être plusieurs à modifier le site ?", "Oui, avec les mêmes accès. Si deux personnes modifient la même rubrique en même temps, la seconde est prévenue."),
 ("Puis-je le faire depuis un téléphone ?", "Oui, tout fonctionne aussi sur téléphone et sur tablette."),
 ("J'ai oublié le mot de passe, ou je suis bloqué.", "Écrivez à AssoVisible : assovisible.fr/contact.")]) + "</div>")
CSS = """@page{size:A4;margin:16mm 15mm 17mm;@bottom-center{content:"Erquy en Scène · Guide de l'espace administrateur";font:9pt 'Atkinson Hyperlegible';color:#7a6d62}@bottom-right{content:counter(page);font:700 10pt 'Atkinson Hyperlegible';color:#6b1426}}
@page:first{margin:0;@bottom-center{content:none}@bottom-right{content:none}}
*{box-sizing:border-box}body{font:12pt/1.45 'Atkinson Hyperlegible',Arial;color:#1d1715;margin:0;-webkit-print-color-adjust:exact}
h1,h2,h3{font-family:'Playfair Display',Georgia;line-height:1.2}p{margin:0 0 3mm}code{font:700 12.5pt 'Atkinson Hyperlegible';background:#fff6dc;border:1px solid #d9b66b;border-radius:4px;padding:0 2mm;white-space:nowrap}
.cover{height:296mm;background:linear-gradient(rgba(107,20,38,.78),rgba(13,10,12,.94)),url(_plage.jpg) center/cover;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;page-break-after:always}
.cover img{width:92mm;background:#fff;border-radius:6mm;padding:6mm;margin-bottom:20mm}.cover h1{font-size:36pt;margin:0 0 5mm}.cover p{font-size:16pt;color:#f0dca8;margin:0}.cover .by{margin-top:38mm;font-size:11pt;color:#eadfd0}
h1.chap{font-size:22pt;color:#6b1426;border-bottom:3px solid #d9b66b;padding-bottom:3mm;margin:0 0 5mm;display:flex;gap:4mm;align-items:center}.cn{background:#6b1426;color:#f0dca8;border-radius:50%;flex:none;width:12mm;height:12mm;font:700 16pt/12mm 'Atkinson Hyperlegible';text-align:center}
section{page-break-before:always}section.acces{page-break-before:auto}h3{font-size:14.5pt;margin:5mm 0 2mm;break-after:avoid}.lead{font-size:13pt;color:#4a3f37;margin-bottom:4mm}
.box{border:2.5px solid #6b1426;border-radius:4mm;padding:4mm 7mm;margin:4mm 0 6mm;background:#fbf6ec}.box div{margin:2.5mm 0;font-size:13pt}.box b{display:inline-block;width:38mm}
.toc{list-style:none;padding:0;margin:0}.toc li{display:flex;align-items:baseline;padding:1.7mm 0;font-size:12.5pt}.toc b{width:9mm;color:#6b1426}.toc i{flex:1;border-bottom:1.5px dotted #a99c8d;margin:0 2mm}
.trois{display:flex;gap:4mm;margin:4mm 0}.trois>div{flex:1;border:2px solid #6b1426;border-radius:4mm;padding:4mm;background:#fbf6ec}.trois h3{margin:2mm 0 1mm}.trois p{margin:0}.trois .v{border-color:#256b34;background:#e8f3e9}.g{display:block;width:11mm;height:11mm;border-radius:50%;background:#6b1426;color:#fff;font-size:16pt;line-height:11mm;text-align:center}.v .g{background:#256b34}
.blk{break-inside:avoid;margin-bottom:4mm}figure{margin:2mm 0;text-align:center}figure img{max-width:100%;max-height:92mm;border:1.5px solid #cbbda6;border-radius:3mm}
.leg{list-style:none;margin:2mm 0 0;padding:0}.leg li{display:flex;gap:3mm;margin:1.6mm 0;align-items:flex-start}.n{flex:none;width:7mm;height:7mm;border-radius:50%;background:#e53935;color:#fff;font:700 11pt/7mm Arial;text-align:center}
.tip,.warn,.rappel{break-inside:avoid;border-radius:3mm;padding:3mm 5mm;margin:4mm 0}.tip{background:#e8f1f8;border-left:5px solid #1f6fa8}.warn{background:#fff6dc;border:2px solid #d9a520}.rappel{background:#e8f3e9;border-left:5px solid #256b34}
ul,ol.steps{margin:0 0 3mm;padding-left:6mm}li{margin:1mm 0}.steps li{margin:2mm 0}.faq>div{break-inside:avoid;border-bottom:1px solid #ddd2bf;padding:2mm 0}.faq h3{margin:1mm 0;font-size:13pt;color:#6b1426}.faq p{margin:0 0 1mm}"""
def typo(s): return re.sub(r'>[^<]+', lambda m: re.sub(r' ([»?!:;€])', '\u00a0\\1', m[0].replace('« ', '«\u00a0')), s)
pages = {}
def ecrire():
    toc = ''.join(f'<li><b>{i}</b><span>{t}</span><i></i><span>{pages.get(i, "")}</span></li>' for i, (t, _) in enumerate(CH, 1))
    corps = ''.join(f'<section><h1 class="chap"><span class="cn">{i}</span>{t}</h1>{h}</section>' for i, (t, h) in enumerate(CH, 1))
    html = f"""<div class="cover"><img src="_logo.jpg" alt=""><h1>Guide de votre<br>espace administrateur</h1><p>Modifier votre site, pas à pas, en images</p><div class="by">Réalisé par AssoVisible pour Erquy en Scène<br>Décembre 2026</div></div>
<section class="acces"><h1 class="chap">Vos accès</h1><div class="box"><div><b>Adresse</b><code>{SITE}/admin</code></div><div><b>Identifiant</b><code>{ID}</code></div><div><b>Mot de passe</b><code>{PW}</code></div></div>
<p>Gardez ce guide pour vous : il contient votre mot de passe. L'adresse est provisoire. À l'ouverture officielle du site, ce sera <b>erquy-enscene.fr/admin</b>, avec les mêmes accès.</p><h3 style="margin-top:8mm">Sommaire</h3><ul class="toc">{toc}</ul></section>{corps}"""
    open(D + '/_guide.html', 'w').write(f"""<!doctype html><html lang="fr"><meta charset="utf-8"><title>Guide de l'espace administrateur - Erquy en Scène</title><link href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Playfair+Display:wght@700&display=swap" rel="stylesheet"><style>{CSS}</style>{typo(html)}</html>""")
    js = "const{chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage();await p.goto('file://'+process.argv[1]+'/_guide.html',{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);await p.pdf({path:process.argv[2],preferCSSPageSize:true,printBackground:true});await b.close()})()"
    subprocess.run(['node', '-e', js, D, R + '/livrables/Guide-espace-administrateur-Erquy-en-Scene.pdf'], check=True)
from pypdf import PdfReader
norm = lambda s: re.sub(r'\W+', '', s).lower()
for _ in range(2):
    ecrire(); n = 0
    P = [norm(p.extract_text()) for p in PdfReader(R + '/livrables/Guide-espace-administrateur-Erquy-en-Scene.pdf').pages]
    for i, (t, _h) in enumerate(CH, 1):
        n = next(k for k in range(max(n + 1, 2), len(P)) if (str(i) + norm(t)) in P[k][:200]); pages[i] = n + 1
print(len(P), 'pages', pages)
