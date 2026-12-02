import { useTextes } from '../langue.js'

// La semaine partagée en deux : au scroll, les tâches qu'on prend en charge glissent de « Toi » vers « Nous ».
// Le mouvement est piloté par --p (voir Accueil.jsx) et dessiné dans le CSS.
export default function Partage() {
  const { partage: x } = useTextes().accueil
  let rang = 0
  return (
    <div className="partage">
      <h2 className="cache-visuel">{x.titre}</h2>
      <p className="partage-noms" aria-hidden="true"><span>{x.toi}</span><span>{x.nous}</span></p>
      <ul>
        {x.taches.map((t) => (
          <li key={t.texte} className={t.qui} style={t.qui === 'nous' ? { '--rang': rang++ } : undefined}>
            <span className="cache-visuel">{x[t.qui]} : </span><span className="tache">{t.texte}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
