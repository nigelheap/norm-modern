// Each design is a Vue Router app with real URLs, e.g. /classic/workshop.
// A static host only knows files, so give every route its own copy of that
// design's index.html. Routes are read from the design's router file, so a new
// route is picked up on the next build.
import { copyFile, mkdir, readFile } from 'node:fs/promises'

const designs = ['editorial', 'mono', 'classic', 'sams', 'bold', 'sams-v2', 'sams-v3']
const dist = new URL('../dist/', import.meta.url)

let copies = 0

for (const name of designs) {
  const router = await readFile(new URL(`../${name}/src/router/index.js`, import.meta.url), 'utf8')
  const routes = new Set([...router.matchAll(/path:\s*'\/([a-z0-9-]+)'/g)].map((match) => match[1]))

  for (const route of routes) {
    const folder = new URL(`${name}/${route}/`, dist)
    await mkdir(folder, { recursive: true })
    await copyFile(new URL(`${name}/index.html`, dist), new URL('index.html', folder))
    // Some hosts resolve /classic/workshop to workshop.html, others to workshop/index.html.
    await copyFile(new URL(`${name}/index.html`, dist), new URL(`${name}/${route}.html`, dist))
    copies += 1
  }
}

console.log(`variant fallbacks: wrote ${copies} route copies`)
