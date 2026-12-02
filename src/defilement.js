import { useEffect, useState } from 'react'

// Défilement fluide (Lenis) à la molette et au trackpad. Au doigt, le téléphone garde son défilement naturel.
// Rien n'est activé pour les visiteurs qui ont demandé moins d'animations sur leur appareil.
let lenis = null

export const animationsReduites = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function useDefilementFluide() {
  useEffect(() => {
    if (animationsReduites()) return
    let annule = false
    import('lenis').then(({ default: Lenis }) => {
      if (!annule) lenis = new Lenis({ autoRaf: true, lerp: 0.14 })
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

// Vrai dès que l'élément est entré à l'écran, une fois pour toutes : l'animation se lance et va jusqu'au bout
export function useVu(ref, part = 0.35) {
  const [vu, setVu] = useState(false)
  useEffect(() => {
    if (!('IntersectionObserver' in window)) { setVu(true); return }
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting || e.boundingClientRect.bottom < 0) { setVu(true); obs.disconnect() }
    }, { threshold: part })
    obs.observe(ref.current)
    return () => obs.disconnect()
  }, [ref, part])
  return vu
}

// Écrit dans l'élément une variable CSS --p qui va de 0 à 1 pendant qu'il traverse l'écran.
// calcul(rect, hauteurEcran) renvoie l'avancement ; tout le reste se passe dans le CSS.
export function useProgression(ref, calcul) {
  useEffect(() => {
    const el = ref.current
    if (!el || animationsReduites()) { el?.style.setProperty('--p', 1); return }
    let image = 0
    // Sur téléphone, la barre d'adresse change la hauteur en plein scroll : on ne la relit que si la largeur change
    let largeur = window.innerWidth
    let hauteur = window.innerHeight
    const mesurer = () => {
      image = 0
      const p = Math.min(1, Math.max(0, calcul(el.getBoundingClientRect(), hauteur)))
      el.style.setProperty('--p', p.toFixed(4))
    }
    const demander = () => { image ||= requestAnimationFrame(mesurer) }
    const redimensionner = () => {
      if (window.innerWidth !== largeur || !window.matchMedia('(pointer: coarse)').matches) {
        largeur = window.innerWidth
        hauteur = window.innerHeight
      }
      demander()
    }
    mesurer()
    window.addEventListener('scroll', demander, { passive: true })
    window.addEventListener('resize', redimensionner)
    return () => {
      cancelAnimationFrame(image)
      window.removeEventListener('scroll', demander)
      window.removeEventListener('resize', redimensionner)
    }
  }, [ref, calcul])
}
