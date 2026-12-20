// What to do at each stop of the winter journey at Como
// (aiJourneys/comoWinter.js), for While You're Here (whileHere.js says how
// these are written, and how they're picked). Looked up in December 2026, at
// the `sources` on each one. Nobody from Unfold has checked them on the spot.

import sunkenGardenSpot from '../assets/journey/como-winter/sunken-garden.jpg'

// The same on all of them.
const HERE = { journeyId: 'comoWinter', checked: '2026-12-20', status: 'published' }

const polarBears = { ...HERE, stopId: 'polarBears', stage: 'departure' }
const tropicalEncounters = { ...HERE, stopId: 'tropicalEncounters', stage: 'discovery' }
const palmDome = { ...HERE, stopId: 'palmDome', stage: 'build' }
const sunkenGarden = { ...HERE, stopId: 'sunkenGarden', stage: 'peak' }
const bonsaiPavilion = { ...HERE, stopId: 'bonsaiPavilion', stage: 'afterglow' }

// Where things were looked up.
const VISIT = 'https://comozooconservatory.org/visitors/visitor-map-hours/'
const HISTORY = 'https://comozooconservatory.org/visitors/history/'
const BEARS = 'https://comozooconservatory.org/remembering-nan/'
const RAINFOREST = 'https://comozooconservatory.org/como/tropical-encounters/'
const PALMS = 'https://comozooconservatory.org/como/palm-dome/'
const SUNKEN = 'https://comozooconservatory.org/como/sunken-garden-2/'
const GARDENS = 'https://comozooconservatory.org/category/como-gardens/'
const PHOTO_RULES = 'https://comozooconservatory.org/marjorie-mcneely-conservatory-photography-policy/'
const COMO = 'https://en.wikipedia.org/wiki/Como_Park_Zoo_and_Conservatory'

