// How well a journey matches what you've picked in Home's preferences
// (feedPrefs.js), as a percentage, for the order of the feed (feedOrder.js).
// It was made for Find My Journey, which they took over from.
// There's no guessing or randomness here: the same answers always give the same
// numbers, and anyone can work one out by hand.
//
// Each thing you answered gets a score out of 100 for this journey, and the match
// is their average, with some counting for more than others (WEIGHTS). Anything
// you skipped is left out, so it neither helps nor hurts.
//
//   Mood         how well it suits that mood (`match.moods` on its card)
//   Who          how well it suits that group (`match.with`)
//   When         how many of its places are open that day (dayFit)
//   Time         how its length compares with the time you have (timeFit)
//   Pace         how its difficulty compares with your pace (PACE_FIT)
//   Preferences  the average of those you picked (`match.preferences`)
//
// Where a journey is isn't part of the match: it decides which journeys there
// are to match (Nearby, in feedOrder.js).
//
// Nearby also leaves out the journeys that don't fit (fitsAnswers): there, each
// thing you picked has to score at least so much on its own (FITS_FROM).
//
// The ratings on the cards are estimates from what's on each journey, not checked
// facts, so a high match doesn't promise, say, that dogs are allowed everywhere.

import { calendarDay, openOnDay, placeNow } from './openingHours.js'
import { catalogPlaces, findPlace, isInPlace } from './journeyPlaces.js'

const WEIGHTS = { mood: 40, companion: 20, when: 20, time: 20, pace: 20, preferences: 20 }

// The hours each answer on the time question covers. (The last two were Find
// My Journey's.)
const TIME_WINDOWS = {
  'Under 1 hr': [0, 1],
  '1–2 hrs': [1, 2],
  '2–3 hrs': [2, 3],
  '3+ hrs': [3, Infinity],
  '2–4 hrs': [2, 4],
  '4+ hrs': [4, Infinity],
}

// Inside the time you have is a perfect fit. Too long loses more for each hour
// over than too short does for each hour under, because you can't finish it.
function timeFit(hours, time) {
  const [least, most] = TIME_WINDOWS[time]
  if (hours > most) {
    return Math.max(0, 100 - 30 * (hours - most))
  }
  if (hours < least) {
    return Math.max(0, 100 - 15 * (least - hours))
  }
  return 100
}

// The days `when` could mean ({ day: 'today' | 'weekend' | 'date', date }), by
// the calendar where the journey is. On a Sunday, this weekend is just today.
function daysOf({ day, date }, timeZone) {
  if (day === 'date') {
    const [year, month, dayOfMonth] = date.split('-').map(Number)
    return [calendarDay(year, month - 1, dayOfMonth)]
  }
  const today = placeNow(timeZone)
  if (day === 'today' || today.weekday === 0) {
    return [today]
  }
  const saturday = 6 - today.weekday
  return [saturday, saturday + 1].map((ahead) => calendarDay(today.year, today.month, today.day, ahead))
}

// How many of a journey's places are open on the day, out of 100: the better
// day of a weekend. A place whose hours aren't known counts as half, and so
// does a journey without any, so neither passes for open.
function dayFit(journey, when) {
  const places = Object.values(journey.openingHours ?? {})
  if (places.length === 0) {
    return 50
  }
  const fits = daysOf(when, journey.timeZone).map((date) =>
    average(places.map((place) => ({ open: 100, closed: 0, unknown: 50 })[openOnDay(place, date)])),
  )
  return Math.max(...fits)
}

// Whether a journey made around an event has it on, on the day (or either day
// of the weekend). See events.js.
export function eventIsOn(journey, when) {
  const place = journey.openingHours[journey.event.name]
  return daysOf(when, journey.timeZone).some((date) => openOnDay(place, date) !== 'closed')
}

// Your pace, then how well each journey difficulty suits it. Too hard loses more
// than too easy, because you can still enjoy an easy journey.
const PACE_FIT = {
  Easy: { Easy: 100, Moderate: 50, Active: 10 },
  Moderate: { Easy: 70, Moderate: 100, Active: 60 },
  Active: { Easy: 40, Moderate: 75, Active: 100 },
}

function average(numbers) {
  return numbers.reduce((total, number) => total + number, 0) / numbers.length
}

// The score out of 100 for each thing you answered. `answers` is what's been
// picked: { mood, companion, when, time, pace, preferences }.
function scoresOf(journey, answers) {
  const { hours, moods, with: companions, preferences } = journey.match
  const scores = {}
  if (answers.mood) {
    scores.mood = moods[answers.mood]
  }
  if (answers.companion) {
    scores.companion = companions[answers.companion]
  }
  if (answers.when) {
    scores.when = dayFit(journey, answers.when)
  }
  if (answers.time) {
    scores.time = timeFit(hours, answers.time)
  }
  if (answers.pace) {
    scores.pace = PACE_FIT[answers.pace][journey.difficulty]
  }
  if (answers.preferences.length > 0) {
    scores.preferences = average(answers.preferences.map((each) => preferences[each]))
  }
  return scores
}

// The match for one journey: a whole number out of 100, or null if you skipped
// everything, so there's nothing to go on.
export function matchPercent(journey, answers) {
  const scores = scoresOf(journey, answers)
  const answered = Object.keys(scores)
  if (answered.length === 0) {
    return null
  }
  const totalWeight = answered.reduce((total, part) => total + WEIGHTS[part], 0)
  const weighted = answered.reduce((total, part) => total + scores[part] * WEIGHTS[part], 0)
  return Math.round(weighted / totalWeight)
}

// What each thing you picked has to score for a journey to fit it. Time and pace
// have to be just what you picked, as each journey says which it is; and at
// least half of its places have to be open on the day.
const FITS_FROM = { mood: 60, companion: 60, when: 50, time: 100, pace: 100, preferences: 60 }

// Whether a journey fits everything you picked, each on its own, so being right
// for one doesn't make up for being wrong for another, and picking more never
// brings a journey back. Every one of the preferences you picked counts by
// itself too.
export function fitsAnswers(journey, answers) {
  const { preferences, ...scores } = scoresOf(journey, answers)
  return (
    Object.entries(scores).every(([part, score]) => score >= FITS_FROM[part]) &&
    (preferences === undefined ||
      answers.preferences.every((each) => journey.match.preferences[each] >= FITS_FROM.preferences))
  )
}

// Where you said you're going, if any journey's there (or near it).
export function placeOfAnswers(journeys, answers) {
  return findPlace(catalogPlaces(journeys), answers.place ?? '')
}

// The journeys in the place you said you're going (every journey, if you
// didn't say), each with its match, from most matched to least. If you said
// somewhere without journeys, or that could be more than one place, there are
// none. A tie keeps the order they came in, which puts the checked journeys
// first.
export function rankJourneys(journeys, answers) {
  let there = journeys
  if ((answers.place ?? '').trim()) {
    const place = placeOfAnswers(journeys, answers)
    there = place ? journeys.filter((journey) => isInPlace(journey, place)) : []
  }
  return there
    .map((journey) => ({ journey, percent: matchPercent(journey, answers) }))
    .sort((a, b) => (b.percent ?? 0) - (a.percent ?? 0))
}
