# Site

Site en React, avec Vite et React Router. Chaque page est aussi écrite en HTML à la compilation,
pour que Google, les aperçus de liens et les adresses directes marchent.

## Commandes

```
npm install        # une seule fois
npm run dev        # voir le site pendant qu'on le modifie
npm run build      # compiler dans dist/
npm run publier    # compiler et mettre en ligne (branche gh-pages)
```

## Où changer quoi

| Pour changer | Fichier |
|---|---|
| Nom, email, Instagram, formulaire | `src/config.js` |
| Textes | `src/textes/fr.jsx`, `en.jsx`, `es.jsx` |
| Adresses des pages | `chemins` en haut de chaque fichier de textes |
| Liste des pages | `src/routes.jsx` |
| Mise en page d'une page | `src/pages/` |
| En-tête, pied de page, blocs communs | `src/composants/` |
| Couleurs, styles et animations | `src/styles/style.css` |
| Défilement fluide | `src/defilement.js` |
| Part de la plateforme et commission du curseur | `src/composants/Simulateur.jsx` |
| Logo, images, icônes | `public/` |

## Ajouter une page

1. Crée son composant dans `src/pages/`.
2. Ajoute-le dans `PAGES`, dans `src/routes.jsx`.
3. Dans les trois fichiers de textes, ajoute son adresse dans `chemins`, son titre dans `meta` et ses textes.
4. Pour l'afficher dans le menu, ajoute son nom dans `menu` et `menuCourt` (textes) et dans `ORDRE_MENU` (`src/composants/Gabarit.jsx`).

Le plan du site pour Google se met à jour tout seul.

## Page de gestion

`/gestion` affiche les candidatures après connexion avec le compte Google de l'agence. Elle n'est liée nulle part.
Les réponses vont de Google au navigateur, en lecture seule : rien n'est stocké sur le site.
Code : `src/google.js` et `src/composants/Candidatures.jsx`. Réglages : `candidatures` et `googleClient` dans `src/config.js`.

## Pages de liens (`public/l/`)

Elles sont à part : de simples fichiers HTML, sans React ni rien du reste du site.

1. Copie `public/l/_modele.html` et renomme la copie en minuscules, sans accent (ex : `sofia.html`).
2. Dans ce fichier, remplace `Prénom` (2 fois) et `prenom` dans `data-creator="prenom"`.
3. Mets la photo en WebP dans `public/l/img/` (carrée, environ 480 px).
4. Dans `public/l/creators.json`, ajoute un bloc sur le modèle de `"lea"` (attention aux virgules entre les blocs).
5. Lien à mettre en bio : `/l/sofia?src=insta` (ou `?src=tiktok`, `?src=story`...).

Le `src` est ajouté à la fin de chaque bouton. Pour envoyer une source vers un autre lien, ajoute dans le bouton :
`"parSource": { "tiktok": "https://..." }`.
