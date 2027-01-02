// Photos: the app's own, and pictures added here. A journey's data has a
// reference to each and, separately, how it's been changed (its crop, light
// and colour), so the original's always there to go back to. The changed
// picture is drawn from the original when it's needed: on screen here, and
// once for good when the journey's published. The references are:
// - 'assets/…', one of the app's own;
// - 'picture:…', added here, by its id;
// - 'photos/…', made for a published journey (publish.js).
//
// With a database, added pictures are shared by the whole team. Each is
// fetched the first time it's shown in a browser, and kept there after that.
// Without one, they're only in this browser.

import { useSyncExternalStore } from 'react'
import { photoAddress } from '../../../main-app/src/journeySource.js'
import { shortId, without } from '../model/data.js'
import { appPhotoUrl } from './appPhotos.js'
import { change, getAll } from './db.js'
import { drawPhoto, sizeOf } from './drawPhoto.js'
import { getDatabase, HAS_DATABASE } from './login.js'

export const MAX_MB = 25
// In the database a picture's kept no bigger than this, which is twice what
// the app needs, so there's room to crop it. Phones' own photos are far
// bigger, and would soon fill it up.
const LONGEST_KEPT = 3200
const ROOMY_MB = 3

// Pictures added here, by id: what's known about each, its `file`, and the
// address to show it at (`url`). The last two aren't there until it's fetched.
const pictures = new Map()
// The ones being fetched, by id, as a promise of the address, or null for one
// that couldn't be.
const fetching = new Map()
// Changed pictures, by reference and changes: their address, or null while
// they're being drawn.
const changedUrls = new Map()

// For the screens that show photos, which are drawn again when one's ready.
let version = 0
const listeners = new Set()
const subscribe = (listener) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
function tell() {
  version += 1
  listeners.forEach((listener) => listener())
}

// Something that goes up each time there's a photo that wasn't there before.
export const usePhotosReady = () => useSyncExternalStore(subscribe, () => version)

const idOf = (ref) => (ref?.startsWith('picture:') ? ref.slice(8) : null)

const fromRow = (row) => ({
  id: row.id,
  name: row.name,
  type: row.type,
  width: row.width,
  height: row.height,
  checksum: row.checksum,
  info: row.info,
  addedAt: new Date(row.added_at).toISOString(),
})

// Called again whenever the Studio has another look at the database.
export async function loadPictures() {
  if (!HAS_DATABASE) {
    for (const picture of await getAll('pictures')) {
      pictures.set(picture.id, { ...picture, url: URL.createObjectURL(picture.file) })
    }
    tell()
    return
  }
  const isFirst = pictures.size === 0
  const rows = await getDatabase().pictures()
  const kept = isFirst ? new Map((await getAll('pictures').catch(() => [])).map((each) => [each.checksum, each.file])) : new Map()
  for (const row of rows) {
    const picture = { ...pictures.get(row.id), ...fromRow(row) }
    if (!picture.url && kept.has(row.checksum)) {
      picture.file = kept.get(row.checksum)
      picture.url = URL.createObjectURL(picture.file)
    }
    pictures.set(row.id, picture)
  }
  // Any that couldn't be fetched get another try.
  for (const [id, address] of fetching) {
    if (address === null) {
      fetching.delete(id)
    }
  }
  tell()
}

function fetchPicture(picture) {
  if (!fetching.has(picture.id)) {
    const address = getDatabase()
      .pictureFile(picture.id)
      .then((file) => {
        const now = { ...pictures.get(picture.id), file, url: URL.createObjectURL(file) }
        pictures.set(picture.id, now)
        change([['pictures', 'put', without(now, 'url')]]).catch(console.warn)
        tell()
        return now.url
      })
      .catch((error) => {
        console.error(error)
        fetching.set(picture.id, null)
        tell()
        return null
      })
    fetching.set(picture.id, address)
  }
  return fetching.get(picture.id)
}

// The original's address, or null if it isn't there: deleted, added in another
// browser, or still on its way (isComing), when `usePhotosReady` says when to
// look again.
export function originalUrl(ref) {
  const id = idOf(ref)
  if (!id) {
    return appPhotoUrl(ref) ?? photoAddress(ref ?? '') ?? null
  }
  const picture = pictures.get(id)
  if (picture && !picture.url && HAS_DATABASE) {
    fetchPicture(picture)
  }
  return picture?.url ?? null
}

