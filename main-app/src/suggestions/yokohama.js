// What to do at each stop of the Yokohama journey (aiJourneys/yokohama.js),
// for While You're Here (whileHere.js says how these are written, and how
// they're picked). Looked up in December 2026, at the `sources` on each one.
// Nobody from Unfold has checked them on the spot.

import osanbashiSpot from '../assets/journey/yokohama/photo-spot-osanbashi.jpg'

// The same on all of them.
const HERE = { journeyId: 'yokohama', checked: '2026-12-20', status: 'published' }

const motomachi = { ...HERE, stopId: 'motomachi', stage: 'departure' }
const yokohamaChinatown = { ...HERE, stopId: 'yokohamaChinatown', stage: 'discovery' }
const harborViewPark = { ...HERE, stopId: 'harborViewPark', stage: 'build' }
const hikawaMaru = { ...HERE, stopId: 'hikawaMaru', stage: 'detour' }
const osanbashi = { ...HERE, stopId: 'osanbashi', stage: 'peak' }
const redBrickWarehouse = { ...HERE, stopId: 'redBrickWarehouse', stage: 'afterglow' }

// Where things were looked up.
const MAP = 'https://www.openstreetmap.org'
const MOTOMACHI = 'https://ja.wikipedia.org/wiki/元町_(横浜市)'
const BAKERY = 'https://www.uchikipan.co.jp/'
const CHINATOWN = 'https://ja.wikipedia.org/wiki/横浜中華街'
const KANTEIBYO = 'https://www.yokohama-kanteibyo.com/en/'
const HARBOR_VIEW = 'https://ja.wikipedia.org/wiki/港の見える丘公園'
const BRITISH_HOUSE = 'https://www.hama-midorinokyokai.or.jp/yamate-seiyoukan/british-house/'
const SHIP = 'https://ja.wikipedia.org/wiki/氷川丸'
const SHIP_PAGE = 'https://hikawamaru.nyk.com/en/'
const YAMASHITA = 'https://ja.wikipedia.org/wiki/山下公園'
const OSANBASHI = 'https://ja.wikipedia.org/wiki/横浜港大さん橋国際客船ターミナル'
const TOWERS = 'https://trip.pref.kanagawa.jp/trip/the-yokohama-three-towers-legend-tour/140'
const BRICK = 'https://ja.wikipedia.org/wiki/横浜赤レンガ倉庫'
const TRUNK = 'https://ja.wikipedia.org/wiki/象の鼻パーク'

