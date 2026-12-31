// A journey and a stop in words, for the guide to go by. The journey is the
// published one, from the database (its format is main-app/src/journeyFormat.js),
// never what a phone says it is, so nobody can have the guide read out
// something of their own.

import { hoursToday, placeNow } from './openingHours.js'

export const PARTS = ['departure', 'discovery', 'build', 'peak', 'afterglow']

// A stop or a detour of a journey, with which part it is.
export function findStop(journey, stopId) {
  for (const part of PARTS) {
    const stop = journey[part]
    if (stop?.id === stopId) {
      return { stop, part }
    }
    const detour = stop?.detours?.find(({ id }) => id === stopId)
    if (detour) {
      return { stop: detour, part, isDetour: true }
    }
  }
  return null
}

// Bold's written with stars in some lists, which mean nothing here.
const plain = (text) => String(text ?? '').replace(/\*\*/g, '')
const point = (each) => (typeof each === 'string' ? plain(each) : `${each.lead}: ${plain(each.text)}`)
const list = (title, points) => (points?.length ? `${title}\n${points.map((each) => `- ${point(each)}`).join('\n')}` : null)
const lines = (...all) => all.flat().filter(Boolean).join('\n')

// The part that's the same for every question at this stop.
export function factsFor(journey, { stop, part, isDetour }) {
  const { beforeYouGo = {}, whyCool = {} } = journey
  const suggestions = (journey.suggestions ?? []).filter((each) => each.stopId === stop.id && each.status === 'published')
  const oldTips = stop.whileHere ?? {}
  return lines(
    'JOURNEY NOTES',
    `${journey.name}, ${journey.location}. ${plain(journey.blurb)}`,
    lines(whyCool.discovery, whyCool.significance, whyCool.feeling),
    '',
    'THE STOPS, IN ORDER',
    PARTS.map((each) => `- ${each}: ${journey[each].name}. ${plain(journey[each].summary)}`),
    '',
    `THIS STOP (${isDetour ? `a detour from ${part}` : part}): ${stop.name}`,
    'The story they are told here, which they have probably just read:',
    (stop.narration ?? []).map((each) => plain(each.text)),
    '',
    suggestions.length > 0 && 'What Unfold suggests here:',
    suggestions.map((each) => `- ${[each.title, plain(each.body), each.time, each.cost, each.access].filter(Boolean).join(' | ')}`),
    Object.values(oldTips).map((tip) => `- ${plain(tip)}`),
    stop.effort?.note && `The way here: ${stop.effort.note}`,
    list('RULES AND RESTRICTIONS', beforeYouGo.rules),
    list('ACCESSIBILITY', beforeYouGo.access),
    list('TIPS', beforeYouGo.tips),
    journey.guideNotes && `NOTES FROM THE JOURNEY’S MAKER\n${plain(journey.guideNotes)}`,
  )
}

const STATUS = { open: 'open now', soon: 'closing soon', closed: 'closed now', unknown: 'hours not known' }

// How a place stands now, where the journey is: { status, today }.
export function hoursOf(place, timeZone) {
  if (!place.hours) {
    return { status: 'unknown', today: null }
  }
  const { status, today } = hoursToday(place.hours, placeNow(timeZone))
  return { status, today: status === 'unknown' ? null : today }
}

// The spots Unfold chose near this stop, as places. Their ids say so.
export function chosenPlaces(journey, { stop, isDetour }) {
  const near = (stop.nearby ?? [])
    .filter(({ mapPoint }) => mapPoint)
    .map((spot, index) => ({
      id: `unfold-near-${index}`,
      kind: { food: 'food', culture: 'sight', photo: 'sight' }[spot.kind] ?? 'sight',
      name: spot.name,
      localName: null,
      about: plain(spot.note),
      hours: hoursLine(journey, spot.name),
      ...spot.mapPoint,
      chosen: true,
    }))
  const detours = (isDetour ? [] : (stop.detours ?? []))
    .filter(({ mapPoint }) => mapPoint)
    .map((detour) => ({
      id: `unfold-detour-${detour.id}`,
      kind: 'sight',
      name: detour.name,
      localName: null,
      about: plain(detour.teaser ?? detour.summary),
      hours: hoursLine(journey, detour.name),
      ...detour.mapPoint,
      chosen: true,
    }))
  return [...near, ...detours]
}

// A place's line on the journey's chart: words, or { hours, lastEntry }.
function hoursLine(journey, name) {
  return journey.openingHours?.[name] ?? null
}

const NEVER_SKIP = ['departure', 'peak']

// Which parts could still be left out, or gone to next. The rules are the same
// as the app's own (main-app/src/guideChanges.js), which has the last word.
export function possibleChanges(journey, { part }, walk, arrived) {
  if (!journey.editable || journey.venue) {
    return { skip: [], go: [] }
  }
  const been = (each) => walk.visited.includes(each) || (each === part && arrived)
  return {
    skip: PARTS.filter((each) => !NEVER_SKIP.includes(each) && !been(each) && !walk.skipped.includes(each)),
    go: PARTS.filter((each) => each !== part && !been(each)),
  }
}

// Everything that's different each time.
export function questionFor({ journey, found, body, places, changes, words }) {
  const { walk, prefs, weather, earlier } = body
  const now = placeNow(journey.timeZone)
  const clock = `${String(Math.floor(now.minutes / 60)).padStart(2, '0')}:${String(now.minutes % 60).padStart(2, '0')}`
  const names = (parts) => parts.map((each) => `${each} (${journey[each].name})`).join(', ') || 'none'
  return lines(
    'RIGHT NOW',
    `Local time: ${clock}, ${now.year}-${now.month + 1}-${now.day}.`,
    body.arrived ? `They're at ${found.stop.name}.` : `They're on the way to ${found.stop.name}.`,
    `Been to: ${names(walk.visited)}. Skipped: ${names(walk.skipped)}.`,
    `Hours of the journey left: about ${body.hoursLeft ?? 'unknown'}.`,
    `Going with: ${prefs.who ?? 'not said'}. Mood: ${prefs.mood ?? 'not said'}. Pace: ${prefs.pace ?? 'not said'}.`,
    prefs.likes.length > 0 && `Interests and needs: ${prefs.likes.join(', ')}.`,
    weather && `Weather: ${weather.celsius}°C, feels like ${weather.feelsLike}°C, ${weather.wet ? 'wet' : 'dry'}.`,
    `CAN SKIP: ${changes.skip.join(', ') || 'none'}`,
    `CAN GO TO: ${changes.go.join(', ') || 'none'}`,
    '',
    body.placesFailed
      ? 'PLACES: the search didn’t work just now, so there are only the ones Unfold chose.'
      : 'PLACES (id | kind | name | about | metres in a straight line | hours)',
    places.map((each) =>
      [
        each.id,
        each.kind,
        each.name,
        each.about || '-',
        each.meters,
        STATUS[each.status] + (each.today ? `, today ${each.today}` : ''),
      ].join(' | '),
    ),
    places.length === 0 && 'none found',
    '',
    earlier.length > 0 && 'EARLIER',
    earlier.map(({ asked, said }) => `They asked: ${asked}\nYou said: ${said}`),
    '',
    'THEIR MESSAGE',
    words,
  )
}
