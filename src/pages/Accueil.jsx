import { Accroche, Apparait, Fin, Paragraphes, Section } from '../composants/Blocs.jsx'
import { Lien } from '../composants/Liens.jsx'
import { useTextes } from '../langue.js'

export default function Accueil() {
  const { accueil: a, interface: ui } = useTextes()
  return (
    <>
      <Accroche {...a}>
        <div className="actions">
          <Lien vers="candidater" className="btn" data-candidater>{a.bouton}</Lien>
          <span className="petit">{a.petit}</span>
        </div>
      </Accroche>

      {/* Téléphone uniquement : 4 raccourcis à la place des longs blocs */}
      <nav className="raccourcis" aria-label={ui.menuPrincipal}>
        <ul className="wrap">
          {a.raccourcis.map((r, i) => (
            <li key={r.page}>
              <Lien vers={r.page}><span className="num">0{i + 1}</span><strong>{r.titre}</strong><span>{r.texte}</span></Lien>
            </li>
          ))}
        </ul>
      </nav>

      <section className="section">
        <div className="wrap">
          <Apparait className="section-head">
            <p className="kicker">{a.metiers.surtitre}</p>
            <h2>{a.metiers.titre}</h2>
          </Apparait>
          <ol className="rows">
            {a.metiers.liste.map((m) => (
              <Apparait as="li" className="row" key={m.lettre}>
                <span className="row-num">{m.lettre}</span>
                <div className="side"><h3>{m.titre}</h3></div>
                <p className="detail">{m.texte}</p>
              </Apparait>
            ))}
          </ol>
          <Apparait as="p" style={{ marginTop: '2rem' }}><Lien vers="services" className="btn btn-ghost">{a.metiers.lien}</Lien></Apparait>
        </div>
      </section>

      <Section {...a.pourQui}><Paragraphes textes={a.pourQui.paragraphes} /></Section>

      <section className="section sombre">
        <div className="wrap cols cols-inv">
          <Apparait>
            <p className="kicker">{a.compte.surtitre}</p>
            <h2>{a.compte.titre}</h2>
          </Apparait>
          <Apparait className="prose">
            <Paragraphes textes={a.compte.paragraphes} />
            <p><Lien vers="methode">{a.compte.lien}</Lien></p>
          </Apparait>
        </div>
      </section>

      <Fin />
    </>
  )
}
