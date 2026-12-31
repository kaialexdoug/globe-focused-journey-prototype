// What Your Guide's buttons say without its server: Unfold's own suggestions for
// the stop, checked beforehand (whileHere.js), and its interesting spots nearby.

import { metersBetween } from './distance.js'
import { hoursToday, placeNow } from './openingHours.js'

const NOTE_CATEGORIES = {
  hungry: ['tasteLocal'],
  restroom: ['goodToKnow'],
  quiet: ['quietMoment', 'takeABreak'],
  tellMore: ['lookCloser', 'culturalMoment'],
  explore: ['exploreMore', 'hiddenDiscovery'],
  unexpected: ['hiddenDiscovery', 'lookCloser'],
}
const NOTE_KINDS = { hungry: ['food'], explore: ['culture', 'photo'], unexpected: ['photo', 'culture'] }

// What Unfold already has for one of the buttons at this stop: { answer, places
// }, or null if there's nothing.
export function notesFor(intent, { journey, stop, whileHere }) {
  const wanted = NOTE_CATEGORIES[intent] ?? []
  // Good to Know is mostly restrooms, but not always.
  const fits = ({ body }) => intent !== 'restroom' || /restroom|toilet|bathroom/i.test(body)
  const all = whileHere ? [whileHere.lead, ...whileHere.rows].filter((each) => each && fits(each)) : []
  const note = wanted.map((category) => all.find((each) => each.category === category)).find(Boolean)
  const now = placeNow(journey.timeZone)
  const places = (stop.nearby ?? [])
    .filter(({ kind, mapPoint }) => mapPoint && NOTE_KINDS[intent]?.includes(kind))
    .map((spot, index) => {
      const hours = journey.openingHours?.[spot.name]
      const { status, today } = hours ? hoursToday(hours, now) : { status: 'unknown', today: null }
      return {
        id: `unfold-note-${index}`,
        kind: spot.kind === 'food' ? 'food' : 'sight',
        name: spot.name,
        localName: null,
        about: spot.note,
        point: spot.mapPoint,
        meters: stop.mapPoint ? Math.round(metersBetween(stop.mapPoint, spot.mapPoint)) : spot.meters,
        status,
        today: status === 'unknown' ? null : today,
        from: 'unfold',
      }
    })
    .filter(({ status }) => status !== 'closed')
    .slice(0, 3)
  if (!note && places.length === 0) {
    return null
  }
  return { answer: note ? note.body : 'Unfold picked this out near here.', places }
}
