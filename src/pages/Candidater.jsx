import config from '../config.js'
import { Accroche } from '../composants/Blocs.jsx'
import { useTextes } from '../langue.js'

// Adresse du formulaire (Google Forms ou Tally), dans la langue de la page
function adresseFormulaire(code) {
  const lien = config[`formulaire_${code}`] || config.formulaire
  if (!lien) return null
  const option = lien.includes('docs.google.com') ? 'embedded=true' : 'transparentBackground=1&hideTitle=1'
  return lien + (lien.includes('?') ? '&' : '?') + option
}

export default function Candidater() {
  const { candidater: c, code } = useTextes()
  const adresse = adresseFormulaire(code)
  return (
    <>
      <Accroche {...c} />
      <section className="section">
        <div className="wrap cols">
          <div>
            <p className="note">{c.age}</p>
            <p className="aparte">{c.donnees}</p>
            <p className="aparte">{c.ecrire}</p>
          </div>
          <div className="form-zone">
            {adresse
              ? <iframe key={code} src={adresse} title={c.titreFormulaire} loading="lazy" />
              : <div className="form-fallback"><p><strong>{c.bientot}</strong></p><p>{c.enAttendant}</p></div>}
          </div>
        </div>
      </section>
    </>
  )
}
