import { Accroche, Fin, LignePliable, Paragraphes, Section } from '../composants/Blocs.jsx'
import { useTextes } from '../langue.js'

export default function Services() {
  const { services: s } = useTextes()
  return (
    <>
      <Accroche {...s} />
      <section className="section">
        <div className="wrap">
          <ol className="rows pliables">
            {s.liste.map((x) => (
              <LignePliable key={x.numero} numero={x.numero} titre={x.titre} sousTitre={<p className="note">{x.note}</p>}>
                <p>{x.intro}</p>
                <div className="duo">
                  <div><strong>{s.ceQueTuFais}</strong>{x.toi}</div>
                  <div><strong>{s.ceQuonFait}</strong>{x.nous}</div>
                </div>
              </LignePliable>
            ))}
          </ol>
        </div>
      </section>
      <Section {...s.outils}><Paragraphes textes={s.outils.paragraphes} /></Section>
      <Fin />
    </>
  )
}
