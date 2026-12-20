// What to do at each stop of the Grand Marais journey
// (aiJourneys/grandMarais.js), for While You're Here (whileHere.js says how
// these are written, and how they're picked). Looked up in December 2026, at
// the `sources` on each one. Nobody from Unfold has checked them on the spot.

// The same on all of them.
const HERE = { journeyId: 'grandMarais', checked: '2026-12-20', status: 'published' }

const grandMaraisHarbor = { ...HERE, stopId: 'grandMaraisHarbor', stage: 'departure' }
const worldsBestDonuts = { ...HERE, stopId: 'worldsBestDonuts', stage: 'discovery' }
const northHouse = { ...HERE, stopId: 'northHouse', stage: 'build' }
const cascadeRiver = { ...HERE, stopId: 'cascadeRiver', stage: 'detour' }
const artistsPoint = { ...HERE, stopId: 'artistsPoint', stage: 'peak' }
const grandMaraisLighthouse = { ...HERE, stopId: 'grandMaraisLighthouse', stage: 'afterglow' }

// Where things were looked up.
const MAP = 'https://www.openstreetmap.org'
const TOWN = 'https://en.wikipedia.org/wiki/Grand_Marais,_Minnesota'
const HISTORY = 'https://www.cookcountyhistory.org/'
const LIGHT = 'https://en.wikipedia.org/wiki/Grand_Marais_Light'
const DONUTS = 'https://worldsbestdonutsmn.com/'
const SCHOOL = 'https://northhouse.org/'

