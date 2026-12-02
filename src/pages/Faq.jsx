import { Accroche, Apparait, Fin, Pliable } from '../composants/Blocs.jsx'
import { useTextes } from '../langue.js'

export default function Faq() {
  const { faq: f } = useTextes()
  return (
    <>
      <Accroche {...f} />
      <section className="section haute">
        <div className="cadre">
          {f.groupes.map((g, i) => (
            <div className="faq-groupe" key={g.titre}>
              <h2>{g.titre}</h2>
              <Apparait>
                {g.questions.map((n, j) => (
                  <Pliable key={n} titre={f.questions[n].question} ouvertAuDepart={i === 0 && j === 0}><p>{f.questions[n].reponse}</p></Pliable>
                ))}
              </Apparait>
            </div>
          ))}
        </div>
      </section>
      <Fin />
    </>
  )
}
