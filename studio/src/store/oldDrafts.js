// Journeys made in the first Studio (Nov and Dec 2026), which kept them in a
// simpler form of its own, turned into the app's format. What it had is all
// brought over; the rest is blank, to fill in. The old ones are left where
// they were, just in case, and only ever brought over once.

import { PARTS } from '../../../main-app/src/journeyFormat.js'
import { blankJourney, blankStop } from '../model/blank.js'

const OLD_KEY = 'unfold-studio.newJourneys'
const MOVED_KEY = 'unfold-studio.movedOver'

export function oldJourneys() {
  try {
    const moved = JSON.parse(localStorage.getItem(MOVED_KEY)) ?? []
    const old = JSON.parse(localStorage.getItem(OLD_KEY)) ?? []
    return old.filter((journey) => !moved.includes(journey.id))
  } catch {
    return []
  }
}

export function markMoved(ids) {
  const moved = JSON.parse(localStorage.getItem(MOVED_KEY) ?? '[]')
  localStorage.setItem(MOVED_KEY, JSON.stringify([...moved, ...ids]))
}

const capital = (text) => (text ? text[0].toUpperCase() + text.slice(1) : '')

function seasonWords(seasons = []) {
  if (seasons.length === 4) {
    return 'All year'
  }
  return capital(seasons.length > 1 ? `${seasons.slice(0, -1).join(', ')} or ${seasons.at(-1)}` : (seasons[0] ?? ''))
}

function fromOldStop(old, part) {
  const stop = {
    ...blankStop(part),
    name: old.title ?? '',
    mapPlace: old.mapPlace ?? '',
    mapPoint: old.mapPoint ?? null,
    travelMode: old.travelMode || 'walking',
    travelMinutes: old.travelMinutes ?? null,
    stayMinutes: old.stayMinutes ?? null,
  }
  if (part !== 'departure') {
    stop.distanceMeters = old.distanceMeters ?? null
    stop.effort = { level: old.effort?.level || 'easy', note: old.effort?.note ?? '' }
  }
  return stop
}

export function fromOld(old, pictureId = null) {
  const { info = {}, stops = [] } = old
  const [town = '', ...rest] = (info.location ?? '').split(', ')
  const blank = blankJourney(old.name)
  const journey = {
    ...blank,
    location: rest.length > 0 ? `${town} · ${rest.join(', ')}`.toUpperCase() : town.toUpperCase(),
    city: town,
    startArea: info.location ?? '',
    photo: pictureId ? `picture:${pictureId}` : '',
    experiences: info.types ?? [],
    experienceLevel: info.expectation ?? '',
    difficulty: capital(info.walkingEffort) || 'Easy',
    description: (info.whyCool ?? '').split(/\n\s*\n/).map((each) => each.trim()),
    whyCool: {
      discovery: info.discovery ?? '',
      significance: info.significance ?? '',
      feeling: info.feeling ?? '',
    },
    bestTime: {
      season: seasonWords(info.seasons),
      seasonNote: info.seasonWhy ?? '',
      timeOfDay: (info.timeOfDay === 'other' ? info.timeOfDayOther : info.timeOfDay) ?? '',
      ...(info.timeWhy ? { timeNote: info.timeWhy } : {}),
    },
    beforeYouGo: { ...blank.beforeYouGo, ...info.beforeYouGo },
  }

  // Each step goes to its part. Any more than five, or with no part of their
  // own, go where there's room, or as a detour, so none is lost.
  const spare = []
  const taken = new Set()
  for (const stop of stops) {
    if (PARTS.includes(stop.type) && !taken.has(stop.type)) {
      taken.add(stop.type)
      journey[stop.type] = fromOldStop(stop, stop.type)
    } else {
      spare.push(stop)
    }
  }
  const extra = []
  for (const stop of spare) {
    const part = PARTS.find((each) => !taken.has(each))
    if (part) {
      taken.add(part)
      journey[part] = fromOldStop(stop, part)
    } else {
      extra.push(fromOldStop(stop, 'detour'))
    }
  }
  if (extra.length > 0) {
    journey.build = { ...journey.build, detours: extra, detoursNote: '' }
  }
  return journey
}
