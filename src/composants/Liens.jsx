import { Link } from 'react-router'
import config from '../config.js'
import { useTextes } from '../langue.js'

// Lien vers une page du site, dans la langue affichée : <Lien vers="services">…</Lien>
export function Lien({ vers, ancre, ...reste }) {
  const t = useTextes()
  return <Link to={t.chemins[vers] + (ancre ? `#${t.ancres[ancre]}` : '')} {...reste} />
}

export function LienEmail({ children }) {
  return <a href={`mailto:${config.email}`}>{children ?? config.email}</a>
}

export function LienInstagram({ children }) {
  return <a href={`https://www.instagram.com/${config.instagram}/`}>{children ?? `@${config.instagram}`}</a>
}
