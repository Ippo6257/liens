import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigationType } from 'react-router'
import config from '../config.js'
import { LANGUES, TextesContext, retenirChoix } from '../langue.js'
import { Lien, LienEmail, LienInstagram } from './Liens.jsx'
import ChoixLangue from './ChoixLangue.jsx'

const ORDRE_MENU = ['accueil', 'services', 'methode', 'faq', 'candidater']

function Entete({ t, page }) {
  const [ouvert, setOuvert] = useState(false)
  return (
    <header className="site-header">
      <div className="wrap">
        <Lien vers="accueil" className="logo">
          <img src="/assets/img/logo-texte.png" alt={config.nom} width="130" height="28" />
        </Lien>
        <div className="header-droite">
          <p className="langues">
            {LANGUES.map((l) => l === t
              ? <span key={l.code} aria-current="true">{l.code.toUpperCase()}</span>
              : <Link key={l.code} to={l.chemins[page]} hrefLang={l.code} lang={l.code} onClick={() => retenirChoix(l.code)}>{l.code.toUpperCase()}</Link>)}
          </p>
          <button className="menu-btn" type="button" aria-expanded={ouvert} aria-controls="nav" onClick={() => setOuvert(!ouvert)}>
            {ouvert ? t.interface.fermer : t.interface.ouvrir}
          </button>
        </div>
        <nav className={ouvert ? 'nav open' : 'nav'} id="nav" aria-label={t.interface.menuPrincipal}>
          <ul>
            {ORDRE_MENU.map((p, i) => (
              <li key={p}>
                <Lien vers={p} aria-current={p === page ? 'page' : undefined} onClick={() => setOuvert(false)}>
                  <span className="num">0{i + 1}</span>{t.menu[p]}
                </Lien>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

// Bouton « Candidater » collé en bas sur téléphone, caché quand un autre est déjà à l'écran
function BoutonFixe({ t }) {
  const [cache, setCache] = useState(false)
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const visibles = new Set()
    const obs = new IntersectionObserver((entrees) => {
      entrees.forEach((e) => (e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target)))
      setCache(visibles.size > 0)
    })
    document.querySelectorAll('main [data-candidater]').forEach((b) => obs.observe(b))
    return () => obs.disconnect()
  }, [])
  return <Lien vers="candidater" className={cache ? 'btn cta-fixe cache' : 'btn cta-fixe'}>{t.menu.candidater}</Lien>
}

function Pied({ t }) {
  const ui = t.interface
  return (
    <footer className="site-footer sombre">
      <div className="wrap">
        <div>
          <p className="logo"><img src="/assets/img/logo-texte.png" alt={config.nom} width="186" height="40" loading="lazy" /></p>
          <p className="note">{ui.notePied}</p>
        </div>
        <div>
          <p className="kicker">{ui.contact}</p>
          <ul>
            <li><LienEmail /></li>
            <li><LienInstagram /> {ui.surInstagram}</li>
          </ul>
        </div>
        <div>
          <p className="kicker">{ui.leReste}</p>
          <ul>
            <li><Lien vers="candidater">{t.menu.candidater}</Lien></li>
            <li><Lien vers="legal">{ui.mentions}</Lien></li>
            <li><Lien vers="legal" ancre="confidentialite">{ui.confidentialite}</Lien></li>
          </ul>
        </div>
        <p className="bas">© <span suppressHydrationWarning>{new Date().getFullYear()}</span> {config.nom} · {ui.bas}</p>
      </div>
    </footer>
  )
}

// Ce qui entoure chaque page : en-tête, pied de page, titre de l'onglet, position à l'écran
export default function Gabarit({ textes: t, page, children }) {
  const { pathname, hash } = useLocation()
  const navigation = useNavigationType()

  useEffect(() => {
    document.documentElement.lang = t.code
    document.title = t.meta[page].titre
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta[page].description)
  }, [t, page])

  useEffect(() => {
    const cible = hash && document.getElementById(decodeURIComponent(hash.slice(1)))
    if (cible) cible.scrollIntoView()
    else if (navigation !== 'POP') window.scrollTo(0, 0) // avec « retour », le navigateur reprend sa place
  }, [pathname, hash, navigation])

  return (
    <TextesContext value={t}>
      <div className={`page-${page}`}>
        <a className="skip" href="#contenu">{t.interface.allerAuContenu}</a>
        <Entete t={t} page={page} />
        <main id="contenu">{children}</main>
        {page !== 'candidater' && <BoutonFixe key={pathname} t={t} />}
        <Pied t={t} />
      </div>
      <ChoixLangue page={page} />
    </TextesContext>
  )
}
