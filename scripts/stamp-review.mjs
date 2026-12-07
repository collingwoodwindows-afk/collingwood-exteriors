import { execFileSync } from 'node:child_process'
import { existsSync, writeFileSync } from 'node:fs'

const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim()

if (git('status', '--porcelain')) throw new Error('Build a clean committed checkout before stamping the review.')
if (!existsSync('out/index.html')) throw new Error('Run the static export first.')

await import('./flatten-prefetch.mjs')

const release = {
  commit: git('rev-parse', 'HEAD'),
  branch: git('branch', '--show-current'),
  baseline: git('rev-parse', 'approved-v0-baseline^{commit}'),
  site: 'collingwood-exteriors-review',
}

writeFileSync('out/release.json', JSON.stringify(release, null, 2) + '\n')
console.log(JSON.stringify(release))
