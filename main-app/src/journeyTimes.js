// How long things take on a journey, worked out from its stops' cards. Each
// stop has:
//
//   travelMinutes  about how long it takes to get there from the stop before.
//                  0 for the departure, as getting to the start is separate.
//                  For a detour, from the stop it branches off.
//   stayMinutes    the suggested time to spend there, shortest and longest:
//                  [30, 45] is "About 30–45 min".
//
// They're estimates, and only ever a guide: there to help plan the day, not
// to hurry anyone along.
//
// A journey being tried out with the route preview (see RoutePreview.jsx) has
// more about the walk to each stop: `distanceMeters`, how far it is, and for
// a detour, `extraMeters`, how much further it makes the walk.
//
// A stop inside a place with a marked route of its own has `followSigns`
// instead of `distanceMeters` (VenueWay.jsx): only the whole route's length is
// known, which is the journey's `venue.walkMeters`.

import { isImperial, toMiles, toYards, YARDS_UP_TO } from './units.js'

// How you get to a stop, after how long it takes: "21 min walk". Unfold
// Studio shows it the same way.
export const TRAVEL_WORDS = { walking: 'walk', transit: 'by train', bus: 'by bus', driving: 'drive', bicycling: 'by bike' }

// The same, for all the rides on a journey together: "by car".
export const RIDE_WORDS = { driving: 'car', transit: 'train', bus: 'bus', bicycling: 'bike' }

// Which of those words a stop uses. Its `travelMode` is what Google Maps is
// asked for, which has no bus of its own, only transit. So a stop you'd get to
// by bus is `transit` with `vehicle: 'bus'`, or it would say "by train".
export function wayTo(stop) {
  return stop.vehicle ?? stop.travelMode
}

// A walking pace, in metres a minute, for turning extra distance into time.
const METERS_A_MINUTE = 70

// The middle of a stop's suggested time.
function middle([shortest, longest]) {
  return (shortest + longest) / 2
}

// Hours with a fraction: 1.5 is "1½".
function hoursNumber(hours) {
  const whole = Math.floor(hours)
  const fraction = { 0: '', 0.25: '¼', 0.5: '½', 0.75: '¾' }[hours - whole]
  return whole === 0 && fraction ? fraction : `${whole}${fraction}`
}

// "45 min", "1 hour" or "1½ hours": an hour or more to the nearest quarter.
export function durationText(minutes) {
  if (minutes < 60) {
    return `${minutes} min`
  }
  const hours = Math.round(minutes / 15) / 4
  return `${hoursNumber(hours)} ${hours === 1 ? 'hour' : 'hours'}`
}

// "30–45 min", or in hours if it's an hour or more at the short end:
// "1–1½ hours", to the nearest quarter. Just the one if they're the same.
function rangeText(shortest, longest) {
  if (shortest === longest) {
    return durationText(shortest)
  }
  if (shortest < 60) {
    return `${shortest}–${longest} min`
  }
  const [from, to] = [shortest, longest].map((minutes) => Math.round(minutes / 15) / 4)
  return from === to ? durationText(longest) : `${hoursNumber(from)}–${hoursNumber(to)} hours`
}

// The suggested time to spend at a stop: "About 30–45 min".
export function stayText(stop) {
  return `About ${stayRangeText(stop)}`
}

// Just the range: "30–45 min".
export function stayRangeText(stop) {
  return rangeText(...stop.stayMinutes)
}

// A distance: "650 m", or "1.5 km". In imperial, "710 yd", or "0.9 mi"
// from a quarter of a mile.
export function metersText(meters, units) {
  if (isImperial(units)) {
    const yards = toYards(meters)
    if (yards < YARDS_UP_TO) {
      return `${Math.round(yards / 10) * 10} yd`
    }
    return `${Math.round(toMiles(meters) * 10) / 10} mi`
  }
  if (meters < 1000) {
    return `${Math.round(meters / 10) * 10} m`
  }
  return `${Math.round(meters / 100) / 10} km`
}

