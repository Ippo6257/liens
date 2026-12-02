import { useEffect } from 'react'

// Défilement fluide (Lenis) à la molette et au trackpad. Au doigt, le téléphone garde son défilement naturel.
// Rien n'est activé pour les visiteurs qui ont demandé moins d'animations sur leur appareil.
let lenis = null

export const animationsReduites = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function useDefilementFluide() {
  useEffect(() => {
    if (animationsReduites()) return
    let annule = false
    import('lenis').then(({ default: Lenis }) => {
      if (!annule) lenis = new Lenis({ autoRaf: true, lerp: 0.11 })
    })
    return () => { annule = true; lenis?.destroy(); lenis = null }
  }, [])
}

// Aller à une position (en pixels) ou à un élément de la page
export function allerA(cible, { immediat = false } = {}) {
  const y = typeof cible === 'number' ? cible : cible.getBoundingClientRect().top + window.scrollY - 88
  if (lenis) lenis.scrollTo(y, { immediate: immediat, force: true })
  else window.scrollTo({ top: y, behavior: immediat || animationsReduites() ? 'instant' : 'smooth' })
}

export function bloquerDefilement(oui) {
  document.documentElement.classList.toggle('bloque', oui)
  if (oui) lenis?.stop()
  else lenis?.start()
}

// Écrit dans l'élément une variable CSS --p qui va de 0 à 1 pendant qu'il traverse l'écran.
// calcul(rect, hauteurEcran) renvoie l'avancement ; tout le reste se passe dans le CSS.
export function useProgression(ref, calcul) {
  useEffect(() => {
    const el = ref.current
    if (!el || animationsReduites()) { el?.style.setProperty('--p', 1); return }
    let image = 0
    const mesurer = () => {
      image = 0
      const p = Math.min(1, Math.max(0, calcul(el.getBoundingClientRect(), window.innerHeight)))
      el.style.setProperty('--p', p.toFixed(4))
    }
    const demander = () => { image ||= requestAnimationFrame(mesurer) }
    mesurer()
    window.addEventListener('scroll', demander, { passive: true })
    window.addEventListener('resize', demander)
    return () => {
      cancelAnimationFrame(image)
      window.removeEventListener('scroll', demander)
      window.removeEventListener('resize', demander)
    }
  }, [ref, calcul])
}
