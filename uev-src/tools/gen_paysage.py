#!/usr/bin/env python3
"""Génère le paysage de la page d'accueil (« la ligne bleue des Vosges ») et l'insère
dans uev-src/pages/index.html entre <!--PAYSAGE--> et <!--/PAYSAGE-->.
Usage : python3 uev-src/tools/gen_paysage.py puis python3 uev-src/build.py"""
import math, random, re, pathlib

W, H = 1600, 900
rnd = random.Random(1968)  # année de fondation de l'UEV : le paysage reste identique à chaque génération

def crete(base, amp, graine, pas=20, bosses=()):
    r = random.Random(graine)
    ph = [r.uniform(0, 6.28) for _ in range(4)]
    fr = [r.uniform(.0016, .003), r.uniform(.004, .007), r.uniform(.011, .017), r.uniform(.03, .045)]
    am = [1, .5, .22, .07]
    pts = []
    for x in range(-160, W + 161, pas):
        y = base - amp * sum(a * math.sin(f * x + p) for a, f, p in zip(am, fr, ph))
        for cx, larg, haut in bosses:
            y -= haut * math.exp(-((x - cx) / larg) ** 2)
        pts.append((x, round(y, 1)))
    return pts

def chemin(pts, bas=H + 80):
    d = "M%d %d L" % (pts[0][0], bas) + " ".join("%d %s" % p for p in pts) + " L%d %d Z" % (pts[-1][0], bas)
    return d

def sapin(x, y, h, r):
    l = h * r.uniform(.3, .4)
    n = r.randint(4, 6)
    d = "M%.1f %.1f" % (x, y - h)
    for i in range(1, n + 1):
        yy = y - h + h * i / n
        ll = l * i / n
        d += " L%.1f %.1f L%.1f %.1f" % (x + ll, yy, x + ll * .45, yy - h * .02)
    d += " L%.1f %.1f L%.1f %.1f" % (x + l * .08, y, x - l * .08, y)
    for i in range(n, 0, -1):
        yy = y - h + h * i / n
        ll = l * i / n
        d += " L%.1f %.1f L%.1f %.1f" % (x - ll * .45, yy - h * .02, x - ll, yy)
    return d + " Z"

def y_sur(pts, x):
    for (x1, y1), (x2, y2) in zip(pts, pts[1:]):
        if x1 <= x <= x2:
            return y1 + (y2 - y1) * (x - x1) / (x2 - x1)
    return pts[-1][1]

couches = [  # (classe, base, amplitude, graine, haut, bas, profondeur, bosses)
    ("c1", 520, 46, 11, "#c3cdea", "#e4e6f1", .08, ((420, 240, 60),)),
    ("c2", 560, 54, 23, "#9aa9d8", "#cdd4ec", .14, ((1180, 260, 70),)),
    ("c3", 612, 50, 37, "#7183c6", "#b3bfe3", .22, ((250, 300, 50),)),
    ("c4", 690, 44, 41, "#47509e", "#7f8fcb", .34, ((1350, 320, 70), (120, 260, 40), (840, 330, -48))),
    ("c5", 760, 40, 53, "#2a3175", "#47509e", .5, ((60, 300, 60),)),
]
out = ['<svg class="paysage" viewBox="0 0 %d %d" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">' % (W, H), "<defs>",
       '<linearGradient id="ciel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#161c4a"/><stop offset=".34" stop-color="#2c3682"/><stop offset=".52" stop-color="#7d86c4"/><stop offset=".6" stop-color="#e9c3ad"/><stop offset=".66" stop-color="#f6dcc0"/></linearGradient>',
       '<radialGradient id="aube" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff3dc" stop-opacity=".95"/><stop offset=".25" stop-color="#ffd9a8" stop-opacity=".55"/><stop offset="1" stop-color="#ffd9a8" stop-opacity="0"/></radialGradient>',
       '<radialGradient id="brume" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>',
       '<linearGradient id="lac" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#dfe7f7" stop-opacity="0"/><stop offset=".3" stop-color="#eef3fb"/><stop offset=".62" stop-color="#ffe9cf"/><stop offset="1" stop-color="#dfe7f7" stop-opacity="0"/></linearGradient>']
