// Next.js 16 static export writes route segment payloads into nested folders
// (about/__next.about/__PAGE__.txt) while the client router requests them by a
// flat, dot-joined name (about/__next.about.__PAGE__.txt). On a static host the
// flat request 404s, so every prefetch fails and navigation falls back to a slower
// full load. Copy each nested payload to the flat name the router asks for.
import { copyFileSync, existsSync, readdirSync, statSync } from 'node:fs'
import { join, relative, sep } from 'node:path'

const root = 'out'
if (!existsSync(join(root, 'index.html'))) throw new Error('Run the static export first.')

let copied = 0

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name)
    if (!statSync(path).isDirectory()) continue
    if (name.startsWith('__next.')) flatten(dir, path)
    else if (name !== '_next') walk(path)
  }
}

function flatten(routeDir, segmentDir) {
  const visit = (dir) => {
    for (const name of readdirSync(dir)) {
      const path = join(dir, name)
      if (statSync(path).isDirectory()) visit(path)
      else if (name.endsWith('.txt')) {
        const flat = relative(routeDir, path).split(sep).join('.')
        copyFileSync(path, join(routeDir, flat))
        copied++
      }
    }
  }
  visit(segmentDir)
}

walk(root)
console.log(`Flattened ${copied} prefetch payloads.`)
