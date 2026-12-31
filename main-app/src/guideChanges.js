// What Your Guide can change about the journey you're on, and what that would
// mean (31 Dec 2026, after Dad's handoff): leaving out stops still to come,
// going to a different one next, or stopping at a place on the way. It's all
// worked out here, from the journey's own cards, and never by the AI, which can
// only suggest one. A change is shown first (GuideSheet.jsx), and only made if
// you say so (App.jsx). It's for this run only, like Choose Next Stop.
//
// Where you've been always stays, and so does the Peak: nothing here can leave
// it out. (SKIP at the top of its screen still can, as that's you.)
//
// Where you are is `at`: { part, arrived }, the stop whose screens you're on,
// and whether you're there yet. On the way to a detour, `via` is its name.

import { metersBetween } from './distance.js'
import { nextPart, PARTS, withVisited } from './journeyOrder.js'
import { hoursToday, placeNow } from './openingHours.js'

const PROTECTED = ['departure', 'peak']
// A walking pace, in metres a minute, as in journeyTimes.js.
const PACE = 70
// Streets aren't straight: a walk is about this much further than the straight
// line. Only for the ones nobody's measured.
const WINDING = 1.3
// An extra walk longer than this is worth pointing out.
const LONG_EXTRA_METERS = 1000
// About how long to allow at a place, by its kind.
const STAY_MINUTES = { food: 40, restroom: 5, quiet: 15, sight: 20, shop: 10, transport: 5, health: 10 }

const middle = ([shortest, longest]) => (shortest + longest) / 2
const names = (list) => (list.length < 2 ? list.join('') : `${list.slice(0, -1).join(', ')} and ${list.at(-1)}`)

// Only on the journeys made to be done in any order (`editable`), and not
// inside a place with a marked route of its own.
export const canChange = (journey) => Boolean(journey.editable) && !journey.venue

// The stops still to come, in the order they'd be walked: with the one you're
// on the way to, but not one you're at.
export function stopsToCome(journey, { part, arrived }, walk) {
  const coming = arrived || walk.skipped.includes(part) ? [] : [part]
  let here = part
  let done = withVisited(walk, part)
  for (let next = nextPart(journey, here, done); next; next = nextPart(journey, here, done)) {
    coming.push(next)
    done = withVisited(done, next)
    here = next
  }
  return coming
}

// The stops that could be left out, the one that saves the most time first.
export function canSkip(journey, at, walk) {
  if (!canChange(journey)) {
    return []
  }
  const now = lengthOf(journey, at, walk, stopsToCome(journey, at, walk)).minutes
  const saves = (part) => now - lengthOf(journey, at, walk, without(journey, at, walk, [part])).minutes
  return stopsToCome(journey, at, walk)
    .filter((part) => !PROTECTED.includes(part))
    .sort((a, b) => saves(b) - saves(a))
}

const without = (journey, at, walk, parts) =>
  stopsToCome(journey, at, { ...walk, skipped: [...walk.skipped, ...parts] })

// From one stop to another: how far on foot, and how long it takes. The next
// one in the journey's order is as its card says; any other's worked out from
// where they are. It's never counted as longer than going by way of the ones in
// between, and if any of that's a ride, that's how it's counted.
function leg(journey, from, to) {
  const [a, b] = [PARTS.indexOf(from), PARTS.indexOf(to)]
  const card = (part) => {
    const stop = journey[part]
    return { meters: stop.travelMode === 'walking' ? (stop.distanceMeters ?? 0) : 0, minutes: stop.travelMinutes }
  }
  if (b === a + 1) {
    return card(to)
  }
  const between = PARTS.slice(Math.min(a, b) + 1, Math.max(a, b) + 1)
  const theLongWay = {
    meters: between.map(card).reduce((total, each) => total + each.meters, 0),
    minutes: between.map(card).reduce((total, each) => total + each.minutes, 0),
  }
  const [start, end] = [journey[from].mapPoint, journey[to].mapPoint]
  if (!start || !end || between.some((part) => journey[part].travelMode !== 'walking')) {
    return theLongWay
  }
  const meters = metersBetween(start, end) * WINDING
  return meters < theLongWay.meters ? { meters, minutes: Math.min(meters / PACE, theLongWay.minutes) } : theLongWay
}

