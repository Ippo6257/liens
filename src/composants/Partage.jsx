import { useRef } from 'react'
import { useVu } from '../defilement.js'
import { useTextes } from '../langue.js'

// La semaine partagée en deux : quand le bloc arrive à l'écran, les tâches qu'on prend en charge
// glissent de « Toi » vers « Nous », l'une après l'autre.
export default function Partage() {
  const { partage: x } = useTextes().accueil
  const ref = useRef(null)
  const vu = useVu(ref)
  let rang = 0
  return (
    <div className={vu ? 'partage vu' : 'partage'} ref={ref}>
      <h2 className="cache-visuel">{x.titre}</h2>
      <p className="partage-noms" aria-hidden="true"><span>{x.toi}</span><span>{x.nous}</span></p>
      <ul>
        {x.taches.map((t) => (
          <li key={t.texte} className={t.qui} style={t.qui === 'nous' ? { '--rang': rang++ } : undefined}>
            <span className="cache-visuel">{x[t.qui]} : </span><span className="tache">{t.texte}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
