// Home's preferences: what you pick in the panel that drops down from the top
// of the feed (FeedPreferences.jsx), and so which journeys the feed shows and
// in what order (feedOrder.js). They took over from Find My Journey on
// 18 Dec 2026. Kept on your profile, or on this device without one (App.jsx),
// so they're as you left them when the app's next opened.

import { dayKey } from './days.js'

// Nearby is the journeys close to a place, and Discover the ones further away.
export const FEED_MODES = [
  { value: 'nearby', label: 'Nearby' },
  { value: 'discover', label: 'Discover' },
]

// How far Nearby looks: miles, or kilometers in metric, the same numbers in
// both (the developer's list).
export const WITHIN_CHOICES = [5, 10, 25, 50, 100, 250, 500]

// `time` and `pace` are names journeyMatch.js knows; null is any.
export const TIME_CHOICES = ['Under 1 hr', '1–2 hrs', '2–3 hrs', '3+ hrs']
export const PACE_CHOICES = ['Easy', 'Moderate', 'Active']

// Where Nearby looks from. `kind` is how it was picked: 'current' (where you
// are), 'address' (typed in) or 'map' (a pin). `point` is the spot, or null
// until it's known; `area` a short name for it ("Eden Prairie"), and `detail`
// the whole address.
export const CURRENT_PLACE = { kind: 'current', point: null, area: null, detail: null }

// The part of them Refine sets, and what it goes back to. `when` is null for
// any time, 'today', 'weekend', or 'date' with the day in `date`
// ("2026-12-24"). `events` is whether it's only journeys made around an event
// (events.js).
export const NO_REFINEMENTS = { when: null, date: null, events: false, time: null, pace: null, preferences: [] }

// Nothing picked at all: no mood, nobody in mind, and nothing under Refine.
export const NO_PICKS = { mood: null, who: null, ...NO_REFINEMENTS }

// What they start as, and go back to with Reset. The feed starts on Discover,
// which without a place is every journey in the usual order, so it opens the
// way it always has until you choose something.
export const NEW_FEED_PREFS = {
  mode: 'discover',
  place: CURRENT_PLACE,
  within: 50,
  ...NO_PICKS,
}

// The preferences as kept, with anything missing (or from an older version)
// as it starts. A day that's gone by is any time again.
export function tidyFeedPrefs(kept) {
  const prefs = { ...NEW_FEED_PREFS, ...kept }
  if (prefs.when === 'date' && !(prefs.date >= dayKey(new Date()))) {
    return { ...prefs, when: null, date: null }
  }
  return prefs
}

export function isRefined(prefs) {
  return Boolean(prefs.when || prefs.events || prefs.time || prefs.pace || prefs.preferences.length > 0)
}

// Whether there's a mood, who's going, or anything under Refine.
export function hasPicks(prefs) {
  return Boolean(prefs.mood || prefs.who || isRefined(prefs))
}

// Whether anything's been picked that changes the feed, for the dot on the
// preferences symbol while the panel's closed.
export function hasFeedPrefs(prefs) {
  return prefs.mode === 'nearby' || hasPicks(prefs)
}
