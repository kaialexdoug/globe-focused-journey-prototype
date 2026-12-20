// What to do at each stop of the Fort Lauderdale journey
// (aiJourneys/fortLauderdaleRiver.js), for While You're Here (whileHere.js
// says how these are written, and how they're picked). Looked up in December
// 2026, at the `sources` on each one. Nobody from Unfold has checked them on
// the spot.

// The same on all of them.
const HERE = { journeyId: 'fortLauderdaleRiver', checked: '2026-12-20', status: 'published' }

const esplanadePark = { ...HERE, stopId: 'esplanadePark', stage: 'departure' }
const historyFortLauderdale = { ...HERE, stopId: 'historyFortLauderdale', stage: 'discovery' }
const riverwalk = { ...HERE, stopId: 'riverwalk', stage: 'build' }
const stranahanHouse = { ...HERE, stopId: 'stranahanHouse', stage: 'peak' }
const lasOlas = { ...HERE, stopId: 'lasOlas', stage: 'afterglow' }

// Where things were looked up.
const MAP = 'https://www.openstreetmap.org'
const RIVER = 'https://en.wikipedia.org/wiki/New_River_(Broward_County,_Florida)'
const RIVERWALK = 'https://en.wikipedia.org/wiki/Riverwalk_(Fort_Lauderdale)'
const HISTORY = 'https://historyfortlauderdale.org/'
const HOUSE = 'https://stranahanhouse.org/self-guided-tour'

export default [
  // --- The New River ---
  {
    ...esplanadePark,
    id: 'lauder-esplanade-park-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Stand by the water until a boat’s wake reaches the wall at your feet.',
    sources: [],
  },
  {
    ...esplanadePark,
    id: 'lauder-esplanade-park-cultural-moment',
    category: 'culturalMoment',
    title: 'Why is it called new?',
    body: 'There’s an old story that the river appeared in one night. People heard a terrible noise, the ground shook, and in the morning there was water where there’d been land. They called it the new water.',
    sources: [RIVER],
  },
  {
    ...esplanadePark,
    id: 'lauder-esplanade-park-family-mission',
    category: 'familyMission',
    title: 'Play with the science',
    body: 'Around the park, look for outdoor exhibits about finding your way and reading the weather. Sailors needed both to get up this river.',
    sources: ['https://en.wikipedia.org/wiki/Riverwalk_(Fort_Lauderdale)', MAP],
  },
  {
    ...esplanadePark,
    id: 'lauder-esplanade-park-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'There are some about 2 minutes northeast of the river.',
    sources: [MAP],
  },

  // --- History Fort Lauderdale ---
  {
    ...historyFortLauderdale,
    id: 'lauder-history-fort-lauderdale-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Stand on the porch of the inn, and wait for the train that brought its guests.',
    sources: [HISTORY],
  },
  {
    ...historyFortLauderdale,
    id: 'lauder-history-fort-lauderdale-lead-family',
    lead: true,
    category: 'familyMission',
    groups: ['Family'],
    body: 'Sit up straight at the school desks, and let the youngest be the teacher for two minutes.',
    sources: [HISTORY],
  },
  {
    ...historyFortLauderdale,
    id: 'lauder-history-fort-lauderdale-good-to-know',
    category: 'goodToKnow',
    title: 'Hours and restrooms',
    body: 'The museum’s open every day, and has guided tours. There are restrooms inside.',
    time: '10 AM to 4 PM.',
    sources: [HISTORY],
  },

  // --- The Riverwalk ---
  {
    ...riverwalk,
    id: 'lauder-riverwalk-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Walk on the water side, and let the boats set the pace.',
    sources: [RIVERWALK],
  },
  {
    ...riverwalk,
    id: 'lauder-riverwalk-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'The tree that got up and moved',
    body: 'Near the river stands a rain tree about 100 years old and six stories tall. When new towers were planned around it, the city wouldn’t let it be cut down, so the builders moved the whole tree closer to the water.',
    sources: [
      'https://wsvn.com/news/local/broward/historic-raintree-relocates-to-fort-lauderdale-park/',
      'https://www.local10.com/news/local/2023/08/01/historic-rain-tree-in-fort-lauderdale-moved-by-developers/',
    ],
  },
  {
    ...riverwalk,
    id: 'lauder-riverwalk-explore-more',
    category: 'exploreMore',
    title: 'See it from a boat',
    body: 'The Water Taxi has stops along the river, if you’d like to see the town the way it was first seen.',
    sources: ['https://watertaxi.com/'],
  },
  {
    ...riverwalk,
    id: 'lauder-riverwalk-good-to-know',
    category: 'goodToKnow',
    title: 'Shade and restrooms',
    body: 'It’s a walk of about a mile, with some shade and a lot of sun. There aren’t many public restrooms on the way, so go at the museum.',
    sources: [RIVERWALK, MAP],
  },

  // --- Stranahan House ---
  {
    ...stranahanHouse,
    id: 'lauder-stranahan-house-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Before you leave, stand on the porch and look at the river for a moment. Ivy did, for 42 years.',
    sources: [HOUSE],
  },
  {
    ...stranahanHouse,
    id: 'lauder-stranahan-house-lead-curious',
    lead: true,
    category: 'lookCloser',
    moods: ['Curious'],
    body: 'Look for Ivy in the rooms: what she read, what she fought for, what she kept.',
    sources: [HOUSE],
  },
  {
    ...stranahanHouse,
    id: 'lauder-stranahan-house-good-to-know',
    category: 'goodToKnow',
    title: 'Tickets and tours',
    body: 'Tours are self-guided, with a listening wand that tells the story. Choose a half-hour to start, and don’t leave it late: the last call is 3:15 PM.',
    time: 'About 45 minutes.',
    cost: 'Adults $13, children $8.',
    sources: [HOUSE],
  },

  // --- Las Olas Boulevard ---
  {
    ...lasOlas,
    id: 'lauder-las-olas-lead',
    lead: true,
    category: 'tasteLocal',
    body: 'Ask whoever brings your drinks where they’d eat tonight.',
    sources: [],
  },
  {
    ...lasOlas,
    id: 'lauder-las-olas-memory-keeping',
    category: 'memoryKeeping',
    title: 'One line each',
    body: 'On the back of a receipt, everybody write the thing they’ll remember about Frank and Ivy. Fold it up, and keep it.',
    sources: [],
  },
  {
    ...lasOlas,
    id: 'lauder-las-olas-explore-more',
    category: 'exploreMore',
    title: 'All the way to the sea',
    body: 'The boulevard doesn’t stop here. It crosses the canals and goes right out to the beach, about two miles away.',
    sources: [MAP],
  },
]
