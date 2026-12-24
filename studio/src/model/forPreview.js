// A draft made safe to show in the app's own screens, which were built for
// finished journeys: anything still blank says so, rather than stopping the
// screen. None of this is ever kept.

import { PARTS } from '../../../main-app/src/journeyFormat.js'
import { isBlank } from './data.js'

const NO_PHOTO = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400"><rect width="300" height="400" fill="#e7e2da"/><text x="150" y="205" font-family="sans-serif" font-size="15" fill="#8b857c" text-anchor="middle">No photo yet</text></svg>',
)}`

const or = (text, instead) => (isBlank(text) ? instead : text)
const minutes = (value) => (Number.isFinite(value) ? value : 0)

// `town` is what the maps show for a step that isn't anywhere yet.
function stopFor(stop, part, town) {
  const stay = Array.isArray(stop.stayMinutes) ? stop.stayMinutes : []
  const story = (stop.narration ?? []).filter((block) => !isBlank(block.text))
  const nearby = (stop.nearby ?? []).filter((spot) => !isBlank(spot.name))
  return {
    ...stop,
    name: or(stop.name, 'Unnamed step'),
    photo: stop.photo || NO_PHOTO,
    memory: or(stop.memory, 'No memory line yet.'),
    mapPlace: or(stop.mapPlace, stop.mapPoint ? `${stop.mapPoint.lat},${stop.mapPoint.lng}` : or(stop.name, town)),
    travelMinutes: minutes(stop.travelMinutes),
    stayMinutes: [minutes(stay[0]), minutes(stay[1] ?? stay[0])],
    ...(part === 'departure' ? {} : { distanceMeters: minutes(stop.distanceMeters) }),
    ...(part === 'departure' ? {} : { effort: { level: stop.effort?.level || 'easy', note: stop.effort?.note ?? '' } }),
    narration: story.length > 0 ? story : [{ text: 'No story yet.' }],
    nearby: nearby.length > 0 ? nearby.map((spot) => ({ ...spot, meters: minutes(spot.meters) })) : undefined,
    detours:
      stop.detours?.length > 0
        ? stop.detours.map((detour) => ({ ...stopFor(detour, 'detour', town), teaser: or(detour.teaser, 'No teaser yet.') }))
        : undefined,
  }
}

// An event needs its line in the opening hours, or its screens can't say when
// it's on.
function eventFor({ event, openingHours, timeZone }) {
  const ready = event && !isBlank(event.name) && /^\d{4}-\d{2}-\d{2}$/.test(event.ends ?? '')
  return ready && openingHours?.[event.name] && !isBlank(timeZone) ? { ...event, note: event.note ?? '' } : undefined
}

export function forPreview(data) {
  const [town, rest] = (data.location ?? '').split(' · ')
  const { wrapUp, story } = data
  return {
    ...data,
    name: or(data.name, 'Untitled journey'),
    location: `${or(town, 'TOWN')} · ${or(rest, 'REGION, COUNTRY')}`,
    photo: data.photo || NO_PHOTO,
    blurb: or(data.blurb, 'No line under its name yet.'),
    experiences: data.experiences?.length > 0 ? data.experiences : ['Scenic'],
    description: (data.description ?? []).some((each) => !isBlank(each)) ? data.description : ['Nothing about it yet.'],
    beforeYouGo: Object.fromEntries(
      Object.entries(data.beforeYouGo ?? {}).map(([key, points]) => [
        key,
        Array.isArray(points)
          ? points.filter((each) => (typeof each === 'string' ? !isBlank(each) : !isBlank(each.lead) || !isBlank(each.text)))
          : points,
      ]),
    ),
    bestTime: isBlank(data.bestTime?.season) && isBlank(data.bestTime?.timeOfDay) ? undefined : data.bestTime,
    event: eventFor(data),
    // Hours need to know what time it is there.
    openingHours: isBlank(data.timeZone) ? undefined : data.openingHours,
    ...(story ? { story: { ...story, detours: story.detours ?? { none: '' } } } : {}),
    ...(story
      ? {}
      : {
          wrapUp: {
            heading: or(wrapUp?.heading, 'No heading yet.'),
            message: or(wrapUp?.message, 'No closing words yet.'),
            summary: or(wrapUp?.summary, 'No summary yet.'),
          },
        }),
    ...Object.fromEntries(PARTS.map((part) => [part, stopFor(data[part], part, or(data.startArea, 'Earth'))])),
    // Only the ones with something to show.
    suggestions: data.suggestions?.filter(
      (each) => !isBlank(each.body) && (each.category !== 'photoSpot' || each.lead || each.photo?.src),
    ),
  }
}
