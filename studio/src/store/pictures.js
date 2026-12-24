// Photos: the app's own, and pictures added here. A journey's data has a
// reference to each ('assets/…' or 'picture:…') and, separately, how it's
// been changed (its crop, light and colour), so the original's always there
// to go back to. The changed picture is drawn from the original when it's
// needed: on screen here, and once for good when the journey goes in the app.

import { useSyncExternalStore } from 'react'
import { shortId } from '../model/data.js'
import { appPhotoUrl } from './appPhotos.js'
import { change, getAll } from './db.js'
import { drawPhoto, sizeOf } from './drawPhoto.js'

const MAX_MB = 25

// Pictures added here, by id: what's kept in the browser's database, with the
// address to show each at.
const pictures = new Map()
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

export async function loadPictures() {
  for (const picture of await getAll('pictures')) {
    pictures.set(picture.id, { ...picture, url: URL.createObjectURL(picture.file) })
  }
  tell()
}

// The original's address, or null if it isn't there (deleted, or added in
// another browser).
export function originalUrl(ref) {
  const id = idOf(ref)
  return id ? (pictures.get(id)?.url ?? null) : appPhotoUrl(ref)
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

// Adds a picture file, and gives back its record. The same picture added
// twice is only kept once.
export async function addPicture(file, info = null) {
  if (!file?.type.startsWith('image/')) {
    throw new Error('That isn’t a picture. Choose a JPG, PNG or WebP file.')
  }
  if (file.size > MAX_MB * 1024 * 1024) {
    throw new Error(`That picture is over ${MAX_MB} MB. Choose a smaller one.`)
  }
  const checksum = await checksumOf(file)
  const same = [...pictures.values()].find((picture) => picture.checksum === checksum)
  if (same) {
    return same
  }
  let size
  try {
    size = await sizeOf(file)
  } catch {
    throw new Error('That picture couldn’t be opened. Try saving it as a JPG first.')
  }
  const picture = {
    id: shortId(),
    name: file.name ?? 'Picture',
    file,
    ...size,
    checksum,
    info,
    addedAt: new Date().toISOString(),
  }
  await change([['pictures', 'put', picture]])
  pictures.set(picture.id, { ...picture, url: URL.createObjectURL(file) })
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
  const kept = { ...picture, info }
  delete kept.url
  await change([['pictures', 'put', kept]])
}

export function addedPictures() {
  return [...pictures.values()].sort((a, b) => b.addedAt.localeCompare(a.addedAt))
}

async function checksumOf(file) {
  const hash = await crypto.subtle.digest('SHA-256', await file.arrayBuffer())
  return [...new Uint8Array(hash)].map((byte) => byte.toString(16).padStart(2, '0')).join('')
}
