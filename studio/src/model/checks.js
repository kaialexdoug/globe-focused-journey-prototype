// The checks a journey goes through before it can go in the app. Each is a
// rule with an id that never changes, so it can be talked about and tested
// (studio/tests/checks.test.mjs has every journey in the app pass them).
//
// How much each matters (`level`):
// - 'blocker': it can't go in the app until this is put right, as a screen
//   would be missing something, or someone could be sent the wrong way;
// - 'warning': worth a look, but it's your call;
// - 'note': just so you know.
//
// `from` is the rule it comes from in the Journey Generator, if it's one of
// those (JOURNEY_GENERATOR.md). A rule's `find` gives back what's wrong, each
// with `text` and where to put it right: which part of the journey (`part`,
// as in the storyboard) and which of its blocks (`block`).

import { PARTS, photosOf, stopsOf } from '../../../main-app/src/journeyFormat.js'
import { openOnDay, placeNow } from '../../../main-app/src/openingHours.js'
import { isOver } from '../../../main-app/src/events.js'
import { BEFORE_YOU_GO, CATEGORIES, GUIDE_NOTES_MOST, PART_NAMES } from './choices.js'
import { getAt, isBlank } from './data.js'
import { photoOf } from './photo.js'

// When a rule was last changed, so a journey's checks can say which ones it
// was held to.
export const RULES_VERSION = '2027-01-02'

const thePhoto = ({ name }) => (name === 'Cover' ? 'the cover photo' : `the photo of ${name || 'this step'}`)

const nameOf = ({ stop, part }) =>
  stop.name?.trim() || (part === 'detour' ? 'the new detour' : `the ${PART_NAMES[part]} step`)
const wordsIn = (text) => (text ?? '').split(/\s+/).filter(Boolean).length
export const storyWords = (stop) => (stop.narration ?? []).reduce((total, { text }) => total + wordsIn(text), 0)

// Where a stop is in the storyboard: its part, or for a detour, its id.
export const placeOfStop = ({ stop, part }) => (part === 'detour' ? stop.id : part)

// Where a photo is in the editor.
function placeOfPhoto(data, { kind, path }) {
  if (kind === 'cover') {
    return { part: 'cover', block: 'coverPhoto' }
  }
  if (kind === 'spot') {
    const suggestion = data.suggestions[path[1]]
    const at = stopsOf(data).find(({ stop }) => stop.id === suggestion.stopId)
    return { part: at ? placeOfStop(at) : 'cover', block: 'photoSpots' }
  }
  const stopPath = kind === 'nearby' ? path.slice(0, -2) : path
  const stop = getAt(data, stopPath)
  return {
    part: stopPath.length > 1 ? stop.id : stopPath[0],
    block: kind === 'nearby' ? 'nearby' : 'photo',
  }
}

// About how far apart two spots are, in metres, in a straight line.
export function metersApart(a, b) {
  const radians = Math.PI / 180
  const x = (b.lng - a.lng) * radians * Math.cos(((a.lat + b.lat) / 2) * radians)
  const y = (b.lat - a.lat) * radians
  return Math.hypot(x, y) * 6371000
}

// Each step after the first, with the one before it, detours from the Build.
function legsOf(data) {
  const legs = PARTS.slice(1).map((part, index) => ({
    at: { stop: data[part], part },
    from: data[PARTS[index]],
  }))
  for (const detour of data.build.detours ?? []) {
    legs.push({ at: { stop: detour, part: 'detour' }, from: data.build })
  }
  return legs
}

// One thing that has to be there, on the journey itself.
const needed = (id, title, part, block, isThere, text, from) => ({
  id,
  level: 'blocker',
  title,
  from,
  find: (data) => (isThere(data) ? [] : [{ part, block, text }]),
})

// One thing that has to be there, on every step.
const neededOnStops = (id, title, block, isThere, text, from) => ({
  id,
  level: 'blocker',
  title,
  from,
  find: (data) =>
    stopsOf(data)
      .filter((at) => !isThere(at.stop, at.part))
      .map((at) => ({ part: placeOfStop(at), block, text: text(nameOf(at)) })),
})

const isMinutes = (value) => Number.isFinite(value) && value >= 0

