import { Route, Routes } from 'react-router'
import { ROUTES } from './routes.jsx'
import Gabarit from './composants/Gabarit.jsx'
import Introuvable from './pages/Introuvable.jsx'

export default function App() {
  return (
    <Routes>
      {ROUTES.map(({ textes, page, Composant, chemin }) => (
        <Route
          key={chemin}
          path={chemin}
          element={<Gabarit textes={textes} page={page}><Composant /></Gabarit>}
        />
      ))}
      <Route path="*" element={<Introuvable />} />
    </Routes>
  )
}
