import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import config from '../config.js'
import { LANGUES, NOMS_LANGUES, lireChoix, retenirChoix, useTextes } from '../langue.js'

// Écran affiché à la première visite. Ensuite, l'accueil s'ouvre dans la langue choisie.
export default function ChoixLangue({ page }) {
  const t = useTextes()
  const aller = useNavigate()
  const [visible, setVisible] = useState(false)
  const premierBouton = useRef(null)

  useEffect(() => {
    const choix = lireChoix()
    const voulue = LANGUES.find((l) => l.code === choix)
    if (!voulue) setVisible(true)
    else if (voulue !== t && t.code === 'fr' && page === 'accueil') aller(voulue.chemins.accueil, { replace: true })
  }, [t, page, aller])

  useEffect(() => {
    if (!visible) return
    document.body.style.overflow = 'hidden'
    premierBouton.current?.focus()
    return () => { document.body.style.overflow = '' }
  }, [visible])

  if (!visible) return null
  const choisir = (code) => { retenirChoix(code); setVisible(false) }

  return (
    <div className="choix-langue" role="dialog" aria-modal="true" aria-labelledby="choix-titre">
      <div className="choix-boite">
        <img className="choix-logo" src="/assets/img/logo-icone.png" alt={config.nom} />
        <p className="choix-titre" id="choix-titre">Choisis ta langue<br /><em>Choose your language</em><br />Elige tu idioma</p>
        <div className="choix-boutons">
          {LANGUES.map((l, i) => (
            <Link key={l.code} ref={i === 0 ? premierBouton : undefined} to={l.chemins[page]} lang={l.code}
              className={l === t ? 'btn' : 'btn btn-ghost'} onClick={() => choisir(l.code)}>{NOMS_LANGUES[l.code]}</Link>
          ))}
        </div>
      </div>
    </div>
  )
}
