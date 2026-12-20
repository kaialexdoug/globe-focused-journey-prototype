// What to do at each stop of the La Jolla journey (aiJourneys/laJolla.js), for
// While You're Here (whileHere.js says how these are written, and how they're
// picked). Looked up in December 2026, at the `sources` on each one. Nobody
// from Unfold has checked them on the spot.

import laJollaCoveSpot from '../assets/journey/la-jolla/photo-spot-la-jolla-cove.jpg'

// The same on all of them.
const HERE = { journeyId: 'laJolla', checked: '2026-12-20', status: 'published' }

const childrensPool = { ...HERE, stopId: 'childrensPool', stage: 'departure' }
const harborSeals = { ...HERE, stopId: 'harborSeals', stage: 'discovery' }
const laJollaCove = { ...HERE, stopId: 'laJollaCove', stage: 'build' }
const sunnyJimCave = { ...HERE, stopId: 'sunnyJimCave', stage: 'peak' }
const coveSunset = { ...HERE, stopId: 'coveSunset', stage: 'afterglow' }

// Where things were looked up.
const MAP = 'https://www.openstreetmap.org'
const POOL = 'https://www.sandiego.gov/lifeguards/beaches/pool'
const COVE = 'https://www.sandiego.gov/lifeguards/beaches/cove'
const CAVE = 'https://www.cavestore.com/'

