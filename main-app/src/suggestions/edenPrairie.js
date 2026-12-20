// What to do at each stop of the Eden Prairie journey
// (aiJourneys/edenPrairie.js), for While You're Here (whileHere.js says how
// these are written, and how they're picked). Looked up in December 2026, at
// the `sources` on each one. Nobody from Unfold has checked them on the spot.

// The same on all of them.
const HERE = { journeyId: 'edenPrairie', checked: '2026-12-20', status: 'published' }

const purgatoryCreek = { ...HERE, stopId: 'purgatoryCreek', stage: 'departure' }
const jeanHarrisBridge = { ...HERE, stopId: 'jeanHarrisBridge', stage: 'discovery' }
const cumminsFarm = { ...HERE, stopId: 'cumminsFarm', stage: 'build' }
const wingsOfTheNorth = { ...HERE, stopId: 'wingsOfTheNorth', stage: 'peak' }
const bryantLake = { ...HERE, stopId: 'bryantLake', stage: 'afterglow' }

// Where things were looked up.
const MAP = 'https://www.openstreetmap.org'
const TRAILS = 'https://www.edenprairiemn.gov/amenities/parks-trails-recreation/trails'
const FARM = 'https://en.wikipedia.org/wiki/John_R._Cummins_Farmhouse'
const MUSEUM = 'https://www.wotn.org/museum'
const SPIRIT = 'https://en.wikipedia.org/wiki/Spirit_of_St._Louis'
const BRYANT = 'https://www.threeriversparks.org/location/bryant-lake-regional-park'

export default [
  // --- Purgatory Creek ---
  {
    ...purgatoryCreek,
    id: 'eden-purgatory-creek-lead-family',
    lead: true,
    category: 'familyMission',
    groups: ['Family'],
    body: 'Walk 100 steps without anyone making a sound. Then say everything you heard.',
    sources: [],
  },
  {
    ...purgatoryCreek,
    id: 'eden-purgatory-creek-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Stop by the reeds, and wait until the birds forget about you.',
    sources: [],
  },
  {
    ...purgatoryCreek,
    id: 'eden-purgatory-creek-explore-more',
    category: 'exploreMore',
    title: 'All the way around',
    body: 'The loop around the wetland is 2.4 miles, flat and paved. It’s good for bikes and strollers, and you’ll see both the open water and the reeds.',
    access: 'Paved.',
    sources: [TRAILS],
  },
  {
    ...purgatoryCreek,
    id: 'eden-purgatory-creek-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'There’s one by the park building, about 3 minutes southeast.',
    sources: [MAP],
  },

  // --- The Gathering Bridge ---
  {
    ...jeanHarrisBridge,
    id: 'eden-jean-harris-bridge-lead',
    lead: true,
    category: 'momentTogether',
    body: 'In the circle, take turns to say one thing you’d change if you were mayor.',
    sources: [],
  },
  {
    ...jeanHarrisBridge,
    id: 'eden-jean-harris-bridge-look-closer',
    category: 'lookCloser',
    title: 'The view from the rail',
    body: 'Look over the side, straight down, before you go on. Turtles and fish like the shade under a bridge.',
    sources: [],
  },
  {
    ...jeanHarrisBridge,
    id: 'eden-jean-harris-bridge-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'There’s one about a minute east of the bridge.',
    sources: [MAP],
  },

  // --- The Cummins Farm ---
  {
    ...cumminsFarm,
    id: 'eden-cummins-farm-lead',
    lead: true,
    category: 'familyMission',
    body: 'Find the spot where you’d have put the vegetable stand, so that nobody could drive past it.',
    sources: [FARM],
  },
  {
    ...cumminsFarm,
    id: 'eden-cummins-farm-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'Grapes, too',
    body: 'John Cummins didn’t only farm here. He tried out fruit and flowers to see what could live through a Minnesota winter, and he helped to start the state’s Horticultural Society.',
    sources: [FARM],
  },
  {
    ...cumminsFarm,
    id: 'eden-cummins-farm-good-to-know',
    category: 'goodToKnow',
    title: 'Look from outside',
    body: 'The house isn’t usually open, so enjoy the outside and the garden. There aren’t any restrooms here.',
    sources: [MAP, 'https://edenprairiehistory.org/'],
  },

  // --- Wings of the North ---
  {
    ...wingsOfTheNorth,
    id: 'eden-wings-of-the-north-lead-family',
    lead: true,
    category: 'familyMission',
    groups: ['Family'],
    body: 'Everybody choose the plane they’d fly home in. Explain.',
    sources: [],
  },
  {
    ...wingsOfTheNorth,
    id: 'eden-wings-of-the-north-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Look at how thin the skin of the planes is. Then look at how far they went.',
    sources: [SPIRIT],
  },
  {
    ...wingsOfTheNorth,
    id: 'eden-wings-of-the-north-look-closer',
    category: 'lookCloser',
    title: 'How did he see?',
    body: 'Here’s the answer: there was a small periscope, and two side windows. Lindbergh didn’t mind. He was used to flying mail planes with sacks piled up in front of him.',
    sources: [SPIRIT],
  },
  {
    ...wingsOfTheNorth,
    id: 'eden-wings-of-the-north-good-to-know',
    category: 'goodToKnow',
    title: 'Weekends only',
    body: 'The museum’s only open on Saturdays and Sundays, unless you’re with a group. There’s a restroom inside.',
    time: '11 AM to 3 PM, Saturday and Sunday.',
    cost: 'Adults $12, children 7 to 17 $5. One child is free with an adult.',
    sources: [MUSEUM],
  },

  // --- Bryant Lake ---
  {
    ...bryantLake,
    id: 'eden-bryant-lake-lead-family',
    lead: true,
    category: 'momentTogether',
    groups: ['Family'],
    body: 'Last one in the water chooses dinner. First one in can overrule them.',
    sources: [],
  },
  {
    ...bryantLake,
    id: 'eden-bryant-lake-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Sit on the end of the pier and do nothing at all. You’ve finished.',
    sources: [],
  },
  {
    ...bryantLake,
    id: 'eden-bryant-lake-family-mission',
    category: 'familyMission',
    title: 'Eighteen holes, no clubs',
    body: 'There’s an 18-hole disc golf course in the park. If nobody’s brought a disc, watch somebody else play, and give them marks out of 10.',
    sources: [BRYANT],
  },
  {
    ...bryantLake,
    id: 'eden-bryant-lake-good-to-know',
    category: 'goodToKnow',
    title: 'Swimming and restrooms',
    body: 'The beach is free, and open for swimming from 9 AM to 8 PM between Memorial Day weekend and Labor Day. There’s no lifeguard. The restrooms are about a minute east.',
    cost: 'Free.',
    sources: [BRYANT, MAP],
  },
]
