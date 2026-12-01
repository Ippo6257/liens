"""
Génère les pages du site en français, anglais et espagnol.
Les textes sont dans fr.py, en.py et es.py. Après une modification :
    python3 outils/generer.py
"""
import pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import fr, en, es

RACINE = pathlib.Path(__file__).resolve().parent.parent
LANGUES = [fr, en, es]
ORDRE_NAV = ["accueil", "services", "methode", "faq", "candidater"]


def remplacer(html, L):
    html = html.replace("@@root@@", L.ROOT)
    for cle, slug in L.SLUGS.items():
        html = html.replace(f"@@{cle}@@", slug)
    for cle, val in L.ANCRES.items():
        html = html.replace(f"@@#{cle}@@", val)
    return html


def selecteur(L, cle):
    liens = []
    for L2 in LANGUES:
        if L2 is L:
            liens.append(f'<span aria-current="true">{L2.CODE.upper()}</span>')
        else:
            href = L.ROOT + L2.DIR + L2.SLUGS[cle]
            liens.append(f'<a href="{href}" hreflang="{L2.CODE}" lang="{L2.CODE}">{L2.CODE.upper()}</a>')
    return '<p class="langues">' + " ".join(liens) + "</p>"


def entete(L, cle, titre, desc):
    U = L.UI
    items = "\n".join(
        f'        <li><a href="{L.SLUGS[k]}"{" aria-current=" + chr(34) + "page" + chr(34) if k == cle else ""}>'
        f'<span class="num">0{i+1}</span>{L.NAV[k]}</a></li>'
        for i, k in enumerate(ORDRE_NAV))
    return f'''<!doctype html>
<html lang="{L.CODE}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{titre}</title>
  <meta name="description" content="{desc}">
  <meta property="og:title" content="{titre}">
  <meta property="og:description" content="{desc}">
  <meta name="theme-color" content="#020c20">
  <meta property="og:image" content="https://onlypeak.org/assets/img/apercu.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" type="image/png" href="{L.ROOT}favicon.png">
  <link rel="apple-touch-icon" href="{L.ROOT}apple-touch-icon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono&family=IBM+Plex+Sans:wght@400;500&family=Instrument+Serif:ital@0;1&display=swap">
  <link rel="stylesheet" href="{L.ROOT}assets/css/style.css">
  <script src="{L.ROOT}config.js" defer></script>
  <script src="{L.ROOT}assets/js/main.js" defer></script>
</head>
<body class="page-{cle}">
<a class="skip" href="#contenu">{U["skip"]}</a>
<header class="site-header">
  <div class="wrap">
    <a class="logo" href="{L.SLUGS["accueil"]}"><img src="{L.ROOT}assets/img/logo-texte.png" alt="[NOM_AGENCE]" width="130" height="28"></a>
    <div class="header-droite">
      {selecteur(L, cle)}
      <button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav" data-ouvrir="{U["menu"]}" data-fermer="{U["fermer"]}">{U["menu"]}</button>
    </div>
    <nav class="nav" id="nav" aria-label="{U["nav"]}">
      <ul>
{items}
      </ul>
    </nav>
  </div>
</header>
<main id="contenu">
'''


def pied(L, cle=""):
    U = L.UI
    cta = "" if cle == "candidater" else f'\n<a class="btn cta-fixe" href="{L.SLUGS["candidater"]}">{L.NAV["candidater"]}</a>'
    return f'''</main>{cta}
<footer class="site-footer sombre">
  <div class="wrap">
    <div>
      <p class="logo"><img src="{L.ROOT}assets/img/logo-texte.png" alt="[NOM_AGENCE]" width="186" height="40" loading="lazy"></p>
      <p class="note">{U["note_pied"]}</p>
    </div>
    <div>
      <p class="kicker">{U["contact"]}</p>
      <ul>
        <li><a href="#" data-lien="email" data-c="email">[EMAIL]</a></li>
        <li><a href="#" data-lien="instagram" data-c="instagram">[INSTAGRAM]</a> {U["sur_insta"]}</li>
      </ul>
    </div>
    <div>
      <p class="kicker">{U["reste"]}</p>
      <ul>
        <li><a href="{L.SLUGS["candidater"]}">{L.NAV["candidater"]}</a></li>
        <li><a href="{L.SLUGS["legal"]}">{U["mentions"]}</a></li>
        <li><a href="{L.SLUGS["legal"]}#{L.ANCRES["privacy"]}">{U["confidentialite"]}</a></li>
      </ul>
    </div>
    <p class="bas">© <span data-annee>2026</span> <span data-c="nom">[NOM_AGENCE]</span> · {U["bas"]}</p>
  </div>
</footer>
</body>
</html>
'''


def ajouter_raccourcis(corps, L):
    """Sur téléphone, l'accueil montre 4 grosses cases juste sous l'accroche."""
    cases = "\n".join(
        f'      <li><a href="@@{k}@@"><span class="num">0{i+1}</span><strong>{t}</strong><span>{st}</span></a></li>'
        for i, (k, t, st) in enumerate(L.RACCOURCIS))
    bloc = f'''
<nav class="raccourcis" aria-label="{L.UI["nav"]}">
  <ul class="wrap">
{cases}
  </ul>
</nav>
'''
    fin_hero = corps.index("</section>") + len("</section>")
    return corps[:fin_hero] + bloc + corps[fin_hero:]


import re
_m = re.search(r'nom:\s*"([^"]*)"', (RACINE / "config.js").read_text(encoding="utf-8"))
NOM = _m.group(1) if _m and not _m.group(1).startswith("[") else "[NOM_AGENCE]"

for L in LANGUES:
    dossier = RACINE / L.DIR
    dossier.mkdir(exist_ok=True)
    for cle, (titre, desc, corps) in L.PAGES.items():
        if cle == "accueil":
            corps = ajouter_raccourcis(corps, L)
        html = entete(L, cle, titre, desc) + remplacer(corps, L) + pied(L, cle)
        html = html.replace("[NOM_AGENCE]", NOM)  # le nom est écrit en dur pour Google et les aperçus de liens
        (dossier / L.SLUGS[cle]).write_text(html, encoding="utf-8")
print("Pages générées :", ", ".join(L.CODE for L in LANGUES))
