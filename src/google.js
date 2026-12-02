// Lecture des réponses du formulaire, directement de Google vers le navigateur de l'équipe.
// L'autorisation est en lecture seule, dure une heure et n'est gardée nulle part : fermer la page l'oublie.
import config from './config.js'

const DROITS = 'https://www.googleapis.com/auth/forms.body.readonly https://www.googleapis.com/auth/forms.responses.readonly'
const API = `https://forms.googleapis.com/v1/forms/${config.candidatures}`

let chargement
export function chargerGoogle() {
  chargement ??= new Promise((ok, ko) => {
    const s = document.createElement('script')
    s.src = 'https://accounts.google.com/gsi/client'
    s.onload = ok
    s.onerror = () => { chargement = undefined; s.remove(); ko(new Error('chargement')) }
    document.head.append(s)
  })
  return chargement
}

// À appeler dans un clic, sinon le navigateur bloque la fenêtre de Google
export function demanderAcces() {
  return new Promise((ok, ko) => {
    const { oauth2 } = window.google.accounts
    oauth2.initTokenClient({
      client_id: config.googleClient,
      scope: DROITS,
      prompt: 'select_account',
      callback: (r) => (r.access_token && oauth2.hasGrantedAllScopes(r, ...DROITS.split(' ')) ? ok(r.access_token) : ko(new Error('refus'))),
      error_callback: (e) => ko(new Error(e.type === 'popup_failed_to_open' ? 'fenetre' : 'refus')),
    }).requestAccessToken()
  })
}

export const oublierAcces = (jeton) => window.google?.accounts.oauth2.revoke(jeton)

async function lire(adresse, jeton) {
  const r = await fetch(adresse, { headers: { Authorization: `Bearer ${jeton}` } })
  if (r.ok) return r.json()
  if (r.status === 401) throw new Error('expire')
  if (r.status === 403 || r.status === 404) throw new Error('compte')
  throw new Error('google')
}

// Renvoie les candidatures, la plus récente d'abord : { id, date, reponses: [{ question, texte }] }
export async function lireCandidatures(jeton) {
  const formulaire = await lire(API, jeton)
  const questions = (formulaire.items ?? []).flatMap((i) => (i.questionItem ? [[i.questionItem.question.questionId, i.title]] : []))
  const recues = []
  let suite = ''
  do {
    const page = await lire(`${API}/responses${suite && `?pageToken=${encodeURIComponent(suite)}`}`, jeton)
    recues.push(...(page.responses ?? []))
    suite = page.nextPageToken ?? ''
  } while (suite)
  return recues
    .map((r) => ({
      id: r.responseId,
      date: new Date(r.createTime),
      reponses: questions.flatMap(([id, question]) => {
        const texte = r.answers?.[id]?.textAnswers?.answers.map((a) => a.value).join(', ')
        return texte ? [{ question, texte }] : []
      }),
    }))
    .sort((a, b) => b.date - a.date)
}