export default [
  // --- Motomachi ---
  {
    ...motomachi,
    id: 'yokohama-motomachi-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Look in at one of the old family shops, and ask how long it’s been here. Some have been going since the 1880s.',
    sources: [MOTOMACHI],
  },
  {
    ...motomachi,
    id: 'yokohama-motomachi-taste-local',
    category: 'tasteLocal',
    title: 'Bread since 1888',
    body: 'Uchiki Pan was started by a baker who trained for nine years under the Englishman Robert Clarke, and took over when he retired. Its tall loaf, still made with a hop yeast, is called England.',
    sources: [BAKERY, 'https://ja.wikipedia.org/wiki/ウチキパン'],
  },
  {
    ...motomachi,
    id: 'yokohama-motomachi-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'The Frenchman’s spring',
    body: 'In Motomachi Park, just up the hill, is the brick cistern of Alfred Gérard, who sold the spring water here to ships in the port from the 1860s. It’s still full, and koi swim in it now.',
    sources: ['https://tabi-mag.jp/kn0504/', MAP],
  },
  {
    ...motomachi,
    id: 'yokohama-motomachi-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'There are public restrooms about a minute’s walk north, toward Chinatown. The ones at Motomachi Park, up the hill, are accessible, about 4 minutes away.',
    sources: [MAP],
  },

  // --- Yokohama Chinatown ---
  {
    ...yokohamaChinatown,
    id: 'yokohama-yokohama-chinatown-lead',
    lead: true,
    category: 'tasteLocal',
    body: 'Leave the main street by the first lane that smells good.',
    sources: [],
  },
  {
    ...yokohamaChinatown,
    id: 'yokohama-yokohama-chinatown-lead-friends',
    lead: true,
    category: 'tasteLocal',
    groups: ['Friends / Group'],
    body: 'One bun each from different shops, then cut them up and compare.',
    sources: [],
  },
  {
    ...yokohamaChinatown,
    id: 'yokohama-yokohama-chinatown-look-closer',
    category: 'lookCloser',
    title: 'Read the gates',
    body: 'The gates at the four edges of Chinatown belong to the four guardian spirits of the compass. Find Choyomon in the east, Empeimon in the west, Suzakumon in the south and Genbumon in the north.',
    sources: [CHINATOWN],
  },
  {
    ...yokohamaChinatown,
    id: 'yokohama-yokohama-chinatown-cultural-moment',
    category: 'culturalMoment',
    title: 'How to visit the temple',
    body: 'At Kanteibyo, walk in quietly: people are praying to Guan Yu for business and good luck. Incense isn’t lit inside the main hall. You can draw a fortune, too.',
    sources: [KANTEIBYO],
  },
  {
    ...yokohamaChinatown,
    id: 'yokohama-yokohama-chinatown-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'There are accessible public restrooms about 3 minutes’ walk away, to the northeast and the northwest.',
    sources: [MAP],
  },

  // --- Harbor View Park ---
  {
    ...harborViewPark,
    id: 'yokohama-harbor-view-park-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Stay at the railing until you’ve seen one ship come or go.',
    sources: [],
  },
  {
    ...harborViewPark,
    id: 'yokohama-harbor-view-park-lead-couple',
    lead: true,
    category: 'momentTogether',
    groups: ['Couple'],
    body: 'Walk through the rose garden the long way round before you look at the view.',
    sources: [HARBOR_VIEW],
  },
  {
    ...harborViewPark,
    id: 'yokohama-harbor-view-park-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'The flags from the film',
    body: 'Look for a pair of signal flags flying over the hill: U and W, “I wish you a pleasant voyage.” They’ve been here since 2012, for Studio Ghibli’s film From Up on Poppy Hill, which is set in this harbor.',
    sources: [HARBOR_VIEW],
  },
  {
    ...harborViewPark,
    id: 'yokohama-harbor-view-park-look-closer',
    category: 'lookCloser',
    title: 'Inside the consul’s house',
    body: 'British House is open, and it costs nothing to look around. The garden in front has about 800 roses of around 150 kinds, at their best from early May.',
    time: '9:30 AM to 5 PM.',
    cost: 'Free.',
    sources: [BRITISH_HOUSE, HARBOR_VIEW],
  },
  {
    ...harborViewPark,
    id: 'yokohama-harbor-view-park-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms and water',
    body: 'There are free restrooms and a drinking fountain by the lookout, about a minute away.',
    sources: [MAP],
  },

  // --- Yamashita Park & the Hikawa Maru (the detour) ---
  {
    ...hikawaMaru,
    id: 'yokohama-hikawa-maru-lead',
    lead: true,
    category: 'culturalMoment',
    body: 'Be on the waterfront at noon, if you can. The old ship sounds her horn every day.',
    sources: [SHIP],
  },
  {
    ...hikawaMaru,
    id: 'yokohama-hikawa-maru-look-closer',
    category: 'lookCloser',
    title: 'Chaplin’s tempura',
    body: 'When Charlie Chaplin crossed to Seattle on her in 1932, the ship’s cooks made him tempura, because they’d heard he loved it. The first-class dining room is part of the visit.',
    sources: [SHIP],
  },
  {
    ...hikawaMaru,
    id: 'yokohama-hikawa-maru-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'The girl in red shoes',
    body: 'In the park, find the small statue of a girl looking out to sea. She’s from a children’s song, about a girl in red shoes who was taken away on a ship from this harbor.',
    sources: [YAMASHITA, MAP],
  },
  {
    ...hikawaMaru,
    id: 'yokohama-hikawa-maru-good-to-know',
    category: 'goodToKnow',
    title: 'Going aboard, and restrooms',
    body: 'The ship is open 10 AM to 5 PM, with last boarding at 4:30 PM, and closed on Mondays. If a Monday is a holiday, it’s the next day. There are accessible restrooms in the park.',
    sources: [SHIP_PAGE, MAP],
  },

  // --- Osanbashi Pier ---
  {
    ...osanbashi,
    id: 'yokohama-osanbashi-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Find a place to sit on the deck, and let it roll away from you like a hill.',
    sources: [OSANBASHI],
  },
  {
    ...osanbashi,
    id: 'yokohama-osanbashi-lead-romantic-peaceful',
    lead: true,
    category: 'quietMoment',
    moods: ['Romantic', 'Peaceful'],
    body: 'Come a little before sunset, and stay until the lights come on.',
    sources: [OSANBASHI],
  },
  {
    ...osanbashi,
    id: 'yokohama-osanbashi-photo-spot',
    category: 'photoSpot',
    title: 'King, Queen and Jack at once',
    body: 'The three old towers are drawn on the deck here. Stand by the drawing, look up, and find the real ones over the rooftops.',
    photo: {
      src: osanbashiSpot,
      alt: 'The wooden deck of Osanbashi Pier with white drawings of three towers labeled King, Jack and Queen, pointing toward the city skyline',
      author: 'Matthide127',
      license: 'CC0',
      licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
      source: 'https://commons.wikimedia.org/wiki/File:20250103_Osanbashi_Pier_104923.jpg',
    },
    guide: {
      stand: 'On the rooftop deck toward the sea end, right beside the drawing of the three towers.',
      face: 'Southwest, along the pier and back toward the city.',
      frame: 'Put the drawing at the bottom and the skyline at the top, with the deck running between them.',
      camera: 'The wide lens for the drawing and the city together. Then zoom in, and take the towers on their own.',
      light: 'Around sunset, when the city’s lights come on behind the towers.',
      access: 'The deck slopes, and it’s slippery in the rain. Don’t stand on the grass when it’s roped off.',
    },
    place: {
      name: 'The three towers mark',
      point: { lat: 35.452688, lng: 139.648533 },
      from: 'OpenStreetMap, checked against photos taken there',
      checked: '2026-12-20',
      approach: 'Go up onto the roof of the pier and walk out along the middle of the deck. The drawing is in white on the boards, past the halfway point.',
    },
    sources: [
      'https://commons.wikimedia.org/wiki/File:20250103_Osanbashi_Pier_104923.jpg',
      'https://ja.wikipedia.org/wiki/横浜三塔',
      'https://www.openstreetmap.org',
    ],
  },
  {
    ...osanbashi,
    id: 'yokohama-osanbashi-cultural-moment',
    category: 'culturalMoment',
    title: 'A wish on three towers',
    body: 'Three old towers around the port are called the King, the Queen and the Jack. The legend says that if you see all three at once from the three right places, your wish comes true. One of the places is on this pier.',
    sources: [TOWERS, MAP],
  },
  {
    ...osanbashi,
    id: 'yokohama-osanbashi-look-closer',
    category: 'lookCloser',
    title: 'No stairs',
    body: 'There isn’t a staircase between the floors, or a pillar holding up the hall. It’s all ramps and folds, and the deck is nicknamed the Whale’s Back.',
    sources: [OSANBASHI],
  },
  {
    ...osanbashi,
    id: 'yokohama-osanbashi-good-to-know',
    category: 'goodToKnow',
    title: 'Always open',
    body: 'The rooftop is open all day and night. There are restrooms in the terminal, about a minute from the middle of the deck.',
    cost: 'Free.',
    access: 'Ramps and lifts, so no stairs.',
    sources: [OSANBASHI, MAP],
  },

  // --- Red Brick Warehouse ---
  {
    ...redBrickWarehouse,
    id: 'yokohama-red-brick-warehouse-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Put a hand on the bricks. They stood through the great earthquake of 1923, when so much around them didn’t.',
    sources: [BRICK],
  },
  {
    ...redBrickWarehouse,
    id: 'yokohama-red-brick-warehouse-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'The first lift',
    body: 'Beside Warehouse No. 1, look for the old machinery on show. It’s from Japan’s first freight elevator, which carried goods between these floors.',
    sources: [BRICK],
  },
  {
    ...redBrickWarehouse,
    id: 'yokohama-red-brick-warehouse-explore-more',
    category: 'exploreMore',
    title: 'An elephant’s trunk',
    body: 'A few minutes along the water, Zō-no-hana Park is where the port began in 1859. The old breakwater curves like an elephant’s trunk, which is how it got its name.',
    sources: [TRUNK],
  },
  {
    ...redBrickWarehouse,
    id: 'yokohama-red-brick-warehouse-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'Besides the ones in the warehouses, there are accessible public restrooms about 2 minutes’ walk north.',
    sources: [MAP],
  },
]
