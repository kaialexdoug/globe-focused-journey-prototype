// Empty journeys, steps and blocks, to fill in. Each has every field its
// screen in the app needs, so nothing's forgotten, just blank.

import { FORMAT, PARTS } from '../../../main-app/src/journeyFormat.js'
import { MOODS, PREFERENCES, WITH } from './choices.js'
import { shortId, slugOf } from './data.js'

const evenly = (names) => Object.fromEntries(names.map((name) => [name, 50]))

export function blankStop(part) {
  const stop = {
    id: `${part}-${shortId()}`,
    name: '',
    summary: '',
    memory: '',
    photo: '',
    photoAlt: '',
    mapPlace: '',
    mapPoint: null,
    travelMode: 'walking',
    travelMinutes: null,
    stayMinutes: null,
    narration: [{ text: '' }],
  }
  if (part === 'departure') {
    return stop
  }
  // How far it is from the step before, and how hard. The first has none.
  const travels = { ...stop, distanceMeters: null, effort: { level: 'easy', note: '' } }
  return part === 'detour' ? { ...travels, teaser: '' } : travels
}

export function newJourneyId(name) {
  return `${slugOf(name || 'journey')}-${shortId()}`
}

export function blankJourney(name) {
  return {
    format: FORMAT,
    id: newJourneyId(name),
    name,
    location: '',
    city: '',
    startArea: '',
    photo: '',
    photoAlt: '',
    blurb: '',
    walking: 'Easy walking',
    stops: '~5 stops',
    difficulty: 'Easy',
    experiences: [],
    experienceLevel: '',
    editable: true,
    description: [''],
    whyCool: { discovery: '', significance: '', feeling: '' },
    bestTime: { season: '', seasonNote: '', timeOfDay: '' },
    beforeYouGo: { checked: '', bring: [], costs: [], getting: [], access: [], restrictions: [], rules: [], tips: [] },
    match: { moods: evenly(MOODS), with: evenly(WITH), preferences: evenly(PREFERENCES) },
    wrapUp: { heading: 'You made it.', message: '', summary: '' },
    ...Object.fromEntries(PARTS.map((part) => [part, blankStop(part)])),
    suggestions: [],
  }
}

// A While You're Here suggestion, for a stop and its part of the journey.
export function blankSuggestion(journeyId, stop, stage, category, lead = false) {
  const suggestion = {
    id: `${journeyId}-${shortId()}`,
    journeyId,
    stopId: stop.id,
    stage,
    category,
    ...(lead ? { lead: true } : { title: '' }),
    body: '',
    sources: [],
    checked: today(),
    status: 'published',
  }
  if (category !== 'photoSpot') {
    return suggestion
  }
  return {
    ...suggestion,
    photo: { src: '', alt: '', author: '', license: '', licenseUrl: '', source: '' },
    guide: { stand: '', face: '', frame: '', camera: '', light: '', access: '' },
  }
}

export const blankNearby = () => ({ name: '', note: '', meters: null })

// Today, as "2026-12-24", in this computer's own time zone.
export function today() {
  const now = new Date()
  const pad = (number) => String(number).padStart(2, '0')
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
}

// A copy of a journey, to make another from: new ids throughout, so what's
// changed in one never touches the other, and none of its standing in the app.
export function copyOf(data, name) {
  const id = newJourneyId(name)
  const ids = new Map()
  const copyStop = (stop) => {
    const kept = `${stop.id.replace(/-[a-z0-9]{9}$/, '')}-${shortId()}`
    ids.set(stop.id, kept)
    return { ...stop, id: kept, ...(stop.detours ? { detours: stop.detours.map(copyStop) } : {}) }
  }
  const copy = { ...data, id, name }
  for (const part of PARTS) {
    copy[part] = copyStop(data[part])
  }
  if (data.photoStop) {
    copy.photoStop = ids.get(data.photoStop)
  }
  if (data.suggestions) {
    copy.suggestions = data.suggestions.map((each) => ({
      ...each,
      id: `${id}-${shortId()}`,
      journeyId: id,
      stopId: ids.get(each.stopId) ?? each.stopId,
    }))
  }
  delete copy.verified
  return copy
}
