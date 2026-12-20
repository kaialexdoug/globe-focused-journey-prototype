import { useEffect, useState } from 'react'

import { MAPS_API_KEY } from './config.js'
import { locationAllowed } from './locationAccess.js'

// The simpler map, Google's embedded one: the route from where you were
// when it opened, without following you. For stops without an exact spot on
// their card, and whenever the live map can't load. `children` go on top of
// the map, like Open in Google Maps on a stop's directions screen, and on
// top of the placeholder while it loads, so they can be used straight away.
function EmbedMap({ stop, children }) {
  const [origin, setOrigin] = useState(null)
  // No location (not allowed when the app opened, unavailable, or too slow)
  // still gets a map: just the stop on its own, without directions to it.
  const [locationFailed, setLocationFailed] = useState(() => !locationAllowed() || !('geolocation' in navigator))

  useEffect(() => {
    if (!locationAllowed() || !('geolocation' in navigator)) {
      return
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setOrigin({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        })
      },
      () => setLocationFailed(true),
      { timeout: 10000 },
    )
  }, [])

  const place = encodeURIComponent(stop.mapPlace)
  let mapSrc = null
  if (origin) {
    mapSrc = `https://www.google.com/maps/embed/v1/directions?key=${MAPS_API_KEY}&origin=${origin.lat},${origin.lng}&destination=${place}&mode=${stop.travelMode}`
  } else if (locationFailed) {
    mapSrc = `https://www.google.com/maps/embed/v1/place?key=${MAPS_API_KEY}&q=${place}`
  }

  if (!mapSrc) {
    // The same size as the map, so nothing jumps when it arrives.
    return (
      <div className="mapPlaceholder">
        <span role="status">Loading your location and map…</span>
        {children}
      </div>
    )
  }

  return (
    <>
      {locationFailed && <p className="mapNote">We couldn't find your location — here's {stop.name}.</p>}
      <div className="mapContainer">
        <iframe
          title={`Map to ${stop.name}`}
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          src={mapSrc}
        ></iframe>
        {children}
      </div>
    </>
  )
}

export default EmbedMap
