// Real places near someone, from OpenStreetMap: free, needs no key, and has
// each one's spot and often its hours. Whatever's shown has to credit
// "© OpenStreetMap contributors".
//
// The ones around every stop are looked up ahead of time and saved in the
// database (supabase/save-places.mjs, 1 Jan 2027), as searching while someone
// waits was slow and often failed. It's still how places are found anywhere
// that hasn't been saved, like a journey that's only just been published.

// OpenStreetMap's search, Overpass. Many people run one, each with their own
// rules, and this one's fine with any project. The best known,
// overpass-api.de, isn't for apps like this, so don't add it back.
const OVERPASS = 'https://overpass.private.coffee/api/interpreter'
// Someone's standing there waiting, so past this the guide goes on without it.
const GIVE_UP_AFTER = 8000
// It's often too busy for a moment, and says so straight away.
const TRIES = 2
const PAUSE = 700
// It's free and shared, so when it says that's enough for now (429), nothing
// asks it again until it says that's over. Asking anyway only makes it longer.
const ENOUGH = 429
const ENOUGH_FOR = 60 * 60 * 1000
let quietUntil = 0

// How far to look, in metres: a short walk, then further if that didn't find
// what was wanted (in the country, mostly).
const RINGS = [500, 2000]
// How many of each kind are kept, the nearest first.
const MOST = { food: 12, restroom: 5, quiet: 8, sight: 12, shop: 5, transport: 3, health: 2 }
// And of the ones that are saved, which are for anyone in the area: further
// out, and more of them, as the nearest to the stop may not be to them.
const SAVED_RINGS = [1000, 2500]
const MOST_SAVED = { food: 40, restroom: 12, quiet: 15, sight: 30, shop: 10, transport: 6, health: 4 }
const WORTH_LOOKING_FURTHER_FOR = ['food', 'restroom', 'quiet', 'sight']

// What counts as each kind: an OpenStreetMap label, and its values (or any).
const KINDS = [
  ['food', 'amenity', ['restaurant', 'cafe', 'fast_food', 'ice_cream', 'pub', 'bar', 'food_court']],
  ['food', 'shop', ['bakery', 'confectionery', 'pastry', 'tea']],
  ['restroom', 'amenity', ['toilets']],
  ['quiet', 'leisure', ['park', 'garden', 'nature_reserve']],
  ['quiet', 'amenity', ['library']],
  ['sight', 'tourism', ['museum', 'gallery', 'artwork', 'attraction', 'viewpoint']],
  ['sight', 'historic', null],
  ['sight', 'amenity', ['place_of_worship']],
  ['shop', 'shop', ['convenience', 'supermarket']],
  ['transport', 'railway', ['station', 'halt', 'tram_stop']],
  ['health', 'amenity', ['pharmacy', 'hospital']],
]
// Fine without a name, as what it is says enough.
const NAMELESS = { restroom: 'Public restroom' }

export function metersBetween(a, b) {
  const radians = Math.PI / 180
  const x = (b.lng - a.lng) * radians * Math.cos(((a.lat + b.lat) / 2) * radians)
  const y = (b.lat - a.lat) * radians
  return Math.hypot(x, y) * 6371000
}

// Everything in a box that reaches `meters` past all of these points. One box
// and one line for each label is the quickest way to ask.
const queryFor = (points, meters, seconds, most) => {
  const up = meters / 111195
  const across = up / Math.cos((points[0].lat * Math.PI) / 180)
  const all = (key) => points.map((point) => point[key])
  const box = [Math.min(...all('lat')) - up, Math.min(...all('lng')) - across, Math.max(...all('lat')) + up, Math.max(...all('lng')) + across]
  const labels = [...new Set(KINDS.map(([, key]) => key))].map((key) => {
    const wanted = KINDS.filter((each) => each[1] === key).map(([, , values]) => values)
    return `nwr["${key}"${wanted.includes(null) ? '' : `~"^(${wanted.flat().join('|')})$"`}];`
  })
  return `[out:json][timeout:${seconds}][bbox:${box.map((each) => each.toFixed(5))}];(${labels.join('')});out center tags ${most};`
}

const short = (text, most = 80) => String(text).replace(/\s+/g, ' ').trim().slice(0, most)

// One of theirs as one of ours, or null if it's no use to a visitor.
export function placeFrom({ type, id, lat, lon, center, tags = {} }) {
  const kind = KINDS.find(([, key, values]) => tags[key] && (!values || values.includes(tags[key])))
  const point = center ?? { lat, lon }
  const closed = tags.access === 'private' || tags.access === 'no' || tags.disused === 'yes' || tags.abandoned === 'yes'
  if (!kind || closed || typeof point.lat !== 'number') {
    return null
  }
  const local = tags.name
  const name = tags['name:en'] ?? tags.int_name ?? tags['name:ja-Latn'] ?? tags['name:ja_rm'] ?? local ?? NAMELESS[kind[0]]
  if (!name) {
    return null
  }
  const about = [
    tags[kind[1]] === 'yes' ? 'historic site' : tags[kind[1]],
    tags.cuisine,
    tags.religion,
    tags.artwork_type,
    tags['diet:vegetarian'] === 'yes' || tags['diet:vegetarian'] === 'only' ? 'vegetarian options' : null,
    tags.wheelchair === 'yes' ? 'wheelchair accessible' : tags.wheelchair === 'no' ? 'not wheelchair accessible' : null,
    tags.changing_table === 'yes' ? 'changing table' : null,
    tags.fee === 'yes' ? 'charges a fee' : null,
    tags.outdoor_seating === 'yes' ? 'outdoor seating' : null,
    tags.access === 'customers' ? 'customers only' : null,
  ]
  return {
    id: `${type[0]}${id}`,
    kind: kind[0],
    name: short(name),
    // Its name on the sign, to look for.
    localName: local && local !== name ? short(local) : null,
    about: about.filter(Boolean).map((each) => short(each.replace(/[_;]/g, ' '), 40)).join(', '),
    hours: tags.opening_hours ? short(tags.opening_hours, 160) : null,
    lat: point.lat,
    lng: point.lon,
  }
}

