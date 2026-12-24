// Bigger changes to a journey's steps: putting them in another order, using
// one from another journey, and adding or taking away a detour.
//
// How far a step is, and how long it takes, is always from the one before it,
// so whenever that changes, those are cleared rather than left wrong. The
// checks then ask for them again.

import { ONE_DETOUR_NOTE } from '../../../main-app/src/aiJourneys/parts.js'
import { PARTS } from '../../../main-app/src/journeyFormat.js'
import { blankStop } from './blank.js'
import { shortId, without } from './data.js'

// What a step has about getting to it, and what belongs to its place in the
// journey rather than to it.
const TRAVEL = ['travelMode', 'vehicle', 'travelMinutes', 'distanceMeters', 'effort', 'extraMeters']
const ITS_PART = ['detours', 'detoursNote', 'directionsHeading', 'directionsLabel', 'arrivedHeading', 'arrivedLabel']

const pick = (item, keys) => Object.fromEntries(keys.filter((key) => key in item).map((key) => [key, item[key]]))

function withTravelCleared(stop, part) {
  const { travelMode, travelMinutes, distanceMeters, effort } = blankStop(part)
  return {
    ...without(stop, ...TRAVEL),
    travelMode: stop.travelMode ?? travelMode,
    ...(stop.vehicle ? { vehicle: stop.vehicle } : {}),
    travelMinutes,
    ...(part === 'departure' ? {} : { distanceMeters, effort }),
  }
}

// Swaps a step with the one before or after it.
export function swapSteps(data, part, otherPart) {
  const [first, second] = PARTS.filter((each) => each === part || each === otherPart)
  const swapped = { ...data }
  // What's in each place, keeping what belongs to the place.
  swapped[first] = { ...without(data[second], ...ITS_PART), ...pick(data[first], ITS_PART) }
  swapped[second] = { ...without(data[first], ...ITS_PART), ...pick(data[second], ITS_PART) }
  // The ways into both, and on to the one after, are different now. So are
  // the detours', if the Build is one of them.
  const next = PARTS[PARTS.indexOf(second) + 1]
  for (const each of [first, second, next].filter(Boolean)) {
    swapped[each] = withTravelCleared(swapped[each], each)
  }
  if ([first, second].includes('build') && swapped.build.detours) {
    swapped.build.detours = swapped.build.detours.map((detour) => withTravelCleared(detour, 'detour'))
  }
  return withStages(swapped)
}

// Each suggestion says which part its step is, so it has to follow it.
function withStages(data) {
  if (!data.suggestions) {
    return data
  }
  const stages = new Map(PARTS.map((part) => [data[part].id, part]))
  for (const detour of data.build.detours ?? []) {
    stages.set(detour.id, 'detour')
  }
  return {
    ...data,
    suggestions: data.suggestions.map((each) => {
      const stage = stages.get(each.stopId)
      return stage && stage !== each.stage ? { ...each, stage } : each
    }),
  }
}

// Puts a copy of another journey's step in place of one here, with its
// photos, story, nearby spots and suggestions, and an id of its own.
export function borrowStep(data, path, from, fromSuggestions = []) {
  const isDetour = path.length > 1
  const part = isDetour ? 'detour' : path[0]
  const before = path.reduce((at, key) => at[key], data)
  const id = `${from.id.replace(/-[a-z0-9]{9}$/, '')}-${shortId()}`
  const step = {
    ...withTravelCleared({ ...without(from, ...ITS_PART, 'teaser', 'whileHere'), id }, part),
    ...(isDetour ? { teaser: from.teaser ?? '' } : pick(before, ITS_PART)),
  }
  const suggestions = [
    ...(data.suggestions ?? []).filter((each) => each.stopId !== before.id),
    ...fromSuggestions
      .filter((each) => each.stopId === from.id)
      .map((each) => ({ ...each, id: `${data.id}-${shortId()}`, journeyId: data.id, stopId: id, stage: part })),
  ]
  const placed = isDetour
    ? { ...data, build: { ...data.build, detours: data.build.detours.map((each) => (each === before ? step : each)) } }
    : { ...data, [part]: step }
  const cleared = { ...placed, suggestions }
  // The way on from it is different now too.
  if (!isDetour) {
    const next = PARTS[PARTS.indexOf(part) + 1]
    if (next) {
      cleared[next] = withTravelCleared(cleared[next], next)
    }
    if (part === 'build' && cleared.build.detours) {
      cleared.build = { ...cleared.build, detours: cleared.build.detours.map((each) => withTravelCleared(each, 'detour')) }
    }
  }
  if (data.photoStop === before.id) {
    delete cleared.photoStop
  }
  return withStages(cleared)
}

export function addDetour(data, detour) {
  const detours = [...(data.build.detours ?? []), detour]
  return { ...data, build: { ...data.build, detours, detoursNote: data.build.detoursNote || ONE_DETOUR_NOTE } }
}

// Takes a detour away, with its suggestions.
export function removeDetour(data, id) {
  const detours = data.build.detours.filter((each) => each.id !== id)
  return {
    ...data,
    build: detours.length > 0 ? { ...data.build, detours } : without(data.build, 'detours', 'detoursNote'),
    ...(data.suggestions ? { suggestions: data.suggestions.filter((each) => each.stopId !== id) } : {}),
  }
}
