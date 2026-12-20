// What to do at each stop of the Miyajima journey (aiJourneys/miyajima.js),
// for While You're Here (whileHere.js says how these are written, and how
// they're picked). Looked up in December 2026, at the `sources` on each one.
// Nobody from Unfold has checked them on the spot.

import misenSummitSpot from '../assets/journey/miyajima/photo-spot-misen-summit.jpg'

// The same on all of them.
const HERE = { journeyId: 'miyajima', checked: '2026-12-20', status: 'published' }

const itsukushimaShrine = { ...HERE, stopId: 'itsukushimaShrine', stage: 'departure' }
const daishoIn = { ...HERE, stopId: 'daishoIn', stage: 'discovery' }
const kuguriIwa = { ...HERE, stopId: 'kuguriIwa', stage: 'build' }
const misenSummit = { ...HERE, stopId: 'misenSummit', stage: 'peak' }
const otorii = { ...HERE, stopId: 'otorii', stage: 'afterglow' }

// Where things were looked up.
const MAP = 'https://www.openstreetmap.org'
const SHRINE = 'https://japan-guide.com/e/e3450.html'
const SHRINE_JA = 'https://ja.wikipedia.org/wiki/厳島神社'
const DAISHOIN = 'https://www.gltjp.com/en/directory/item/14734/'
const CAVE = 'https://www.mlit.go.jp/tagengo-db/en/R1-00539.html'
const ROPEWAY = 'https://miyajima-ropeway.info/en/'
const PONDS = 'https://tabi-mag.jp/hm0341/'
const TIDES = 'https://watabi.org/en/articles/itsukushima-shrine-guide'

