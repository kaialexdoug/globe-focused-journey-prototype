// "Put in the app", on the computer the app is made on. A web page can't
// write files, so while the Studio is run from here (`npm run dev`), its
// server does it: the journey goes in main-app/src/studioJourneys/, and its
// new photos in main-app/src/assets/studio/, where the app finds them by
// itself (main-app/src/studioJourneys.js). It's then in the app on this
// computer, and goes live with the next push, like any other change.
//
// The Studio on the web has no such server, so there it offers a journey's
// file to download instead, to open in the Studio here.
//
// It only takes requests from the Studio's own page, and only ever writes to
// those two folders.

import { Buffer } from 'node:buffer'
import { existsSync } from 'node:fs'
import { mkdir, readdir, rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { photosOf } from '../main-app/src/journeyFormat.js'

const APP = fileURLToPath(new URL('../main-app/src/', import.meta.url))
const ID = /^[A-Za-z][\w-]{1,60}$/
const PHOTO = /^assets\/(?:[\w-]+\/)+[\w.-]+\.(?:jpe?g|png|webp)$/
const MOST_BYTES = 120 * 1024 * 1024

const problem = (text) => Object.assign(new Error(text), { ours: true })

// The journey's file: its data, with the photos it uses imported by hand, so
// only those go into the app.
export function journeyFile(data, on = new Date()) {
  const refs = [...new Set(photosOf(data).map(({ ref }) => ref))]
  for (const ref of refs) {
    if (!PHOTO.test(ref) || ref.includes('..')) {
      throw problem(`One of its photos isn’t in the app: ${ref}`)
    }
  }
  const day = on.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
  return `// Put in the app from Unfold Studio on ${day}. Change it in the Studio,
// not here: putting it in again writes this file afresh.

import { fromData } from '../journeyFormat.js'
${refs.map((ref, index) => `import photo${index + 1} from ${JSON.stringify(`../${ref}`)}`).join('\n')}

const PHOTOS = {
${refs.map((ref, index) => `  ${JSON.stringify(ref)}: photo${index + 1},`).join('\n')}
}

export default fromData(${JSON.stringify(data, null, 2)}, (ref) => PHOTOS[ref])
`
}

export async function putIn({ data, photos = [] }, app = APP) {
  if (!ID.test(data?.id ?? '')) {
    throw problem('That journey has no id the app can use.')
  }
  const folder = `assets/studio/${data.id}`
  for (const { path } of photos) {
    if (!PHOTO.test(path) || path.slice(0, path.lastIndexOf('/')) !== folder) {
      throw problem(`That photo can’t go there: ${path}`)
    }
  }
  const coming = new Set(photos.map(({ path }) => path))
  const missing = photosOf(data).find(({ ref }) => !coming.has(ref) && !(PHOTO.test(ref) && existsSync(join(app, ref))))
  if (missing) {
    throw problem(`The photo of ${missing.name || 'one of its steps'} isn’t there: ${missing.ref}`)
  }
  const file = journeyFile(data)

  // The new photos, then any left from last time that it no longer uses, and
  // the journey itself last, so it never asks for a photo that isn't there.
  if (photos.length > 0) {
    await mkdir(join(app, folder), { recursive: true })
    for (const { path, base64 } of photos) {
      await writeFile(join(app, path), Buffer.from(base64, 'base64'))
    }
  }
  await mkdir(join(app, 'studioJourneys'), { recursive: true })
  await writeFile(join(app, 'studioJourneys', `${data.id}.js`), file)
  const used = new Set(photosOf(data).map(({ ref }) => ref))
  if (existsSync(join(app, folder))) {
    for (const name of await readdir(join(app, folder))) {
      if (!used.has(`${folder}/${name}`)) {
        await rm(join(app, folder, name))
      }
    }
  }
  return { file: `main-app/src/studioJourneys/${data.id}.js`, photos: photos.length }
}

// Takes a journey back out. If it was a changed one of the app's, the app
// goes back to its own.
export async function takeOut({ id }, app = APP) {
  if (!ID.test(id ?? '')) {
    throw problem('That isn’t a journey’s id.')
  }
  const file = join(app, 'studioJourneys', `${id}.js`)
  if (!existsSync(file)) {
    throw problem('That journey wasn’t put in the app from the Studio.')
  }
  await rm(file)
  await rm(join(app, 'assets/studio', id), { recursive: true, force: true })
  return { file: `main-app/src/studioJourneys/${id}.js` }
}

async function readBody(request) {
  const parts = []
  let size = 0
  for await (const part of request) {
    size += part.length
    if (size > MOST_BYTES) {
      throw problem('That’s too big. Use fewer or smaller photos.')
    }
    parts.push(part)
  }
  return JSON.parse(Buffer.concat(parts).toString('utf8'))
}

const ACTIONS = { 'put-in': putIn, 'take-out': takeOut }

export default function saveToApp() {
  return {
    name: 'unfold-save-to-app',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use(async (request, response, next) => {
        const action = ACTIONS[request.url?.match(/\/__unfold\/([\w-]+)$/)?.[1]]
        if (!action) {
          next()
          return
        }
        const answer = (status, body) => {
          response.statusCode = status
          response.setHeader('Content-Type', 'application/json')
          response.end(JSON.stringify(body))
        }
        // Only the Studio's own page, not some other site open in the browser.
        const { origin, host } = request.headers
        const isOurs = origin && new URL(origin).host === host
        if (request.method !== 'POST' || !isOurs || !request.headers['content-type']?.startsWith('application/json')) {
          answer(403, { problem: 'Only Unfold Studio can do that.' })
          return
        }
        try {
          answer(200, await action(await readBody(request)))
          // The app's files have changed, and Vite only looks for new ones in
          // the Studio's own folder, so everything's read afresh.
          setTimeout(() => {
            server.moduleGraph.invalidateAll()
            server.ws.send({ type: 'full-reload' })
          }, 150)
        } catch (error) {
          if (!error.ours) {
            console.error(error)
          }
          answer(400, { problem: error.ours ? error.message : 'The files couldn’t be written. The terminal says why.' })
        }
      })
    },
  }
}
