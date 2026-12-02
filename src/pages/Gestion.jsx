import { useEffect } from 'react'
import Candidatures from '../composants/Candidatures.jsx'
import config from '../config.js'

// Raccourcis pour l'équipe (/gestion). Aucune donnée ici : le site est public.
// Les réponses restent chez Google, qui demande de se connecter avec le compte de l'agence.
const LIENS = [
  ['Candidatures dans Google Forms', 'Pour lire, supprimer ou exporter les réponses.', `https://docs.google.com/forms/d/${config.candidatures}/edit#responses`],
  ['Tous les formulaires', 'Dont le questionnaire d\'onboarding, à envoyer après la signature.', 'https://docs.google.com/forms/'],
  ['Boîte mail', `Les messages envoyés à ${config.email}.`, 'https://mail.google.com/'],
  ['Visites depuis Google', 'Les recherches qui mènent au site.', 'https://search.google.com/search-console'],
]

function Raccourcis() {
  return (
    <ul>
      {LIENS.map(([titre, texte, lien]) => (
        <li key={titre}><a href={lien} target="_blank" rel="noopener noreferrer"><strong>{titre}</strong><span>{texte}</span></a></li>
      ))}
    </ul>
  )
}

export default function Gestion() {
  useEffect(() => { document.title = `Gestion · ${config.nom}` }, [])
  return (
    <main className="gestion">
      <img src="/assets/img/logo-icone.png" alt={config.nom} width="130" height="56" />
      <h1>Gestion</h1>
      <p>Connecte-toi avec le compte Google de l'agence. Personne d'autre ne peut ouvrir les réponses.</p>
      {config.googleClient ? <Candidatures><Raccourcis /></Candidatures> : <Raccourcis />}
    </main>
  )
}
