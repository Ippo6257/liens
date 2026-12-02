import { createContext, useContext } from 'react'
import fr from './textes/fr.jsx'
import en from './textes/en.jsx'
import es from './textes/es.jsx'

export const LANGUES = [fr, en, es]
export const NOMS_LANGUES = { fr: 'Français', en: 'English', es: 'Español' }

// Les textes de la langue affichée, disponibles partout avec useTextes()
export const TextesContext = createContext(fr)
export const useTextes = () => useContext(TextesContext)

// Le choix du visiteur est gardé dans son navigateur
export function lireChoix() {
  try { return localStorage.getItem('langue') } catch { return null }
}
export function retenirChoix(code) {
  try { localStorage.setItem('langue', code) } catch { /* navigation privée */ }
}
