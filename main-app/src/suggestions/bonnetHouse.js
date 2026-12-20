// What to do at each stop of the Fort Lauderdale journey
// (aiJourneys/bonnetHouse.js), for While You're Here (whileHere.js says how
// these are written, and how they're picked). Looked up in December 2026, at
// the `sources` on each one. Nobody from Unfold has checked them on the spot.

// The same on all of them.
const HERE = { journeyId: 'bonnetHouse', checked: '2026-12-20', status: 'published' }

const birchPark = { ...HERE, stopId: 'birchPark', stage: 'departure' }
const birchLagoon = { ...HERE, stopId: 'birchLagoon', stage: 'discovery' }
const bonnetGardens = { ...HERE, stopId: 'bonnetGardens', stage: 'build' }
const bonnetHouseStop = { ...HERE, stopId: 'bonnetHouseStop', stage: 'peak' }
const birchBeach = { ...HERE, stopId: 'birchBeach', stage: 'afterglow' }

// Where things were looked up.
const PARK = 'https://birchstatepark.org/park-info/information/'
const PARK_MORE = 'https://en.wikipedia.org/wiki/Hugh_Taylor_Birch_State_Park'
const HOUSE = 'https://en.wikipedia.org/wiki/Bonnet_House'
const VISIT = 'https://bonnethouse.org/hours-admission/'
const SHELLS = 'https://www.bonnethouse.org/?p=10561'
const GUIDE = 'https://www.visitlauderdale.com/articles/post/guide-to-the-bonnet-house/'

export default [
  // --- Hugh Taylor Birch State Park ---
  {
    ...birchPark,
    id: 'bonnet-birch-park-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Leave your phone in your bag until you’ve heard five different sounds.',
    sources: [],
  },
  {
    ...birchPark,
    id: 'bonnet-birch-park-look-closer',
    category: 'lookCloser',
    title: 'Slow traffic',
    body: 'Gopher tortoises live in this park. Look for a sandy half-moon of a hole in the ground, and for its owner, crossing the road in no hurry at all.',
    sources: [PARK_MORE],
  },
  {
    ...birchPark,
    id: 'bonnet-birch-park-good-to-know',
    category: 'goodToKnow',
    title: 'Entry and hours',
    body: 'The park’s open from 8 AM to sunset, every day.',
    cost: '$6 per car, $4 if you’re alone, $2 on foot or by bike.',
    sources: [PARK],
  },

  // --- The Park’s Quiet Side ---
  {
    ...birchLagoon,
    id: 'bonnet-birch-lagoon-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Breathe out for longer than you breathe in. Do it until the bird moves.',
    sources: [],
  },
  {
    ...birchLagoon,
    id: 'bonnet-birch-lagoon-explore-more',
    category: 'exploreMore',
    title: 'The lagoon in the middle',
    body: 'A freshwater lagoon runs for about a mile down the middle of the park. Two short trails go into the trees, and either one will take you away from the road.',
    sources: [PARK_MORE],
  },
  {
    ...birchLagoon,
    id: 'bonnet-birch-lagoon-good-to-know',
    category: 'goodToKnow',
    title: 'The road can flood',
    body: 'When the tides are very high, part of the loop road goes under water and is closed for a while. If you’re driving, check the notices at the gate.',
    sources: ['https://floridastateparks.org/parks-and-trails/hugh-taylor-birch-state-park/hours-fees'],
  },

  // --- Bonnet House Gardens ---
  {
    ...bonnetGardens,
    id: 'bonnet-bonnet-gardens-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Look at the lily pads on the slough. The yellow one, the bonnet lily, gave the house its name.',
    sources: [HOUSE],
  },
  {
    ...bonnetGardens,
    id: 'bonnet-bonnet-gardens-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'Where the monkeys came from',
    body: 'Evelyn Bartlett kept monkeys. But the wild ones here are said to have escaped from a bar down the road when it closed, and found her trees. Please don’t feed them.',
    sources: [HOUSE],
  },
  {
    ...bonnetGardens,
    id: 'bonnet-bonnet-gardens-take-a-break',
    category: 'takeABreak',
    title: 'A bar made of bamboo',
    body: 'Across from the main house are the family’s shell museum and their own little Bamboo Bar, where the Bartletts gave their friends drinks. It isn’t serving, but you can see why they’d stay.',
    sources: [SHELLS],
  },
  {
    ...bonnetGardens,
    id: 'bonnet-bonnet-gardens-good-to-know',
    category: 'goodToKnow',
    title: 'Tickets and hours',
    body: 'You can buy a ticket for the gardens alone. It’s closed on Mondays.',
    time: '11 AM to 4 PM, Tuesday to Sunday.',
    cost: 'House and gardens $30, gardens only $15.',
    sources: [VISIT],
  },

  // --- Bonnet House ---
  {
    ...bonnetHouseStop,
    id: 'bonnet-bonnet-house-stop-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Sit down in the courtyard, and stay until you’ve stopped thinking about what’s next.',
    sources: [],
  },
  {
    ...bonnetHouseStop,
    id: 'bonnet-bonnet-house-stop-look-closer',
    category: 'lookCloser',
    title: 'That isn’t marble',
    body: 'Look hard at the floors and walls. Some of what looks like marble was painted by Frederic, by hand, because he’d rather paint it than buy it.',
    sources: [GUIDE],
  },
  {
    ...bonnetHouseStop,
    id: 'bonnet-bonnet-house-stop-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'Evelyn was a painter, too',
    body: 'She only started after she married Frederic. Look for her work in the house, and compare her colors with his.',
    sources: ['https://www.visitlauderdale.com/articles/post/guide-to-the-bonnet-house/'],
  },
  {
    ...bonnetHouseStop,
    id: 'bonnet-bonnet-house-stop-good-to-know',
    category: 'goodToKnow',
    title: 'Last entry',
    body: 'They let the last people in at 4 PM, and the grounds close at 5 PM.',
    sources: [VISIT],
  },

  // --- The Beach ---
  {
    ...birchBeach,
    id: 'bonnet-birch-beach-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Put your feet in, and keep them there for the length of one song you know by heart.',
    sources: [],
  },
  {
    ...birchBeach,
    id: 'bonnet-birch-beach-memory-keeping',
    category: 'memoryKeeping',
    title: 'A pocketful, then none',
    body: 'Pick up one shell, look at it properly, and put it back. You’ll remember it better than the ones you keep.',
    sources: [],
  },
  {
    ...birchBeach,
    id: 'bonnet-birch-beach-good-to-know',
    category: 'goodToKnow',
    title: 'Back through the park',
    body: 'If you’re going back into the park by the beach gate, be there at least half an hour before sunset, because it’s locked early.',
    sources: ['https://floridastateparks.org/parks-and-trails/hugh-taylor-birch-state-park/hours-fees'],
  },
]
