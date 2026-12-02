import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import App from './App.jsx'

export { ROUTES } from './routes.jsx'
export { LANGUES } from './langue.js'
export { default as config } from './config.js'

export const rendre = (chemin) =>
  renderToString(<StrictMode><StaticRouter location={chemin}><App /></StaticRouter></StrictMode>)
