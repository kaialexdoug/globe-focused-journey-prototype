// A journey on its way out of the Studio: into the app, or into a file to
// send to someone (and back in again from one).

import { fromData, photosOf } from '../../../main-app/src/journeyFormat.js'
import { readJourney } from '../model/incoming.js'
import { setAt, shortId, without } from '../model/data.js'
import { drawPhoto } from './drawPhoto.js'
import { getEntry, markPutIn } from './journeys.js'
import { addPicture, originalUrl, photoKey, pictureRecord } from './pictures.js'

// Only while the Studio's run on the computer the app is made on (see
// saveToApp.js).
export const CAN_PUT_IN = import.meta.env.DEV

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
// here is made for it, with the changes drawn in, and gets its own file.
async function withPhotosMade(data) {
  let made = data
  const files = new Map()
  for (const { kind, ref, edit, path, name } of photosOf(data)) {
    const hasChanges = edit && Object.keys(edit).length > 0
    if (ref.startsWith('assets/') && !hasChanges) {
      continue
    }
    const key = photoKey(ref, edit)
    if (!files.has(key)) {
      const original = originalUrl(ref)
      if (!original) {
        throw new Error(`The photo of ${name || 'one of its steps'} isn’t in this browser. Choose it again.`)
      }
      const file = await drawPhoto(original, edit ?? {})
      files.set(key, {
        path: `assets/studio/${data.id}/${kind === 'cover' ? 'cover' : plain(name)}-${shortId().slice(-4)}.jpg`,
        base64: await asBase64(file),
      })
    }
    const place = kind === 'spot' ? path : [...path, 'photo']
    made =
      kind === 'spot'
        ? setAt(made, place, { ...without(photoAt(made, place), 'edit'), src: files.get(key).path })
        : setAt(setAt(made, place, files.get(key).path), [...path, 'photoEdit'], undefined)
  }
  return { data: made, photos: [...files.values()] }
}

const photoAt = (data, path) => path.reduce((at, key) => at[key], data)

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
  const { data, photos } = await withPhotosMade(draft.data)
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
      pictures[picture.id] = {
        name: picture.name,
        type: picture.file.type,
        info: picture.info ?? null,
        base64: await asBase64(picture.file),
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
