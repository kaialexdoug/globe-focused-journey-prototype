import { MAPS_API_KEY } from './config.js'

// Google's maps, shared by the live map on a stop's directions screen
// (LiveMap.jsx), the map of the whole route on See Your Journey
// (RouteMap.jsx) and the Atlas (atlasMap.js): loading Google's map script,
// and finding the route from one place to a stop.

// Google's map script, loaded the first time a map's needed, and shared by
// every one after.
let mapsLoading = null

// Unfold Studio's preview of the app (studio/src/preview/) does without them:
// it's drawn again as you type, and every map drawn counts towards the
// monthly allowance. A stop's screen then has the simple map (EmbedMap.jsx),
// which doesn't, and the Route tab leaves its map out.
let turnedOff = false

export function turnOffLiveMaps() {
  turnedOff = true
}

export function loadGoogleMaps() {
  if (turnedOff) {
    return Promise.reject(new Error('Live maps are off'))
  }
  if (!mapsLoading) {
    mapsLoading = new Promise((resolve, reject) => {
      window.unfoldMapsReady = resolve
      const script = document.createElement('script')
      script.src = `https://maps.googleapis.com/maps/api/js?key=${MAPS_API_KEY}&v=weekly&loading=async&callback=unfoldMapsReady`
      script.async = true
      script.onerror = () => {
        // So the next map tries again.
        mapsLoading = null
        script.remove()
        reject(new Error('Google’s map script didn’t load'))
      }
      document.head.append(script)
    })
  }
  return mapsLoading
}

// What a map with a route on it needs from Google (routeDrawing.js), and the
// Atlas's (atlasMap.js).
export async function mapLibraries() {
  await loadGoogleMaps()
  const { importLibrary } = window.google.maps
  const [{ LatLngBounds, SymbolPath }, { Map, Polygon, Polyline }, { AdvancedMarkerElement }, { Route }] = await Promise.all([
    importLibrary('core'),
    importLibrary('maps'),
    importLibrary('marker'),
    importLibrary('routes'),
  ])
  return { LatLngBounds, SymbolPath, Map, Polygon, Polyline, AdvancedMarkerElement, Route }
}

// A stop's travelMode, in Google's words (Unfold Studio uses them too).
export const TRAVEL_MODES = { walking: 'WALKING', transit: 'TRANSIT', driving: 'DRIVING', bicycling: 'BICYCLING' }

// The route-finding here has no train routes in Japan (Google Maps itself,
// and so the embedded map, does). For a stop you'd get to by train, you get
// a walking route instead if you're this close, and otherwise no route.
const WALKABLE_METERS = 3000

// Near enough, over a few kilometres.
function metersBetween(a, b) {
  const radians = Math.PI / 180
  const x = (b.lng - a.lng) * radians * Math.cos(((a.lat + b.lat) / 2) * radians)
  const y = (b.lat - a.lat) * radians
  return Math.hypot(x, y) * 6371000
}

// Google's route from `from` to the stop, or null if there isn't one, with
// just the `fields` asked for. `Route` is Google's, from its routes library.
async function askForRoute(Route, from, stop, fields) {
  let travelMode = TRAVEL_MODES[stop.travelMode] ?? 'WALKING'
  if (stop.travelMode === 'transit') {
    if (metersBetween(from, stop.mapPoint) >= WALKABLE_METERS) {
      return null
    }
    travelMode = 'WALKING'
  }

  const { routes } = await Route.computeRoutes({
    origin: from,
    destination: stop.mapPoint,
    travelMode,
    fields,
  })
  return routes?.[0]?.path ? routes[0] : null
}

const pointsOf = (route) => route.path.map((point) => ({ lat: point.lat, lng: point.lng }))

// The route from `from` to the stop, as points along it, or null if there
// isn't one. Only the line itself, as that's all these maps need.
export async function findRoute(Route, from, stop) {
  const route = await askForRoute(Route, from, stop, ['path'])
  return route && pointsOf(route)
}

// The same, with how far it is and how long it takes: { path, meters,
// minutes }. For the way to a Photo Op Spot (WhileHere.jsx), which nobody has
// measured beforehand, as it depends on where you are. It's still one request.
export async function findTimedRoute(Route, from, stop) {
  const route = await askForRoute(Route, from, stop, ['path', 'distanceMeters', 'durationMillis'])
  return (
    route && {
      path: pointsOf(route),
      meters: route.distanceMeters,
      minutes: Math.max(1, Math.round(route.durationMillis / 60000)),
    }
  )
}

// The same route in Google Maps itself (its app, if it's on the phone), with
// turn-by-turn directions. Google Maps finds where you are on its own.
export function googleMapsUrl(stop) {
  const params = new URLSearchParams({ api: '1', destination: stop.mapPlace, travelmode: stop.travelMode })
  return `https://www.google.com/maps/dir/?${params}`
}
