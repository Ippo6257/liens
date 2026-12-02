// Met en ligne le contenu de dist/ : il est envoyé sur la branche « gh-pages », lue par GitHub Pages.
import { execFileSync } from 'node:child_process'
import { rmSync } from 'node:fs'

const git = (args, cwd) => execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] }).trim()
const depot = git(['remote', 'get-url', 'origin'])

rmSync('dist/.git', { recursive: true, force: true })
git(['init', '-q', '-b', 'gh-pages'], 'dist')
git(['add', '-A'], 'dist')
git(['-c', 'user.name=Site', '-c', 'user.email=site@localhost', 'commit', '-q', '-m', 'Mise en ligne'], 'dist')
git(['push', '-q', '--force', depot, 'gh-pages'], 'dist')
rmSync('dist/.git', { recursive: true, force: true })
console.log('Envoyé. Le site se met à jour en une à deux minutes.')
