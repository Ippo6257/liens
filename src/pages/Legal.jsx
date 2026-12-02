import { Accroche, Paragraphes } from '../composants/Blocs.jsx'
import { useTextes } from '../langue.js'

// À ajouter dans les textes dès l'enregistrement : forme juridique, numéro d'entreprise, TVA, adresse
export default function Legal() {
  const { legal: l, ancres } = useTextes()
  return (
    <>
      <Accroche {...l} />
      <section className="section">
        <div className="wrap cols">
          <div><p className="note">{l.miseAJour}</p></div>
          <div className="prose legal">
            {l.blocs.map((bloc, i) => (
              <div className="bloc" key={i}>
                <h2 id={bloc.id && ancres[bloc.id]}>{bloc.titre}</h2>
                <Paragraphes textes={bloc.paragraphes} />
                {bloc.parties.map((p, j) => <div key={j}><h3>{p.titre}</h3><Paragraphes textes={p.paragraphes} /></div>)}
              </div>
            ))}
            {l.note && <p className="note">{l.note}</p>}
          </div>
        </div>
      </section>
    </>
  )
}
