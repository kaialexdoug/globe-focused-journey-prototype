// What to do with the journeys the database has (journeySource.js): which are
// new, whether each is all there, and the app's list of journeys with them in
// it. Fetching and keeping them is in publishedJourneys.js. Its tests are in
// studio/tests/published.test.mjs.
//
// What's kept on the phone (`kept`) is { order, rows }: the ids of the ones
// that are published, in order, and every one it's had, by id, as
// { version, data }.

import { FORMAT, PARTS, fromData, photosOf, stopsOf } from './journeyFormat.js'
import { withTime } from './journeyTimes.js'

const isText = (value) => typeof value === 'string' && value.trim() !== ''
const isNumber = (value) => Number.isFinite(value)
const isObject = (value) => Boolean(value) && typeof value === 'object' && !Array.isArray(value)
const isList = (value) => Array.isArray(value) && value.length > 0

// Asking what time it is somewhere that isn't a place would stop the app.
function isTimeZone(value) {
  try {
    return isText(value) && Boolean(new Intl.DateTimeFormat('en-US', { timeZone: value }))
  } catch {
    return false
  }
}

function stopIsWhole({ stop, part }) {
  return (
    isText(stop.id) &&
    isText(stop.name) &&
    isText(stop.photo) &&
    isText(stop.travelMode) &&
    isNumber(stop.travelMinutes) &&
    isList(stop.stayMinutes) &&
    stop.stayMinutes.length === 2 &&
    stop.stayMinutes.every(isNumber) &&
    isList(stop.narration) &&
    stop.narration.every((block) => isObject(block) && isText(block.text)) &&
    // The way there: signs to follow inside a venue, or its spot on the map.
    (isText(stop.followSigns) ||
      (isText(stop.mapPlace) && isNumber(stop.mapPoint?.lat) && isNumber(stop.mapPoint?.lng))) &&
    // How hard it is to get to, and how far. A departure's only where it starts.
    (part === 'departure' || (isObject(stop.effort) && (isText(stop.followSigns) || isNumber(stop.distanceMeters))))
  )
}

function eventIsWhole({ event, openingHours }) {
  return isText(event.name) && isText(openingHours?.[event.name]) && /^\d{4}-\d\d-\d\d$/.test(event.ends)
}

// Whether a journey's data has everything the app's screens can't do without.
// The Studio checks far more before one's published (studio/src/model/
// checks.js). This is only so that nothing broken along the way can stop the
// app opening. A newer format than this copy of the app knows isn't whole
// either: it'll do once the app's updated itself.
export function isWhole(data) {
  try {
    return (
      isObject(data) &&
      isNumber(data.format) &&
      data.format <= FORMAT &&
      ['id', 'name', 'photo', 'blurb', 'difficulty', 'startArea'].every((field) => isText(data[field])) &&
      / · /.test(data.location) &&
      isList(data.experiences) &&
      isList(data.description) &&
      ['match', 'bestTime', 'beforeYouGo', 'whyCool'].every((field) => isObject(data[field])) &&
      (isObject(data.wrapUp) || isObject(data.story)) &&
      (!(data.timeZone || data.openingHours || data.event) || isTimeZone(data.timeZone)) &&
      (!data.event || eventIsWhole(data)) &&
      (!data.suggestions || Array.isArray(data.suggestions)) &&
      PARTS.every((part) => isObject(data[part])) &&
      stopsOf(data).every(stopIsWhole)
    )
  } catch {
    return false
  }
}

// The app's journey from a row's data, or null if it isn't whole.
// `addressOf` gives the address of each of the app's own photos, and of the
// ones made for published journeys; any other has to be a web address itself.
function made(data, addressOf) {
  if (!isWhole(data)) {
    return null
  }
  const urlOf = (ref) => (ref.startsWith('https://') ? ref : addressOf(ref))
  if (photosOf(data).some(({ ref }) => !urlOf(ref))) {
    return null
  }
  const journey = fromData(data, urlOf)
  // Its own list, even an empty one, rather than the app's for the same
  // journey (whileHere.js).
  journey.suggestions ??= []
  return withTime(journey)
}

// The app's list, once there's one from the database: what's published there,
// in its order. The app's own journeys are the backup: one that's in the list
// but not whole is the app's own, if it has it.
//
// One that isn't published any more, or that's only ever been in the app, is
// still on the list, at the end and `retired`. That leaves it out of Home,
// Search and the Atlas, but if you've saved it, finished it or you're partway
// through it, it's still there (journeysToShow, in journeyStops.js).
//
// With nothing published that can be shown, it's just the app's own. A
// database that's been cleared, or that's turned everyone away, shouldn't
// empty the app.
export function withPublished(own, kept, addressOf) {
  const ownById = new Map(own.map((journey) => [journey.id, journey]))
  const byId = new Map()
  for (const [id, row] of Object.entries(kept?.rows ?? {})) {
    const journey = made(row.data, addressOf)
    if (journey && journey.id === id) {
      byId.set(id, journey)
    }
  }
  const shown = (kept?.order ?? []).map((id) => byId.get(id) ?? ownById.get(id)).filter(Boolean)
  if (shown.length === 0) {
    return own
  }
  const isShown = new Set(shown.map(({ id }) => id))
  const rest = [...new Map([...ownById, ...byId]).values()].filter(({ id }) => !isShown.has(id))
  return [...shown, ...rest.map((journey) => ({ ...journey, retired: true }))]
}

// Which journeys on the database's list aren't kept yet, or have been
// published again since.
export function idsToGet(kept, list) {
  return list.filter(({ id, version }) => kept?.rows[id]?.version !== version).map(({ id }) => id)
}

// What to keep from now on: the new list, with what was got. One that isn't
// whole doesn't take the place of the copy that was. Null if nothing's any
// different, or there's no list to speak of.
export function nextKept(kept, list, got) {
  if (!isList(list)) {
    return null
  }
  const order = [...new Set(list.map(({ id }) => id))]
  const whole = got.filter(({ data }) => isWhole(data))
  if (whole.length === 0 && JSON.stringify(order) === JSON.stringify(kept?.order)) {
    return null
  }
  const rows = { ...kept?.rows }
  for (const { id, version, data } of whole) {
    rows[id] = { version, data }
  }
  return { order, rows }
}
