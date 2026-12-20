import { metersBetween } from './distance.js'

// The order a journey's stops are walked in (11 Dec 2026, the developer's
// request). Every stop's arrived screen says where CONTINUE goes ("Next
// stop: Okuma Auditorium"), and on the journeys made for it (`editable`, with
// their narration split by the Thread, storyThread.js), CHOOSE NEXT STOP
// lets you go to any stop you haven't been to yet instead (ChooseStopPage in
// StopPages.jsx).
//
// How far you've got is the `walk`: { visited, skipped, offOrder }. `visited`
// is the parts (departure, discovery, build, peak, afterglow) you've arrived
// at and moved on from, `skipped` the ones skipped on the way to them (they
// can still be chosen later), and `offOrder` whether you've gone to a stop
// other than the recommended one, which leaves the Thread out of the
// narration for the rest of the run. It's kept with where you are on the
// journey, and cleared when the journey's finished or ended, so the next
// run is in the journey's own order again (the developer's call).

export const PARTS = ['departure', 'discovery', 'build', 'peak', 'afterglow']

export const NEW_WALK = { visited: [], skipped: [], offOrder: false }

// The stops still to go to, besides `here` (a part): not visited and not
// skipped. With none, `here` is the last stop, and its arrived screen says
// FINISH JOURNEY.
export function stopsLeft(walk, here) {
  return PARTS.filter((part) => part !== here && !walk.visited.includes(part) && !walk.skipped.includes(part))
}

// The recommended next stop after `here` (a part), or null if there are none
// left. In the journey's order, that's the next one after it that's left.
// Once you've gone off the order, it's the nearest one left, in a straight
// line from `here` (the developer's call: nothing to look up, so it costs
// nothing).
export function nextPart(journey, here, walk) {
  const left = stopsLeft(walk, here)
  if (left.length === 0) {
    return null
  }
  const onward = left.find((part) => PARTS.indexOf(part) > PARTS.indexOf(here))
  const from = journey[here]?.mapPoint
  if ((!walk.offOrder && onward) || !from || left.some((part) => !journey[part].mapPoint)) {
    return onward ?? left[0]
  }
  const away = (part) => metersBetween(from, journey[part].mapPoint)
  return left.reduce((nearest, part) => (away(part) < away(nearest) ? part : nearest))
}

// Which stop of the walk `part` is, counting the ones visited or skipped
// before it: "Step 2 of 5" for the second stop you go to, whichever it is.
export function stepOf(walk, part) {
  return (
    PARTS.filter((each) => each !== part && (walk.visited.includes(each) || walk.skipped.includes(each))).length + 1
  )
}

// A stop's heading, and which step of the journey it is: "Discovery · Step 2
// of 5". Off the journey's order, the step is which stop of the walk it is
// (`walkStep`, from stepOf), not of the journey. A detour isn't one of the
// journey's steps, so it's just its heading.
export function stepText(journey, stop, heading, walkStep) {
  const index = journey.route.indexOf(stop)
  return index === -1 ? heading : `${heading} · Step ${walkStep ?? index + 1} of ${journey.route.length}`
}

// The walk with `part` visited (once).
export function withVisited(walk, part) {
  return walk.visited.includes(part) ? walk : { ...walk, visited: [...walk.visited, part] }
}