export default [
  // --- The Children’s Pool ---
  {
    ...childrensPool,
    id: 'lajolla-childrens-pool-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Before you look for anything, close your eyes. What can you hear, besides the sea?',
    sources: [],
  },
  {
    ...childrensPool,
    id: 'lajolla-childrens-pool-cultural-moment',
    category: 'culturalMoment',
    title: 'She gave it away',
    body: 'Ellen Browning Scripps made a fortune in newspapers, and gave much of it to places like this one. She was in her nineties when the wall was built. The park where you’ll end the day is named after her.',
    sources: ['https://en.wikipedia.org/wiki/Ellen_Browning_Scripps'],
  },
  {
    ...childrensPool,
    id: 'lajolla-childrens-pool-good-to-know',
    category: 'goodToKnow',
    title: 'The wall, and restrooms',
    body: 'If the sea’s rough, stay off the wall, because waves can come over it. There are restrooms less than a minute south.',
    sources: [POOL, MAP],
  },

  // --- The Harbor Seals ---
  {
    ...harborSeals,
    id: 'lajolla-harbor-seals-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Pick one that’s asleep, and breathe in time with it for a minute.',
    sources: [],
  },
  {
    ...harborSeals,
    id: 'lajolla-harbor-seals-look-closer',
    category: 'lookCloser',
    title: 'Born ready',
    body: 'If there are pups, watch one in the water. They can swim and dive within hours of being born.',
    sources: ['https://en.wikipedia.org/wiki/Harbor_seal'],
  },
  {
    ...harborSeals,
    id: 'lajolla-harbor-seals-good-to-know',
    category: 'goodToKnow',
    title: 'All year round',
    body: 'Even when the sand’s closed, you can see them very well from the sidewalk above.',
    cost: 'Free.',
    sources: [POOL],
  },

  // --- La Jolla Cove ---
  {
    ...laJollaCove,
    id: 'lajolla-la-jolla-cove-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Close your eyes first. You’ll smell them, then hear them, and then you can look.',
    sources: [],
  },
  {
    ...laJollaCove,
    id: 'lajolla-la-jolla-cove-photo-spot',
    category: 'photoSpot',
    title: 'The cove from above',
    body: 'The little beach, the cliff that sticks out like a ship, and a row of sea lions and birds along the top of it.',
    photo: {
      src: laJollaCoveSpot,
      alt: 'La Jolla Cove from the sidewalk above, with a small sandy beach, a pale cliff covered in birds and sea lions, and the ocean beyond',
      author: 'Sergei Gussev',
      license: 'CC BY 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
      source: 'https://commons.wikimedia.org/wiki/File:San_Diego_(26797671404).jpg',
    },
    guide: {
      stand: 'On the sidewalk above the beach, at the railing.',
      face: 'Northeast, along the cliff.',
      frame: 'Put the cliff on the right and the sea on the left, with the sand along the bottom.',
      camera: 'The normal lens (1×). Then zoom in on whoever’s arguing.',
      light: 'Afternoon, when the sun’s on the cliff.',
      access: 'Paved and flat. Stay behind the railing: the cliff edge crumbles.',
    },
    place: {
      name: 'Above the cove',
      point: { lat: 32.850088, lng: -117.272531 },
      from: 'The photographer’s own position, checked against OpenStreetMap',
      checked: '2026-12-20',
      approach: 'Walk along Coast Boulevard toward the caves. Stop where you can look straight down on the beach.',
    },
    sources: [
      'https://commons.wikimedia.org/wiki/File:San_Diego_(26797671404).jpg',
      'https://www.openstreetmap.org',
    ],
  },
  {
    ...laJollaCove,
    id: 'lajolla-la-jolla-cove-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'The orange fish',
    body: 'Look down into the clear water for a flash of bright orange. It’s a garibaldi, the state fish of California, and nobody’s allowed to catch one here.',
    sources: [
      'https://en.wikipedia.org/wiki/La_Jolla_Cove',
      'https://en.wikipedia.org/wiki/Garibaldi_(fish)',
    ],
  },
  {
    ...laJollaCove,
    id: 'lajolla-la-jolla-cove-explore-more',
    category: 'exploreMore',
    title: 'Get in with them',
    body: 'If you’re a good swimmer and the sea’s calm, the cove’s a lovely place to snorkel. On a good day, you can see for 30 feet. Ask the lifeguard first, and keep well away from the sea lions.',
    sources: [COVE],
  },
  {
    ...laJollaCove,
    id: 'lajolla-la-jolla-cove-good-to-know',
    category: 'goodToKnow',
    title: 'Keep back, and restrooms',
    body: 'Sea lions can bite, and they’re faster than they look. Never get between one and the water. There are restrooms about a minute southwest.',
    sources: [COVE, MAP],
  },

  // --- Sunny Jim Cave ---
  {
    ...sunnyJimCave,
    id: 'lajolla-sunny-jim-cave-lead',
    lead: true,
    category: 'familyMission',
    body: 'Count the steps on the way down. If you get a different number on the way up, you have to start again.',
    sources: [CAVE],
  },
  {
    ...sunnyJimCave,
    id: 'lajolla-sunny-jim-cave-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'Good for smuggling',
    body: 'The shop calls it a bootlegger’s tunnel, from the days when it was against the law to sell whiskey. Stand at the bottom, look at the sea outside, and work out how you’d have done it.',
    sources: [CAVE],
  },
  {
    ...sunnyJimCave,
    id: 'lajolla-sunny-jim-cave-good-to-know',
    category: 'goodToKnow',
    title: 'Tickets and steps',
    body: 'It’s 145 steps down, and the same 145 back up, so wear closed shoes with grip.',
    time: 'Tours 9 AM to 4:30 PM.',
    cost: 'Adults $13, ages 3 to 17 $7.',
    sources: [CAVE],
  },

  // --- Sunset at the Cove ---
  {
    ...coveSunset,
    id: 'lajolla-cove-sunset-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Wait until the very last edge of the sun, and don’t say anything until it’s gone.',
    sources: [],
  },
  {
    ...coveSunset,
    id: 'lajolla-cove-sunset-look-closer',
    category: 'lookCloser',
    title: 'The green flash',
    body: 'On a clear evening, the last bit of the sun sometimes turns green. It only lasts a second or two. Don’t look straight at the sun until it’s almost gone.',
    sources: ['https://en.wikipedia.org/wiki/Green_flash'],
  },
  {
    ...coveSunset,
    id: 'lajolla-cove-sunset-good-to-know',
    category: 'goodToKnow',
    title: 'Blanket and restrooms',
    body: 'It gets cold quickly once the sun’s down, so bring a jacket and something to sit on. There are restrooms less than a minute south.',
    cost: 'Free.',
    sources: [MAP],
  },
]
