// The folder of photos that comes with a journey from an AI chat (2 Jan
// 2027): opened from a folder, a zip file or the pictures themselves, checked,
// and put in the journey. Which goes where is up to matchPhotos.js.

import { getAt, setAt } from '../model/data.js'
import { withPhoto } from '../model/photo.js'
import { unzip } from '../model/unzip.js'
import { addPicture, checkPicture, MAX_MB } from './pictures.js'

const TYPES = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp', avif: 'image/avif', gif: 'image/gif', heic: 'image/heic' }

const typeOf = (name) => TYPES[name.split('.').at(-1).toLowerCase()]
// Macs put a hidden twin of every file in a zip.
const isPicture = (name) => Boolean(typeOf(name)) && !/(^|[\\/])(\.|__MACOSX)/.test(name)
const isZip = ({ name, type }) => /\.zip$/i.test(name) || type === 'application/zip'

// The pictures in what was chosen: [{ name, file, problem }], where `problem`
// says why one can't be used.
export async function picturesIn(files) {
  const found = []
  for (const file of files) {
    if (isZip(file)) {
      const inside = await unzip(file, isPicture, MAX_MB * 1024 * 1024)
      found.push(...inside.map(({ name, bytes }) => new File([bytes], name.split(/[\\/]/).at(-1), { type: typeOf(name) })))
    } else if (isPicture(file.name)) {
      found.push(file.type ? file : new File([file], file.name, { type: typeOf(file.name) }))
    }
  }
  if (found.length === 0) {
    throw new Error('There are no pictures in that. Choose the folder or zip file the AI gave you, or the pictures themselves.')
  }
  return Promise.all(
    found.map(async (file) => {
      const problem = await checkPicture(file).then(() => null, (error) => error.message)
      return { name: file.name, file, problem }
    }),
  )
}

// Everything dropped, with what's in any folders. What was dropped is only
// there until the first wait, so it's all picked up before that.
export async function filesDropped({ items, files }) {
  const entries = [...items].map((item) => item.webkitGetAsEntry?.()).filter(Boolean)
  return entries.length > 0 ? (await Promise.all(entries.map(filesOf))).flat() : [...files]
}

async function filesOf(entry) {
  if (entry.isFile) {
    return [await new Promise((resolve, reject) => entry.file(resolve, reject))]
  }
  // A folder's read a handful at a time, until there are none left.
  const reader = entry.createReader()
  const inside = []
  for (;;) {
    const some = await new Promise((resolve, reject) => reader.readEntries(resolve, reject))
    if (some.length === 0) {
      return (await Promise.all(inside.map(filesOf))).flat()
    }
    inside.push(...some)
  }
}

// The journey with its photos in: `found` is a Map of each place's key to its
// { file } (matchPhotos.js). What the AI said about each is kept with it, and
// marked as the AI's word until someone's looked (PHOTO-BY-AI, checks.js).
// `onEach` is told how many are done. If one fails, trying again is fine, as
// the same picture's only kept once.
export async function withPhotosAdded(data, places, found, onEach = () => {}) {
  let made = data
  let done = 0
  for (const { key, path, alt, info, isSpot } of places) {
    const each = found.get(key)
    if (each) {
      onEach(done)
      const picture = await addPicture(each.file, { ...info, byAi: true })
      // If it was here already, whatever the team's said about it stays.
      const known = { ...info, byAi: true, ...picture.info }
      made = setAt(made, path, withPhoto(getAt(made, path), { ref: `picture:${picture.id}`, alt, info: known }, isSpot))
      done += 1
    }
  }
  return made
}
