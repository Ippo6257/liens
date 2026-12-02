import { Route, Routes } from 'react-router'
import { ROUTES } from './routes.jsx'
import Gabarit from './composants/Gabarit.jsx'
import Gestion from './pages/Gestion.jsx'
import Introuvable from './pages/Introuvable.jsx'
import { useDefilementFluide } from './defilement.js'

export default function App() {
  useDefilementFluide()
  return (
    <Routes>
      {ROUTES.map(({ textes, page, Composant, chemin }) => (
        <Route
          key={chemin}
          path={chemin}
          element={<Gabarit textes={textes} page={page}><Composant /></Gabarit>}
        />
      ))}
      <Route path="/gestion" element={<Gestion />} />
      <Route path="*" element={<Introuvable />} />
    </Routes>
  )
}