async function search(points, meters, { until, tries = TRIES, pause = PAUSE, seconds = 8, most = 1500 }) {
  if (Date.now() < quietUntil) {
    throw enough()
  }
  let problem = new Error('The search took too long')
  for (let tried = 0; tried < tries; tried++) {
    if (tried > 0) {
      await new Promise((resolve) => setTimeout(resolve, pause))
    }
    const left = until - Date.now()
    if (left <= 0) {
      break
    }
    try {
      const response = await fetch(OVERPASS, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'User-Agent': 'walking-guide/1.0' },
        body: new URLSearchParams({ data: queryFor(points, meters, seconds, most) }),
        signal: AbortSignal.timeout(left),
      })
      if (response.ok) {
        const found = await response.json()
        // It can run out of time and still say it's fine, with a remark.
        if (!found.remark) {
          return found.elements.map(placeFrom).filter(Boolean)
        }
        problem = new Error('The search ran out of time')
      } else if (response.status === ENOUGH) {
        const wait = Number(response.headers.get('retry-after')) * 1000
        quietUntil = Date.now() + (wait > 0 ? wait : ENOUGH_FOR)
        problem = enough()
      } else {
        problem = new Error(`The search answered ${response.status}`)
      }
    } catch (error) {
      problem = error
    }
    if (problem.isEnough) {
      break
    }
  }
  throw problem
}

// It's had enough of us for now: `until` is when it can be asked again.
const enough = () =>
  Object.assign(new Error('The search has had enough for now'), { isEnough: true, until: quietUntil })

// The nearest of each kind, closest first.
export function nearest(places, point, most = MOST) {
  const left = { ...most }
  const seen = new Set()
  return places
    .map((place) => ({ ...place, meters: Math.round(metersBetween(point, place)) }))
    .sort((a, b) => a.meters - b.meters)
    .filter((place) => {
      // The same place is often there twice: its building, and its door.
      const key = `${place.kind} ${place.name}`
      if (left[place.kind] <= 0 || (place.kind !== 'restroom' && seen.has(key))) {
        return false
      }
      seen.add(key)
      left[place.kind] -= 1
      return true
    })
}

// Without how far each one is, which depends on where you're standing.
const withoutMeters = (places) => places.map(({ meters: _, ...place }) => place)

const within = (places, point, meters) => places.filter((place) => metersBetween(point, place) <= meters)

// The places to save for some stops that are near each other: a list for each.
// There's no one waiting, so it can take its time. It only looks further for
// the kinds a stop has none of, after a `rest`.
export async function placesToSave(points, rest = async () => {}) {
  const patiently = () => ({ until: Date.now() + 240000, tries: 3, pause: 30000, seconds: 60, most: 8000 })
  const [near, far] = SAVED_RINGS
  const found = await search(points, near, patiently())
  const lists = points.map((point) => within(found, point, near))
  const missing = lists.map((list) => WORTH_LOOKING_FURTHER_FOR.filter((wanted) => !list.some(({ kind }) => kind === wanted)))
  if (missing.some((kinds) => kinds.length > 0)) {
    await rest()
    const further = await search(points, far, patiently())
    lists.forEach((list, index) => {
      list.push(...within(further, points[index], far).filter(({ kind }) => missing[index].includes(kind)))
    })
  }
  return lists.map((list, index) => withoutMeters(nearest(list, points[index], MOST_SAVED)))
}

// Places around a spot. `wanted` is the kind that's needed, if there is one,
// which is what decides whether to look further. `kept` is where places are
// kept: { saved(point), get(spot), put(spot, places) }, the first for the ones
// saved ahead of time and the others for what's found here. Someone's own spot
// is only sent to the search rounded, to about 100 m.
export async function placesNear(point, wanted, kept) {
  const saved = await kept.saved(point)
  if (saved) {
    return nearest(saved, point)
  }
  const rounded = { lat: Number(point.lat.toFixed(3)), lng: Number(point.lng.toFixed(3)) }
  const until = Date.now() + GIVE_UP_AFTER
  let found = null
  for (const meters of RINGS) {
    const spot = `${rounded.lat},${rounded.lng},${meters}`
    let places = await kept.get(spot)
    if (!places) {
      try {
        places = withoutMeters(nearest(within(await search([rounded], meters, { until }), rounded, meters), rounded))
      } catch (error) {
        // What was found close by will do, if that much worked.
        if (found) {
          break
        }
        throw error
      }
      await kept.put(spot, places)
    }
    found = places
    if (wanted ? found.some(({ kind }) => kind === wanted) : found.length >= 5) {
      break
    }
  }
  return nearest(found, point)
}
