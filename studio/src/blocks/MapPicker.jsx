import { useEffect, useRef, useState } from 'react'
import { MAP_ID } from '../../../main-app/src/config.js'
import { loadGoogleMaps } from '../../../main-app/src/googleMaps.js'
import { SearchIcon } from '../Icons.jsx'

// A Google map to pick an exact spot on, with a search box above it: a step's
// place, somewhere nearby, and where to stand at a Photo Op Spot
// (SpotPicker.jsx) all use it. Search for a place, or click
// anywhere on the map (or drag the pin), and the pin goes there. Google's
// Geocoding API then looks up what's there, and `describe(results, query)`
// turns Google's answer into what the field keeps (a label, or a step's
// address and name), or null if there's nothing it can use. `onPick` gets the
// spot and that: { point, ...described }. With `canChange` false, it's just a
// map showing the spot.
//
// It uses the app's own Google Maps key (main-app/src/config.js), which needs
// the Geocoding API switched on for the lookups (see the README). Without it,
// the pin and its spot still work, and the rest can be typed in.

// The whole world, before a spot's picked.
const WORLD = { center: { lat: 20, lng: 0 }, zoom: 2 }
// Close enough to see the streets around a spot.
export const SPOT_ZOOM = 13

export default function MapPicker({
  point,
  // Where to start if there's no spot yet (another stop of the journey, say),
  // and how close in to start. Without either, it starts on the whole world.
  near = null,
  zoom = SPOT_ZOOM,
  canChange,
  onPick,
  describe,
  // Prefer places in view when searching: a step's places are usually close
  // to the journey's others, so "Crandon Park" finds the one in Miami.
  biasToView = false,
  placeholder,
  mapLabel,
  pinTitle,
  // What to do instead if a lookup fails, after "The spot is kept; …".
  fallback,
  compact = false,
}) {
  const canvasRef = useRef(null)
  const mapRef = useRef(null)
  const markerRef = useRef(null)
  const geocoderRef = useRef(null)
  // The latest of these, for the map's own listeners, which are set up once.
  const latest = useRef({ onPick, describe, canChange })
  useEffect(() => {
    latest.current = { onPick, describe, canChange }
  })

  const [mapFailed, setMapFailed] = useState(false)
  const [query, setQuery] = useState('')
  // What's happening: null, or { kind: 'busy' | 'problem', text }.
  const [status, setStatus] = useState(null)

  // Looks up what's at a spot.
  async function lookUp(spot) {
    setStatus({ kind: 'busy', text: 'Looking up this spot…' })
    try {
      const { results } = await geocoderRef.current.geocode({ location: spot, language: 'en' })
      const described = latest.current.describe(results, '')
      latest.current.onPick({ point: spot, ...described })
      setStatus(described ? null : { kind: 'problem', text: `Couldn’t name this spot. ${capitalised(fallback)}.` })
    } catch (error) {
      latest.current.onPick({ point: spot })
      setStatus({ kind: 'problem', text: lookupProblem(error, fallback) })
    }
  }

  // The pin, at a spot.
  function placePin(spot) {
    const { AdvancedMarkerElement } = window.google.maps.marker
    if (!markerRef.current) {
      const marker = new AdvancedMarkerElement({
        map: mapRef.current,
        position: spot,
        gmpDraggable: latest.current.canChange,
        title: pinTitle,
      })
      marker.addListener('dragend', () => {
        const { lat, lng } = marker.position
        lookUp({ lat: typeof lat === 'function' ? lat() : lat, lng: typeof lng === 'function' ? lng() : lng })
      })
      markerRef.current = marker
    } else {
      markerRef.current.position = spot
    }
  }

  // The map, made once.
  useEffect(() => {
    let cancelled = false
    loadGoogleMaps()
      .then(async () => {
        const { importLibrary } = window.google.maps
        const [{ Map }, , { Geocoder }] = await Promise.all([
          importLibrary('maps'),
          importLibrary('marker'),
          importLibrary('geocoding'),
        ])
        if (cancelled) return
        const middle = point ?? near
        const start = middle ? { center: middle, zoom } : WORLD
        const map = new Map(canvasRef.current, {
          ...start,
          mapId: MAP_ID,
          disableDefaultUI: true,
          zoomControl: true,
          clickableIcons: false,
          gestureHandling: 'cooperative',
        })
        mapRef.current = map
        geocoderRef.current = new Geocoder()
        if (point) {
          placePin(point)
        }
        map.addListener('click', (event) => {
          if (!latest.current.canChange || !event.latLng) return
          const spot = { lat: event.latLng.lat(), lng: event.latLng.lng() }
          placePin(spot)
          lookUp(spot)
        })
      })
      .catch(() => {
        if (!cancelled) setMapFailed(true)
      })
    return () => {
      cancelled = true
    }
    // Made once, with the spot it had then; it moves itself after that.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Undone, or put somewhere else from outside the map: the pin goes there too.
  const lat = point?.lat
  const lng = point?.lng
  useEffect(() => {
    if (mapRef.current && Number.isFinite(lat) && Number.isFinite(lng)) {
      try {
        placePin({ lat, lng })
      } catch (error) {
        console.error('Couldn’t move the pin:', error)
      }
    }
    // Only when the spot changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lat, lng])

  // SEARCH: the first place Google finds for what's typed, with the pin
  // there and the map showing all of it.
  async function search(event) {
    event.preventDefault()
    const wanted = query.trim()
    if (!wanted || !geocoderRef.current) return
    setStatus({ kind: 'busy', text: 'Searching…' })
    try {
      const request = { address: wanted, language: 'en' }
      const view = biasToView && mapRef.current.getZoom() > WORLD.zoom ? mapRef.current.getBounds() : null
      if (view) {
        request.bounds = view
      }
      const { results } = await geocoderRef.current.geocode(request)
      const found = results[0]
      const spot = { lat: found.geometry.location.lat(), lng: found.geometry.location.lng() }
      placePin(spot)
      if (found.geometry.viewport) {
        mapRef.current.fitBounds(found.geometry.viewport)
      } else {
        mapRef.current.setCenter(spot)
        mapRef.current.setZoom(SPOT_ZOOM)
      }
      const described = describe(results, wanted)
      onPick({ point: spot, ...described })
      setStatus(described ? null : { kind: 'problem', text: `Couldn’t name this place. ${capitalised(fallback)}.` })
    } catch (error) {
      setStatus({
        kind: 'problem',
        text:
          error?.code === 'ZERO_RESULTS'
            ? `Couldn’t find “${wanted}”. Try adding the town or country.`
            : searchProblem(error),
      })
    }
  }

  return (
    <div className="mapPicker">
      {canChange && (
        <form className="locationSearch" onSubmit={search} role="search">
          <SearchIcon />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={placeholder}
            aria-label="Search for a place"
            autoComplete="off"
          />
          <button type="submit" className="locationSearchButton" disabled={!query.trim() || mapFailed}>
            Search
          </button>
        </form>
      )}

      {mapFailed ? (
        <p className="locationMapFailed">The map couldn’t load. {capitalised(fallback)}.</p>
      ) : (
        <div className={compact ? 'locationMap isCompact' : 'locationMap'} ref={canvasRef} aria-label={mapLabel} />
      )}
      {canChange && !mapFailed && <p className="fieldHint">Click the map, or drag the pin, to set the exact spot.</p>}

      {status && (
        <p className={status.kind === 'problem' ? 'locationStatus isProblem' : 'locationStatus'} role="status">
          {status.text}
        </p>
      )}
    </div>
  )
}

// COORDINATES: the exact spot, to five decimal places (about a metre), with a
// link to it in Google Maps. `none` is what to say before there is one.
export function Coordinates({ point, none }) {
  return (
    <p className="locationCoordinates">
      <span className="locationSubLabel">Coordinates</span>
      {point ? (
        <>
          <span className="locationNumbers">
            {point.lat.toFixed(5)}, {point.lng.toFixed(5)}
          </span>
          <a
            className="locationOpen"
            href={`https://www.google.com/maps/search/?api=1&query=${point.lat},${point.lng}`}
            target="_blank"
            rel="noreferrer"
          >
            Open in Google Maps
          </a>
        </>
      ) : (
        <span className="locationNone">{none}</span>
      )}
    </p>
  )
}

function capitalised(text) {
  return text.charAt(0).toUpperCase() + text.slice(1)
}

// A search that didn't work, when there's no spot yet to keep.
function searchProblem(error) {
  if (error?.code === 'REQUEST_DENIED') {
    return 'Google turned the search down: the Geocoding API isn’t switched on for the Maps key yet (see the README). Click the map to set the spot instead.'
  }
  return 'Couldn’t search just now. Click the map to set the spot instead.'
}

function lookupProblem(error, fallback) {
  if (error?.code === 'REQUEST_DENIED') {
    return `Google turned the lookup down: the Geocoding API isn’t switched on for the Maps key yet (see the README). The spot is kept; ${fallback}.`
  }
  return `Couldn’t look up this spot just now. The spot is kept; ${fallback}.`
}
