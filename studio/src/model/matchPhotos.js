// Which photo goes where, by its file name. An AI chat is asked to name each
// for its place ("4-peak-tsuruga-castle.jpg", aiPrompt.js) and to put that
// name in its answer, so most match exactly. The rest are found by the part
// of the journey they start with, so a file that's been renamed "peak.jpg"
// still works, or by the name it has on Wikimedia Commons, for one downloaded
// from there by hand.

// A name without its folder, its ending, or anything but letters and numbers:
// "photos/4_Peak – Tsuruga Castle.JPG" is "4-peak-tsuruga-castle".
const plain = (name) =>
  name
    .split(/[\\/]/)
    .at(-1)
    .replace(/\.[a-z]{3,4}$/i, '')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-|-$/g, '')

const startsWith = (name, start) => name === start || name.startsWith(`${start}-`)

// On Commons, a smaller size of "Castle.jpg" downloads as "1280px-Castle.jpg".
function onCommons(source) {
  const name = /\/wiki\/File:([^?#]+)/.exec(source)?.[1]
  try {
    return name ? plain(decodeURIComponent(name)) : null
  } catch {
    return null
  }
}

// `places` is where the journey needs photos (readJourney's `pictures`), and
// `files` anything with a `name`. Gives back { found, left }: a Map of each
// place's key to its file, and the files nothing wanted.
export function matchPhotos(places, files) {
  const found = new Map()
  const used = new Set()
  const named = files.map((file) => ({ file, name: plain(file.name) }))
  const look = (fits, canShare = false) => {
    for (const place of places) {
      if (!found.has(place.key)) {
        const match = named.find(({ file, name }) => (canShare || !used.has(file)) && fits(place, name))
        if (match) {
          found.set(place.key, match.file)
          used.add(match.file)
        }
      }
    }
  }

  // An answer can name one photo twice, like the peak's for the cover too.
  look(({ file }, name) => Boolean(file) && plain(file) === name, true)
  look(({ source }, name) => Boolean(source) && onCommons(source) === name.replace(/^\d+px-/, ''), true)
  look(({ key }, name) => startsWith(name.replace(/^(step-)?\d+-/, ''), key))
  // "detour.jpg", when there's just the one.
  for (const kind of ['detour', 'photo-spot']) {
    if (places.filter(({ key }) => key.startsWith(kind)).length === 1) {
      look(({ key }, name) => key.startsWith(kind) && startsWith(name.replace(/^\d+-/, ''), kind))
    }
  }
  return { found, left: files.filter((file) => !used.has(file)) }
}
