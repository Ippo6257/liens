import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import App from './App.jsx'
import './styles/style.css'

// Les anciennes adresses en .html marchent toujours : /services.html devient /services
const propre = location.pathname.replace(/index\.html$/, '').replace(/\.html$/, '')
if (propre !== location.pathname) history.replaceState(history.state, '', propre + location.search + location.hash)

const racine = document.getElementById('root')
const app = <StrictMode><BrowserRouter><App /></BrowserRouter></StrictMode>

// En ligne, la page est déjà écrite dans le HTML : React la reprend. En développement, il la crée.
if (racine.firstElementChild) hydrateRoot(racine, app)
else createRoot(racine).render(app)
