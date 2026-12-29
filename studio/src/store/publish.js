// A journey on its way out of the Studio: into the app, or into a file to
// send to someone (and back in again from one).
//
// With a database, going in the app is publishing it there, and everyone's app
// has it the next time it looks. Without one, it's put in the app's own files,
// which are then committed and pushed.

import { fromData, photosOf } from '../../../main-app/src/journeyFormat.js'
import { photoUrls } from '../../../main-app/src/photoFiles.js'
import { isWhole } from '../../../main-app/src/publishedList.js'
import { readJourney } from '../model/incoming.js'
import { setAt, shortId, without } from '../model/data.js'
import { drawPhoto } from './drawPhoto.js'
import { getEntry, markPutIn, publishDraft } from './journeys.js'
import { getDatabase, HAS_DATABASE } from './login.js'
import { addPicture, checksumOf, getOriginal, photoKey, pictureRecord } from './pictures.js'

// Putting it in the app's files only works while the Studio's run on the
// computer the app is made on (see saveToApp.js).
export const CAN_PUT_IN = import.meta.env.DEV && !HAS_DATABASE

const asBase64 = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result.slice(reader.result.indexOf(',') + 1))
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(file)
  })

const plain = (name) =>
  (name || 'photo')
    .normalize('NFD')
    .replace(/[^A-Za-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .toLowerCase()
    .slice(0, 30) || 'photo'

// The journey as it'll be in the app: every photo that was added or changed
// here is made for it, with the changes drawn in. `put` is given each one's
// file, and gives back its new reference.
function withPhotosMade(data, put) {
  return withNewRefs(data, async (photo) => {
    const original = await getOriginal(photo.ref)
    if (!original) {
      throw new Error(
        `The photo of ${photo.name || 'one of its steps'} ${HAS_DATABASE ? 'couldn’t be fetched. Try again in a moment.' : 'isn’t in this browser. Choose it again.'}`,
      )
    }
    return put(await drawPhoto(original, photo.edit ?? {}), photo)
  })
}

// Changes the reference of each photo that was added or changed here to the
// one `refFor` gives for it. Null leaves it as it is.
async function withNewRefs(data, refFor) {
  let made = data
  const refs = new Map()
  for (const photo of photosOf(data)) {
    const { kind, ref, edit, path } = photo
    const hasChanges = edit && Object.keys(edit).length > 0
    if (!ref.startsWith('picture:') && !hasChanges) {
      continue
    }
    const key = photoKey(ref, edit)
    if (!refs.has(key)) {
      refs.set(key, await refFor(photo))
    }
    if (!refs.get(key)) {
      continue
    }
    const place = kind === 'spot' ? path : [...path, 'photo']
    made =
      kind === 'spot'
        ? setAt(made, place, { ...without(photoAt(made, place), 'edit'), src: refs.get(key) })
        : setAt(setAt(made, place, refs.get(key)), [...path, 'photoEdit'], undefined)
  }
  return made
}

const photoAt = (data, path) => path.reduce((at, key) => at[key], data)

// --- To the database ---

// Where a photo made for the app goes. Its name comes from the original and
// its changes, so the same one made again is the same file, and isn't uploaded
// twice. Change HOW_MADE if they're ever made differently (drawPhoto.js).
const HOW_MADE = 1

async function publishedRef(id, { ref, edit }) {
  const original = pictureRecord(ref)?.checksum ?? ref
  const name = await checksumOf(new Blob([JSON.stringify([HOW_MADE, original, edit ?? {}])]))
  return `photos/${id}/${name.slice(0, 16)}.jpg`
}

// A draft to compare with what's published (`app`): any photo that's the same
// as it was then has the same reference too, so only new ones look changed.
export function asPublished(data, app) {
  const there = new Set(photosOf(app).map(({ ref }) => ref))
  return withNewRefs(data, async (photo) => {
    const ref = await publishedRef(data.id, photo)
    return there.has(ref) ? ref : null
  })
}

// Publishes a journey as it was last saved. It's there for everyone from then
// on: the app looks for new ones each time it's opened, or come back to after
// a few minutes.
export async function publish(id) {
  const { draft } = getEntry(id)
  const data = await withPhotosMade(draft.data, async (file, photo) => {
    const ref = await publishedRef(id, photo)
    await getDatabase().addPhoto(ref.slice('photos/'.length), file)
    return ref
  })
  // A last look, with the app's own eyes, as it wouldn't show one that isn't
  // whole.
  const lost = photosOf(data).find(({ ref }) => !ref.startsWith('photos/') && !photoUrls.has(ref))
  if (lost) {
    throw new Error(`The app doesn’t have the photo of ${lost.name || 'one of its steps'}. Choose it again.`)
  }
  if (!isWhole(data)) {
    throw new Error('Something the app needs is missing. Have a look at the checks.')
  }
  await publishDraft(data, draft.revision)
}

// --- To the app's files ---

async function ask(action, body) {
  const response = await fetch(`${import.meta.env.BASE_URL}__unfold/${action}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  const answer = await response.json()
  if (!response.ok) {
    throw new Error(answer.problem)
  }
  return answer
}

// Puts a saved draft in the app's files. The page starts again once they
// change, so what happened is left in the browser for it to say then.
export async function putInApp(id) {
  const { draft } = getEntry(id)
  const photos = []
  const data = await withPhotosMade(draft.data, async (file, { kind, name }) => {
    const path = `assets/studio/${id}/${kind === 'cover' ? 'cover' : plain(name)}-${shortId().slice(-4)}.jpg`
    photos.push({ path, base64: await asBase64(file) })
    return path
  })
  // A last look, so nothing goes in that the app couldn't open.
  fromData(data)
  await markPutIn(id, data)
  leaveNote(id, 'in')
  try {
    return await ask('put-in', { data: { ...data, studio: { at: new Date().toISOString() } }, photos })
  } catch (error) {
    takeNote(id)
    throw error
  }
}

export async function takeOutOfApp(id) {
  leaveNote(id, 'out')
  try {
    return await ask('take-out', { id })
  } catch (error) {
    takeNote(id)
    throw error
  }
}

const NOTE_KEY = 'unfold-studio.justDone'

function leaveNote(id, what) {
  sessionStorage.setItem(NOTE_KEY, JSON.stringify({ id, what }))
}

// What just happened to this journey, once: 'in', 'out' or null.
export function takeNote(id) {
  const note = JSON.parse(sessionStorage.getItem(NOTE_KEY) ?? 'null')
  if (note?.id !== id) {
    return null
  }
  sessionStorage.removeItem(NOTE_KEY)
  return note.what
}

// --- Files ---

// A journey as one file, with the pictures added here inside it, as they were
// before any changes.
export async function journeyAsFile(data) {
  const pictures = {}
  for (const { ref } of photosOf(data)) {
    const picture = pictureRecord(ref)
    if (picture && !pictures[picture.id]) {
      if (!(await getOriginal(ref))) {
        throw new Error('One of its photos couldn’t be fetched. Try again in a moment.')
      }
      const { file } = pictureRecord(ref)
      pictures[picture.id] = {
        name: picture.name,
        type: file.type,
        info: picture.info ?? null,
        base64: await asBase64(file),
      }
    }
  }
  const text = JSON.stringify({ unfold: 'journey', at: new Date().toISOString(), data, pictures })
  return new File([text], `${data.id}.unfold.json`, { type: 'application/json' })
}

export async function downloadJourney(data) {
  const file = await journeyAsFile(data)
  const url = URL.createObjectURL(file)
  const link = document.createElement('a')
  link.href = url
  link.download = file.name
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 60000)
  return file
}

// A journey from what was in a file: one of the Studio's, or just the
// journey's data. { data, notes }.
export async function openJourney(from, options) {
  const isFile = from?.unfold === 'journey'
  let text = JSON.stringify(isFile ? from.data : from)
  for (const [id, { name, type, info, base64 }] of Object.entries((isFile && from.pictures) || {})) {
    const bytes = Uint8Array.from(atob(base64), (character) => character.charCodeAt(0))
    const picture = await addPicture(new File([bytes], name, { type }), info)
    // It may be here already, under another id.
    text = text.replaceAll(`"picture:${id}"`, `"picture:${picture.id}"`)
  }
  return readJourney(JSON.parse(text), options)
}
