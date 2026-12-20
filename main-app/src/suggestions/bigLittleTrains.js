// What to do at each stop of the winter trains journey in St. Paul
// (aiJourneys/bigLittleTrains.js), for While You're Here (whileHere.js says
// how these are written, and how they're picked). Looked up in December 2026,
// at the `sources` on each one. Nobody from Unfold has checked them on the spot.

import mickeysSpot from '../assets/journey/big-little-trains/photo-spot-mickeys.jpg'

// The same on all of them.
const HERE = { journeyId: 'bigLittleTrains', checked: '2026-12-20', status: 'published' }

const unionDepot = { ...HERE, stopId: 'unionDepot', stage: 'departure' }
const waitingRoom = { ...HERE, stopId: 'waitingRoom', stage: 'discovery' }
const roundhouse = { ...HERE, stopId: 'roundhouse', stage: 'build' }
const nightTrains = { ...HERE, stopId: 'nightTrains', stage: 'peak' }
const mickeysDiner = { ...HERE, stopId: 'mickeysDiner', stage: 'afterglow' }

// Where things were looked up.
const DEPOT_ART = 'https://www.uniondepot.org/public-art/'
const DEPOT_TOUR = 'https://www.uniondepot.org/audio-walking-tour-part-3/'
const DEPOT_GUIDE = 'https://www.visitsaintpaul.com/blog/guide-to-union-depot'
const BOBS = 'https://www.familyfuntwincities.com/locations/choo-choo-bobs-train-store/'
const ROUNDHOUSE = 'https://trainride.org/museum/admission/'
const ROUNDHOUSE_ACCESS = 'https://trainride.org/accessibility/'
const MODELS = 'https://www.tcmrm.org/visit-the-museum/'
const MODEL_LAYOUTS = 'https://www.tcmrm.org/exhibits/'
const MICKEYS = 'https://en.wikipedia.org/wiki/Mickey%27s_Diner'