export default [
  // --- Itsukushima Shrine ---
  {
    ...itsukushimaShrine,
    id: 'miyajima-itsukushima-shrine-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Look down through the gaps in the floor as you walk. Is there sea under you, or sand?',
    sources: [SHRINE_JA],
  },
  {
    ...itsukushimaShrine,
    id: 'miyajima-itsukushima-shrine-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'The mirror ponds',
    body: 'At low tide, three round pools appear in the sand beside the corridors. They’re springs, so they stay when the sea goes out. People used to come to see the autumn moon in them.',
    sources: [PONDS],
  },
  {
    ...itsukushimaShrine,
    id: 'miyajima-itsukushima-shrine-cultural-moment',
    category: 'culturalMoment',
    title: 'A stage in the sea',
    body: 'Look for the Noh stage, standing by itself over the water. A typhoon knocked it down in 1991, and it was put back up.',
    sources: [SHRINE_JA],
  },
  {
    ...itsukushimaShrine,
    id: 'miyajima-itsukushima-shrine-good-to-know',
    category: 'goodToKnow',
    title: 'Tickets and restrooms',
    body: 'It opens at 6:30 AM, long before the crowds come. There are accessible restrooms about 2 minutes north and southwest.',
    cost: '300 yen.',
    sources: [SHRINE, MAP],
  },

  // --- Daishō-in ---
  {
    ...daishoIn,
    id: 'miyajima-daisho-in-lead-friends',
    lead: true,
    category: 'familyMission',
    groups: ['Friends / Group'],
    body: 'Each find the stone disciple that looks like you on a Monday morning.',
    sources: [DAISHOIN],
  },
  {
    ...daishoIn,
    id: 'miyajima-daisho-in-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Read the faces on the stone disciples, not just the first row.',
    sources: [DAISHOIN],
  },
  {
    ...daishoIn,
    id: 'miyajima-daisho-in-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'A grave for kitchen knives',
    body: 'Look for the mound where worn-out kitchen knives are laid to rest. Every year on March 8, there’s a ceremony here to thank them for their work.',
    sources: [MAP, 'https://miyajima.or.jp/english/event/calendar01.html'],
  },
  {
    ...daishoIn,
    id: 'miyajima-daisho-in-cultural-moment',
    category: 'culturalMoment',
    title: 'A pilgrimage in a cave',
    body: 'Under one of the halls is a dim cave, lit by lanterns, with a statue for each of the 88 temples of the Shikoku pilgrimage. There’s sand from each temple under the floor, so you can walk the whole pilgrimage in a few minutes.',
    sources: [CAVE],
  },
  {
    ...daishoIn,
    id: 'miyajima-daisho-in-good-to-know',
    category: 'goodToKnow',
    title: 'Last easy stop',
    body: 'Fill your bottles and use the restrooms down here before the climb. There are public ones about 2 minutes north.',
    sources: [MAP],
  },

  // --- The Halls and Kuguri-iwa ---
  {
    ...kuguriIwa,
    id: 'miyajima-kuguri-iwa-lead-adventurous-playful',
    lead: true,
    category: 'exploreMore',
    moods: ['Adventurous', 'Playful'],
    body: 'Go under the rock one at a time, and don’t look back until everyone’s through.',
    sources: [],
  },
  {
    ...kuguriIwa,
    id: 'miyajima-kuguri-iwa-lead',
    lead: true,
    category: 'takeABreak',
    body: 'Sit down on warm granite, and share out everything you carried up.',
    sources: [],
  },
  {
    ...kuguriIwa,
    id: 'miyajima-kuguri-iwa-look-closer',
    category: 'lookCloser',
    title: 'How did these get here?',
    body: 'Nobody stacked these rocks. The whole top of the mountain is granite, and a very long time of wind and rain wore it into boulders, leaning on each other.',
    sources: ['https://wanderlog.com/place/details/6314984/kuguri-boulder'],
  },
  {
    ...kuguriIwa,
    id: 'miyajima-kuguri-iwa-good-to-know',
    category: 'goodToKnow',
    title: 'Water and restrooms',
    body: 'There are restrooms about a minute on either side, toward the halls and toward the summit. They’re basic, so bring tissues. Don’t count on buying food up here.',
    sources: [MAP],
  },

  // --- The Summit of Misen ---
  {
    ...misenSummit,
    id: 'miyajima-misen-summit-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Give everyone one minute of silence on the top deck. You’ve earned a view without talking.',
    sources: [],
  },
  {
    ...misenSummit,
    id: 'miyajima-misen-summit-lead-friends',
    lead: true,
    category: 'photoMemory',
    groups: ['Friends / Group'],
    body: 'One photo with everybody’s boots in a circle, and one with everybody’s faces.',
    sources: [],
  },
  {
    ...misenSummit,
    id: 'miyajima-misen-summit-photo-spot',
    category: 'photoSpot',
    title: 'Where you were this morning',
    body: 'The whole way down: the forest you climbed through, the ferry pier, and the mainland across the water.',
    photo: {
      src: misenSummitSpot,
      alt: 'The view from the top of Mount Misen over green treetops to Miyajima’s ferry pier, a boat crossing the blue strait, and the mainland city beyond',
      author: 'dconvertini',
      license: 'CC BY-SA 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
      source: 'https://commons.wikimedia.org/wiki/File:View_from_Misen_(Hiroshima),_Japan6.jpg',
    },
    guide: {
      stand: 'On the top deck of the observatory, at the rail.',
      face: 'Northwest, down to the ferry pier.',
      frame: 'Put the pier near the bottom, and wait for a ferry to draw a white line across the water.',
      camera: 'Zoom in to about 2×, so the boats aren’t just dots.',
      light: 'Late morning to midday, when the sun’s off the water. This one was taken in May.',
      access: 'It gets windy, so hold on to your phone. The steps up to the deck are steep.',
    },
    place: {
      name: 'Mount Misen observatory',
      point: { lat: 34.279702, lng: 132.319646 },
      from: 'OpenStreetMap, checked against photos taken there',
      checked: '2026-12-20',
      approach: 'The observatory is the wooden building on the summit. Go up its stairs to the top deck, then to the side that looks down on the town.',
    },
    sources: [
      'https://commons.wikimedia.org/wiki/File:View_from_Misen_(Hiroshima),_Japan6.jpg',
      'https://www.openstreetmap.org',
    ],
  },
  {
    ...misenSummit,
    id: 'miyajima-misen-summit-explore-more',
    category: 'exploreMore',
    title: 'Down by ropeway',
    body: 'If your legs have had enough, walk down to Shishi-iwa station and ride from there. Check the time of the last car before you count on it.',
    sources: [ROPEWAY],
  },
  {
    ...misenSummit,
    id: 'miyajima-misen-summit-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'There are some just below the observatory.',
    sources: [MAP],
  },

  // --- The Great Torii ---
  {
    ...otorii,
    id: 'miyajima-otorii-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Put your palm on the old wood, and feel how rough the sea has made it.',
    sources: [SHRINE_JA],
  },
  {
    ...otorii,
    id: 'miyajima-otorii-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'Seven tonnes of pebbles',
    body: 'The box-shaped beam on top is packed with stones, about the size of a fist. They add up to about seven tonnes, and their weight is what keeps the gate standing.',
    sources: [SHRINE_JA],
  },
  {
    ...otorii,
    id: 'miyajima-otorii-memory-keeping',
    category: 'memoryKeeping',
    title: 'Two pictures, one gate',
    body: 'If you can, come back when the tide’s changed. One photo with sand, one with sea, from the same place.',
    sources: [TIDES],
  },
  {
    ...otorii,
    id: 'miyajima-otorii-good-to-know',
    category: 'goodToKnow',
    title: 'Know your tides',
    body: 'Check a tide table for today. You can walk out to the gate at 100 centimeters or lower, and the shrine seems to float at 250 or more. Please don’t push coins into the wood. There are accessible restrooms about a minute from the shore.',
    sources: [TIDES, MAP],
  },
]
