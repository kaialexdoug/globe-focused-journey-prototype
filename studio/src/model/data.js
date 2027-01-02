// Small helpers for a journey's data, which is never changed in place: a
// change makes a new copy of whatever's on the way to it, and leaves the rest
// as it was. That's what makes Undo simple (editor/useHistory.js), as every
// step along the way is still there.

// What's at a place in the data, like ['build', 'detours', 0, 'name'].
export function getAt(data, path) {
  return path.reduce((at, key) => at?.[key], data)
}

// The data with something else at that place. `undefined` takes it out.
export function setAt(data, path, value) {
  if (path.length === 0) {
    return value
  }
  const [key, ...rest] = path
  const inside = setAt(data?.[key], rest, value)
  if (Array.isArray(data)) {
    return inside === undefined
      ? data.filter((_, index) => index !== key)
      : data.map((each, index) => (index === key ? inside : each))
  }
  if (inside === undefined) {
    return without(data, key)
  }
  return { ...data, [key]: inside }
}

export function without(item, ...keys) {
  return Object.fromEntries(Object.entries(item ?? {}).filter(([key]) => !keys.includes(key)))
}

// Something with a few of its fields changed. One set to undefined is taken
// out, so nothing's left behind of a block that's been removed.
export function changed(item, changes) {
  const gone = Object.keys(changes).filter((key) => changes[key] === undefined)
  return without({ ...item, ...changes }, ...gone)
}

export function moved(list, from, to) {
  if (to < 0 || to >= list.length) {
    return list
  }
  const next = [...list]
  next.splice(to, 0, ...next.splice(from, 1))
  return next
}

// Letters and numbers nobody else will have, for something new.
export function shortId() {
  return `${Date.now().toString(36).slice(-5)}${Math.random().toString(36).slice(2, 6)}`
}

// "The Slow Hours" as "theSlowHours", the way the app's journeys are named.
export function slugOf(name) {
  const words = name
    .normalize('NFD')
    .replace(/[^A-Za-z0-9 ]+/g, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 5)
  const slug = words
    .map((word, index) => (index === 0 ? word.toLowerCase() : word[0].toUpperCase() + word.slice(1).toLowerCase()))
    .join('')
  return /^[a-z]/.test(slug) ? slug : `journey${slug}`
}

// Something that can be opened as a web page, and nothing else a link can do.
export const isLink = (text) => /^https?:\/\//i.test(text ?? '')

export const isBlank = (text) => typeof text !== 'string' || text.trim() === ''

// A Before You Go point is a sentence, or a bold start and the rest.
export const pointText = (point) => (typeof point === 'string' ? point : `${point.lead}: ${point.text}`)

// A journey's data with its fields in alphabetical order, so two of them can be
// compared whatever order theirs were in, and without what only says how it
// got here. Opening hours stay in theirs, as that's the order Get Ready lists
// them in.
export function inOrder(data) {
  const sort = (value) => {
    if (Array.isArray(value)) {
      return value.map(sort)
    }
    if (value && typeof value === 'object') {
      return Object.fromEntries(
        Object.keys(value)
          .sort()
          .map((key) => [key, key === 'openingHours' ? value[key] : sort(value[key])]),
      )
    }
    return value
  }
  return sort(without(data, 'studio'))
}

export const fingerprint = (data) => JSON.stringify(inOrder(data))
