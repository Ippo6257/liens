import { useRef } from 'react'
import { Apparait, Fin, Paragraphes } from '../composants/Blocs.jsx'
import { Lien } from '../composants/Liens.jsx'
import Partage from '../composants/Partage.jsx'
import Simulateur from '../composants/Simulateur.jsx'
import { useProgression } from '../defilement.js'
import { useTextes } from '../langue.js'

// Ordinateur : l'ouverture reste en place pendant que les tâches glissent. Téléphone : elles glissent en passant.
const avancementPartage = (r, h) => {
  if (window.innerWidth >= 960 && r.height > h + 40) return -r.top / (r.height - h)
  const depart = Math.max(0, window.scrollY + r.bottom - h * 1.15)
  return (window.scrollY - depart) / (h * 0.5)
}
const avancementBloc = (r, h) => (h - r.top) / (h * 0.7)

export default function Accueil() {
  const { accueil: a } = useTextes()
  const ouverture = useRef(null)
  const compte = useRef(null)
  useProgression(ouverture, avancementPartage)
  useProgression(compte, avancementBloc)

  return (
    <>
      <section className="ouverture" ref={ouverture}>
        <div className="cadre">
          <div className="ouverture-texte">
            <p className="metier">{a.surtitre}</p>
            <h1>{a.titre}</h1>
            <p className="chapo">{a.intro}</p>
            <div className="actions">
              <Lien vers="candidater" className="bouton">{a.bouton}</Lien>
              <span>{a.petit}</span>
            </div>
          </div>
          <Partage />
        </div>
      </section>

      <section className="section essentiel">
        <div className="cadre">
          <Apparait as="h2">{a.essentiel.titre}</Apparait>
          <ul>
            {a.essentiel.faits.map((f, i) => (
              <Apparait as="li" rang={i} key={f.valeur}><strong>{f.valeur}</strong><span>{f.texte}</span></Apparait>
            ))}
          </ul>
        </div>
      </section>

      <section className="section metiers">
        <div className="cadre">
          <Apparait as="h2">{a.metiers.titre}</Apparait>
          <ul>
            {a.metiers.liste.map((m, i) => (
              <Apparait as="li" rang={i} key={m.id}>
                <Lien vers="services" id={m.id}><h3>{m.titre}</h3><p>{m.texte}</p><i aria-hidden="true">→</i></Lien>
              </Apparait>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="cadre deux">
          <Apparait>
            <h2>{a.argent.titre}</h2>
            <p className="chapo">{a.argent.texte}</p>
            <p><Lien vers="methode" ancre="commission" className="suite">{a.argent.lien}</Lien></p>
          </Apparait>
          <Simulateur />
        </div>
      </section>

      <section className="promesse" ref={compte}>
        <div className="promesse-fond nuit">
          <div className="cadre deux">
            <h2>{a.compte.titre}</h2>
            <div className="texte">
              <Paragraphes textes={a.compte.paragraphes} />
              <p><Lien vers="methode" className="suite">{a.compte.lien}</Lien></p>
            </div>
          </div>
        </div>
      </section>

      <section className="section pour-qui">
        <div className="cadre deux">
          <Apparait as="h2">{a.pourQui.titre}</Apparait>
          <Apparait className="texte" rang={1}><Paragraphes textes={a.pourQui.paragraphes} /></Apparait>
        </div>
      </section>

      <Fin />
    </>
  )
}