export const isComing = (ref) => Boolean(fetching.get(idOf(ref))) && !pictures.get(idOf(ref))?.url

// The original's address, once it's here. Null if it can't be.
export async function getOriginal(ref) {
  return originalUrl(ref) ?? (await fetching.get(idOf(ref))) ?? null
}

export const pictureRecord = (ref) => pictures.get(idOf(ref)) ?? null

const hasChanges = (edit) => Boolean(edit) && Object.keys(edit).length > 0
export const photoKey = (ref, edit) => (hasChanges(edit) ? `${ref}#${JSON.stringify(edit)}` : ref)

// The address to show a photo at, with its changes. While they're still being
// drawn it's the original, and `usePhotosReady` says when to look again.
export function photoUrl(ref, edit) {
  const original = originalUrl(ref)
  if (!original || !hasChanges(edit)) {
    return original
  }
  const key = photoKey(ref, edit)
  if (!changedUrls.has(key)) {
    changedUrls.set(key, null)
    drawPhoto(original, edit)
      .then((file) => {
        changedUrls.set(key, URL.createObjectURL(file))
        tell()
      })
      .catch((error) => console.error('Couldn’t change the photo:', error))
  }
  return changedUrls.get(key) ?? original
}

// Whether a file's a picture that can be added. Gives back its size, or says
// what's wrong with it.
export async function checkPicture(file) {
  if (!file?.type.startsWith('image/')) {
    throw new Error('That isn’t a picture. Choose a JPG, PNG or WebP file.')
  }
  if (file.size > MAX_MB * 1024 * 1024) {
    throw new Error(`That picture is over ${MAX_MB} MB. Choose a smaller one.`)
  }
  try {
    return await sizeOf(file)
  } catch {
    throw new Error('That picture couldn’t be opened. Try saving it as a JPG first.')
  }
}

// Adds a picture file, and gives back its record. The same picture added
// twice is only kept once.
export async function addPicture(file, info = null) {
  const size = await checkPicture(file)
  const checksum = await checksumOf(file)
  const same = [...pictures.values()].find((picture) => picture.checksum === checksum)
  if (same) {
    return same
  }
  const picture = {
    id: shortId(),
    name: file.name ?? 'Picture',
    type: file.type,
    ...size,
    checksum,
    info,
    addedAt: new Date().toISOString(),
  }
  if (HAS_DATABASE) {
    const isBig = Math.max(size.width, size.height) > LONGEST_KEPT || file.size > ROOMY_MB * 1024 * 1024
    const smaller = isBig ? await drawPhoto(file, {}, LONGEST_KEPT) : file
    const about = { ...without(picture, 'addedAt'), type: smaller.type, ...(isBig ? await sizeOf(smaller) : {}) }
    return keepAdded(fromRow(await getDatabase().addPicture(about, smaller)), smaller)
  }
  return keepAdded(picture, file)
}

async function keepAdded(picture, file) {
  const kept = change([['pictures', 'put', { ...picture, file }]])
  // With a database it's only kept here to save fetching it, so it's fine if
  // it can't be.
  await (HAS_DATABASE ? kept.catch(console.warn) : kept)
  pictures.set(picture.id, { ...picture, file, url: URL.createObjectURL(file) })
  tell()
  return pictures.get(picture.id)
}

// Where a picture came from is kept with it too, so using it again somewhere
// else brings that along.
export async function keepPictureInfo(ref, info) {
  const picture = pictureRecord(ref)
  if (!picture) {
    return
  }
  pictures.set(picture.id, { ...picture, info })
  if (HAS_DATABASE) {
    await getDatabase().setPictureInfo(picture.id, info)
  }
  if (picture.file) {
    await change([['pictures', 'put', { ...without(picture, 'url'), info }]])
  }
}

export function addedPictures() {
  return [...pictures.values()].sort((a, b) => b.addedAt.localeCompare(a.addedAt))
}

export async function checksumOf(file) {
  const hash = await crypto.subtle.digest('SHA-256', await file.arrayBuffer())
  return [...new Uint8Array(hash)].map((byte) => byte.toString(16).padStart(2, '0')).join('')
}
