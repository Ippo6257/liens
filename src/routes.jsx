import { LANGUES } from './langue.js'
import Accueil from './pages/Accueil.jsx'
import Services from './pages/Services.jsx'
import Methode from './pages/Methode.jsx'
import Faq from './pages/Faq.jsx'
import Candidater from './pages/Candidater.jsx'
import Legal from './pages/Legal.jsx'

// Une page = un composant. Son adresse dans chaque langue est dans src/textes (« chemins »).
export const PAGES = {
  accueil: Accueil,
  services: Services,
  methode: Methode,
  faq: Faq,
  candidater: Candidater,
  legal: Legal,
}

// Toutes les routes du site : chaque page dans chaque langue
export const ROUTES = LANGUES.flatMap((textes) =>
  Object.entries(PAGES).map(([page, Composant]) => ({ textes, page, Composant, chemin: textes.chemins[page] })),
)
