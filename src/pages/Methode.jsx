import { useEffect, useRef, useState } from 'react'
import { Accroche, Apparait, Fin, Paragraphes, Pliable, Section } from '../composants/Blocs.jsx'
import Simulateur from '../composants/Simulateur.jsx'
import { useProgression } from '../defilement.js'
import { useTextes } from '../langue.js'

const avancementEtapes = (r, h) => (h * 0.62 - r.top) / r.height

// Le point de l'étape se remplit quand le trait l'atteint
function Etape({ etape, premiere }) {
  const ref = useRef(null)
  const [passee, setPassee] = useState(false)
  useEffect(() => {
    if (!('IntersectionObserver' in window)) { setPassee(true); return }
    const obs = new IntersectionObserver(([e]) => setPassee(e.isIntersecting || e.boundingClientRect.top < 0), { rootMargin: '0px 0px -38% 0px' })
    obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])
  return (
    <li ref={ref} className={passee ? 'passee' : undefined}>
      <Pliable titre={etape.titre} apres={etape.duree} telephone niveau="h2" ouvertAuDepart={premiere}>
        <Paragraphes textes={etape.paragraphes} />
      </Pliable>
    </li>
  )
}

export default function Methode() {
  const { methode: m, ancres } = useTextes()
  const liste = useRef(null)
  useProgression(liste, avancementEtapes)
  return (
    <>
      <Accroche {...m} />
      <section className="section haute">
        <div className="cadre">
          <ol className="etapes" ref={liste}>
            {m.etapes.map((e, i) => <Etape key={e.numero} etape={e} premiere={i === 0} />)}
          </ol>
        </div>
      </section>

      <section className="section nuit" id={ancres.commission}>
        <div className="cadre deux">
          <Apparait>
            <h2>{m.commission.titre}</h2>
            <p className="chapo">{m.commission.intro}</p>
          </Apparait>
          <div>
            <Simulateur />
            <div className="texte apres-simulateur"><Paragraphes textes={m.commission.suite} /></div>
          </div>
        </div>
      </section>

      <Section titre={m.confidentialite.titre}><Paragraphes textes={m.confidentialite.paragraphes} /></Section>
      <Fin suivante="faq" />
    </>
  )
}