export default [
  // --- Polar Bear Odyssey ---
  {
    ...polarBears,
    id: 'como-winter-bears-lead',
    lead: true,
    category: 'familyMission',
    body: 'Walk like a polar bear, slowly and with your toes turned in, all the way along the path.',
    sources: [],
  },
  {
    ...polarBears,
    id: 'como-winter-bears-look-closer',
    category: 'lookCloser',
    title: 'Who’s who',
    body: 'Three bears live here: Neil, Kulu and Astra. Neil’s the old-timer, and was already here when this home was built. Ask a keeper which one you’re looking at.',
    sources: [BEARS, HISTORY],
  },
  {
    ...polarBears,
    id: 'como-winter-bears-quiet-moment',
    category: 'quietMoment',
    title: 'Remembering Nan',
    body: 'Nan, the oldest bear here, died on December 1, 2026, at nearly 32. She’d been found as an orphaned cub under a house in Alaska. If your children knew her, this is a good place to say so.',
    sources: [BEARS],
  },
  {
    ...polarBears,
    id: 'como-winter-bears-good-to-know',
    category: 'goodToKnow',
    title: 'If there’s no bear',
    body: 'They go in and out as they like. Try again on your way past, or ask at the Visitor Center about the next polar bear talk.',
    time: 'In December 2026, talks were at 10:30 AM.',
    sources: [VISIT],
  },

  // --- Tropical Encounters ---
  {
    ...tropicalEncounters,
    id: 'como-winter-rainforest-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Stand still and shut your eyes. Count how many different sounds you can hear.',
    sources: [],
  },
  {
    ...tropicalEncounters,
    id: 'como-winter-rainforest-mission',
    category: 'familyMission',
    title: 'Four to find',
    body: 'A stingray, a turtle, a frog, and something with feathers that isn’t in a cage. The anaconda is worth extra.',
    sources: [RAINFOREST],
  },
  {
    ...tropicalEncounters,
    id: 'como-winter-rainforest-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'Zookeepers and gardeners',
    body: 'This was the first thing at Como that the zookeepers and the gardeners made together. Ask each child which job they’d rather have.',
    sources: [HISTORY],
  },
  {
    ...tropicalEncounters,
    id: 'como-winter-rainforest-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms and coats',
    body: 'There are restrooms in the Visitor Center. It’s warm and damp from here on, so this is the place to take layers off.',
    sources: [VISIT],
  },

  // --- The Palm Dome ---
  {
    ...palmDome,
    id: 'como-winter-palms-lead',
    lead: true,
    category: 'momentTogether',
    body: 'Stand in the middle together, and look straight up until somebody gets dizzy.',
    sources: [PALMS],
  },
  {
    ...palmDome,
    id: 'como-winter-palms-look-closer',
    category: 'lookCloser',
    title: 'The dancer in the fountain',
    body: 'She’s called Crest of the Wave. Harriet Frishmuth made her in 1925, on her toes at the top of the water. Can you stand like that for ten seconds?',
    sources: [COMO],
  },
  {
    ...palmDome,
    id: 'como-winter-palms-explore',
    category: 'exploreMore',
    title: 'The orchid nook',
    body: 'There’s a small corner of the dome where the orchids go while they’re in flower. They get swapped as they open and fade.',
    sources: [PALMS],
  },

  // --- The Sunken Garden ---
  {
    ...sunkenGarden,
    id: 'como-winter-sunken-garden-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Find a bench, sit in a row, and don’t say anything for one whole minute.',
    sources: [],
  },
  {
    ...sunkenGarden,
    id: 'como-winter-sunken-garden-photo-spot',
    category: 'photoSpot',
    title: 'All the way down the pool',
    body: 'The whole garden at once, with the flowers in two long rows and the glass roof curving over the top.',
    photo: {
      src: sunkenGardenSpot,
      alt: 'The length of the Sunken Garden, with poinsettias on both sides of the pool and a white door at the far end',
      author: 'Sharon Mollerus',
      license: 'CC BY 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
      source: 'https://www.flickr.com/photos/clairity/53414906871/',
    },
    guide: {
      stand: 'At the end of the pool, in the middle, so it runs straight away from you.',
      face: 'Down the length of the garden, toward the far door.',
      frame: 'Put the pool in the center, and leave plenty of roof at the top. People walking through make it look bigger.',
      camera: 'The wide lens, held level.',
      light: 'Daylight, so any time before about 3 PM in December. A gray day is fine: there’s less glare from the glass.',
      access: 'Take it from the path, and let others past. Snapshots are welcome, but the conservatory doesn’t allow posed photo sessions, group portraits or tripods while it’s open.',
    },
    // No pin: it’s indoors, and maps don’t show which end is which.
    sources: ['https://www.flickr.com/photos/clairity/53414906871/', PHOTO_RULES],
  },
  {
    ...sunkenGarden,
    id: 'como-winter-sunken-garden-mission',
    category: 'familyMission',
    title: 'Northern lights, indoors',
    body: 'The 2026 holiday show is planted in the colors of the northern lights. How many of them can you name? After January 9, count the colors in the winter show instead.',
    sources: [SUNKEN],
  },
  {
    ...sunkenGarden,
    id: 'como-winter-sunken-garden-good-to-know',
    category: 'goodToKnow',
    title: 'Closed between shows',
    body: 'The garden shuts for a few days while the flowers are changed over. The next time is January 4 to 8, 2027.',
    sources: [SUNKEN],
  },

  // --- The Bonsai Pavilion ---
  {
    ...bonsaiPavilion,
    id: 'como-winter-bonsai-lead',
    lead: true,
    category: 'momentTogether',
    body: 'Each choose a tree for somebody else in the family, and tell them why it’s theirs.',
    sources: [],
  },
  {
    ...bonsaiPavilion,
    id: 'como-winter-bonsai-cultural-moment',
    category: 'culturalMoment',
    title: 'How to say it',
    body: 'It’s “bone-sigh”. The art began in China, and Japan made it its own. Look without touching: somebody has been looking after each one for years.',
    sources: [GARDENS],
  },
  {
    ...bonsaiPavilion,
    id: 'como-winter-bonsai-explore',
    category: 'exploreMore',
    title: 'Come back in summer',
    body: 'In the warm months you can walk in the Japanese Garden that’s outside these windows. Remember what it looks like now, and compare.',
    sources: [GARDENS, COMO],
  },
]