for c, base, amp, g, haut, bas, prof, bosses in couches:
    out.append('<linearGradient id="g-%s" gradientUnits="userSpaceOnUse" x1="0" y1="%d" x2="0" y2="%d"><stop offset="0" stop-color="%s"/><stop offset="1" stop-color="%s"/></linearGradient>' % (c, base - amp - 60, base + 150, haut, bas))
out.append("</defs>")
out.append('<rect width="%d" height="%d" fill="url(#ciel)"/>' % (W, H))
# étoiles pâles de fin de nuit
et = "".join('<circle cx="%d" cy="%d" r="%.1f" opacity="%.2f"/>' % (rnd.randint(0, W), rnd.randint(10, 300), rnd.uniform(.6, 1.5), rnd.uniform(.25, .8)) for _ in range(70))
out.append('<g class="pl etoiles" style="--p:.03" fill="#fff">%s</g>' % et)
out.append('<g class="pl" style="--p:.05"><ellipse class="aube" cx="930" cy="540" rx="430" ry="300" fill="url(#aube)"/></g>')
for i, (c, base, amp, g, haut, bas, prof, bosses) in enumerate(couches):
    pts = crete(base, amp, g, bosses=bosses)
    derriere = devant = ""
    if c == "c4":  # le lac dans la vallée, comme sur le bandeau du blog de l'UEV
        derriere = '<g class="lac"><ellipse cx="830" cy="668" rx="330" ry="13" fill="url(#lac)"/><ellipse cx="900" cy="676" rx="170" ry="5" fill="#fff" opacity=".55"/></g>'
    if c in ("c4", "c5"):  # petits sapins sur les crêtes proches
        r = random.Random(g * 7)
        x = -140
        arbres = []
        while x < W + 140:
            h = r.uniform(16, 30) if c == "c4" else r.uniform(26, 52)
            arbres.append(sapin(x, y_sur(pts, x) + 4, h, r))
            x += r.uniform(9, 26) if c == "c4" else r.uniform(14, 40)
        devant += '<path d="%s" fill="%s"/>' % (" ".join(arbres), haut)
    if c in ("c3", "c4", "c5"):  # nappes de brume au pied des crêtes
        devant += '<ellipse class="brume b%d" cx="%d" cy="%d" rx="620" ry="46" fill="url(#brume)"/>' % (i, 500 + 260 * (i - 2), base + 34)
    out.append('<g class="pl" style="--p:%s"><g class="lev" style="--i:%d">%s<path d="%s" fill="url(#g-%s)"/>%s</g></g>' % (prof, i, derriere, chemin(pts), c, devant))
# premier plan : grands sapins sombres qui encadrent la vue
r = random.Random(88)
pts = crete(850, 22, 67)
arbres = []
for zone, dens in (((-150, 470), 1), ((470, 1130), 0), ((1130, 1750), 1)):
    x = zone[0]
    while x < zone[1]:
        bord = min(abs(x - 470), abs(x - 1130)) / 500
        h = r.uniform(120, 330) * (.45 + min(1, bord)) if dens else r.uniform(40, 95)
        arbres.append(sapin(x, y_sur(pts, max(-160, min(W + 160, x))) + 14, h, r))
        x += r.uniform(22, 62) if dens else r.uniform(30, 80)
out.append('<g class="pl" style="--p:.8"><g class="lev" style="--i:5"><path d="%s %s" fill="#10153b"/></g></g>' % (chemin(pts), " ".join(arbres)))
out.append("</svg>")
svg = "\n".join(out)
page = pathlib.Path(__file__).resolve().parents[1] / "pages" / "index.html"
t = page.read_text(encoding="utf-8")
t2 = re.sub(r"<!--PAYSAGE-->[\s\S]*?<!--/PAYSAGE-->", lambda m: "<!--PAYSAGE-->\n" + svg + "\n<!--/PAYSAGE-->", t)
assert t2 != t or svg in t, "marqueurs <!--PAYSAGE--> introuvables"
page.write_text(t2, encoding="utf-8")
print("paysage inséré :", len(svg), "octets")
