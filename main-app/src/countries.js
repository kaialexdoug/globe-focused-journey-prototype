// The world's countries, and the places that run themselves (Hong Kong, Puerto
// Rico, Greenland…), for marking the ones you've been to on My Atlas. Their
// shapes are in assets/countries.json, which scripts/make-countries.mjs makes
// from Natural Earth's. Here's reading them, and finding one.

import { nearestX, toWorld } from './mapCamera.js'

// A shape's edge, from the letters it's kept as: each point is how far it is
// from the one before, in hundredths of a degree.
function readRing(text) {
  const points = []
  let [lat, lng, at] = [0, 0, 0]
  // Five bits to a letter, with a sixth for whether there are more.
  function number() {
    let value = 0
    for (let shift = 0, more = true; more; shift += 5, at += 1) {
      const letter = text.charCodeAt(at) - 63
      value |= (letter & 0x1f) << shift
      more = letter >= 0x20
    }
    return value & 1 ? ~(value >> 1) : value >> 1
  }
  while (at < text.length) {
    lat += number()
    lng += number()
    points.push({ lat: lat / 100, lng: lng / 100 })
  }
  return points
}

function boxAround(points) {
  const box = { south: 90, north: -90, west: 180, east: -180 }
  for (const { lat, lng } of points) {
    box.south = Math.min(box.south, lat)
    box.north = Math.max(box.north, lat)
    box.west = Math.min(box.west, lng)
    box.east = Math.max(box.east, lng)
  }
  return box
}

// What's in countries.json as countries: [{ code, name, also, rings, boxes }],
// by name. A country has a ring for each piece of land, and for anything cut
// out of one (South Africa goes round Lesotho).
export function readCountries(list) {
  return list
    .map(({ code, name, also = '', rings }) => {
      const read = rings.map(readRing)
      return { code, name, also, rings: read, boxes: read.map(boxAround) }
    })
    .sort((a, b) => sortName(a).localeCompare(sortName(b)))
}

// "The Bahamas" goes under B.
const sortName = ({ name }) => name.replace(/^The /, '')

let loading = null

// All of them, fetched the first time they're needed (about 160 KB), and kept
// for as long as the app's open.
export function loadCountries() {
  loading ??= import('./assets/countries.json')
    .then((file) => readCountries(file.default))
    .catch((error) => {
      // So the next time tries again.
      loading = null
      throw error
    })
  return loading
}

// Google's codes for land that's far from the country it's part of, which
// doesn't have a shape of its own here.
const PART_OF = {
  AC: 'SH', BQ: 'NL', BV: 'NO', CC: 'AU', CX: 'AU', EA: 'ES', GF: 'FR', GI: 'GB', GP: 'FR', HM: 'AU', IC: 'ES',
  MQ: 'FR', RE: 'FR', SJ: 'NO', TA: 'SH', TK: 'NZ', UM: 'US', YT: 'FR',
}
export const countryCode = (code) => PART_OF[code] ?? code ?? null

export const countryWith = (countries, code) => countries.find((country) => country.code === code) ?? null

function isInside({ lat, lng }, ring) {
  let inside = false
  for (let index = 0, before = ring.length - 1; index < ring.length; before = index, index += 1) {
    const [a, b] = [ring[index], ring[before]]
    if (a.lat > lat !== b.lat > lat && lng < ((b.lng - a.lng) * (lat - a.lat)) / (b.lat - a.lat) + a.lng) {
      inside = !inside
    }
  }
  return inside
}

// The country a spot's in, or null out at sea.
export function countryAt(countries, { lat, lng }) {
  return (
    countries.find(({ rings, boxes }) => {
      const around = rings.filter((ring, index) => {
        const { south, north, west, east } = boxes[index]
        return lat >= south && lat <= north && lng >= west && lng <= east && isInside({ lat, lng }, ring)
      })
      return around.length % 2 === 1
    }) ?? null
  )
}

// The country tapped on the map: the one that's there, or for a tap just off
// the coast or on a small island, the closest within a fingertip of it.
const FINGERTIP = 14

export function countryNear(countries, point, zoom) {
  const there = countryAt(countries, point)
  if (there) {
    return there
  }
  const tap = toWorld(point)
  let closest = null
  let apart = FINGERTIP / 2 ** zoom
  for (const country of countries) {
    for (const ring of country.rings) {
      for (const corner of ring) {
        const { x, y } = toWorld(corner)
        const away = Math.hypot(nearestX(x, tap.x) - tap.x, y - tap.y)
        if (away < apart) {
          apart = away
          closest = country
        }
      }
    }
  }
  return closest
}

// The country a pin's in, or null. The shapes are only good to a kilometre or
// so, and Kowloon, say, is just outside Hong Kong's, so it can be a few
// kilometres off. (A fingertip at this zoom is about 8 km.)
const PIN_ZOOM = 8
export const countryOfPin = (countries, point) => countryNear(countries, point, PIN_ZOOM)

// The corners of its biggest piece of land, to look at on the map, so France
// isn't shown from as far off as its islands.
export function spotsOf({ boxes }) {
  const size = ({ south, north, west, east }) => {
    const [low, high] = [toWorld({ lat: south, lng: west }), toWorld({ lat: north, lng: east })]
    return (high.x - low.x) * (low.y - high.y)
  }
  const { south, north, west, east } = boxes.reduce((biggest, box) => (size(box) > size(biggest) ? box : biggest))
  return [
    { lat: north, lng: west },
    { lat: south, lng: east },
  ]
}

const plain = (text) =>
  text
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[’']/g, '')
    .toLowerCase()

// Countries to go with what's been typed: those that start with it first, then
// any with a word that does.
export function searchCountries(countries, typed, most = 5) {
  const wanted = plain(typed.trim())
  if (!wanted) {
    return []
  }
  const starts = countries.filter((country) => plain(sortName(country)).startsWith(wanted) || plain(country.name).startsWith(wanted))
  const words = countries.filter(
    (country) => !starts.includes(country) && ` ${plain(`${country.name} ${country.also}`)}`.includes(` ${wanted}`),
  )
  return [...starts, ...words].slice(0, most)
}
