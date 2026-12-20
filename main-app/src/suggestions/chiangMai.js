// What to do at each stop of the Chiang Mai journey (aiJourneys/chiangMai.js),
// for While You're Here (whileHere.js says how these are written, and how
// they're picked). Looked up in December 2026, at the `sources` on each one.
// Nobody from Unfold has checked them on the spot.

import watPhaLatSpot from '../assets/journey/chiang-mai/photo-spot-wat-pha-lat.jpg'

// The same on all of them.
const HERE = { journeyId: 'chiangMai', checked: '2026-12-20', status: 'published' }

const monksTrailhead = { ...HERE, stopId: 'monksTrailhead', stage: 'departure' }
const monksForest = { ...HERE, stopId: 'monksForest', stage: 'discovery' }
const monksClimb = { ...HERE, stopId: 'monksClimb', stage: 'build' }
const watPhaLat = { ...HERE, stopId: 'watPhaLat', stage: 'peak' }
const phaLatTerrace = { ...HERE, stopId: 'phaLatTerrace', stage: 'afterglow' }

// Where things were looked up.
const MAP = 'https://www.openstreetmap.org'
const TEMPLE = 'https://en.wikipedia.org/wiki/Wat_Pha_Lat'
const STORY = 'https://www.lonelyplanet.com/points-of-interest/wat-pha-lat/1629859'
const PARK = 'https://en.wikipedia.org/wiki/Doi_Suthep%E2%80%93Pui_National_Park'

export default [
  // --- The Trailhead ---
  {
    ...monksTrailhead,
    id: 'chiang-monks-trailhead-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Leave one worry here. You can pick it up on the way down, if you still want it.',
    sources: [],
  },
  {
    ...monksTrailhead,
    id: 'chiang-monks-trailhead-good-to-know',
    category: 'goodToKnow',
    title: 'Start early',
    body: 'It’s hot by the middle of the morning, and dark under the trees by late afternoon. There’s no toilet on the path, and nowhere to buy water. There are toilets at the temple.',
    sources: [MAP, STORY],
  },

  // --- The Forest Path ---
  {
    ...monksForest,
    id: 'chiang-monks-forest-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Walk as if you were trying not to wake somebody.',
    sources: [],
  },
  {
    ...monksForest,
    id: 'chiang-monks-forest-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'Who’s watching you',
    body: 'More than 300 kinds of birds live on this mountain, and over 2,000 kinds of plants. You’ll hear far more of them than you’ll see.',
    sources: [PARK],
  },
  {
    ...monksForest,
    id: 'chiang-monks-forest-look-closer',
    category: 'lookCloser',
    title: 'The giant vine',
    body: 'Farther up, look for a huge old vine twisted among the bamboo. People stop to touch it. It’s a good place to catch your breath.',
    sources: [MAP],
  },

  // --- The Climb ---
  {
    ...monksClimb,
    id: 'chiang-monks-climb-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Breathe in for three steps, and out for four. If you lose count, start again. That’s the practice.',
    sources: ['https://en.wikipedia.org/wiki/Walking_meditation'],
  },
  {
    ...monksClimb,
    id: 'chiang-monks-climb-cultural-moment',
    category: 'culturalMoment',
    title: 'Walking for something',
    body: 'Before the road was built in 1935, this was how you got to the top. Some people carried offerings. Decide what you’re walking for, and keep it to yourself.',
    sources: [STORY, 'https://en.wikipedia.org/wiki/Wat_Phra_That_Doi_Suthep'],
  },

  // --- Wat Pha Lat ---
  {
    ...watPhaLat,
    id: 'chiang-wat-pha-lat-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Take off your shoes, and feel how cool the stone is.',
    sources: [],
  },
  {
    ...watPhaLat,
    id: 'chiang-wat-pha-lat-photo-spot',
    category: 'photoSpot',
    title: 'Five doors in the forest',
    body: 'An old white shrine, stained by a hundred rainy seasons, with a Buddha sitting in every arch.',
    photo: {
      src: watPhaLatSpot,
      alt: 'An old white stone shrine at Wat Pha Lat, stained with rust and moss, with five arches holding Buddha figures and steps up to the middle one',
      author: 'Supanut Arunoprayote',
      license: 'CC BY 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
      source: 'https://commons.wikimedia.org/wiki/File:Ho_Phra_Chao,_Wat_Pha_Lat,_Chiang_Mai_20250116.jpg',
    },
    guide: {
      stand: 'On the path in front of the shrine.',
      face: 'Straight at the middle arch.',
      frame: 'Line up the steps in the center, and let the leaves hang in from the sides.',
      camera: 'The normal lens (1×), held sideways. Step back rather than going wide, so that the arches stay straight.',
      light: 'Mid-morning, when the light comes through the trees. This one was taken at about 10:30 AM.',
      access: 'Don’t climb the steps for a photo, and don’t turn your back to a Buddha to pose.',
    },
    place: {
      name: 'Ho Phra Chao',
      point: { lat: 18.799367, lng: 98.933753 },
      from: 'The photographer’s own position, checked against OpenStreetMap',
      checked: '2026-12-20',
      approach: 'From the main hall, follow the path uphill past the pagoda for less than a minute. The shrine’s set back in the trees.',
    },
    sources: [
      'https://commons.wikimedia.org/wiki/File:Ho_Phra_Chao,_Wat_Pha_Lat,_Chiang_Mai_20250116.jpg',
      'https://www.openstreetmap.org',
    ],
  },
  {
    ...watPhaLat,
    id: 'chiang-wat-pha-lat-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'The elephant’s rest',
    body: 'The story goes that a white elephant, carrying something holy, was let go to choose a place for a temple. It climbed the mountain, stopped here for a rest, and went on to the top.',
    sources: [TEMPLE, STORY],
  },
  {
    ...watPhaLat,
    id: 'chiang-wat-pha-lat-look-closer',
    category: 'lookCloser',
    title: 'The faces in the moss',
    body: 'The small statues have been left to the forest. Find one with ferns growing on its shoulders.',
    sources: [],
  },
  {
    ...watPhaLat,
    id: 'chiang-wat-pha-lat-good-to-know',
    category: 'goodToKnow',
    title: 'Manners, and toilets',
    body: 'Monks live and study here, so keep your voice low, and don’t point your feet at a Buddha. Women shouldn’t touch a monk, or hand him anything directly. There are toilets about a minute northeast.',
    cost: 'Free. You can leave a donation.',
    sources: [STORY, MAP],
  },

  // --- The View Over the City ---
  {
    ...phaLatTerrace,
    id: 'chiang-pha-lat-terrace-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Find where you’re staying, somewhere down there. Then let it go again.',
    sources: [],
  },
  {
    ...phaLatTerrace,
    id: 'chiang-pha-lat-terrace-explore-more',
    category: 'exploreMore',
    title: 'All the way up',
    body: 'The path carries on to Wat Phra That Doi Suthep, with its golden tower and 309 steps. It’s steeper than the first part, so be sure you’ve got the light and the legs. You can ride back down.',
    sources: ['https://en.wikipedia.org/wiki/Wat_Phra_That_Doi_Suthep'],
  },
  {
    ...phaLatTerrace,
    id: 'chiang-pha-lat-terrace-memory-keeping',
    category: 'memoryKeeping',
    title: 'Say what you left',
    body: 'Remember the worry from the bottom of the hill? Write down how big it looks from here.',
    sources: [],
  },
]
