// While You're Here (WhileHere.jsx): what to do at a stop, after its story.
// After Dad's handoff of 18 Dec 2026 ("While you're here", v1.1). There are
// two levels: one short Unfold Suggestion on the stop's arrived screen, then
// View Suggestions, with a few categories that open. A stop only shows the
// categories it has something good for, and none are made up to fill a gap.
//
// The suggestions are lists in suggestions/, a file for each journey, rather
// than on the stops' cards, so they can be checked and changed on their own
// (and kept somewhere else one day). Each one is:
//
//   {
//     id: 'fuji-street-udon',
//     journeyId: 'fujiyoshida', stopId: 'honchoDori',
//     stage: 'discovery',        // the part of the journey its stop is
//     category: 'tasteLocal',    // from CATEGORIES, below
//     lead: true,                // it's an Unfold Suggestion: a `body`, and no `title`
//     title, body,
//     groups: ['Couple'],        // only for them. Left out, it's for everyone
//     moods: ['Peaceful'],       // the same, for a mood
//     time, cost, access,        // a line each, only if we know
//     sources: ['https://…'],    // where it was looked up
//     checked: '2026-12-20',     // when it was last checked
//     status: 'published',       // anything else isn't shown
//   }
//
// A Photo Op Spot also has the `photo` it's after, with who took it and its
// licence, and a `guide` (where to stand, which way to face, how to frame it,
// the camera, the best light, and how easy it is to get to). Its `place` is
// the exact spot to stand, and only goes on once it's been checked: it's where
// the screen's map goes to. Without it, there's no map, and the screen says so.
//
// Every file in suggestions/ is picked up by itself. Fujiyoshida was the
// first, and all the others got theirs on 20 Dec 2026, except the four
// experimental Cumberland journeys. Those still have the tips on their stops'
// cards (`whileHere`: do, memory, food, restroom, from 14 Dec 2026), shown in
// the same look under the same categories (oldTips, below). Nobody has checked
// those one by one, so their screen says so. To give one its own list, add its
// file to suggestions/ and take the tips off its cards.
//
// A journey from Unfold Studio (studioJourneys.js) has its list on it
// (`suggestions`), and that's the one it uses.

import { PARTS } from './journeyOrder.js'

export const LISTS = Object.values(import.meta.glob('./suggestions/*.js', { eager: true, import: 'default' }))

// Each kind of suggestion, in the order the handoff has them. `hint` is the
// line under its name for an old tip, which has no title of its own. Their
// symbols are in WhileHere.jsx.
export const CATEGORIES = {
  // The place
  lookCloser: { label: 'Look Closer' },
  hiddenDiscovery: { label: 'Hidden Discovery' },
  culturalMoment: { label: 'Cultural Moment' },
  quietMoment: { label: 'Quiet Moment' },
  momentTogether: { label: 'A Moment Together' },
  familyMission: { label: 'Family Mini Mission' },
  exploreMore: { label: 'Explore a Little More' },
  // Photos and memories. The first is the shot, the second your own moment.
  photoSpot: { label: 'Photo Op Spot' },
  photoMemory: { label: 'Photo Memory', hint: 'A picture to look back on' },
  memoryKeeping: { label: 'Memory Worth Keeping', hint: 'Something to take away with you' },
  // Food and rest
  tasteLocal: { label: 'Taste Something Local', hint: 'Food and drink nearby' },
  takeABreak: { label: 'Take a Break' },
  // Practical
  goodToKnow: { label: 'Good to Know', hint: 'Restrooms' },
  // Only for something we know is on.
  happening: { label: 'Something Happening Here' },
}

// The most rows a stop shows. The handoff's is two to four.
const MOST_ROWS = 4

// Whether a suggestion is for whoever's going, in the mood they're in. One
// for certain groups needs to know who's going: it's never a guess, so nobody
// on their own is told to turn to their partner.
function suits(suggestion, { who, mood }) {
  return (
    (!suggestion.groups || suggestion.groups.includes(who)) && (!suggestion.moods || suggestion.moods.includes(mood))
  )
}

// How closely it's made for them, to choose between two that suit.
function closeness(suggestion) {
  return (suggestion.groups ? 2 : 0) + (suggestion.moods ? 1 : 0)
}

// The one made most closely for them; the first of them, if it's even.
function closest(suggestions) {
  return suggestions.reduce((best, each) => (best && closeness(best) >= closeness(each) ? best : each), null)
}

// A tip about taking a photo is a Photo Memory, and any other something to
// keep. ("Find an old photo of the river in the museum" isn't quite either.)
const ABOUT_A_PHOTO = /\b(photos?|pictures?|film)\b/i

// The tips on a stop's own card, as suggestions. The thing to do there leads,
// or the memory if there isn't one, and isn't said again in the rows.
function oldTips(stop) {
  const { do: toDo, memory, food, restroom } = stop.whileHere ?? {}
  const tip = (category, body) => ({ id: `${stop.id}-${category}`, category, title: CATEGORIES[category].hint, body })
  const memoryTip = memory && tip(ABOUT_A_PHOTO.test(memory) ? 'photoMemory' : 'memoryKeeping', memory)

  return {
    lead: toDo ? { id: `${stop.id}-lead`, body: toDo } : (memoryTip ?? null),
    rows: [
      toDo && memoryTip,
      food && tip('tasteLocal', food),
      restroom && tip('goodToKnow', restroom),
    ].filter(Boolean),
    checked: null,
  }
}

// What a stop has for whoever's going: the Unfold Suggestion (`lead`, or null
// if it only has practical things), the `rows` behind View Suggestions, and
// when they were `checked` (null if they're old tips). Null if the stop has
// nothing at all. `who` and `mood` are what's picked in Home's preferences, or
// null.
export function suggestionsFor(journey, stop, { who = null, mood = null } = {}) {
  const list = journey.suggestions ?? LISTS.find((each) => each[0].journeyId === journey.id) ?? []
  let found
  if (list.length === 0) {
    found = oldTips(stop)
  } else {
    const stage = PARTS.find((part) => journey[part] === stop) ?? 'detour'
    const here = list.filter(
      (each) =>
        each.stopId === stop.id && each.stage === stage && each.status === 'published' && suits(each, { who, mood }),
    )
    // One of each category, in the order they're listed.
    const others = here.filter((each) => !each.lead)
    const categories = [...new Set(others.map((each) => each.category))]
    found = {
      lead: closest(here.filter((each) => each.lead)),
      rows: categories
        .map((category) => closest(others.filter((each) => each.category === category)))
        .slice(0, MOST_ROWS),
      checked: here.map((each) => each.checked).sort()[0] ?? null,
    }
  }
  return found.lead || found.rows.length > 0 ? found : null
}

// "December 2026", from '2026-12-20'.
export function monthChecked(checked) {
  const [year, month] = checked.split('-').map(Number)
  return new Date(year, month - 1, 1).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
}
