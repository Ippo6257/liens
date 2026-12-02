import { useId, useRef, useState } from 'react'
import { useProgression } from '../defilement.js'
import { useTextes } from '../langue.js'

const PART_PLATEFORME = 0.2 // ce que garde la plateforme
const COMMISSION = 0.4 // notre part, sur ce qu'il reste ensuite

const avancement = (r, h) => (h * 0.92 - r.top) / (h * 0.45)

export default function Simulateur() {
  const { simulateur: s, code } = useTextes()
  const [depense, setDepense] = useState(500)
  const barre = useRef(null)
  const id = useId()
  useProgression(barre, avancement)

  const euros = (n) => new Intl.NumberFormat(code, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0, useGrouping: 'always' }).format(n)
  const plateforme = depense * PART_PLATEFORME
  const nous = (depense - plateforme) * COMMISSION
  const parts = [
    ['toi', s.toi, depense - plateforme - nous],
    ['nous', s.nous, nous],
    ['plateforme', s.plateforme, plateforme],
  ]

  return (
    <div className="simulateur">
      <label htmlFor={id}>{s.question} <output htmlFor={id}>{euros(depense)}</output></label>
      <input id={id} type="range" min="100" max="3000" step="100" value={depense} aria-valuetext={euros(depense)}
        style={{ '--v': (depense - 100) / 2900 }} onChange={(e) => setDepense(Number(e.target.value))} />
      <div className="barre" ref={barre} aria-hidden="true">
        {parts.map(([cle, , montant]) => <span key={cle} className={cle} style={{ flexGrow: montant / depense }} />)}
      </div>
      <dl>
        {parts.map(([cle, libelle, montant]) => (
          <div key={cle} className={cle}><dt>{libelle}</dt><dd>{euros(montant)}</dd></div>
        ))}
      </dl>
      <p className="precision">{s.precision}</p>
    </div>
  )
}
