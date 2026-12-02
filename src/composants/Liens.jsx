import { Link } from 'react-router'
import config from '../config.js'
import { useTextes } from '../langue.js'

// Lien vers une page du site, dans la langue affichée : <Lien vers="services">…</Lien>
// « ancre » vise un endroit nommé dans les textes, « id » un élément précis de la page.
export function Lien({ vers, ancre, id, ...reste }) {
  const t = useTextes()
  const endroit = ancre ? t.ancres[ancre] : id
  return <Link to={t.chemins[vers] + (endroit ? `#${endroit}` : '')} {...reste} />
}

export function LienEmail({ children }) {
  return <a href={`mailto:${config.email}`}>{children ?? config.email}</a>
}

export function LienInstagram({ children }) {
  return <a href={`https://www.instagram.com/${config.instagram}/`}>{children ?? `@${config.instagram}`}</a>
}
