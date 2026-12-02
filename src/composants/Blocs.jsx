import { useEffect, useId, useRef, useState } from 'react'
import { Lien } from './Liens.jsx'
import { useTextes } from '../langue.js'

// Apparition au scroll. Seuls les blocs encore sous l'écran sont animés : rien ne clignote au chargement.
// « rang » décale légèrement les éléments d'une même liste.
export function Apparait({ as: Balise = 'div', className = '', rang = 0, style, ...reste }) {
  const ref = useRef(null)
  const [etat, setEtat] = useState('')
  useEffect(() => {
    const el = ref.current
    if (!('IntersectionObserver' in window) || el.getBoundingClientRect().top < window.innerHeight) return
    setEtat('attente')
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setEtat('attente la'); obs.disconnect() }
    }, { rootMargin: '0px 0px -12% 0px' })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return <Balise ref={ref} className={`apparait ${etat} ${className}`.replace(/\s+/g, ' ').trim()} style={{ '--rang': rang, ...style }} {...reste} />
}

// Haut des pages intérieures
export function Accroche({ titre, intro }) {
  return (
    <section className="tete">
      <div className="cadre">
        <h1>{titre}</h1>
        <p className="chapo">{intro}</p>
      </div>
    </section>
  )
}

export const Paragraphes = ({ textes }) => textes.map((p, i) => <p key={i}>{p}</p>)

export function Section({ titre, sombre, id, children }) {
  return (
    <section className={sombre ? 'section nuit' : 'section'} id={id}>
      <div className="cadre deux">
        <Apparait as="h2">{titre}</Apparait>
        <Apparait className="texte" rang={1}>{children}</Apparait>
      </div>
    </section>
  )
}

// Titre qu'on touche pour ouvrir le texte. Avec « telephone », il reste toujours ouvert sur ordinateur.
// « vise » l'ouvre quand un lien pointe dessus.
export function Pliable({ titre, apres, ouvertAuDepart = false, vise = false, telephone = false, niveau: Titre = 'h3', children }) {
  const [ouvert, setOuvert] = useState(ouvertAuDepart)
  const id = useId()
  useEffect(() => { if (vise) setOuvert(true) }, [vise])
  return (
    <div className={`pliable${ouvert ? ' ouvert' : ''}${telephone ? ' tel' : ''}`}>
      <Titre className="pliable-titre">
        <button type="button" aria-expanded={ouvert} aria-controls={id} onClick={() => setOuvert(!ouvert)}>
          <span>{titre}</span>{apres && <small>{apres}</small>}<i aria-hidden="true" />
        </button>
        {telephone && <span className="fixe">{titre}{apres && <small>{apres}</small>}</span>}
      </Titre>
      <div className="pliable-corps" id={id}><div>{children}</div></div>
    </div>
  )
}

// Bas de page : candidater, ou continuer vers la page suivante
export function Fin({ suivante }) {
  const { fin, interface: ui, menu } = useTextes()
  return (
    <section className="fin">
      <div className="cadre">
        <Apparait className="fin-appel">
          <h2>{fin.titre}</h2>
          <div>
            <p className="chapo">{fin.texte}</p>
            <Lien vers="candidater" className="bouton">{fin.bouton}</Lien>
          </div>
        </Apparait>
        {suivante && (
          <Lien vers={suivante} className="suivante">
            <span>{ui.ensuite}</span><strong>{menu[suivante]}</strong>
          </Lien>
        )}
      </div>
    </section>
  )
}
