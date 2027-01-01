import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

import { MAP_ID } from './config.js'
import { loadGoogleMaps } from './googleMaps.js'
import { ArrowLeftIcon } from './Icons.jsx'
import { isDark } from './theme.js'

// Open map, on the place in Home's preferences (FeedPreferences.jsx), and where
// a place goes on My Atlas (TravelScreens.jsx), with its own `text`: a plain
// map of the world over the whole phone, like PREVIEW ROUTE's
// (RouteMapScreen.jsx), with no journeys on it. Tap anywhere and a pin drops
// there; tap somewhere else and it moves. Done gives back the spot, and Back
// (or Escape) leaves the place as it was. With a place already (`start`), it
// opens there, with the pin on it.
//
// It counts as one Google map load each time it's opened. Nothing's looked up
// until Done (feedPlace.js).

const WORLD = { center: { lat: 25, lng: 0 }, zoom: 1.5 }
// Close enough to see the towns around a place.
const PLACE_ZOOM = 10

function PlaceMapScreen({ start, text = 'Tap the map where you’d like to look for journeys.', onDone, onBack }) {
  const canvasRef = useRef(null)
  const backRef = useRef(null)
  const [pin, setPin] = useState(start)
  const [failed, setFailed] = useState(false)
  // Where it opened, as the map's only made once.
  const startRef = useRef(start)

  useEffect(() => {
    let cancelled = false

    function fail(error) {
      console.error('Map not shown:', error)
      if (!cancelled) {
        setFailed(true)
      }
    }

    async function make() {
      await loadGoogleMaps()
      // Google calls this if it turns the key down.
      window.gm_authFailure = () => fail(new Error('Google turned down the Maps key'))
      const { importLibrary } = window.google.maps
      const [{ Map }, { AdvancedMarkerElement }] = await Promise.all([importLibrary('maps'), importLibrary('marker')])
      if (cancelled) {
        return
      }
      const from = startRef.current
      const map = new Map(canvasRef.current, {
        ...(from ? { center: from, zoom: PLACE_ZOOM } : WORLD),
        mapId: MAP_ID,
        colorScheme: isDark() ? 'DARK' : 'LIGHT',
        disableDefaultUI: true,
        // One finger moves it, as there's no page to scroll past it.
        gestureHandling: 'greedy',
        clickableIcons: false,
        isFractionalZoomEnabled: true,
        // Nothing but grey above and below the world.
        restriction: { latLngBounds: { north: 85, south: -85, west: -180, east: 180 }, strictBounds: true },
      })
      const look = document.createElement('div')
      look.className = 'placeMapPin'
      const marker = new AdvancedMarkerElement({ content: look, title: 'Your pin' })
      function dropPin(spot) {
        marker.position = spot
        marker.map = map
        // Again for each tap, so it drops each time.
        look.classList.remove('isDropping')
        void look.offsetWidth
        look.classList.add('isDropping')
      }
      if (from) {
        dropPin(from)
      }
      map.addListener('click', ({ latLng }) => {
        if (latLng) {
          const spot = { lat: latLng.lat(), lng: latLng.lng() }
          dropPin(spot)
          setPin(spot)
        }
      })
    }

    make().catch(fail)
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    // Straight to Back, so a keyboard or screen reader starts on the screen.
    backRef.current?.focus()
    function handleKey(event) {
      if (event.key === 'Escape') {
        onBack()
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onBack])

  const screen = (
    <div className="mapScreen placeMapScreen" role="dialog" aria-modal="true" aria-labelledby="placeMapTitle">
      <div className="mapScreenTop">
        <button ref={backRef} className="placeMapBack" onClick={onBack}>
          <ArrowLeftIcon />
          Back
        </button>
        <h2 id="placeMapTitle" className="mapScreenTitle">
          Drop a pin
        </h2>
        <p className="placeMapText">{text}</p>
      </div>
      {failed ? (
        <p className="routeMapFailed" role="status">
          The map couldn’t load. Check your connection, and try again later.
        </p>
      ) : (
        <div className="placeMapCanvas" ref={canvasRef}></div>
      )}
      <div className="mapScreenBar">
        <button className="introBtn" onClick={() => onDone(pin)} disabled={!pin || failed}>
          Done
        </button>
      </div>
    </div>
  )

  const phone = document.querySelector('.phone')
  return phone ? createPortal(screen, phone) : screen
}

export default PlaceMapScreen
