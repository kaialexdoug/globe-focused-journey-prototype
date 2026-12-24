import { useState } from 'react'
import { PinIcon } from '../Icons.jsx'
import MapPicker, { Coordinates } from './MapPicker.jsx'

// An exact spot: its coordinates, and a map to put it on. The map only opens
// when it's asked for once there's a spot, as each one opened counts towards
// Google's monthly allowance.
export default function SpotPicker({ point, near, onPick, placeholder, pinTitle }) {
  const [open, setOpen] = useState(!point)
  return (
    <div className="field">
      {open ? (
        <MapPicker
          point={point ?? null}
          near={near}
          zoom={point ? 16 : 14}
          canChange
          onPick={onPick}
          describe={placeFrom}
          biasToView
          placeholder={placeholder}
          mapLabel="Map: click to set the exact spot"
          pinTitle={pinTitle}
          fallback="type the address in below"
          compact
        />
      ) : (
        <button type="button" className="addButton" onClick={() => setOpen(true)}>
          <PinIcon />
          Move it on the map
        </button>
      )}
      <Coordinates point={point} none="None yet: pick a spot on the map" />
    </div>
  )
}

// The kinds of place that have a name of their own, rather than an address.
const NAMED_PLACES = [
  'establishment',
  'point_of_interest',
  'park',
  'natural_feature',
  'tourist_attraction',
  'transit_station',
  'airport',
]

// A place's directions address, and its name if it has one, from Google's
// answer: "Domino Park, 15 River St, Brooklyn, NY 11249, USA" and "Domino
// Park". A click's nearest answer can be a plus code (like "Q2HX+XX Miami"),
// so a proper address comes first. A search's name is what was typed (up to
// a comma) when Google found a named place but didn't say its name.
function placeFrom(results, query) {
  const found = results.find((result) => !result.types.includes('plus_code')) ?? results[0]
  if (!found) return null
  const named = found.address_components.find((part) => part.types.some((type) => NAMED_PLACES.includes(type)))
  const isNamedPlace = found.types.some((type) => NAMED_PLACES.includes(type))
  const placeName = named?.long_name ?? (query && isNamedPlace ? query.split(',')[0].trim() : '')
  const address = found.formatted_address ?? ''
  if (!address && !placeName) return null
  const mapPlace =
    placeName && !address.toLowerCase().includes(placeName.toLowerCase())
      ? [placeName, address].filter(Boolean).join(', ')
      : address
  return placeName ? { mapPlace, placeName } : { mapPlace }
}
