// What to do at each stop of the Lucayan National Park journey
// (aiJourneys/grandBahama.js), for While You're Here (whileHere.js says how
// these are written, and how they're picked). Looked up in December 2026, at
// the `sources` on each one. Nobody from Unfold has checked them on the spot.

// The same on all of them.
const HERE = { journeyId: 'grandBahama', checked: '2026-12-20', status: 'published' }

const lucayanEntrance = { ...HERE, stopId: 'lucayanEntrance', stage: 'departure' }
const bensCave = { ...HERE, stopId: 'bensCave', stage: 'discovery' }
const burialMoundCave = { ...HERE, stopId: 'burialMoundCave', stage: 'build' }
const goldRockBeach = { ...HERE, stopId: 'goldRockBeach', stage: 'peak' }
const goldRockCreek = { ...HERE, stopId: 'goldRockCreek', stage: 'afterglow' }

// Where things were looked up.
const TRUST = 'https://bnt.bs/explore/grand-bahama/lucayan-national-park/'
const MAP = 'https://www.openstreetmap.org'

export default [
  // --- Lucayan National Park ---
  {
    ...lucayanEntrance,
    id: 'bahama-lucayan-entrance-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Stand among the pines, and don’t move until the small sounds come back.',
    sources: [],
  },
  {
    ...lucayanEntrance,
    id: 'bahama-lucayan-entrance-look-closer',
    category: 'lookCloser',
    title: 'Trees with name tags',
    body: 'Some of the trees along the trail have signs. Look for Caribbean pine, mahogany and buttonwood, and you’ll know some of the forest by name before you reach the cave.',
    sources: [MAP],
  },
  {
    ...lucayanEntrance,
    id: 'bahama-lucayan-entrance-good-to-know',
    category: 'goodToKnow',
    title: 'Tickets, hours and restrooms',
    body: 'The Trust lists the park as open on Saturday and Sunday, so check with them before you drive out on any other day. There are restrooms by the entrance.',
    time: '9 AM to 4 PM.',
    cost: 'Adults $15, children 6 to 14 $8.',
    sources: [TRUST, MAP],
  },

  // --- Ben’s Cave ---
  {
    ...bensCave,
    id: 'bahama-bens-cave-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Let your eyes get used to the dark before you decide there’s nothing there.',
    sources: [TRUST],
  },
  {
    ...bensCave,
    id: 'bahama-bens-cave-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'The animal nobody had met',
    body: 'The remipede found in this cave is only an inch or so long. It has no eyes, and it has a poisonous bite, which is very rare for anything related to a crab.',
    sources: ['https://en.wikipedia.org/wiki/Remipedia'],
  },
  {
    ...bensCave,
    id: 'bahama-bens-cave-look-closer',
    category: 'lookCloser',
    title: 'Who sleeps here in summer',
    body: 'Look up at the roof. In the summer, bats have their young in the cool, dark parts of the cave. If they’re there, whisper.',
    sources: [TRUST],
  },
  {
    ...bensCave,
    id: 'bahama-bens-cave-good-to-know',
    category: 'goodToKnow',
    title: 'No swimming',
    body: 'The water’s only for divers with permission from the Trust. The steps can be wet, so hold the rail.',
    sources: [TRUST],
  },

  // --- Burial Mound Cave ---
  {
    ...burialMoundCave,
    id: 'bahama-burial-mound-cave-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Say nothing here. Just stay a little longer than feels natural.',
    sources: [],
  },
  {
    ...burialMoundCave,
    id: 'bahama-burial-mound-cave-cultural-moment',
    category: 'culturalMoment',
    title: 'Words that are still here',
    body: 'The Lucayans were Taíno people. Two of their words came into English, and you’ve known them all your life: canoe, and hammock.',
    sources: [
      'https://en.wikipedia.org/wiki/Lucayan_people',
      'https://en.wikipedia.org/wiki/Ta%C3%ADno_language',
    ],
  },

  // --- Gold Rock Beach ---
  {
    ...goldRockBeach,
    id: 'bahama-gold-rock-beach-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Walk out on the wet sand until the only footprints are yours.',
    sources: [TRUST],
  },
  {
    ...goldRockBeach,
    id: 'bahama-gold-rock-beach-look-closer',
    category: 'lookCloser',
    title: 'Lines in the sand',
    body: 'At low tide, look at the ripples the water’s left. Follow one with your finger, and see if you can tell which way the sea went out.',
    sources: [],
  },
  {
    ...goldRockBeach,
    id: 'bahama-gold-rock-beach-take-a-break',
    category: 'takeABreak',
    title: 'Lunch with nobody selling it',
    body: 'There’s nothing to buy here, which is why it’s lovely. Bring food, more water than you think, and a bag to take everything home in.',
    sources: [],
  },
  {
    ...goldRockBeach,
    id: 'bahama-gold-rock-beach-good-to-know',
    category: 'goodToKnow',
    title: 'Shade and restrooms',
    body: 'There’s very little shade, and we couldn’t find a restroom on the beach. The nearest is back by the park entrance.',
    access: 'Boardwalk, then soft sand.',
    sources: [MAP],
  },

  // --- Gold Rock Creek ---
  {
    ...goldRockCreek,
    id: 'bahama-gold-rock-creek-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Look for the fish you saw in the cave. They got here without ever coming up.',
    sources: [TRUST],
  },
  {
    ...goldRockCreek,
    id: 'bahama-gold-rock-creek-look-closer',
    category: 'lookCloser',
    title: 'Trees on tiptoe',
    body: 'Look at the red mangroves’ roots. They arch up out of the water like legs, and that’s where small fish hide from bigger ones.',
    sources: ['https://en.wikipedia.org/wiki/Rhizophora_mangle'],
  },
  {
    ...goldRockCreek,
    id: 'bahama-gold-rock-creek-memory-keeping',
    category: 'memoryKeeping',
    title: 'Follow the water',
    body: 'Draw the line it takes: rain, rock, cave, tunnel, creek, reef. If you can draw it from memory, you’ve understood the island.',
    sources: [TRUST],
  },
]
