import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigationType } from 'react-router'
import config from '../config.js'
import { allerA } from '../defilement.js'
import { LANGUES, TextesContext, retenirChoix } from '../langue.js'
import { Lien, LienEmail, LienInstagram } from './Liens.jsx'
import ChoixLangue from './ChoixLangue.jsx'

const ORDRE_MENU = ['accueil', 'services', 'methode', 'faq', 'candidater']

// En-tête : se range quand on descend, revient dès qu'on remonte
function Entete({ t, page }) {
  const [range, setRange] = useState(false)
  const trait = useRef(null)
  useEffect(() => {
    let avant = window.scrollY
    const suivre = () => {
      const y = window.scrollY
      const total = document.documentElement.scrollHeight - window.innerHeight
      trait.current?.style.setProperty('--lu', total > 0 ? Math.min(1, y / total) : 0)
      if (Math.abs(y - avant) < 6) return
      setRange(y > avant && y > 160)
      avant = y
    }
    suivre()
    window.addEventListener('scroll', suivre, { passive: true })
    return () => window.removeEventListener('scroll', suivre)
  }, [])

  return (
    <header className={range ? 'entete rangee' : 'entete'}>
      <div className="cadre">
        <Lien vers="accueil" className="logo">
          <img src="/assets/img/logo-texte.png" alt={config.nom} width="130" height="28" />
        </Lien>
        <nav className="menu" aria-label={t.interface.menuPrincipal}>
          {ORDRE_MENU.slice(1).map((p) => (
            <Lien key={p} vers={p} aria-current={p === page ? 'page' : undefined} className={p === 'candidater' ? 'bouton petit' : undefined}>{t.menu[p]}</Lien>
          ))}
        </nav>
        <nav className="langues" aria-label={t.interface.choisirLangue}>
          {LANGUES.map((l) => (
            <Link key={l.code} to={l.chemins[page]} hrefLang={l.code} lang={l.code} aria-current={l === t ? 'true' : undefined}
              onClick={() => retenirChoix(l.code)}>{l.code.toUpperCase()}</Link>
          ))}
        </nav>
      </div>
      <span className="lecture" ref={trait} aria-hidden="true" />
    </header>
  )
}

// Téléphone : les cinq pages toujours sous le pouce
function BarreBas({ t, page }) {
  return (
    <nav className="barre-bas" aria-label={t.interface.pages}>
      {ORDRE_MENU.map((p) => (
        <Lien key={p} vers={p} aria-current={p === page ? 'page' : undefined} className={p}
          onClick={() => { if (p === page) allerA(0) }}>{t.menuCourt[p]}</Lien>
      ))}
    </nav>
  )
}

function Pied({ t }) {
  const ui = t.interface
  return (
    <footer className="pied nuit">
      <div className="cadre">
        <div>
          <img src="/assets/img/logo-texte.png" alt={config.nom} width="186" height="40" loading="lazy" />
          <p>{ui.notePied}</p>
        </div>
        <ul>
          <li><LienEmail /></li>
          <li><LienInstagram /> {ui.surInstagram}</li>
        </ul>
        <ul>
          <li><Lien vers="legal">{ui.mentions}</Lien></li>
          <li><Lien vers="legal" ancre="confidentialite">{ui.confidentialite}</Lien></li>
        </ul>
        <p className="bas">© <span suppressHydrationWarning>{new Date().getFullYear()}</span> {config.nom} · {ui.bas}</p>
      </div>
    </footer>
  )
}

// Ce qui entoure chaque page : en-tête, pied de page, titre de l'onglet, position à l'écran
export default function Gabarit({ textes: t, page, children }) {
  const { pathname, hash, key } = useLocation()
  const navigation = useNavigationType()

  useEffect(() => {
    document.documentElement.lang = t.code
    document.title = t.meta[page].titre
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta[page].description)
  }, [t, page])

  // Nouvelle page : on repart du haut. Lien vers un endroit précis : on y glisse. « Retour » : le navigateur reprend sa place.
  const cheminAvant = useRef(pathname)
  useEffect(() => {
    const memePage = cheminAvant.current === pathname
    cheminAvant.current = pathname
    const cible = hash && document.getElementById(decodeURIComponent(hash.slice(1)))
    if (cible) allerA(cible, { immediat: !memePage || navigation === 'POP' })
    else if (navigation !== 'POP' && !memePage) allerA(0, { immediat: true })
  }, [pathname, hash, key, navigation])

  return (
    <TextesContext value={t}>
      <a className="passer" href="#contenu">{t.interface.allerAuContenu}</a>
      <Entete t={t} page={page} />
      <main id="contenu" key={pathname} className={navigation === 'POP' ? undefined : 'arrive'}>{children}</main>
      <Pied t={t} />
      <BarreBas t={t} page={page} />
      <ChoixLangue page={page} />
    </TextesContext>
  )
}
