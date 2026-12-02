import { useEffect, useState } from 'react'
import { chargerGoogle, demanderAcces, lireCandidatures, oublierAcces } from '../google.js'

const ERREURS = {
  chargement: 'Google ne répond pas. Vérifie ta connexion, ou coupe ton bloqueur de publicités sur cette page.',
  fenetre: 'Ton navigateur a bloqué la fenêtre de Google. Autorise les fenêtres pour ce site, puis réessaie.',
  refus: 'La connexion n\'est pas allée au bout. Réessaie et laisse les deux cases cochées.',
  compte: 'Ce compte Google n\'a pas accès aux candidatures. Choisis le compte de l\'agence.',
  expire: 'La connexion a expiré. Reconnecte-toi.',
  google: 'Google a renvoyé une erreur. Réessaie dans un instant.',
}
const DELAI_MOIS = 3 // durée de conservation promise dans la politique de confidentialité

const dateLisible = (d) => d.toLocaleString('fr', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })
function aSupprimer(date) {
  const limite = new Date()
  limite.setMonth(limite.getMonth() - DELAI_MOIS)
  return date < limite
}

// La première réponse est la langue, la deuxième le pseudo
function Candidature({ c }) {
  const [langue, pseudo, ...reste] = c.reponses
  return (
    <details className="candidature-recue">
      <summary>
        <strong>{pseudo?.texte ?? 'Sans pseudo'}</strong>
        <span>{langue?.texte} · {dateLisible(c.date)}</span>
        {aSupprimer(c.date) && <em>Plus de {DELAI_MOIS} mois : à supprimer si vous ne travaillez pas ensemble</em>}
      </summary>
      <dl>{reste.map((r, i) => <div key={i}><dt>{r.question}</dt><dd>{r.texte}</dd></div>)}</dl>
    </details>
  )
}

// « children » (les raccourcis) ne s'affiche qu'une fois connecté avec un compte qui a accès aux réponses
export default function Candidatures({ children }) {
  const [pret, setPret] = useState(false)
  const [jeton, setJeton] = useState(null)
  const [liste, setListe] = useState(null)
  const [occupe, setOccupe] = useState(false)
  const [erreur, setErreur] = useState(null)

  useEffect(() => { chargerGoogle().then(() => setPret(true), (e) => setErreur(e.message)) }, [])

  const tenter = async (action) => {
    setOccupe(true)
    setErreur(null)
    try { await action() } catch (e) {
      setErreur(ERREURS[e.message] ? e.message : 'google')
      if (e.message === 'expire' || e.message === 'compte') { setJeton(null); setListe(null) }
    }
    setOccupe(false)
  }
  const connecter = () => tenter(async () => {
    const j = await demanderAcces()
    setListe(await lireCandidatures(j))
    setJeton(j)
  })
  const actualiser = () => tenter(async () => setListe(await lireCandidatures(jeton)))
  const quitter = () => { oublierAcces(jeton); setJeton(null); setListe(null) }

  return (
    <section className="candidatures" aria-busy={occupe}>
      <h2>Candidatures{liste && ` (${liste.length})`}</h2>
      {erreur && <p role="alert">{ERREURS[erreur]}</p>}
      {!liste && <button type="button" className="bouton" onClick={connecter} disabled={!pret || occupe}>{occupe ? 'Connexion…' : 'Voir les candidatures'}</button>}
      {liste && (
        <>
          <p className="candidatures-actions">
            <button type="button" onClick={actualiser} disabled={occupe}>{occupe ? 'Lecture…' : 'Actualiser'}</button>
            <button type="button" onClick={quitter}>Se déconnecter</button>
          </p>
          {liste.length === 0 && <p>Aucune candidature pour l'instant.</p>}
          {liste.map((c) => <Candidature key={c.id} c={c} />)}
          {children}
        </>
      )}
    </section>
  )
}
