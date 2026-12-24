import { loadGoogleMaps, TRAVEL_MODES } from '../../../main-app/src/googleMaps.js'

// How far it is between two spots, and how long it takes, from Google's
// routes. Each time is billed, so it's only asked when a button's pressed.
// Google has no train routes in Japan, so those have to be typed in.
export async function routeBetween(from, to, travelMode) {
  await loadGoogleMaps()
  const { Route } = await window.google.maps.importLibrary('routes')
  const { routes } = await Route.computeRoutes({
    origin: from,
    destination: to,
    travelMode: TRAVEL_MODES[travelMode] ?? 'WALKING',
    // Only these: asking for more costs more.
    fields: ['distanceMeters', 'durationMillis'],
  })
  const route = routes?.[0]
  if (!route) {
    throw new Error(
      travelMode === 'transit'
        ? 'Google has no transit route between these two (it has no trains in Japan). Type the distance and minutes in.'
        : 'Google has no route between these two. Type the distance and minutes in.',
    )
  }
  return {
    distanceMeters: Math.round(route.distanceMeters),
    travelMinutes: Math.max(1, Math.round(route.durationMillis / 60000)),
  }
}
