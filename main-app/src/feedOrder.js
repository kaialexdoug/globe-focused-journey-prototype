// Which journeys Home's feed shows, and in what order, for what's picked in
// its preferences (feedPrefs.js).
//
// Nearby is the journeys that start within your distance of the place you
// picked, and Discover the rest, further away (every journey, until there's a
// place).
//
// Nearby always goes from the closest to the farthest, and leaves out the
// journeys that don't fit your mood, who's going and what's under Refine
// (fitsAnswers in journeyMatch.js): both the developer's calls, 18 Dec 2026.
// How well a journey matches only decides between ones that start at the same
// spot. Discover leaves nothing out for those, so it never runs dry: it goes by
// best match, and journeys that match equally well, or with nothing picked,
// stay in the usual order.
//
// Two things are left out of both, to do with events (events.js, 22 Dec 2026):
// with Events only, every journey that isn't made around one; and with a day
// picked, an event that isn't on that day. On Discover, Events only is every
// event there is, near or far.

import { metersAway } from './distance.js'
import { WITHIN_CHOICES } from './feedPrefs.js'
import { eventIsOn, fitsAnswers, matchPercent } from './journeyMatch.js'
import { isImperial } from './units.js'

// "50 km", or "50 miles".
export function withinText(within, units) {
  return `${within} ${isImperial(units) ? 'miles' : 'km'}`
}

function withinMeters(within, units) {
  return within * (isImperial(units) ? 1609.344 : 1000)
}

// What's picked, the way journeyMatch.js takes it.
function answersOf(prefs) {
  return {
    mood: prefs.mood,
    companion: prefs.who,
    when: prefs.when && { day: prefs.when, date: prefs.date },
    time: prefs.time,
    pace: prefs.pace,
    preferences: prefs.preferences,
  }
}

// Whether a journey can come up at all, for what's picked about events.
function canCome(journey, prefs) {
  if (!journey.event) {
    return !prefs.events
  }
  return !prefs.when || eventIsOn(journey, answersOf(prefs).when)
}

export function arrangeFeed(journeys, prefs, units) {
  const { mode, place, within, events } = prefs
  const nearby = mode === 'nearby'
  if (nearby && !place.point) {
    return []
  }
  const answers = answersOf(prefs)
  const reach = withinMeters(within, units)
  const byMatch = (a, b) => b.percent - a.percent
  const byDistance = (a, b) => a.meters - b.meters
  return journeys
    .filter((journey) => canCome(journey, prefs))
    .map((journey) => ({
      journey,
      percent: matchPercent(journey, answers) ?? 0,
      meters: metersAway(place.point, journey),
    }))
    .filter(({ meters }) => meters === null || meters <= reach === nearby || (events && !nearby))
    .filter(({ journey }) => !nearby || fitsAnswers(journey, answers))
    .sort((a, b) => (nearby ? byDistance(a, b) || byMatch(a, b) : byMatch(a, b)))
    .map(({ journey }) => journey)
}

// For when Nearby has nothing: how many journeys are within your distance, and
// so were left out for not fitting what's picked.
export function countWithin(journeys, prefs, units) {
  const reach = withinMeters(prefs.within, units)
  return journeys.filter((journey) => {
    const meters = metersAway(prefs.place.point, journey)
    return meters !== null && meters <= reach
  }).length
}

// And the nearest journey that does fit, how far it is in meters, and the
// shortest of the distances on offer that reaches it (null if none does). Null
// if none fits anywhere.
export function nearestJourney(journeys, prefs, units) {
  const answers = answersOf(prefs)
  let nearest = null
  for (const journey of journeys) {
    const meters = metersAway(prefs.place.point, journey)
    if (
      meters !== null &&
      (!nearest || meters < nearest.meters) &&
      canCome(journey, prefs) &&
      fitsAnswers(journey, answers)
    ) {
      nearest = { journey, meters }
    }
  }
  if (!nearest) {
    return null
  }
  const reachedBy = WITHIN_CHOICES.find((within) => withinMeters(within, units) >= nearest.meters) ?? null
  return { ...nearest, reachedBy }
}
