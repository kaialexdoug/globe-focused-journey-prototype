// Lets the tests load the app's journeys in Node, which knows nothing of
// pictures, styles or Vite: a picture is its path from main-app/src
// ('assets/journey/…', which is also its reference in a journey's data),
// styles and symbols are empty, and import.meta.glob is done by hand.

import { readdirSync } from 'node:fs'
import { registerHooks } from 'node:module'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

globalThis.__BUILD_TIME__ = ''

const module = (source) => ({ format: 'module', source, shortCircuit: true })

registerHooks({
  load(url, context, next) {
    const path = url.split('?')[0]
    if (/\.(jpe?g|png|webp|svg|gif)$/i.test(path)) {
      return module(`export default ${JSON.stringify(decodeURI(path.split('/src/')[1]))}`)
    }
    if (path.endsWith('.css')) {
      return module('')
    }
    if (path.endsWith('Icons.jsx')) {
      return module('export default null')
    }
    const loaded = next(url, context)
    if (!path.includes('/node_modules/') && String(loaded.source).includes('import.meta.glob(')) {
      return { ...loaded, source: withGlobs(String(loaded.source), dirname(fileURLToPath(path))) }
    }
    return loaded
  },
})

// import.meta.glob('./folder/*.js', …) as the object Vite makes of it.
function withGlobs(source, folder) {
  let count = 0
  const imports = []
  const changed = source.replace(/import\.meta\.glob\(\s*'([^']+)\/\*\.js'[^)]*\)/g, (_, from) => {
    let files = []
    try {
      files = readdirSync(join(folder, from)).filter((file) => file.endsWith('.js'))
    } catch {
      // No folder is the same as an empty one.
    }
    const entries = files.map((file) => {
      count += 1
      imports.push(`import glob${count} from ${JSON.stringify(`${from}/${file}`)}`)
      return `${JSON.stringify(`${from}/${file}`)}: glob${count}`
    })
    return `({ ${entries.join(', ')} })`
  })
  return `${imports.join('\n')}\n${changed}`
}
