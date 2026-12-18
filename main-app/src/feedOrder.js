// Which journeys Home's feed shows, and in what order, for what's picked in
// its preferences (feedPrefs.js).
//
// Nearby is the journeys that start within your distance of the place you
// picked, and Discover the rest, further away (every journey, until there's a
// place). Nothing else leaves a journey out: your mood, who's going and what's
// under Refine only change the order, best match first (journeyMatch.js), so
// the feed never runs dry because of them. Journeys that match equally well,
// or with nothing picked, go nearest first in Nearby, and in the usual order
// in Discover.

import { metersAway } from './distance.js'
import { WITHIN_CHOICES } from './feedPrefs.js'
import { matchPercent } from './journeyMatch.js'
import { isImperial } from './units.js'

// "50 km", or "50 miles".
export function withinText(within, units) {
  return `${within} ${isImperial(units) ? 'miles' : 'km'}`
}

function withinMeters(within, units) {
  return within * (isImperial(units) ? 1609.344 : 1000)
}

export function arrangeFeed(journeys, prefs, units) {
  const { mode, place, within } = prefs
  const nearby = mode === 'nearby'
  if (nearby && !place.point) {
    return []
  }
  const answers = {
    mood: prefs.mood,
    companion: prefs.who,
    when: prefs.when && { day: prefs.when, date: prefs.date },
    time: prefs.time,
    pace: prefs.pace,
    preferences: prefs.preferences,
  }
  const reach = withinMeters(within, units)
  return journeys
    .map((journey) => ({
      journey,
      percent: matchPercent(journey, answers) ?? 0,
      meters: metersAway(place.point, journey),
    }))
    .filter(({ meters }) => meters === null || meters <= reach === nearby)
    .sort((a, b) => b.percent - a.percent || (nearby ? a.meters - b.meters : 0))
    .map(({ journey }) => journey)
}

// For when Nearby has nothing: the nearest journey there is, how far it is in
// meters, and the shortest of the distances on offer that reaches it (null if
// none does).
export function nearestJourney(journeys, prefs, units) {
  let nearest = null
  for (const journey of journeys) {
    const meters = metersAway(prefs.place.point, journey)
    if (meters !== null && (!nearest || meters < nearest.meters)) {
      nearest = { journey, meters }
    }
  }
  if (!nearest) {
    return null
  }
  const reachedBy = WITHIN_CHOICES.find((within) => withinMeters(within, units) >= nearest.meters) ?? null
  return { ...nearest, reachedBy }
}
