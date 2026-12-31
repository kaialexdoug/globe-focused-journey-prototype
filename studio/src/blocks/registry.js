// Every building block a journey is made of: what it's called, what it's for,
// what draws its fields, and which of the app's screens shows it. This is the
// one list to add to when a journey gets something new.
//
// - `where`: 'journey', or 'step' (detours too, unless `parts` says which).
// - `isThere`, `start` and `gone`: only for a block a journey can do without.
//   Whether it has it, what to begin with when it's added, and what to clear
//   when it's removed. They get the journey or step, and `start` the whole
//   journey as well.
// - `screen`: the screen the live view goes to while it's being worked on.

import * as J from './JourneyBlocks.jsx'
import * as S from './StopBlocks.jsx'

const present = (key) => (item) => item[key] !== undefined

export const BLOCKS = {
  // --- The journey's ---
  names: { name: 'Name and place', about: 'What it’s called, and where it is.', Fields: J.Names, screen: 'home' },
  coverPhoto: { name: 'Cover photo', about: 'The first thing anyone sees.', Fields: J.CoverPhoto, screen: 'home' },
  intro: { name: 'Introduction', about: 'The line under its name, and what it’s about.', Fields: J.Intro, screen: 'overview' },
  glance: { name: 'At a glance', about: 'What kind of journey it is, and how active.', Fields: J.Glance, screen: 'overview' },
  whyCool: { name: 'Why It’s Cool', about: 'The Discovery, The Significance and The Feeling.', Fields: J.WhyCool, screen: 'overview' },

  bestTime: { name: 'Best time to go', about: 'The season and time of day, and why.', Fields: J.BestTime, screen: 'details' },
  beforeYouGo: { name: 'Before You Go', about: 'What to bring, costs, access and tips.', Fields: J.BeforeYouGo, screen: 'details' },
  openingHours: {
    name: 'Opening hours',
    about: 'When each place is open, worked out live on Get Ready.',
    Fields: J.OpeningHours,
    screen: 'ready',
    isThere: present('openingHours'),
    start: () => ({ openingHours: {}, timeZone: '' }),
    gone: { openingHours: undefined, timeZone: undefined },
  },
  transport: {
    name: 'Getting there, in short',
    about: 'Trains, buses and parking, for Get Ready.',
    Fields: J.Transport,
    screen: 'ready',
    isThere: present('transport'),
    start: () => ({ transport: { ways: ['Walk'] } }),
    gone: { transport: undefined },
  },
  event: {
    name: 'Event',
    about: 'It’s built around something that’s only on for a while.',
    Fields: J.Event,
    screen: 'ready',
    isThere: present('event'),
    start: () => ({ event: { name: '', ends: '', tickets: '', note: '' } }),
    gone: { event: undefined },
  },
  venue: {
    name: 'Venue with its own route',
    about: 'A garden or park with a marked route and a map of its own.',
    Fields: J.Venue,
    screen: 'route',
    isThere: present('venue'),
    start: () => ({ venue: { map: '', mapName: '', walkMeters: 0, way: '' } }),
    gone: { venue: undefined },
  },

  ending: { name: 'The end of the day', about: 'The words that close the journey.', Fields: J.Ending, screen: 'memory' },
  matching: { name: 'Who it suits', about: 'For matching it to what people pick in Preferences.', Fields: J.Matching, screen: 'home' },
  settings: { name: 'Settings', about: 'How it behaves, and its labels.', Fields: J.Settings, screen: 'home' },

  guideNotes: {
    name: 'Notes for Your Guide',
    about: 'What the app’s guide should know that isn’t in the journey.',
    Fields: J.GuideNotes,
    screen: 'arrived',
    isThere: present('guideNotes'),
    start: () => ({ guideNotes: '' }),
    gone: { guideNotes: undefined },
  },

  // --- A step's ---
  place: { name: 'Name and place', about: 'What it’s called, and its exact spot.', Fields: S.Place, screen: 'directions' },
  photo: { name: 'Photo', about: 'Across the top of its screens.', Fields: S.StepPhoto, screen: 'arrived' },
  words: { name: 'Short lines', about: 'How it’s summed up elsewhere.', Fields: S.Words, screen: 'memory' },
  travel: { name: 'Getting there', about: 'How far, how long, and how hard.', Fields: S.Travel, screen: 'route' },
  signs: {
    name: 'Follow the signs',
    about: 'Inside a venue with its own marked route: what to follow, instead of a map.',
    Fields: S.Signs,
    screen: 'directions',
    isThere: present('followSigns'),
    start: () => ({ followSigns: '' }),
    gone: { followSigns: undefined },
  },
  stay: { name: 'Time here', about: 'A guide to how long to spend.', Fields: S.Stay, screen: 'arrived' },
  story: { name: 'Story', about: 'What’s read, or read aloud, when you arrive.', Fields: S.Story, screen: 'arrived' },
  suggestions: {
    name: 'While You’re Here',
    about: 'One Unfold Suggestion, and a few more behind it.',
    Fields: S.Suggestions,
    screen: 'suggestions',
  },
  photoSpots: {
    name: 'Photo Op Spot',
    about: 'A shot worth taking, and exactly how to get it.',
    Fields: S.PhotoSpots,
    screen: 'spot',
  },
  nearby: {
    name: 'Nearby',
    about: 'Interesting spots close to this step.',
    Fields: S.Nearby,
    screen: 'arrived',
    isThere: present('nearby'),
    start: () => ({ nearby: [{ name: '', note: '', meters: null }] }),
    gone: { nearby: undefined },
  },
  detours: {
    name: 'Detours',
    about: 'Optional side trips from here.',
    Fields: S.Detours,
    screen: 'detours',
    parts: ['build'],
  },
  oldTips: {
    name: 'Old tips',
    about: 'From before While You’re Here had suggestions.',
    Fields: S.OldTips,
    screen: 'arrived',
    isThere: present('whileHere'),
    gone: { whileHere: undefined },
  },
}

// Which blocks each page of the storyboard has, in order.
const COVER = ['names', 'coverPhoto', 'intro', 'glance', 'whyCool']
const PLAN = ['bestTime', 'openingHours', 'transport', 'beforeYouGo', 'event', 'venue']
const STEP = ['place', 'photo', 'words', 'travel', 'signs', 'stay', 'story', 'suggestions', 'photoSpots', 'nearby', 'detours', 'oldTips']

export const PAGES = {
  cover: { name: 'Cover', blocks: COVER, screen: 'home' },
  plan: { name: 'Before you go', blocks: PLAN, screen: 'details' },
  route: { name: 'Route and timing', blocks: [], screen: 'route' },
  ending: { name: 'Ending', blocks: ['ending'], screen: 'memory' },
  setup: { name: 'Matching and settings', blocks: ['matching', 'guideNotes', 'settings'], screen: 'home' },
}

export const STEP_PAGE = { blocks: STEP, screen: 'arrived' }

// The blocks a page shows, and the ones that could be added to it.
export function blocksFor(keys, item, part) {
  const fitting = keys.filter((key) => !BLOCKS[key].parts || BLOCKS[key].parts.includes(part))
  return {
    shown: fitting.filter((key) => !BLOCKS[key].isThere || BLOCKS[key].isThere(item)),
    addable: fitting.filter((key) => BLOCKS[key].isThere && BLOCKS[key].start && !BLOCKS[key].isThere(item)),
  }
}