export default [
  // --- Union Depot ---
  {
    ...unionDepot,
    id: 'trains-union-depot-lead',
    lead: true,
    category: 'familyMission',
    body: 'Choose a conductor for the day. They carry the plan, and nobody leaves a stop until they’ve called “All aboard!”',
    sources: [],
  },
  {
    ...unionDepot,
    id: 'trains-union-depot-look-closer',
    category: 'lookCloser',
    title: 'Waves in the air',
    body: 'Look up in the entrance hall for two long waves of colored glass. They change as the light moves, and as you do.',
    sources: [DEPOT_ART],
  },
  {
    ...unionDepot,
    id: 'trains-union-depot-explore',
    category: 'exploreMore',
    title: 'Choo Choo Bob’s',
    body: 'The train shop in the entrance hall has wooden trains to play with. It’s a good warm-up, but set a time to leave, or you won’t.',
    time: 'Saturdays, usually 10 AM–5 PM.',
    cost: 'About $10 for a child and $2 for an adult to play.',
    sources: [BOBS, DEPOT_GUIDE],
  },

  // --- The Waiting Room ---
  {
    ...waitingRoom,
    id: 'trains-waiting-room-lead',
    lead: true,
    category: 'familyMission',
    body: 'Walk the whole length of the room with your eyes on the top of the wall, and say out loud what you see going past.',
    sources: [DEPOT_TOUR],
  },
  {
    ...waitingRoom,
    id: 'trains-waiting-room-hidden-discovery',
    category: 'hiddenDiscovery',
    title: '600,000 little lights',
    body: 'On the way here, along the concourse, there’s a picture made of more than 600,000 Lite-Brite pegs. It took hundreds of people about a month to put together. Ta-coumba Aiken designed it.',
    sources: [DEPOT_ART],
  },
  {
    ...waitingRoom,
    id: 'trains-waiting-room-moment',
    category: 'momentTogether',
    title: 'A game before the train',
    body: 'One of the artworks is a steel ping-pong table, full size, that you’re allowed to play on. Paddles and balls come with it. First to five.',
    cost: 'Free.',
    sources: [DEPOT_ART],
  },
  {
    ...waitingRoom,
    id: 'trains-waiting-room-good-to-know',
    category: 'goodToKnow',
    title: 'If you want to see a train',
    body: 'Amtrak’s Borealis usually leaves at about 11:50 AM. Gate C, at the river end, is unlocked when a train’s arriving or leaving, and the depot’s website has live cameras on the tracks.',
    sources: [DEPOT_TOUR, 'https://en.wikipedia.org/wiki/Saint_Paul_Union_Depot'],
  },

  // --- Jackson Street Roundhouse ---
  {
    ...roundhouse,
    id: 'trains-roundhouse-lead',
    lead: true,
    category: 'momentTogether',
    body: 'Ride the caboose first, while everyone’s fresh. Then go again before you leave, and sit on the other side.',
    sources: [ROUNDHOUSE],
  },
  {
    ...roundhouse,
    id: 'trains-roundhouse-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'Grandma might know this one',
    body: 'Steam engine No. 2156 was on television here in the 1960s and 70s, on a children’s show called Lunch With Casey. If you’ve brought a grandparent from Minnesota, ask them about it.',
    sources: ['https://en.wikipedia.org/wiki/Minnesota_Transportation_Museum'],
  },
  {
    ...roundhouse,
    id: 'trains-roundhouse-break',
    category: 'takeABreak',
    title: 'Lunch in the engine house',
    body: 'You’re allowed to bring your own food, and there are tables and chairs in the main hall. The gift shop only has snacks.',
    sources: [ROUNDHOUSE_ACCESS],
  },
  {
    ...roundhouse,
    id: 'trains-roundhouse-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms and noise',
    body: 'Use the restrooms before the caboose: it doesn’t have one. The museum has earplugs for anyone who’d like them, and quieter hours on the first Saturday afternoon of each month.',
    access: 'The exhibits and restrooms are wheelchair accessible. The caboose isn’t.',
    sources: [ROUNDHOUSE_ACCESS],
  },

  // --- Night Trains ---
  {
    ...nightTrains,
    id: 'trains-night-trains-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Get down until your eyes are level with the tracks, and wait for a train to come straight at you.',
    sources: [],
  },
  {
    ...nightTrains,
    id: 'trains-night-trains-mission',
    category: 'familyMission',
    title: 'Who lives there?',
    body: 'Each choose a lit window in one of the little towns, and tell the others who’s inside and what they’re having for dinner.',
    sources: [MODEL_LAYOUTS],
  },
  {
    ...nightTrains,
    id: 'trains-night-trains-explore',
    category: 'exploreMore',
    title: 'Not just the big one',
    body: 'There are other layouts to find as well: old toy trains, a Lego railroad, and Thomas the Tank Engine.',
    sources: [MODEL_LAYOUTS],
  },
  {
    ...nightTrains,
    id: 'trains-night-trains-good-to-know',
    category: 'goodToKnow',
    title: 'Two hours, in the dark',
    body: 'Tickets are for a two-hour block. It’s dim inside, so hold hands at first, and turn off the flash on your phone.',
    time: 'Saturdays, 3–7 PM, to February 27, 2027.',
    cost: '$15, and free for ages 4 and under.',
    sources: [MODELS],
  },

  // --- Mickey's Diner ---
  {
    ...mickeysDiner,
    id: 'trains-mickeys-lead',
    lead: true,
    category: 'momentTogether',
    body: 'Go around the table: the biggest thing you saw today, and the smallest.',
    sources: [],
  },
  {
    ...mickeysDiner,
    id: 'trains-mickeys-photo-spot',
    category: 'photoSpot',
    title: 'The sign lit up',
    body: 'Mickey’s after dark, with its neon on and people in the windows.',
    photo: {
      src: mickeysSpot,
      alt: 'Mickey’s Dining Car at night, its red and green neon sign lit, with people at the counter inside',
      author: 'kkmarais',
      license: 'CC BY 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
      source: 'https://commons.wikimedia.org/wiki/File:Late_Saturday_Night_at_Mickey%27s_Diner.jpg',
    },
    guide: {
      stand: 'On the sidewalk in front, a little to the left of the door.',
      face: 'Along the front of the diner, toward the door.',
      frame: 'Let the diner run away from you at an angle, like a train pulling in, with the whole sign at the top.',
      camera: 'The normal lens. Tap on the sign, so the neon isn’t washed out.',
      light: 'After dark, which is before 5 PM in December and January.',
      access: 'A downtown sidewalk. It can be icy, so stay off the curb.',
    },
    // No pin: the photo doesn’t say where exactly it was taken from.
    sources: ['https://commons.wikimedia.org/wiki/File:Late_Saturday_Night_at_Mickey%27s_Diner.jpg'],
  },
  {
    ...mickeysDiner,
    id: 'trains-mickeys-taste-local',
    category: 'tasteLocal',
    title: 'Breakfast for dinner',
    body: 'It’s known for eggs, pancakes and hash browns at any hour, and for its own mulligan stew. There are milkshakes and malts, too.',
    sources: [MICKEYS],
  },
  {
    ...mickeysDiner,
    id: 'trains-mickeys-good-to-know',
    category: 'goodToKnow',
    title: 'Call first',
    body: 'It’s small, so you may have to wait, and listings don’t agree on when it closes. The number’s 651-222-5633.',
    sources: [MICKEYS],
  },
]
