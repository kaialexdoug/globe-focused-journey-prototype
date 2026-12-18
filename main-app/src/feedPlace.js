// The place Home's Nearby looks from (feedPrefs.js): naming a spot, and
// finding an address. Both ask Google's Geocoding API, with the same key as
// the maps (see the README), so the spot or the address is sent to Google.
// Each is one request, free up to a monthly allowance, so nothing's asked
// while you type, and where you are is only named again once you've moved
// (MOVED_METERS).

import { metersBetween } from './distance.js'
import { loadGoogleMaps } from './googleMaps.js'

// Closer than this to the last spot, you're still at the same place.
const MOVED_METERS = 250

export function hasMoved(place, point) {
  return !place.point || !place.area || metersBetween(place.point, point) > MOVED_METERS
}

async function geocode(request) {
  await loadGoogleMaps()
  const { Geocoder } = await window.google.maps.importLibrary('geocoding')
  const { results } = await new Geocoder().geocode({ ...request, language: 'en' })
  return results
}

// The kinds of area to name a place by, the one people would say first.
const AREA_KINDS = [
  'locality',
  'postal_town',
  'sublocality_level_1',
  'administrative_area_level_3',
  'administrative_area_level_2',
  'administrative_area_level_1',
  'country',
]

// The area a place is in, from Google's answer for it: "Eden Prairie", or
// "Shinjuku" (Google's "Shinjuku City").
function areaOf(results) {
  for (const kind of AREA_KINDS) {
    for (const { address_components: parts = [] } of results) {
      const part = parts.find(({ types }) => types.includes(kind))
      if (part) {
        const inJapan = parts.some(({ types, short_name: code }) => types.includes('country') && code === 'JP')
        return inJapan ? part.long_name.replace(/ City$/, '') : part.long_name
      }
    }
  }
  return null
}

// Coordinates, for a spot without an address (or that couldn't be looked up).
export function spotText({ lat, lng }) {
  return `${Math.abs(lat).toFixed(4)}° ${lat < 0 ? 'S' : 'N'}, ${Math.abs(lng).toFixed(4)}° ${lng < 0 ? 'W' : 'E'}`
}

// What's at a spot: { area, detail }. Without an answer (out at sea, or no
// connection), `area` is null and `detail` its coordinates.
export async function nameSpot(point) {
  try {
    const results = await geocode({ location: point })
    // A street address, rather than the code Google gives a spot without one.
    const address = results.find(({ types }) => !types.includes('plus_code')) ?? results[0]
    return { area: areaOf(results), detail: address?.formatted_address ?? spotText(point) }
  } catch (error) {
    if (error?.code !== 'ZERO_RESULTS') {
      console.warn('Couldn’t name this spot:', error)
    }
    return { area: null, detail: spotText(point) }
  }
}

// The places an address could be, best first: [{ point, area, detail }], or
// none. Throws if it couldn't be looked up.
export async function findAddress(text) {
  try {
    const results = await geocode({ address: text })
    return results.slice(0, 5).map((result) => ({
      point: { lat: result.geometry.location.lat(), lng: result.geometry.location.lng() },
      area: areaOf([result]) ?? result.formatted_address,
      detail: result.formatted_address,
    }))
  } catch (error) {
    if (error?.code === 'ZERO_RESULTS') {
      return []
    }
    throw error
  }
}
