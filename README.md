# Site

Site statique (HTML, CSS, un peu de JS), sans installation : il marche tel quel sur GitHub Pages.

## Changer le nom et les contacts

Ouvre `config.js` et remplace `[NOM_AGENCE]`, `[EMAIL]`, `instagram` (pseudo sans @) et `formulaire` (lien du formulaire de candidature).
Tout le site se met à jour tout seul.

Les autres trous à combler sont marqués `[À REMPLIR]` ou `[À VALIDER]` (surlignés en jaune sur le site).
Pour les retrouver : cherche `[À` dans les fichiers `.html`.

## Langues

Le site existe en français (racine), anglais (`/en/`) et espagnol (`/es/`).
Les textes sont dans `outils/fr.py`, `outils/en.py` et `outils/es.py`. Après une modification, régénère les pages :

```
python3 outils/generer.py
```

## Ajouter une créatrice (pages /l/)

1. Copie `l/_modele.html`, renomme la copie avec son prénom en minuscules, sans accent (ex : `l/sofia.html`).
2. Dans ce fichier, remplace `Prénom` (2 fois) et `prenom` dans `data-creator="prenom"`.
3. Mets sa photo en WebP dans `l/img/` (ex : `l/img/sofia.webp`, carrée, environ 480 px).
4. Dans `l/creators.json`, ajoute un bloc `"sofia": { ... }` sur le modèle de `"lea"` (attention aux virgules entre les blocs).
5. Lien à mettre en bio : `https://TON-SITE/l/sofia?src=insta` (ou `?src=tiktok`, `?src=story`...).

Le `src` est ajouté automatiquement à la fin de chaque bouton. Pour envoyer une source vers un autre lien
(ex : un lien de suivi différent pour TikTok), ajoute dans le bouton : `"parSource": { "tiktok": "https://..." }`.
