import { Accroche, Apparait, Fin } from '../composants/Blocs.jsx'
import { useTextes } from '../langue.js'

export default function Faq() {
  const { faq: f } = useTextes()
  return (
    <>
      <Accroche {...f} />
      <section className="section">
        <div className="wrap faq">
          {f.questions.map((q, i) => (
            <Apparait as="details" key={i}>
              <summary><span className="num">{String(i + 1).padStart(2, '0')}</span><span>{q.question}</span></summary>
              <div className="rep"><p>{q.reponse}</p></div>
            </Apparait>
          ))}
        </div>
      </section>
      <Fin />
    </>
  )
}
