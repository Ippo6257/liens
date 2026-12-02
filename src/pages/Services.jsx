import { useEffect, useState } from 'react'
import { useLocation } from 'react-router'
import { Accroche, Apparait, Fin, Paragraphes, Pliable, Section } from '../composants/Blocs.jsx'
import { Lien } from '../composants/Liens.jsx'
import { useTextes } from '../langue.js'

// Sommaire qui suit la lecture (ordinateur)
function useServiceLu(ids) {
  const [lu, setLu] = useState(ids[0])
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const obs = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setLu(e.target.id)), { rootMargin: '-35% 0px -60% 0px' })
    ids.forEach((id) => obs.observe(document.getElementById(id)))
    return () => obs.disconnect()
  }, [ids.join()]) // eslint-disable-line
  return lu
}

export default function Services() {
  const { services: s, menu } = useTextes()
  const lu = useServiceLu(s.liste.map((x) => x.id))
  const { hash } = useLocation()

  return (
    <>
      <Accroche {...s} />
      <section className="section haute">
        <div className="cadre sommaire-et-liste">
          <nav className="sommaire" aria-label={menu.services}>
            {s.liste.map((x) => <Lien key={x.id} vers="services" id={x.id} aria-current={lu === x.id ? 'true' : undefined}>{x.titre}</Lien>)}
          </nav>
          <div className="services">
            {s.liste.map((x, i) => (
              <Apparait as="article" id={x.id} key={x.id}>
                <Pliable titre={x.titre} telephone niveau="h2" ouvertAuDepart={i === 0} vise={hash === `#${x.id}`}>
                  <p className="chapo">{x.intro}</p>
                  <div className="duo">
                    <div><h3>{s.ceQueTuFais}</h3><p>{x.toi}</p></div>
                    <div className="nous"><h3>{s.ceQuonFait}</h3><p>{x.nous}</p></div>
                  </div>
                  <p className="engagement">{x.note}</p>
                </Pliable>
              </Apparait>
            ))}
          </div>
        </div>
      </section>
      <Section titre={s.outils.titre}><Paragraphes textes={s.outils.paragraphes} /></Section>
      <Fin suivante="methode" />
    </>
  )
}
