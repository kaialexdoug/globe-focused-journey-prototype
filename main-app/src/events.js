// Journeys made around an event that's only on for a while, like a winter
// light show (22 Dec 2026, for A Forest Filled with Light, after Dad's
// request). One has an `event` on its card:
//
//   event: {
//     name: 'Northern Lights',   // also its line in the journey's `openingHours`
//     ends: '2027-01-03',        // the last day it's on
//     tickets: 'https://…',      // where to get them, for Get Ready
//     note: 'You need a ticket for a set time…',
//   }
//
// Which days and hours it's on, and the days it's closed, are its line in
// `openingHours` (openingHours.js), with the years on the dates, so next
// year's never shows by itself. An event only counts as Events in Home's
// preferences while it's on or still to come: from the day after its last,
// the journey's left out of Home, Search, the Atlas and Add Journey
// (journeysToShow in journeyStops.js). If you've saved it, started it or
// finished it, it's still in My Journeys.

import { hoursToday, placeNow } from './openingHours.js'

// "January 3, 2027", from '2027-01-03'.
function dateText(day) {
  const [year, month, date] = day.split('-').map(Number)
  return new Date(year, month - 1, date).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

// Whether a journey's event has finished for good, by the calendar where it
// is. Never, for a journey without one.
export function isOver({ event, timeZone }, at = new Date()) {
  if (!event) {
    return false
  }
  const { year, month, day } = placeNow(timeZone, at)
  return year * 10000 + (month + 1) * 100 + day > Number(event.ends.replaceAll('-', ''))
}

// How an event stands now, for the top of Get Ready: a title, a line about
// it, and whether tickets are still worth offering.
export function eventNow(journey, at = new Date()) {
  const { event, timeZone, openingHours } = journey
  const { status, today, next } = hoursToday(openingHours[event.name], placeNow(timeZone, at))
  // On its last day, once it's closed, there's nothing next.
  if (isOver(journey, at) || (status === 'closed' && !next)) {
    return { title: `${event.name} is over`, text: `Its last day was ${dateText(event.ends)}.`, tickets: false }
  }
  if (status === 'open' || status === 'soon') {
    return { title: `${event.name} is on now`, text: `Today, ${today}. ${event.note}`, tickets: true }
  }
  // Hours that can't be read, or aren't known: just that it's an event.
  if (status === 'unknown') {
    return { title: event.name, text: event.note, tickets: true }
  }
  if (next.startsWith('Opens at')) {
    return { title: `${event.name} is on today`, text: `${today}. ${event.note}`, tickets: true }
  }
  return { title: `${event.name} is closed now`, text: `${next}. ${event.note}`, tickets: true }
}
