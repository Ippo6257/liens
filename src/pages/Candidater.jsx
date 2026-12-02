import { useRef, useState } from 'react'
import config from '../config.js'
import { Accroche } from '../composants/Blocs.jsx'
import { allerA } from '../defilement.js'
import { useTextes } from '../langue.js'

// Adresse du formulaire (Google Forms ou Tally), dans la langue de la page
function adresseFormulaire(code) {
  const lien = config[`formulaire_${code}`] || config.formulaire
  if (!lien) return null
  const option = lien.includes('docs.google.com') ? 'embedded=true' : 'transparentBackground=1&hideTitle=1'
  return lien + (lien.includes('?') ? '&' : '?') + option
}

// Le premier écran du formulaire est court, les questions sont longues : le cadre s'adapte,
// et on remonte en haut du formulaire à chaque changement d'écran.
function Formulaire({ adresse, titre }) {
  const cadre = useRef(null)
  const ecrans = useRef(0)
  const [long, setLong] = useState(false)
  const charge = () => {
    ecrans.current += 1
    if (ecrans.current < 2) return
    setLong(true)
    allerA(cadre.current)
  }
  return <iframe ref={cadre} className={long ? 'long' : undefined} src={adresse} title={titre} onLoad={charge} />
}

export default function Candidater() {
  const { candidater: c, code } = useTextes()
  const adresse = adresseFormulaire(code)
  return (
    <>
      <Accroche {...c} />
      <section className="section haute">
        <div className="cadre candidature">
          <aside>
            <h2>{c.suite.titre}</h2>
            <ol>{c.suite.etapes.map((e) => <li key={e}>{e}</li>)}</ol>
            <p>{c.ecrire}</p>
            <p>{c.donnees}</p>
          </aside>
          <div>
            <p className="majeure">{c.age}</p>
            <div className="formulaire">
              {adresse
                ? <Formulaire key={code} adresse={adresse} titre={c.titreFormulaire} />
                : <div className="formulaire-vide"><p>{c.bientot}</p><p>{c.enAttendant}</p></div>}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
