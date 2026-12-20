// What to do at each stop of the Downtown Miami journey
// (aiJourneys/miamiDowntown.js), for While You're Here (whileHere.js says how
// these are written, and how they're picked). Looked up in December 2026, at
// the `sources` on each one. Nobody from Unfold has checked them on the spot.

// The same on all of them.
const HERE = { journeyId: 'miamiDowntown', checked: '2026-12-20', status: 'published' }

const miamiCircle = { ...HERE, stopId: 'miamiCircle', stage: 'departure' }
const metromoverRide = { ...HERE, stopId: 'metromoverRide', stage: 'discovery' }
const bayfrontPark = { ...HERE, stopId: 'bayfrontPark', stage: 'build' }
const frostAquarium = { ...HERE, stopId: 'frostAquarium', stage: 'peak' }
const pammTerrace = { ...HERE, stopId: 'pammTerrace', stage: 'afterglow' }

// Where things were looked up.
const MAP = 'https://www.openstreetmap.org'
const CIRCLE = 'https://en.wikipedia.org/wiki/Miami_Circle'
const TRAIN = 'https://en.wikipedia.org/wiki/Metromover'
const PARK = 'https://www.miamiandbeaches.com/things-to-do/parks-recreation/bayfront-park/2443'
const SLIDE = 'https://www.theartnewspaper.com/2023/12/08/miami-advice-shantelle-rodriguez-on-isamu-noguchis-slide-mantra'
const FROST = 'https://en.wikipedia.org/wiki/Phillip_and_Patricia_Frost_Museum_of_Science'
const PAMM = 'https://en.wikipedia.org/wiki/P%C3%A9rez_Art_Museum_Miami'

export default [
  // --- The Miami Circle ---
  {
    ...miamiCircle,
    id: 'miami-miami-circle-lead',
    lead: true,
    category: 'familyMission',
    body: 'Everybody take a place around the circle, and walk it once together, like the hands of a clock.',
    sources: [CIRCLE],
  },
  {
    ...miamiCircle,
    id: 'miami-miami-circle-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'A shark from east to west',
    body: 'Inside the circle, the archaeologists found the whole skeleton of a shark, laid out in a line from east to west. They also found a dolphin’s skull and a sea turtle’s shell. Nobody knows for sure what they were for.',
    sources: [CIRCLE],
  },
  {
    ...miamiCircle,
    id: 'miami-miami-circle-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'There aren’t any in the park. The nearest public ones are about 6 minutes southwest.',
    sources: [MAP],
  },

  // --- The Free Train ---
  {
    ...metromoverRide,
    id: 'miami-metromover-ride-lead',
    lead: true,
    category: 'familyMission',
    body: 'Whoever’s at the front has to announce every stop, in a proper driver’s voice.',
    sources: [TRAIN],
  },
  {
    ...metromoverRide,
    id: 'miami-metromover-ride-moment-together',
    category: 'momentTogether',
    title: 'Once more around',
    body: 'It’s free, so nobody’s counting. Stay on, go all the way around the loop, and get off at your stop the second time.',
    cost: 'Free.',
    sources: [TRAIN],
  },
  {
    ...metromoverRide,
    id: 'miami-metromover-ride-good-to-know',
    category: 'goodToKnow',
    title: 'When it runs',
    body: 'Trains go every few minutes, every day of the week.',
    time: '5 AM to midnight.',
    sources: [TRAIN],
  },

  // --- Bayfront Park ---
  {
    ...bayfrontPark,
    id: 'miami-bayfront-park-lead',
    lead: true,
    category: 'familyMission',
    body: 'Find the white marble spiral with steps up the back. It’s a famous sculpture, and you’re allowed to slide down it.',
    sources: [SLIDE, 'https://www.lonelyplanet.com/points-of-interest/bayfront-park/380305'],
  },
  {
    ...bayfrontPark,
    id: 'miami-bayfront-park-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'He wanted you to play',
    body: 'The slide’s called Slide Mantra, and it was made by the artist Isamu Noguchi, who designed the rest of this park, too. He wanted playing on a sculpture to be a way of understanding it.',
    sources: [SLIDE, PARK],
  },
  {
    ...bayfrontPark,
    id: 'miami-bayfront-park-quiet-moment',
    category: 'quietMoment',
    title: 'Seven names',
    body: 'In the southwest corner is Noguchi’s memorial to the crew of the space shuttle Challenger. Stand under it for a moment, and look straight up.',
    sources: ['https://en.wikipedia.org/wiki/Bayfront_Park', PARK],
  },
  {
    ...bayfrontPark,
    id: 'miami-bayfront-park-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'There are some about a minute northwest, and more next door, at Bayside Marketplace.',
    cost: 'Free.',
    sources: [MAP],
  },

  // --- Frost Science ---
  {
    ...frostAquarium,
    id: 'miami-frost-aquarium-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Stand under the big window until you’ve forgotten which way is up.',
    sources: [FROST],
  },
  {
    ...frostAquarium,
    id: 'miami-frost-aquarium-lead-family',
    lead: true,
    category: 'familyMission',
    groups: ['Family'],
    body: 'Stand under the big window, heads together, and don’t move until a shark goes over.',
    sources: [FROST],
  },
  {
    ...frostAquarium,
    id: 'miami-frost-aquarium-look-closer',
    category: 'lookCloser',
    title: 'See it from the top first',
    body: 'Start on the top floor, where you can look down into the tank, and work your way to the bottom. It’s the same water all the way, but you’ll meet different animals on every floor.',
    sources: [FROST],
  },
  {
    ...frostAquarium,
    id: 'miami-frost-aquarium-memory-keeping',
    category: 'memoryKeeping',
    title: 'The same photo, years from now',
    body: 'Take one of the kids from behind, small and dark against all that blue. Nobody has to smile.',
    sources: [],
  },
  {
    ...frostAquarium,
    id: 'miami-frost-aquarium-good-to-know',
    category: 'goodToKnow',
    title: 'Planetarium, food and restrooms',
    body: 'Planetarium shows fill up, so choose yours as soon as you get in. There are restrooms and a café inside.',
    sources: ['https://www.frostscience.org/'],
  },

  // --- The Hanging Gardens ---
  {
    ...pammTerrace,
    id: 'miami-pamm-terrace-lead',
    lead: true,
    category: 'momentTogether',
    body: 'Sit in a row, and each name the best animal of the day.',
    sources: [],
  },
  {
    ...pammTerrace,
    id: 'miami-pamm-terrace-look-closer',
    category: 'lookCloser',
    title: 'A garden with no ground',
    body: 'The hanging columns are alive. Botanist Patrick Blanc filled them with about 80 kinds of plants that can stand the heat here. Go close, and see how many different leaves you can find.',
    sources: [PAMM],
  },
  {
    ...pammTerrace,
    id: 'miami-pamm-terrace-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'There are public ones about 4 minutes southwest.',
    sources: [MAP],
  },
]