export default [
  // --- Grand Marais Harbor ---
  {
    ...grandMaraisHarbor,
    id: 'marais-grand-marais-harbor-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Put your phone away for one lap of the harbor.',
    sources: [],
  },
  {
    ...grandMaraisHarbor,
    id: 'marais-grand-marais-harbor-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'The blacksmith’s shop',
    body: 'The Bally family’s shop is still there, a short walk up the street, and the county’s historical society looks after it now. If it’s open, go in and look at the tools.',
    cost: 'Free.',
    sources: [HISTORY, MAP],
  },
  {
    ...grandMaraisHarbor,
    id: 'marais-grand-marais-harbor-cultural-moment',
    category: 'culturalMoment',
    title: 'A town of artists',
    body: 'Grand Marais has its own Art Colony, where artists teach and work, and galleries full of things made around here. Look in the windows as you walk.',
    sources: [TOWN, 'https://www.grandmaraisartcolony.org/'],
  },
  {
    ...grandMaraisHarbor,
    id: 'marais-grand-marais-harbor-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'There are accessible ones about a minute’s walk southeast, by the harbor.',
    sources: [MAP],
  },

  // --- World’s Best Donuts ---
  {
    ...worldsBestDonuts,
    id: 'marais-worlds-best-donuts-lead',
    lead: true,
    category: 'tasteLocal',
    body: 'Get the skizzle. It’s flat, hot, covered in sugar and bigger than you think, so get one to share.',
    sources: [DONUTS],
  },
  {
    ...worldsBestDonuts,
    id: 'marais-worlds-best-donuts-explore-more',
    category: 'exploreMore',
    title: 'The keeper’s house, next door',
    body: 'The lighthouse keeper’s old home is the county’s history museum. It’s small, and it’s the quickest way to understand this town.',
    cost: 'Free.',
    sources: [HISTORY, LIGHT],
  },
  {
    ...worldsBestDonuts,
    id: 'marais-worlds-best-donuts-good-to-know',
    category: 'goodToKnow',
    title: 'It closes for the winter',
    body: 'The shop shuts in the middle of October, and opens again in spring. Some weeks, it’s also closed on Tuesdays and Wednesdays.',
    sources: [DONUTS],
  },

  // --- North House Folk School ---
  {
    ...northHouse,
    id: 'marais-north-house-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Look at the hands before you look at what they’re making.',
    sources: [SCHOOL],
  },
  {
    ...northHouse,
    id: 'marais-north-house-explore-more',
    category: 'exploreMore',
    title: 'Out on the lake',
    body: 'In summer, you can go out on the lake on the school’s own sailing boat. Check the calendar, and bring a warm layer.',
    sources: [SCHOOL],
  },
  {
    ...northHouse,
    id: 'marais-north-house-memory-keeping',
    category: 'memoryKeeping',
    title: 'Make one thing',
    body: 'Look through the class calendar together, and choose what you’d each learn. There are classes all year, from an afternoon to several days.',
    sources: [SCHOOL],
  },
  {
    ...northHouse,
    id: 'marais-north-house-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'The nearest public ones are about a minute east, along the harbor.',
    sources: [MAP],
  },

  // --- Cascade River State Park (the detour) ---
  {
    ...cascadeRiver,
    id: 'marais-cascade-river-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Stop at each waterfall, not only the biggest. They don’t sound the same.',
    sources: [],
  },
  {
    ...cascadeRiver,
    id: 'marais-cascade-river-explore-more',
    category: 'exploreMore',
    title: 'Up to the overlook',
    body: 'If your legs want more, the trails carry on up the river and join the Superior Hiking Trail. Turn around when you’ve had enough.',
    sources: ['https://en.wikipedia.org/wiki/Cascade_River_State_Park'],
  },
  {
    ...cascadeRiver,
    id: 'marais-cascade-river-good-to-know',
    category: 'goodToKnow',
    title: 'Roots, rocks and restrooms',
    body: 'The path beside the gorge is steep, with roots and wet rock, so wear proper shoes and stay behind the edge. The nearest restrooms are about 3 minutes northeast, in the park.',
    sources: [MAP],
  },

  // --- Artist’s Point ---
  {
    ...artistsPoint,
    id: 'marais-artists-point-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Find a ledge out of the wind, and don’t plan anything for 15 minutes.',
    sources: [],
  },
  {
    ...artistsPoint,
    id: 'marais-artists-point-lead-friends',
    lead: true,
    category: 'familyMission',
    groups: ['Friends / Group'],
    body: 'Everybody draws the same view in two minutes. No rubbing out. Compare.',
    sources: [],
  },
  {
    ...artistsPoint,
    id: 'marais-artists-point-look-closer',
    category: 'lookCloser',
    title: 'Left over from the Ice Age',
    body: 'In the cracks in the lava, look for tiny plants that really belong on the tundra, far to the north. The lake keeps this shore cold enough for them. Walk on the bare rock, so you don’t crush them.',
    sources: ['https://drydenwire.com/news/natural-connections-studying-tough-but-fragile-plants'],
  },
  {
    ...artistsPoint,
    id: 'marais-artists-point-good-to-know',
    category: 'goodToKnow',
    title: 'Wet rock, and restrooms',
    body: 'The ledges are slippery when they’re wet, and waves can reach farther than you’d expect. The nearest restrooms are about 3 minutes west, back toward the town.',
    sources: [MAP],
  },

  // --- Grand Marais Lighthouse ---
  {
    ...grandMaraisLighthouse,
    id: 'marais-grand-marais-lighthouse-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Walk back slowly. The town looks best from out here.',
    sources: [],
  },
  {
    ...grandMaraisLighthouse,
    id: 'marais-grand-marais-lighthouse-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'Look north for the lights',
    body: 'On a clear night away from the town’s streetlights, you might see the northern lights. They’re never promised, and they don’t wait, so give your eyes 15 minutes without a screen.',
    sources: ['https://www.visitcookcounty.com/'],
  },
  {
    ...grandMaraisLighthouse,
    id: 'marais-grand-marais-lighthouse-good-to-know',
    category: 'goodToKnow',
    title: 'Stay off it in waves',
    body: 'The wall has no railing for most of the way, and it gets wet and icy. If water’s coming over it, look from the shore.',
    sources: [],
  },
]