// Where you set off from: the stop you're at, or the last one you were at.
// Null on the way to the first.
const startOf = ({ part, arrived }, walk) => (arrived ? part : (walk.visited.at(-1) ?? null))

// The rest of the journey: how far on foot, how long with the time at each
// stop, and when you'd get to each ({ part, minutes } from now).
function lengthOf(journey, at, walk, parts) {
  let from = startOf(at, walk)
  let meters = 0
  let minutes = 0
  const arrivals = []
  for (const part of parts) {
    if (from) {
      const way = leg(journey, from, part)
      meters += way.meters
      minutes += way.minutes
    }
    arrivals.push({ part, minutes })
    minutes += middle(journey[part].stayMinutes)
    from = part
  }
  return { meters, minutes, arrivals }
}

// About how many hours of it are left.
export function hoursLeft(journey, at, walk) {
  return Math.round((lengthOf(journey, at, walk, stopsToCome(journey, at, walk)).minutes / 60) * 2) / 2
}

// The stops that'd be shut by the time you got there, if they wouldn't have
// been before.
function shutBy(journey, before, after) {
  const now = placeNow(journey.timeZone)
  const isShut = ({ part, minutes }, extra = 0) => {
    const place = journey.openingHours?.[journey[part].name]
    const then = now.minutes + minutes + extra
    return Boolean(place) && then < 1440 && hoursToday(place, { ...now, minutes: then }).status === 'closed'
  }
  return after.filter((each) => {
    const was = before.find(({ part }) => part === each.part)
    return isShut(each) && !(was && isShut(was))
  })
}

// A change, ready to show and to make: what it's called, the stops before and
// after it, how far and how long both are, what it means for the day, and
// anything to watch out for. Making it needs `walk`, the walk as it would be, and
// `goTo`: the stop to go to now, 'finish', or null to stay where you are.
function changeOf(journey, at, walk, { title, action, after, extra = {}, added, removed = [], impact, nextWalk, goTo }) {
  const parts = stopsToCome(journey, at, walk)
  const before = lengthOf(journey, at, walk, parts)
  const later = lengthOf(journey, at, walk, after)
  const { meters = 0, minutes = 0 } = extra
  const arrivals = later.arrivals.map((each) => ({ ...each, minutes: each.minutes + minutes }))
  const warnings = shutBy(journey, before.arrivals, arrivals).map(
    ({ part }) => `${journey[part].name} may be closed by the time you get there.`,
  )
  if (later.meters + meters - before.meters > LONG_EXTRA_METERS) {
    warnings.push('It’s a fair bit more walking.')
  }
  const list = after.map((part) => ({ name: journey[part].name, isPeak: part === 'peak' }))
  return {
    title,
    action,
    before: parts.map((part) => ({ name: journey[part].name, isPeak: part === 'peak', isGone: removed.includes(part) })),
    after: added ? [{ name: added.name, isNew: true }, ...list] : list,
    meters: { before: before.meters, after: later.meters + meters },
    minutes: { before: before.minutes, after: later.minutes + minutes },
    impact,
    warnings,
    walk: nextWalk,
    goTo,
  }
}

const peakLine = (journey, parts) => (parts.includes('peak') ? ` ${journey.peak.name}, the Peak, stays.` : '')

