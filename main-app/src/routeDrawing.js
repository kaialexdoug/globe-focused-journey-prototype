import { findRoute } from './googleMaps.js'
import { makePin, namePlacer } from './mapPins.js'

// A journey's whole route, drawn on a Google map: a pin at each stop, with a
// little photo, its number and its name (mapPins.js), joined up in order by
// the walking route in a solid line. A detour hangs off the stop it branches
// from in a dotted line, out to the detour and on to the next stop. On the
// Route tab and PREVIEW ROUTE (RouteMap.jsx), and on the Atlas (atlasMap.js).
//
// Google's terms don't let us keep their route lines, so they're asked for
// the first time a journey's route is shown, one request per line, and then
// kept for as long as the app's open, so seeing it again, on any of the maps,
// doesn't ask again. They're free up to a monthly allowance.

// Each stop to pin, in order, with its number on the route. A detour comes
// straight after the stop it branches from, without a number.
export function mapPins(journey) {
  const pins = []
  journey.route.forEach((stop, index) => {
    pins.push({ stop, number: index + 1 })
    stop.detours?.forEach((detour) => pins.push({ stop: detour, detour: true }))
  })
  return pins
}

// Each line to draw, from a spot to a stop: solid from each stop to the
// next, and dotted out to a detour and from it on to the next stop (or back,
// from the last stop).
function mapLines(journey) {
  const lines = []
  journey.route.forEach((stop, index) => {
    const next = journey.route[index + 1]
    if (next) {
      lines.push({ from: stop.mapPoint, to: next })
    }
    stop.detours?.forEach((detour) => {
      lines.push({ from: stop.mapPoint, to: detour, detour: true })
      lines.push({ from: detour.mapPoint, to: next ?? stop, detour: true })
    })
  })
  return lines
}

// The lines already found, for as long as the app's open.
const foundRoutes = new Map()

// The route for a line, or a straight line if Google hasn't got one.
async function routeFor(Route, line) {
  const end = line.to.mapPoint
  const key = `${line.from.lat},${line.from.lng} ${end.lat},${end.lng}`
  if (!foundRoutes.has(key)) {
    const finding = findRoute(Route, line.from, line.to).catch((error) => {
      console.warn(`No route to ${line.to.name}:`, error)
      // Try again next time.
      foundRoutes.delete(key)
      return null
    })
    foundRoutes.set(key, finding)
  }
  return (await foundRoutes.get(key)) ?? [line.from, end]
}

// Draws the route on `map`, which is in the element `canvas`. `libraries` is
// Google's (mapLibraries in googleMaps.js), and `whatsOver` gives whatever the
// page has on top of the map, for the names to keep clear of. Gives back:
//   points      where every stop and detour is, to fit the map to
//   found       a promise for every point of the lines too, once they're all
//               drawn (each is as soon as it's found), as a walk can wander
//               outside its stops
//   putBack     puts the pins on again, after the map's been off the page
//   remove      takes it all off the map again
export function drawRoute(map, libraries, canvas, journey, whatsOver) {
  const { AdvancedMarkerElement, Polyline, Route, SymbolPath } = libraries
  const pins = mapPins(journey)
  const markers = []
  const lines = []
  let gone = false

  // The pins: each stop's photo, with its number on the route, and its name
  // beside it, placed again whenever the map's moved or zoomed.
  const placed = pins.map((pin, index) => {
    const made = makePin(pin.stop, { number: pin.number, detour: pin.detour })
    markers.push(
      new AdvancedMarkerElement({
        map,
        position: pin.stop.mapPoint,
        content: made.photoPin,
        title: pin.detour ? `Optional detour: ${pin.stop.name}` : `${pin.number}. ${pin.stop.name}`,
        // The stops on the route over any detours, so their numbers show, and
        // earlier stops over later ones.
        zIndex: pin.detour ? 0 : pins.length - index,
      }),
      // The names over all the photos.
      new AdvancedMarkerElement({
        map,
        position: pin.stop.mapPoint,
        content: made.namePin,
        zIndex: pins.length * 2 - index,
      }),
    )
    return made
  })
  const placeNames = namePlacer(canvas, placed, whatsOver)
  const settling = map.addListener('idle', placeNames)

  const styles = getComputedStyle(document.documentElement)
  const lineColor = styles.getPropertyValue('--accent-ink').trim() || '#014254'
  // The page's colour: white, or in dark mode, the dark.
  const edgeColor = styles.getPropertyValue('--bg').trim() || '#ffffff'

  function drawLine(path, isDetour) {
    if (isDetour) {
      lines.push(
        new Polyline({
          map,
          path,
          strokeOpacity: 0,
          zIndex: 3,
          icons: [
            {
              icon: { path: SymbolPath.CIRCLE, scale: 2, fillColor: lineColor, fillOpacity: 1, strokeOpacity: 0 },
              offset: '0',
              repeat: '9px',
            },
          ],
        }),
      )
    } else {
      // An edge under the line in the page's colour, so it stands out from
      // the streets.
      lines.push(
        new Polyline({ map, path, strokeColor: edgeColor, strokeOpacity: 0.9, strokeWeight: 8, zIndex: 1 }),
        new Polyline({ map, path, strokeColor: lineColor, strokeOpacity: 0.9, strokeWeight: 4, zIndex: 2 }),
      )
    }
  }

  const finding = mapLines(journey).map(async (line) => {
    const path = await routeFor(Route, line)
    if (!gone) {
      drawLine(path, line.detour)
    }
    return path
  })
  const points = pins.map((pin) => pin.stop.mapPoint)

  return {
    points,
    found: Promise.all(finding).then((paths) => [...points, ...paths.flat()]),
    putBack() {
      markers.forEach((marker) => {
        marker.map = null
        marker.map = map
      })
      placeNames()
    },
    remove() {
      gone = true
      settling.remove()
      placeNames.stop()
      markers.forEach((marker) => {
        marker.map = null
      })
      lines.forEach((line) => line.setMap(null))
    },
  }
}
