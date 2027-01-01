// Lifetime Travels, on My Atlas (MyAtlas.jsx): the countries you've marked as
// visited, and the cities and places in them, whether or not they had anything
// to do with an Unfold journey. They're kept on this device, with or without a
// profile (profileStore.js), and nobody else can see them:
//
//   { countries: [{ code, addedAt }],
//     places: [{ id, kind, name, country, point, when, note, addedAt }] }
//
// `kind` is 'city' or 'place'. `country` is its code (countries.js), or null
// for somewhere that isn't in one. `when` and `note` are in your own words, and
// can be blank. A country with a place in it is always marked too.
//
// Nothing here changes the travels it's given: each gives back new ones.

import { metersBetween } from './distance.js'

const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
const now = () => new Date().toISOString()

export const NO_TRAVELS = { countries: [], places: [] }

// The most letters each can have.
export const MOST = { name: 80, when: 40, note: 300 }

const isPoint = (point) => Number.isFinite(point?.lat) && Number.isFinite(point?.lng)

// What was kept on this device, with anything that isn't right left out.
export function tidyTravels(kept) {
  const countries = Array.isArray(kept?.countries) ? kept.countries.filter((each) => typeof each?.code === 'string') : []
  const places = Array.isArray(kept?.places)
    ? kept.places.filter((each) => each?.id && typeof each.name === 'string' && isPoint(each.point))
    : []
  return { countries, places }
}

export const hasCountry = (travels, code) => travels.countries.some((each) => each.code === code)
export const placesIn = (travels, code) => travels.places.filter((place) => place.country === code)

export function withCountry(travels, code) {
  if (!code || hasCountry(travels, code)) {
    return travels
  }
  return { ...travels, countries: [...travels.countries, { code, addedAt: now() }] }
}

// The places in it go too.
export function withoutCountry(travels, code) {
  return {
    countries: travels.countries.filter((each) => each.code !== code),
    places: travels.places.filter((place) => place.country !== code),
  }
}

// A new place, before it's been added: what was found (feedPlace.js's
// findPlaces), to be looked over first.
export const newPlace = ({ kind, name, country, point }) => ({
  id: newId(),
  kind,
  name,
  country,
  point,
  when: '',
  note: '',
  addedAt: now(),
})

// Adds a place, or changes the one with its id.
export function withPlace(travels, place) {
  const tidy = { ...place, name: place.name.trim(), when: place.when.trim(), note: place.note.trim() }
  const isThere = travels.places.some(({ id }) => id === place.id)
  return withCountry(
    {
      ...travels,
      places: isThere ? travels.places.map((each) => (each.id === place.id ? tidy : each)) : [...travels.places, tidy],
    },
    place.country,
  )
}

// Its country stays marked: you've still been there.
export const withoutPlace = (travels, id) => ({ ...travels, places: travels.places.filter((place) => place.id !== id) })

// Somewhere found that's on the map already, so it isn't added twice: with the
// same name, or the same sort of thing at the same spot.
const SAME_SPOT_METERS = 100

export const samePlace = (travels, found) =>
  travels.places.find(
    (place) =>
      place.country === found.country &&
      ((place.name.toLowerCase() === found.name.toLowerCase() && metersBetween(place.point, found.point) < 20000) ||
        (place.kind === found.kind && metersBetween(place.point, found.point) < SAME_SPOT_METERS)),
  ) ?? null

// '1 country', '3 countries · 7 places', or '' with nothing yet.
export function travelCount({ countries, places }) {
  const count = (number, one, many) => (number > 0 ? `${number} ${number === 1 ? one : many}` : null)
  return [count(countries.length, 'country', 'countries'), count(places.length, 'place', 'places')].filter(Boolean).join(' · ')
}
