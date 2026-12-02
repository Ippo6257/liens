import { useEffect, useRef, useState } from 'react'
import { Lien } from './Liens.jsx'
import { useTextes } from '../langue.js'

// Apparition douce : seuls les blocs encore sous l'écran sont animés
export function Apparait({ as: Balise = 'div', className = '', ...reste }) {
  const ref = useRef(null)
  const [etat, setEtat] = useState('')
  useEffect(() => {
    const el = ref.current
    if (!('IntersectionObserver' in window) || el.getBoundingClientRect().top < window.innerHeight) return
    setEtat('attente')
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setEtat('attente is-in'); obs.disconnect() }
    }, { rootMargin: '0px 0px -8% 0px' })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return <Balise ref={ref} className={`reveal ${etat} ${className}`.replace(/\s+/g, ' ').trim()} {...reste} />
}

export function Accroche({ surtitre, titre, intro, children }) {
  return (
    <section className="hero">
      <div className="wrap"><div className="inner">
        <p className="kicker">{surtitre}</p>
        <h1>{titre}</h1>
        <p className="lead">{intro}</p>
        {children}
      </div></div>
    </section>
  )
}

export const Paragraphes = ({ textes }) => textes.map((p, i) => <p key={i}>{p}</p>)

// Section en deux colonnes : repère à gauche, texte à droite
export function Section({ surtitre, note, titre, sombre, id, children }) {
  return (
    <section className={sombre ? 'section sombre' : 'section'} id={id}>
      <div className="wrap cols">
        <Apparait>
          <p className="kicker">{surtitre}</p>
          {note && <p className="note">{note}</p>}
        </Apparait>
        <Apparait className="prose">
          <h2>{titre}</h2>
          {children}
        </Apparait>
      </div>
    </section>
  )
}

// Une ligne de la liste « services » ou « étapes ». Sur téléphone, on touche le titre pour l'ouvrir.
export function LignePliable({ numero, titre, sousTitre, children }) {
  const [ouvert, setOuvert] = useState(false)
  return (
    <Apparait as="li" className={ouvert ? 'row ouvert' : 'row'}>
      <button type="button" className="row-titre" aria-expanded={ouvert} onClick={() => setOuvert(!ouvert)}>
        <span className="row-num">{numero}</span><span className="titre">{titre}</span>
      </button>
      <span className="row-num">{numero}</span>
      <div className="side"><h3>{titre}</h3>{sousTitre}</div>
      <div className="detail">
        {children}
        <div className="detail-tel">{sousTitre}</div>
      </div>
    </Apparait>
  )
}

export function Fin() {
  const { fin } = useTextes()
  return (
    <section className="fin">
      <Apparait className="wrap">
        <p className="kicker">{fin.surtitre}</p>
        <h2>{fin.titre}</h2>
        <p className="lead">{fin.texte}</p>
        <p><Lien vers="candidater" className="btn" data-candidater>{fin.bouton}</Lien></p>
      </Apparait>
    </section>
  )
}
