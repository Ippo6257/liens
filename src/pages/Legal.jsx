import { Accroche, Paragraphes } from '../composants/Blocs.jsx'
import { useTextes } from '../langue.js'

// À ajouter dans les textes dès l'enregistrement : forme juridique, numéro d'entreprise, TVA, adresse
export default function Legal() {
  const { legal: l, ancres } = useTextes()
  return (
    <>
      <Accroche {...l} />
      <section className="section haute">
        <div className="cadre legal">
          <p className="date">{l.miseAJour}</p>
          {l.blocs.map((bloc, i) => (
            <div className="deux" key={i}>
              <h2 id={bloc.id && ancres[bloc.id]}>{bloc.titre}</h2>
              <div className="texte">
                <Paragraphes textes={bloc.paragraphes} />
                {bloc.parties.map((p, j) => <div key={j}><h3>{p.titre}</h3><Paragraphes textes={p.paragraphes} /></div>)}
              </div>
            </div>
          ))}
          {l.note && <p className="date">{l.note}</p>}
        </div>
      </section>
    </>
  )
}
