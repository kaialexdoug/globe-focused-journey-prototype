import { useEffect, useRef, useState } from 'react'
import { PencilIcon } from './Icons.jsx'
import { missingStopFields, RETIRED_TYPES } from './journeyStore.js'
import MapPicker, { Coordinates } from './MapPicker.jsx'
import StopFields, { MissingNote } from './StopFields.jsx'
import { GettingThere, TimeThere } from './StopTravel.jsx'

// The Step Editor section, for the stop picked in the Steps List: its title as
// the heading, which you click to change, its type under that, then where it
// is, getting there and the time to spend there (StopTravel.jsx). Changes
// show on its card as you make them, and are kept when you Save, like
// everything else in the editor. `near` is where to start its map if it has
// no spot yet (see StopPlace), and `previous` the step before it (null for
// the first).
export default function StopEditor({ stop, near, previous, onChange }) {
  // Its type was chosen when it was confirmed, so it's only missing if it was
  // one of the types since dropped (Hook, Memory or Other).
  const missing = missingStopFields(stop)
  const retired = RETIRED_TYPES[stop.type]

  return (
    <div className="stopEditor">
      <StopTitle title={stop.title} onChange={(title) => onChange({ title })} />
      <StopFields
        idPrefix={`edit-${stop.id}`}
        fields={stop}
        onChange={onChange}
        missing={missing}
        withTitle={false}
      />
      {retired && (
        <p className="stopMissing" role="alert">
          {retired} isn’t a step type any more. Choose one of the five: Departure, Discovery, Build, Peak or Afterglow.
        </p>
      )}
      {missing.length > 0 && !retired && <MissingNote missing={missing} lead="Don’t forget to " />}
      <StopPlace stop={stop} near={near} onChange={onChange} />
      <GettingThere stop={stop} previous={previous} onChange={onChange} />
      <TimeThere stop={stop} onChange={onChange} />
    </div>
  )
}

// LOCATION: where the stop is, on a map (MapPicker.jsx). Search for the place,
// or click the map or drag the pin, and the exact spot is kept (`mapPoint`,
// for the app's live map, its routes and how far away the spots nearby are),
// with its coordinates shown under the map. Google's Geocoding API looks up
// the place there for its directions address (`mapPlace`, what "Open in
// Google Maps" and directions search for in the app), which can be changed by
// hand. If the place has a name (Domino Park, say), it becomes the step's
// title when there isn't one yet, or is offered as the title when there is.
//
// The map starts on the stop's own spot, or if it hasn't one yet, `near`:
// the step before it, or the journey's location.
function StopPlace({ stop, near, onChange }) {
  // A place's name to offer as the title, after picking a place.
  const [suggestion, setSuggestion] = useState(null)
  const title = stop.title.trim()
  const addressId = `edit-${stop.id}-mapPlace`

  function pick({ point, mapPlace, placeName }) {
    const changes = { mapPoint: point }
    if (mapPlace) {
      changes.mapPlace = mapPlace
    }
    if (placeName && !title) {
      changes.title = placeName
    }
    onChange(changes)
    setSuggestion(placeName && title && placeName !== title ? placeName : null)
  }

  return (
    <section className="stopSection" aria-labelledby={`edit-${stop.id}-placeHeading`}>
      <h4 className="stopSectionTitle" id={`edit-${stop.id}-placeHeading`}>
        Location
      </h4>
      <MapPicker
        point={stop.mapPoint ?? null}
        near={near}
        zoom={stop.mapPoint ? 16 : 14}
        canChange
        onPick={pick}
        describe={placeFrom}
        biasToView
        placeholder="Search for the place, like Domino Park"
        mapLabel="Map: click to place this step"
        pinTitle="This step"
        fallback="type the address in below"
        compact
      />
      {suggestion && (
        <button
          type="button"
          className="stopUseName"
          onClick={() => {
            onChange({ title: suggestion })
            setSuggestion(null)
          }}
        >
          Use “{suggestion}” as the step title
        </button>
      )}

      <label className="locationSubLabel" htmlFor={addressId}>
        Directions address
      </label>
      <input
        id={addressId}
        className="stopInput"
        value={stop.mapPlace ?? ''}
        onChange={(event) => onChange({ mapPlace: event.target.value })}
        placeholder="e.g. Domino Park, 15 River St, Brooklyn"
        maxLength={160}
        autoComplete="off"
      />
      <p className="infoHint">
        What “Open in Google Maps” and directions search for in the app. Filled in from the map; change it if it isn’t
        right.
      </p>

      <Coordinates point={stop.mapPoint} none="None yet: pick a spot on the map" />
    </section>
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

// A stop's directions address, and its name if it has one, from Google's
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

// The stop's title, as the heading. Clicking it turns it into a box to type
// in, right where it is, and the title changes as you type. Enter, or clicking
// somewhere else, finishes. Escape puts it back how it was before.
function StopTitle({ title, onChange }) {
  const [editing, setEditing] = useState(false)
  // The title before this change, for Escape.
  const beforeRef = useRef(title)
  const inputRef = useRef(null)
  const shown = title.trim() || 'Untitled step'

  // With the title selected, so typing replaces it.
  useEffect(() => {
    if (editing) {
      inputRef.current.select()
    }
  }, [editing])

  if (!editing) {
    return (
      <h3 className="stopEditorTitle">
        <button
          className="stopEditorTitleButton"
          onClick={() => {
            beforeRef.current = title
            setEditing(true)
          }}
          aria-label={`${shown}, change the title`}
        >
          <span>{shown}</span>
          <PencilIcon />
        </button>
      </h3>
    )
  }

  return (
    <input
      ref={inputRef}
      className="stopEditorTitleInput"
      value={title}
      onChange={(event) => onChange(event.target.value)}
      onBlur={() => setEditing(false)}
      onKeyDown={(event) => {
        if (event.key === 'Enter') {
          setEditing(false)
        } else if (event.key === 'Escape') {
          onChange(beforeRef.current)
          setEditing(false)
        }
      }}
      placeholder="Untitled step"
      maxLength={80}
      autoComplete="off"
      aria-label="Step title"
      autoFocus
    />
  )
}
