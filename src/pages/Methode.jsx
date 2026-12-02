import { Accroche, Apparait, Fin, LignePliable, Paragraphes, Section } from '../composants/Blocs.jsx'
import { useTextes } from '../langue.js'

export default function Methode() {
  const { methode: m, ancres } = useTextes()
  return (
    <>
      <Accroche {...m} />
      <section className="section">
        <div className="wrap">
          <Apparait className="section-head"><p className="kicker">{m.etapesTitre}</p></Apparait>
          <ol className="rows pliables">
            {m.etapes.map((e) => (
              <LignePliable key={e.numero} numero={e.numero} titre={e.titre}
                sousTitre={<p className="kicker duree">{m.duree} {e.duree}</p>}>
                <Paragraphes textes={e.paragraphes} />
              </LignePliable>
            ))}
          </ol>
        </div>
      </section>

      <Section {...m.commission} sombre id={ancres.commission}>
        <p>{m.commission.intro}</p>
        <div className="calcul">
          {m.commission.calcul.map((l, i) => <p key={i}><span>{l.libelle}</span><span>{l.montant}</span></p>)}
        </div>
        <div className="apres-calcul"><Paragraphes textes={m.commission.suite} /></div>
      </Section>

      <Section {...m.confidentialite}><Paragraphes textes={m.confidentialite.paragraphes} /></Section>
      <Fin />
    </>
  )
}
