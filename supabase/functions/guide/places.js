// Real places near someone, from OpenStreetMap: free, needs no key, and has
// each one's spot and often its hours. It's asked through Overpass, its search.
// Whatever's shown has to credit "© OpenStreetMap contributors".

const OVERPASS = ['https://overpass-api.de/api/interpreter', 'https://overpass.private.coffee/api/interpreter']
// It's usually under a second. Someone's standing there waiting, so past this,
// for one try and for all of them, the guide goes on without it.
const GIVE_UP_AFTER = 5000
const GIVE_UP_ALTOGETHER = 9000

// How far to look, in metres: a short walk, then further if that didn't find
// what was wanted (in the country, mostly).
const RINGS = [500, 2000]
// How many of each kind are kept, the nearest first.
const MOST = { food: 12, restroom: 5, quiet: 8, sight: 12, shop: 5, transport: 3, health: 2 }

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

const queryFor = (point, meters) => {
  const around = `(around:${meters},${point.lat},${point.lng})`
  const parts = KINDS.map(([, key, values]) => `nwr${around}["${key}"${values ? `~"^(${values.join('|')})$"` : ''}];`)
  return `[out:json][timeout:8];(${parts.join('')});out center tags 1500;`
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

async function search(point, meters, until) {
  let problem = new Error('The search took too long')
  for (const address of OVERPASS) {
    const left = until - Date.now()
    if (left <= 0) {
      break
    }
    try {
      const response = await fetch(address, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'User-Agent': 'walking-guide/1.0' },
        body: new URLSearchParams({ data: queryFor(point, meters) }),
        signal: AbortSignal.timeout(Math.min(GIVE_UP_AFTER, left)),
      })
      if (response.ok) {
        const found = await response.json()
        // It can run out of time and still say it's fine, with a remark.
        if (!found.remark) {
          return found.elements.map(placeFrom).filter(Boolean)
        }
        problem = new Error('The search ran out of time')
      } else {
        problem = new Error(`The search answered ${response.status}`)
      }
    } catch (error) {
      problem = error
    }
  }
  throw problem
}

// The nearest of each kind, closest first.
export function nearest(places, point) {
  const left = { ...MOST }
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

// Places around a spot. `wanted` is the kind that's needed, if there is one,
// which is what decides whether to look further. `kept` is somewhere to keep
// what's found: { get(spot), put(spot, places) }. Someone's own spot is only
// sent rounded, to about 100 m.
export async function placesNear(point, wanted, kept) {
  const rounded = { lat: Number(point.lat.toFixed(3)), lng: Number(point.lng.toFixed(3)) }
  const until = Date.now() + GIVE_UP_ALTOGETHER
  let found = null
  for (const meters of RINGS) {
    const spot = `${rounded.lat},${rounded.lng},${meters}`
    let places = await kept.get(spot)
    if (!places) {
      try {
        places = nearest(await search(rounded, meters, until), rounded).map(({ meters: _, ...place }) => place)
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