export const RULES = [
  // --- The journey ---
  needed(
    'JOURNEY-NAME',
    'It has a name',
    'cover',
    'names',
    (data) => !isBlank(data.name) && !/^untitled journey/i.test(data.name),
    'Give the journey a name.',
    'COPY-01',
  ),
  needed(
    'JOURNEY-PLACE',
    'It says where it is',
    'cover',
    'names',
    (data) => /^.+ · .+$/.test(data.location ?? '') && !isBlank(data.startArea),
    'Fill in the town, the country, and where it starts.',
    'DATA-01',
  ),
  needed(
    'COVER-PHOTO',
    'It has a cover photo',
    'cover',
    'coverPhoto',
    (data) => Boolean(data.photo),
    'Choose a cover photo.',
    'IMG-02',
  ),
  needed(
    'INTRO',
    'It says what it’s about',
    'cover',
    'intro',
    (data) => !isBlank(data.blurb) && (data.description ?? []).some((each) => !isBlank(each)),
    'Write the line under its name, and a paragraph about it.',
    'COPY-01',
  ),
  needed(
    'AT-A-GLANCE',
    'It says what kind of journey it is',
    'cover',
    'glance',
    (data) => data.experiences?.length > 0 && !isBlank(data.experienceLevel),
    'Pick at least one kind of experience, and what to expect.',
    'EXP-01 to EXP-04',
  ),
  needed(
    'WHY-COOL',
    'Why It’s Cool is written',
    'cover',
    'whyCool',
    ({ whyCool = {} }) => !['discovery', 'significance', 'feeling'].some((key) => isBlank(whyCool[key])),
    'Write The Discovery, The Significance and The Feeling.',
    'COPY-02',
  ),
  needed(
    'BEST-TIME',
    'It says when to go',
    'plan',
    'bestTime',
    ({ bestTime = {} }) => !isBlank(bestTime.season) && !isBlank(bestTime.timeOfDay),
    'Say the best season and time of day.',
    'COPY-02',
  ),
  needed(
    'ENDING',
    'It has an ending',
    'ending',
    'ending',
    ({ wrapUp, story }) =>
      story
        ? !['opening', 'build', 'peak', 'ending'].some((key) => isBlank(story[key]))
        : !['heading', 'message', 'summary'].some((key) => isBlank(wrapUp?.[key])),
    'Write the words that close the day.',
    'ARC-01',
  ),

  // --- Its steps ---
  neededOnStops(
    'STEP-NAME',
    'Every step has a name',
    'place',
    (stop) => !isBlank(stop.name),
    (name) => `Give ${name} its name.`,
    'DATA-02',
  ),
  neededOnStops(
    'STEP-PLACE',
    'Every step is on the map',
    'place',
    // One inside a place with its own marked route is found by its signs.
    (stop) => !isBlank(stop.followSigns) || (Boolean(stop.mapPoint) && !isBlank(stop.mapPlace)),
    (name) => `Put ${name} on the map, with an address for directions.`,
    'DATA-02',
  ),
  neededOnStops(
    'STEP-PHOTO',
    'Every step has a photo',
    'photo',
    (stop) => Boolean(stop.photo),
    (name) => `Choose a photo of ${name}.`,
    'IMG-04',
  ),
  neededOnStops(
    'STEP-STORY',
    'Every step has its story',
    'story',
    (stop) => storyWords(stop) > 0,
    (name) => `Write the story of ${name}.`,
    'COPY-03',
  ),
  neededOnStops(
    'STEP-WORDS',
    'Every step has its short lines',
    'words',
    (stop, part) => !isBlank(stop.memory) && (part !== 'detour' || !isBlank(stop.teaser)),
    (name) => `Fill in the short lines about ${name}.`,
    'DATA-02',
  ),
  neededOnStops(
    'STEP-STAY',
    'Every step has a suggested time',
    'stay',
    (stop) => stop.stayMinutes?.length === 2 && stop.stayMinutes.every((each) => isMinutes(each) && each > 0),
    (name) => `Say how long to spend at ${name}.`,
    'ARC-03',
  ),
  {
    id: 'STEP-TRAVEL',
    level: 'blocker',
    title: 'Every way there is measured',
    from: 'ARC-03',
    find: (data) =>
      legsOf(data)
        .filter(
          ({ at: { stop } }) =>
            !isMinutes(stop.travelMinutes) || (!stop.followSigns && !isMinutes(stop.distanceMeters)),
        )
        .map(({ at, from }) => ({
          part: placeOfStop(at),
          block: 'travel',
          text: `Say how far it is, and how long it takes, from ${from.name || 'the step before'} to ${nameOf(at)}.`,
        })),
  },
  {
    id: 'ROUTE-TOO-SHORT',
    level: 'blocker',
    title: 'No way there is shorter than a straight line',
    from: 'ARC-03',
    find: (data) =>
      legsOf(data)
        .filter(({ at: { stop }, from }) => {
          if (!stop.mapPoint || !from.mapPoint || !isMinutes(stop.distanceMeters) || stop.followSigns) {
            return false
          }
          const straight = metersApart(from.mapPoint, stop.mapPoint)
          // Some leeway, as a big place's spot can be far from its gate.
          return straight > 400 && stop.distanceMeters < straight * 0.6
        })
        .map(({ at, from }) => ({
          part: placeOfStop(at),
          block: 'travel',
          text: `${from.name} to ${nameOf(at)} can’t be ${Math.round(at.stop.distanceMeters)} m: it’s about ${Math.round(metersApart(from.mapPoint, at.stop.mapPoint))} m in a straight line.`,
        })),
  },
  {
    id: 'WALK-PACE',
    level: 'warning',
    title: 'Walking times are about right',
    from: 'ARC-03',
    find: (data) =>
      legsOf(data)
        .filter(({ at: { stop } }) => {
          if (stop.travelMode !== 'walking' || !(stop.distanceMeters > 300) || !(stop.travelMinutes > 0)) {
            return false
          }
          const pace = stop.distanceMeters / stop.travelMinutes
          return pace > 110 || pace < 20
        })
        .map(({ at }) => ({
          part: placeOfStop(at),
          block: 'travel',
          text: `The walk to ${nameOf(at)} looks off: ${Math.round(at.stop.distanceMeters)} m in ${at.stop.travelMinutes} min.`,
        })),
  },
  {
    id: 'STORY-LENGTH',
    level: 'warning',
    title: 'Stories are a good length',
    from: 'COPY-03',
    find: (data) =>
      stopsOf(data)
        .map((at) => ({ at, words: storyWords(at.stop) }))
        .filter(({ words }) => words > 0 && (words < 70 || words > 700))
        .map(({ at, words }) => ({
          part: placeOfStop(at),
          block: 'story',
          text: `The story of ${nameOf(at)} is ${words < 70 ? 'very short' : 'very long'} (${words} words).`,
        })),
  },
  {
    id: 'STORY-THREAD',
    level: 'warning',
    title: 'Each step leads to the next',
    find: (data) =>
      PARTS.filter(
        (part) =>
          data.editable && storyWords(data[part]) > 0 && !data[part].narration.some((block) => block.thread),
      ).map((part) => ({
        part,
        block: 'story',
        text: `Nothing in the story of ${nameOf({ stop: data[part], part })} ties it to the steps around it (the Thread).`,
      })),
  },

  // --- Photos ---
  {
    id: 'PHOTO-RIGHTS',
    level: 'blocker',
    title: 'We may use every photo added here',
    from: 'IMG-01',
    find: (data) =>
      photosOf(data)
        .filter(({ ref, info, kind }) => kind !== 'spot' && ref.startsWith('picture:') && isBlank(info?.license))
        .map((photo) => ({
          ...placeOfPhoto(data, photo),
          text: `Say who took ${thePhoto(photo)}, and that we may use it.`,
        })),
  },
  {
    id: 'PHOTO-BY-AI',
    level: 'warning',
    title: 'Someone’s looked at every photo an AI found',
    from: 'IMG-01',
    find: (data) =>
      photosOf(data)
        .filter(({ kind, path }) => {
          const { info } = photoOf(getAt(data, path), kind === 'spot')
          return info?.byAi && !info.approved
        })
        .map((photo) => ({
          ...placeOfPhoto(data, photo),
          text: `An AI found ${thePhoto(photo)}. Open the page it’s from, see that it’s the right place and that we may use it, then approve it.`,
        })),
  },
  {
    id: 'PHOTO-ALT',
    level: 'warning',
    title: 'Every photo is described',
    find: (data) =>
      photosOf(data)
        .filter(({ alt }) => isBlank(alt))
        .map((photo) => ({
          ...placeOfPhoto(data, photo),
          text: `Describe ${thePhoto(photo)}, for anyone who can’t see it.`,
        })),
  },
  {
    id: 'PHOTO-MOVED',
    level: 'warning',
    title: 'Approved photos are still of the right place',
    from: 'IMG-04',
    find: (data) =>
      stopsOf(data)
        .filter(
          ({ stop }) =>
            stop.photoInfo?.approvedFor && stop.mapPoint && metersApart(stop.photoInfo.approvedFor, stop.mapPoint) > 100,
        )
        .map((at) => ({
          part: placeOfStop(at),
          block: 'photo',
          text: `${nameOf(at)} has moved on the map since its photo was approved. Look at the photo again.`,
        })),
  },
  {
    id: 'PHOTO-TWICE',
    level: 'warning',
    title: 'No two steps have the same photo',
    from: 'IMG-04',
    find: (data) => {
      const seen = new Set()
      return stopsOf(data)
        .filter(({ stop: { photo } }) => {
          const again = photo && seen.has(photo)
          seen.add(photo)
          return again
        })
        .map((at) => ({
          part: placeOfStop(at),
          block: 'photo',
          text: `${nameOf(at)} has the same photo as another step.`,
        }))
    },
  },

  // --- Before you go ---
  {
    id: 'HOURS-READ',
    level: 'blocker',
    title: 'Opening hours can be read',
    from: 'ARC-03',
    find: (data) =>
      Object.entries(data.openingHours ?? {})
        .filter(([, place]) => {
          const line = typeof place === 'string' ? place : place.hours
          return (
            isBlank(line) ||
            (line !== 'unknown' &&
              !line.includes('unknown') &&
              openOnDay(place, placeNow(data.timeZone || 'UTC')) === 'unknown')
          )
        })
        .map(([name]) => ({
          part: 'plan',
          block: 'openingHours',
          text: `The hours for ${name || 'a place with no name'} can’t be read.`,
        })),
  },
  {
    id: 'TIME-ZONE',
    level: 'blocker',
    title: 'Opening hours have a time zone',
    from: 'DATA-01',
    find: (data) =>
      data.openingHours && isBlank(data.timeZone)
        ? [{ part: 'plan', block: 'openingHours', text: 'Say which time zone the journey is in.' }]
        : [],
  },
  {
    id: 'HOURS-MISSING',
    level: 'warning',
    title: 'It has opening hours',
    from: 'ARC-07',
    find: (data) =>
      data.openingHours
        ? []
        : [{ part: 'plan', block: 'openingHours', text: 'Add opening hours, for the chart on Get Ready.' }],
  },
  {
    id: 'BEFORE-YOU-GO',
    level: 'warning',
    title: 'Before You Go is filled in',
    from: 'ARC-07',
    find: ({ beforeYouGo = {} }) =>
      BEFORE_YOU_GO.filter(({ key }) => key !== 'rules' && !(beforeYouGo[key]?.length > 0)).map(({ title }) => ({
        part: 'plan',
        block: 'beforeYouGo',
        text: `${title} is empty.`,
      })),
  },
  {
    id: 'EVENT-OVER',
    level: 'blocker',
    title: 'Its event isn’t over',
    from: 'EVT-04',
    find: (data) => {
      if (!data.event) {
        return []
      }
      const at = { part: 'plan', block: 'event' }
      if (!/^\d{4}-\d{2}-\d{2}$/.test(data.event.ends ?? '') || isBlank(data.event.name)) {
        return [{ ...at, text: 'Give the event its name and its last day.' }]
      }
      if (!data.openingHours?.[data.event.name]) {
        return [{ ...at, text: `Add a line called “${data.event.name}” to the opening hours, with the event’s dates.` }]
      }
      return isOver({ event: data.event, timeZone: data.timeZone || 'UTC' })
        ? [{ ...at, text: `${data.event.name} is over, so the app wouldn’t show this journey.` }]
        : []
    },
  },

  // --- While You're Here ---
  {
    id: 'SUGGESTION-WORDS',
    level: 'blocker',
    title: 'Every suggestion is written',
    from: 'SUG-03',
    find: (data) =>
      suggestionsAt(data)
        .filter(({ each }) => isBlank(each.body) || (!each.lead && isBlank(each.title)))
        .map(({ each, at }) => ({
          part: placeOfStop(at),
          block: each.category === 'photoSpot' && !each.lead ? 'photoSpots' : 'suggestions',
          text: `Finish the ${each.lead ? 'Unfold Suggestion' : CATEGORIES[each.category].label} at ${nameOf(at)}, or remove it.`,
        })),
  },
  {
    id: 'SPOT-COMPLETE',
    level: 'blocker',
    title: 'Photo Op Spots have a photo we may use, and where to stand',
    from: 'PHOTO-01',
    find: (data) =>
      suggestionsAt(data)
        .filter(({ each }) => each.category === 'photoSpot' && !each.lead)
        .filter(
          ({ each: { photo, guide } }) =>
            isBlank(photo?.src) || isBlank(photo?.author) || isBlank(photo?.license) || isBlank(guide?.stand),
        )
        .map(({ each, at }) => ({
          part: placeOfStop(at),
          block: 'photoSpots',
          text: `${each.title || 'A Photo Op Spot'} at ${nameOf(at)} needs its photo, who took it, its license, and where to stand.`,
        })),
  },
  {
    id: 'LEAD-MISSING',
    level: 'warning',
    title: 'Every step has an Unfold Suggestion',
    from: 'SUG-01',
    find: (data) =>
      data.suggestions
        ? stopsOf(data)
            .filter(({ stop, part }) => part !== 'detour' && !data.suggestions.some((each) => each.stopId === stop.id && each.lead))
            .map((at) => ({
              part: placeOfStop(at),
              block: 'suggestions',
              text: `${nameOf(at)} has no Unfold Suggestion.`,
            }))
        : [],
  },
  {
    id: 'SPOT-COUNT',
    level: 'warning',
    title: 'It has one to three Photo Op Spots',
    from: 'PHOTO-05',
    find: (data) => {
      const count = suggestionsAt(data).filter(({ each }) => each.category === 'photoSpot').length
      if (count > 0 && count <= 3) {
        return []
      }
      return [
        {
          part: 'peak',
          block: 'photoSpots',
          text: count === 0 ? 'There’s no Photo Op Spot yet.' : `There are ${count} Photo Op Spots. One to three is best.`,
        },
      ]
    },
  },
  {
    id: 'SPOT-NO-PIN',
    level: 'note',
    title: 'Photo Op Spots have an exact place to stand',
    from: 'PHOTO-04',
    find: (data) =>
      suggestionsAt(data)
        .filter(({ each }) => each.category === 'photoSpot' && !each.lead && !each.place)
        .map(({ each, at }) => ({
          part: placeOfStop(at),
          block: 'photoSpots',
          text: `${each.title || 'A Photo Op Spot'} has no exact spot, so the app says so instead of showing a map.`,
        })),
  },

  // --- The whole of it ---
  {
    // They're sent with every question, so long ones make each cost more. The
    // box stops at the most, but one from a file might not have.
    id: 'GUIDE-NOTES-LENGTH',
    level: 'blocker',
    title: 'The notes for Your Guide aren’t too long',
    find: ({ guideNotes }) =>
      (guideNotes ?? '').length > GUIDE_NOTES_MOST
        ? [
            {
              part: 'setup',
              block: 'guideNotes',
              text: `The notes for Your Guide are ${guideNotes.length} characters long. The most is ${GUIDE_NOTES_MOST}.`,
            },
          ]
        : [],
  },
  {
    id: 'EM-DASH',
    level: 'note',
    title: 'It’s in the app’s style',
    find: (data) => {
      const text = JSON.stringify(data)
      return text.includes('—') ? [{ part: 'cover', block: 'intro', text: 'There’s a long dash (—) somewhere. The app doesn’t use them.' }] : []
    },
  },
]

// Every suggestion that's for one of the journey's steps, with the step.
function suggestionsAt(data) {
  const stops = stopsOf(data)
  return (data.suggestions ?? [])
    .map((each) => ({ each, at: stops.find(({ stop }) => stop.id === each.stopId) }))
    .filter(({ at }) => at)
}

const ORDER = { blocker: 0, warning: 1, note: 2 }

// Everything the checks found, what matters most first.
export function check(data) {
  return RULES.flatMap((rule) => {
    try {
      return rule.find(data).map((found) => ({ ...found, rule: rule.id, level: rule.level, from: rule.from }))
    } catch (error) {
      console.error(`Check ${rule.id} couldn’t be done:`, error)
      return [{ rule: rule.id, level: 'warning', part: 'cover', block: 'names', text: `“${rule.title}” couldn’t be checked.` }]
    }
  }).sort((a, b) => ORDER[a.level] - ORDER[b.level])
}

export const hasBlockers = (found) => found.some(({ level }) => level === 'blocker')
