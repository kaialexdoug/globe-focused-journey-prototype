// Trips: journeys put together, day by day, in Trip Planner
// (TripPlannerPage.jsx), and shown on My Journeys' My Trips tab. They're kept
// on this device, newest first (profileStore.js). A trip is:
//
//   { id, title, untitled, days: [{ id, title, journeys: [{ id, journeyId }] }] }
//
// A title can be blank. A day's then shows as "Untitled Day", and a trip's as
// its `untitled` name, which it's given when it's saved. Each journey on a day
// has an id of its own, as the same journey can be in a trip more than once.
//
// Nothing here changes the trip it's given: each gives back a new one, or the
// same one if there was nothing to change.

const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8)

export const newDay = () => ({ id: newId(), title: '', journeys: [] })

export const newTrip = () => ({ id: newId(), title: '', untitled: null, days: [newDay()] })

// What was kept on this device, with anything that isn't a trip left out.
export function tidyTrips(kept) {
  if (!Array.isArray(kept)) {
    return []
  }
  return kept.filter((trip) => trip?.id && Array.isArray(trip.days) && trip.days.every((day) => Array.isArray(day.journeys)))
}

// --- Names ---

export const tripTitle = (trip) => trip.title || trip.untitled

// "Untitled Trip", or with one of those already, "Untitled Trip 2", and so on.
function nextUntitled(taken) {
  let number = 1
  let name = 'Untitled Trip'
  while (taken.includes(name)) {
    number += 1
    name = `Untitled Trip ${number}`
  }
  return name
}

// What `trip` is called if its title's left blank. One saved like that keeps
// the name it has, whatever happens to the others.
export function untitledName(trips, trip) {
  const kept = trips.find((each) => each.id === trip.id)
  if (kept && !kept.title) {
    return kept.untitled
  }
  return nextUntitled(trips.filter((each) => each.id !== trip.id).map(tripTitle))
}

// Every day's name, in order: the ones left blank are "Untitled Day",
// "Untitled Day 2" and so on.
export function dayTitles(days) {
  let blank = 0
  return days.map((day) => {
    const title = day.title.trim()
    if (title) {
      return title
    }
    blank += 1
    return blank === 1 ? 'Untitled Day' : `Untitled Day ${blank}`
  })
}

const countOf = (count, one) => `${count} ${one}${count === 1 ? '' : 's'}`

export const journeysIn = (trip) => trip.days.flatMap((day) => day.journeys)

// "2 days · 3 journeys"
export const tripSize = (trip) => `${countOf(trip.days.length, 'day')} · ${countOf(journeysIn(trip).length, 'journey')}`

// --- Saving one ---

// `trips` with this one saved: in its place if it's there already, or at the
// front if it's new.
export function withTripSaved(trips, trip) {
  const title = trip.title.trim()
  const saved = {
    ...trip,
    title,
    untitled: title ? null : untitledName(trips, trip),
    days: trip.days.map((day) => ({ ...day, title: day.title.trim() })),
  }
  const isKept = trips.some((each) => each.id === trip.id)
  return isKept ? trips.map((each) => (each.id === trip.id ? saved : each)) : [saved, ...trips]
}

// --- Changing one ---

export const withDay = (trip, day = newDay()) => ({ ...trip, days: [...trip.days, day] })

export const withoutDay = (trip, dayId) => ({ ...trip, days: trip.days.filter((day) => day.id !== dayId) })

const changeDay = (trip, dayId, change) => ({
  ...trip,
  days: trip.days.map((day) => (day.id === dayId ? { ...day, ...change(day) } : day)),
})

export const withDayTitle = (trip, dayId, title) => changeDay(trip, dayId, () => ({ title }))

// The journeys go on the end of the day, in the order given.
export const withJourneys = (trip, dayId, journeyIds) =>
  changeDay(trip, dayId, (day) => ({
    journeys: [...day.journeys, ...journeyIds.map((journeyId) => ({ id: newId(), journeyId }))],
  }))

export const withoutEntry = (trip, entryId) => ({
  ...trip,
  days: trip.days.map((day) => ({ ...day, journeys: day.journeys.filter((entry) => entry.id !== entryId) })),
})

// --- Moving days and journeys about ---

const putIn = (list, item, index) => [...list.slice(0, index), item, ...list.slice(index)]

// A day, to `index` in the trip.
export function moveDay(trip, dayId, index) {
  const day = trip.days.find((each) => each.id === dayId)
  if (!day || trip.days.indexOf(day) === index) {
    return trip
  }
  return { ...trip, days: putIn(trip.days.filter((each) => each !== day), day, index) }
}

// A journey on a day, to `index` on that day or another.
export function moveEntry(trip, entryId, dayId, index) {
  const from = trip.days.find((day) => day.journeys.some((entry) => entry.id === entryId))
  const entry = from?.journeys.find((each) => each.id === entryId)
  if (!entry || (from.id === dayId && from.journeys.indexOf(entry) === index)) {
    return trip
  }
  return {
    ...trip,
    days: trip.days.map((day) => {
      const rest = day === from ? day.journeys.filter((each) => each !== entry) : day.journeys
      return day.id === dayId ? { ...day, journeys: putIn(rest, entry, index) } : { ...day, journeys: rest }
    }),
  }
}

// One step up (`by` is -1) or down (1), with the arrow keys. A journey at the
// top or bottom of its day goes on to the day before or after.
export function nudgeDay(trip, dayId, by) {
  const index = trip.days.findIndex((day) => day.id === dayId) + by
  return index < 0 || index >= trip.days.length ? trip : moveDay(trip, dayId, index)
}

export function nudgeEntry(trip, entryId, by) {
  const dayIndex = trip.days.findIndex((day) => day.journeys.some((entry) => entry.id === entryId))
  const day = trip.days[dayIndex]
  const index = day.journeys.findIndex((entry) => entry.id === entryId) + by
  if (index >= 0 && index < day.journeys.length) {
    return moveEntry(trip, entryId, day.id, index)
  }
  const next = trip.days[dayIndex + by]
  return next ? moveEntry(trip, entryId, next.id, by < 0 ? next.journeys.length : 0) : trip
}
