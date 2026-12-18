import { useEffect, useRef, useState } from 'react'

import { MAP_ID } from './config.js'
import { isDark } from './theme.js'
import { mapLibraries } from './googleMaps.js'
import { canMapRoute } from './mapPins.js'
import { drawRoute, mapPins } from './routeDrawing.js'

// The whole route on a map, at the bottom of the route preview on See Your
// Journey (RoutePreview.jsx): its stops and any detours, joined up by the
// walking route (routeDrawing.js). With `full`, it fills the screen
// instead, for PREVIEW ROUTE on Get Ready (RouteMapScreen.jsx): one finger
// moves it there, as there's no page to scroll past it, and if it can't
// load, it says so.
//
// It needs every stop's exact spot (`mapPoint`), which every journey has. If
// Google's map doesn't load, it isn't shown at all. A stop can have a shorter
// name for the map (`mapName`, like "Kansen-en" for Kansen-en Garden), as
// names take up a lot of a phone-sized map; its full name is in the list just
// above.
//
// The map counts as one map load, as the live map does, which is free up to a
// monthly allowance, and it only loads once you scroll near it.

// The room left around the stops and lines when the map's fitted to them,
// for the photos and names, in pixels.
const FIT_PADDING = { top: 56, bottom: 56, left: 30, right: 30 }

function RouteMap({ journey, full = false }) {
  const canvasRef = useRef(null)
  const [failed, setFailed] = useState(false)
  const pins = mapPins(journey)
  const canShow = canMapRoute(journey)
  const hasDetours = pins.some((pin) => pin.detour)

  useEffect(() => {
    if (!canShow) {
      return
    }
    let cancelled = false
    let resizing = null
    let route = null
    const canvas = canvasRef.current

    function fail(error) {
      console.error('Route map not shown:', error)
      if (!cancelled) {
        setFailed(true)
      }
    }

    async function start() {
      const libraries = await mapLibraries()
      // Google calls this if it turns the key down.
      window.gm_authFailure = () => fail(new Error('Google turned down the Maps key'))
      if (cancelled) {
        return
      }

      const { LatLngBounds, Map } = libraries
      const map = new Map(canvas, {
        center: journey.route[0].mapPoint,
        zoom: 14,
        mapId: MAP_ID,
        colorScheme: isDark() ? 'DARK' : 'LIGHT',
        disableDefaultUI: true,
        // The page scrolls past it with one finger; two move the map. On a
        // screen of its own, one does.
        gestureHandling: full ? 'greedy' : 'cooperative',
        clickableIcons: false,
        // So the stops can fill the map, rather than the nearest whole zoom.
        isFractionalZoomEnabled: true,
      })
      route = drawRoute(map, libraries, canvas, journey)
      const view = new LatLngBounds()
      route.points.forEach((point) => view.extend(point))
      map.fitBounds(view, FIT_PADDING)

      // Once you've moved the map yourself, it stays where you put it.
      let moved = false
      map.addListener('dragstart', () => {
        moved = true
      })
      // Otherwise, it's fitted again if it changes size (with the phone
      // turned on its side, say).
      resizing = new ResizeObserver(() => {
        if (!moved) {
          map.fitBounds(view, FIT_PADDING)
        }
      })
      resizing.observe(canvas)

      // Once the lines are all found, it's fitted to them too, as a walk can
      // wander outside its stops.
      const points = await route.found
      points.forEach((point) => view.extend(point))
      if (!cancelled && !moved) {
        map.fitBounds(view, FIT_PADDING)
      }
    }

    // Only once it's close to being scrolled into view.
    const watcher = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          watcher.disconnect()
          start().catch(fail)
        }
      },
      { rootMargin: '300px 0px' }
    )
    watcher.observe(canvas)

    return () => {
      cancelled = true
      watcher.disconnect()
      resizing?.disconnect()
      route?.remove()
    }
  }, [journey, canShow, full])

  if (!canShow) {
    return null
  }
  if (failed) {
    return full ? (
      <p className="routeMapFailed" role="status">
        The map couldn’t load. Check your connection, and try again later.
      </p>
    ) : null
  }

  return (
    <div className={full ? 'routeMap isFull' : 'routeMap'}>
      <div className="routeMapCanvas" ref={canvasRef}></div>
      <div className="routeMapKey" aria-hidden="true">
        <span className="routeMapKeyItem">
          <span className="routeMapKeyLine"></span>
          The route
        </span>
        {hasDetours && (
          <span className="routeMapKeyItem">
            <span className="routeMapKeyLine isDotted"></span>
            Optional detour
          </span>
        )}
      </div>
    </div>
  )
}

export default RouteMap