// Leaving out stops still to come, or null if none of them can be.
export function planSkip(journey, at, walk, parts) {
  const able = canSkip(journey, at, walk)
  const removed = PARTS.filter((part) => parts.includes(part) && able.includes(part))
  if (removed.length === 0) {
    return null
  }
  const nextWalk = { ...walk, skipped: [...walk.skipped, ...removed] }
  const after = stopsToCome(journey, at, nextWalk)
  const gone = names(removed.map((part) => journey[part].name))
  return changeOf(journey, at, walk, {
    title: 'A shorter journey',
    action: 'Make It Shorter',
    after,
    removed,
    impact: `You’d leave out ${gone}.${peakLine(journey, after)}`,
    nextWalk,
    goTo: !at.arrived && removed.includes(at.part) ? (after[0] ?? 'finish') : null,
  })
}

// Going to a different stop next. The one you were on the way to is still to
// come. Null if you've been, or it's where you're going anyway.
export function planGo(journey, at, walk, part) {
  const coming = stopsToCome(journey, at, walk)
  const isHere = at.arrived && part === at.part
  if (!canChange(journey) || !PARTS.includes(part) || isHere || walk.visited.includes(part) || coming[0] === part) {
    return null
  }
  const nextWalk = { ...walk, skipped: walk.skipped.filter((each) => each !== part), offOrder: true }
  const left = at.arrived ? withVisited(nextWalk, at.part) : nextWalk
  const after = stopsToCome(journey, { part, arrived: false }, left)
  const early = part === 'peak' && after.length > 1
  return changeOf(journey, at, walk, {
    title: 'A different way round',
    action: 'Go There Next',
    after,
    impact: early
      ? `You’d reach ${journey.peak.name}, the Peak, before the stops that lead up to it.`
      : `You’d go to ${journey[part].name} next.${peakLine(journey, after)}`,
    nextWalk,
    goTo: part,
  })
}

// Stopping at a place the guide found, before going on. `way` is Google's own
// { meters, minutes } from where you are, if there is one. `from` is where
// you are, or null to count from the stop.
export function planPlace(journey, at, walk, place, { from = null, way = null } = {}) {
  const coming = stopsToCome(journey, at, walk)
  const next = coming[0] ? journey[coming[0]] : null
  const here = from ?? journey[at.part].mapPoint ?? place.point
  const there = way?.meters ?? metersBetween(here, place.point) * WINDING
  // How much further the next stop is from there than from here. If it's a
  // ride to it, it's the walk back.
  let on = there
  if (next?.mapPoint && next.travelMode === 'walking') {
    on = (metersBetween(place.point, next.mapPoint) - metersBetween(here, next.mapPoint)) * WINDING
  } else if (!next) {
    on = 0
  }
  const meters = Math.max(0, there + on)
  const stay = STAY_MINUTES[place.kind] ?? 15
  const minutes = Math.max(0, (way?.minutes ?? there / PACE) + on / PACE) + stay
  return changeOf(journey, at, walk, {
    title: 'A stop along the way',
    action: 'Add to My Journey',
    after: coming,
    extra: { meters, minutes },
    added: place,
    impact: next
      ? `Nothing’s left out. You’d go here first, then on to ${at.via ?? next.name}.${coming[0] === 'peak' ? '' : peakLine(journey, coming)}`
      : 'Nothing’s left out. You’d go here, then finish your journey.',
    nextWalk: walk,
    goTo: 'place',
  })
}

// --- A place that's been added ---

// A place as a stop to go to, kept with the walk (`added`), so it's still there
// after closing the app. It works like a detour, but isn't one of the
// journey's: `added` has where it was added from, and where to go after it.
export function stopFrom(place, at, after) {
  return {
    id: `guide-${place.id}`,
    name: place.name,
    mapPoint: place.point,
    mapPlace: `${place.point.lat},${place.point.lng}`,
    travelMode: 'walking',
    added: { part: at.part, after, place },
  }
}

export const withAdded = (walk, stop) => ({
  ...walk,
  added: [...(walk.added ?? []).filter(({ id }) => id !== stop.id), stop],
})
