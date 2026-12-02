// Après la compilation : écrit un vrai fichier HTML par page (pour Google, les aperçus de liens
// et les adresses tapées directement), plus le plan du site.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { LANGUES, ROUTES, config, rendre } from '../.ssr/entree-serveur.js'

const SITE = 'https://' + readFileSync('public/CNAME', 'utf8').trim()
const modele = readFileSync('dist/index.html', 'utf8')
const echapper = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const estAccueil = (chemin, t) => chemin === t.chemins.accueil
const adresse = (t, page) => SITE + t.chemins[page] + (page === 'accueil' && t.chemins[page] !== '/' ? '/' : '')
const versions = (page) => LANGUES.map((l) => [l.code, adresse(l, page)])

for (const { textes: t, page, chemin } of ROUTES) {
  const titre = echapper(t.meta[page].titre)
  const description = echapper(t.meta[page].description)
  const entete = [
    `<title>${titre}</title>`,
    `<meta name="description" content="${description}">`,
    `<link rel="canonical" href="${adresse(t, page)}">`,
    ...versions(page).map(([code, url]) => `<link rel="alternate" hreflang="${code}" href="${url}">`),
    `<meta property="og:site_name" content="${echapper(config.nom)}">`,
    `<meta property="og:title" content="${titre}">`,
    `<meta property="og:description" content="${description}">`,
    `<meta property="og:url" content="${adresse(t, page)}">`,
    `<meta property="og:image" content="${SITE}/assets/img/apercu.jpg">`,
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    '<meta name="twitter:card" content="summary_large_image">',
  ].join('\n  ')
  const html = modele
    .replace('<html lang="fr">', `<html lang="${t.code}">`)
    .replace('<!--entete-->', () => entete)
    .replace('<!--page-->', () => rendre(chemin))
  const fichier = 'dist' + (estAccueil(chemin, t) ? `${chemin === '/' ? '' : chemin}/index.html` : `${chemin}.html`)
  mkdirSync(dirname(fichier), { recursive: true })
  writeFileSync(fichier, html)
}

// Page de l'équipe : hors du plan du site et cachée aux moteurs de recherche
writeFileSync('dist/gestion.html', modele
  .replace('<!--entete-->', () => `<title>Gestion · ${echapper(config.nom)}</title>\n  <meta name="robots" content="noindex, nofollow">`)
  .replace('<!--page-->', () => rendre('/gestion')))

writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${ROUTES.map(({ textes, page }) => `  <url>
    <loc>${adresse(textes, page)}</loc>
${versions(page).map(([code, url]) => `    <xhtml:link rel="alternate" hreflang="${code}" href="${url}"/>`).join('\n')}
  </url>`).join('\n')}
</urlset>
`)

rmSync('.ssr', { recursive: true })
console.log(`${ROUTES.length + 1} pages écrites dans dist/`)