// Whether a journey has what the route preview needs (RoutePreview.jsx): how
// far the walk to each stop is, and how hard.
export function hasRoutePreview(journey) {
  return journey.route
    .slice(1)
    .every((stop) => (typeof stop.distanceMeters === 'number' || stop.followSigns) && stop.effort)
}

// All the walking on a journey, from stop to stop, detours left out: how far,
// and about how long, to the nearest 5 minutes.
export function walkingTotals(journey) {
  const legs = legTotals(journey.route.slice(1).filter((stop) => stop.travelMode === 'walking' && !stop.followSigns))
  const inside = legTotals(journey.route.filter((stop) => stop.followSigns))
  return { meters: legs.meters + (journey.venue?.walkMeters ?? 0), minutes: legs.minutes + inside.minutes }
}

// The rest of the way, by car, train, bus or bike, on a journey that isn't all on
// foot: the same, and how (`modes`, like ['driving']). Null if it's all
// walking.
export function rideTotals(journey) {
  const legs = journey.route.slice(1).filter((stop) => stop.travelMode !== 'walking' && stop.distanceMeters > 0)
  if (legs.length === 0) {
    return null
  }
  return { ...legTotals(legs), modes: [...new Set(legs.map(wayTo))] }
}

function legTotals(stops) {
  return {
    meters: stops.reduce((total, stop) => total + (stop.distanceMeters ?? 0), 0),
    minutes: Math.round(stops.reduce((total, stop) => total + stop.travelMinutes, 0) / 5) * 5,
  }
}

// The whole journey, in hours, to the nearest half hour: getting from stop to
// stop, and the middle of each stop's suggested time. Detours aren't counted,
// as they're optional (see detourAddsText).
export function journeyHours(journey) {
  const minutes = journey.route.reduce((total, stop) => total + stop.travelMinutes + middle(stop.stayMinutes), 0)
  return Math.round(minutes / 30) / 2
}

// What's left of the journey from a stop on, in hours (not rounded), counted
// the same way: getting to the stop, the time there, and the stops after it.
// For a detour, it's the detour, then the stops after the one it branches
// off (the walk back from it isn't counted).
export function hoursFrom(journey, stop) {
  const index = journey.route.indexOf(stop)
  const branchesOff = journey.route.findIndex((each) => (each.detours ?? []).includes(stop))
  const stops = index >= 0 ? journey.route.slice(index) : [stop, ...journey.route.slice(branchesOff + 1)]
  const minutes = stops.reduce((total, each) => total + each.travelMinutes + middle(each.stayMinutes), 0)
  return minutes / 60
}

// The journey's time, as its card shows it: "~4½ hours".
export function hoursText(hours) {
  return `~${durationText(hours * 60)}`
}

// Gives a journey its time, "~4 hours" on its card and 4 for matching, worked
// out from its stops' times rather than written in, so the two always agree.
export function withTime(journey) {
  const hours = journeyHours(journey)
  journey.time = hoursText(hours)
  journey.match.hours = hours
  return journey
}

// How much longer a detour makes the day, to the nearest quarter hour: the
// extra walking, and the middle of its suggested time. The extra walking is
// worked out from `extraMeters` if it has it, or else taken as there and back
// from the stop it branches off.
function detourMinutes(detour) {
  const walking =
    typeof detour.extraMeters === 'number' ? detour.extraMeters / METERS_A_MINUTE : 2 * detour.travelMinutes
  const minutes = walking + middle(detour.stayMinutes)
  return Math.max(15, Math.round(minutes / 15) * 15)
}

// For the detours on offer: "Adds about 45 min" for one, or for more, "Each
// adds about 45–60 min".
export function detourAddsText(detours) {
  const minutes = detours.map(detourMinutes)
  const range = rangeText(Math.min(...minutes), Math.max(...minutes))
  return detours.length === 1 ? `Adds about ${range}` : `Each adds about ${range}`
}
