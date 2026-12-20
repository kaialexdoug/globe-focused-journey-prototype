// What to do at each stop of the Red Wing journey (aiJourneys/redWing.js), for
// While You're Here (whileHere.js says how these are written, and how they're
// picked). Looked up in December 2026, at the `sources` on each one. Nobody
// from Unfold has checked them on the spot.

import barnBluffSpot from '../assets/journey/red-wing/photo-spot-barn-bluff.jpg'

// The same on all of them.
const HERE = { journeyId: 'redWing', checked: '2026-12-20', status: 'published' }

const redWingDepot = { ...HERE, stopId: 'redWingDepot', stage: 'departure' }
const redWingShoeStore = { ...HERE, stopId: 'redWingShoeStore', stage: 'discovery' }
const redWingMainStreet = { ...HERE, stopId: 'redWingMainStreet', stage: 'build' }
const potteryPlace = { ...HERE, stopId: 'potteryPlace', stage: 'detour' }
const barnBluff = { ...HERE, stopId: 'barnBluff', stage: 'peak' }
const redWingRiverfront = { ...HERE, stopId: 'redWingRiverfront', stage: 'afterglow' }

// Where things were looked up.
const MAP = 'https://www.openstreetmap.org'
const SEA_WING = 'https://en.wikipedia.org/wiki/Sea_Wing_disaster'
const ARTS = 'https://redwingarts.org/'
const SHOES = 'https://redwingshoes.com/museum.html'
const SHOES_VISIT = 'https://redwing.org/listings/red-wing-shoes-museum/'
const SHELDON = 'https://en.wikipedia.org/wiki/Sheldon_Theatre'
const POTTERY = 'https://potterymuseumredwing.org/'
const BLUFF = 'https://en.wikipedia.org/wiki/Barn_Bluff_(Red_Wing,_Minnesota)'

export default [
  // --- Red Wing Depot ---
  {
    ...redWingDepot,
    id: 'redWing-red-wing-depot-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Find the top of the bluff from here, and look for tiny people on it. That’ll be you, later today.',
    sources: [MAP],
  },
  {
    ...redWingDepot,
    id: 'redWing-red-wing-depot-cultural-moment',
    category: 'culturalMoment',
    title: 'Look at some art',
    body: 'Red Wing Arts has its gallery inside the old depot, with work by artists from around here.',
    sources: [ARTS, MAP],
  },
  {
    ...redWingDepot,
    id: 'redWing-red-wing-depot-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'Sculptures everywhere',
    body: 'This part of town is full of sculptures. There are three within a minute or so of the depot. Count them as you walk through the day.',
    sources: [MAP],
  },
  {
    ...redWingDepot,
    id: 'redWing-red-wing-depot-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'There’s an accessible one right beside the depot.',
    sources: [MAP],
  },

  // --- Red Wing Shoe Store ---
  {
    ...redWingShoeStore,
    id: 'redWing-red-wing-shoe-store-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Look at the oldest, most worn-out boots you can find, and guess what kind of work wore them out.',
    sources: [SHOES],
  },
  {
    ...redWingShoeStore,
    id: 'redWing-red-wing-shoe-store-lead-family',
    lead: true,
    category: 'familyMission',
    groups: ['Family'],
    body: 'All stand next to the giant boot and work out how many of you would fit inside.',
    sources: [SHOES_VISIT],
  },
  {
    ...redWingShoeStore,
    id: 'redWing-red-wing-shoe-store-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'Don’t skip the basement',
    body: 'Besides the museum and the big boot, the store has a gallery of Norman Rockwell pictures and a bargain basement.',
    sources: [SHOES_VISIT],
  },
  {
    ...redWingShoeStore,
    id: 'redWing-red-wing-shoe-store-good-to-know',
    category: 'goodToKnow',
    title: 'When it’s open',
    body: 'The museum is open every day, whenever the store is.',
    cost: 'Free.',
    sources: [SHOES, SHOES_VISIT],
  },

  // --- Downtown Red Wing ---
  {
    ...redWingMainStreet,
    id: 'redWing-red-wing-main-street-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Stand at a corner and look up. The oldest part of every building here is above the shop windows.',
    sources: [],
  },
  {
    ...redWingMainStreet,
    id: 'redWing-red-wing-main-street-lead-friends',
    lead: true,
    category: 'familyMission',
    groups: ['Friends / Group'],
    body: 'Each find a building with a date on it. Whoever finds the oldest chooses where to eat.',
    sources: [],
  },
  {
    ...redWingMainStreet,
    id: 'redWing-red-wing-main-street-cultural-moment',
    category: 'culturalMoment',
    title: 'See what’s on',
    body: 'The Sheldon opened on October 10, 1904, with a comic opera, and it’s still the town’s theater. If there’s a show tonight, you could be in those seats.',
    sources: [SHELDON],
  },
  {
    ...redWingMainStreet,
    id: 'redWing-red-wing-main-street-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'The nearest public ones are by the depot, about 6 minutes’ walk away.',
    sources: [MAP],
  },

  // --- Pottery Place (the detour) ---
  {
    ...potteryPlace,
    id: 'redWing-pottery-place-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Pick the piece you’d have wanted in your own kitchen. Then see how long ago it was made.',
    sources: [POTTERY],
  },
  {
    ...potteryPlace,
    id: 'redWing-pottery-place-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'Find the wing',
    body: 'The museum has more than 6,000 pieces, from plain crocks to painted dinner plates. Look for the red wing, the potteries’ mark.',
    sources: [POTTERY, 'https://en.wikipedia.org/wiki/Red_Wing_Pottery'],
  },
  {
    ...potteryPlace,
    id: 'redWing-pottery-place-good-to-know',
    category: 'goodToKnow',
    title: 'When it’s open',
    body: 'Tuesday to Saturday, 9 AM to 5 PM, and Sunday, 11 AM to 4 PM. Closed on Mondays.',
    cost: 'Free.',
    sources: [POTTERY],
  },

  // --- Barn Bluff ---
  {
    ...barnBluff,
    id: 'redWing-barn-bluff-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Go up slowly and quietly. At the top, sit down for a while before you take any pictures.',
    sources: [BLUFF],
  },
  {
    ...barnBluff,
    id: 'redWing-barn-bluff-lead-solo',
    lead: true,
    category: 'quietMoment',
    groups: ['Solo'],
    body: 'Do as Thoreau did: bring something to read, and read it up here.',
    sources: [BLUFF],
  },
  {
    ...barnBluff,
    id: 'redWing-barn-bluff-photo-spot',
    category: 'photoSpot',
    title: 'The whole river bend',
    body: 'The town, the harbor and the Mississippi, curving away between the islands.',
    photo: {
      src: barnBluffSpot,
      alt: 'The view from the top of Barn Bluff over Red Wing’s rooftops and riverside mills to a wide bend of the Mississippi',
      author: 'Tpdwkouaa',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      source: 'https://commons.wikimedia.org/wiki/File:View_From_Barn_Bluff.jpg',
    },
    guide: {
      stand: 'At the lookout at the top of the bluff, on the town side.',
      face: 'Northwest, upriver and over the town.',
      frame: 'Put the bend of the river in the middle, and let the grass fill the bottom corner.',
      camera: 'The wide lens, or a panorama taken slowly from left to right.',
      light: 'Morning, with the sun behind you. In the evening, you’ll get the sunset over the town instead.',
      access: 'There are cliffs up here. Look where you’re standing, then look at your screen, and never both.',
    },
    place: {
      name: 'Barn Bluff lookout',
      point: { lat: 44.569414, lng: -92.531605 },
      from: 'OpenStreetMap, checked against photos taken there',
      checked: '2026-12-20',
      approach: 'At the top, keep to the trail and follow it to the end that’s nearest the town.',
    },
    sources: [
      'https://commons.wikimedia.org/wiki/File:View_From_Barn_Bluff.jpg',
      'https://www.openstreetmap.org',
    ],
  },
  {
    ...barnBluff,
    id: 'redWing-barn-bluff-cultural-moment',
    category: 'culturalMoment',
    title: 'A sacred place',
    body: 'Many Dakota people are buried on this bluff, and it’s still a sacred place to the Dakota. Stay on the trails, leave everything where it is, and don’t touch anything that’s been tied or left there.',
    sources: [BLUFF],
  },
  {
    ...barnBluff,
    id: 'redWing-barn-bluff-look-closer',
    category: 'lookCloser',
    title: 'Read the rock',
    body: 'As you climb, you go up through layers of rock laid down by shallow seas, hundreds of millions of years ago. Look for the place where the color changes.',
    sources: [BLUFF],
  },
  {
    ...barnBluff,
    id: 'redWing-barn-bluff-good-to-know',
    category: 'goodToKnow',
    title: 'The climb',
    body: 'It’s short but steep, with a long flight of steps, and there are cliffs at the top, so keep children close. There are no restrooms up there. Use the ones in town first.',
    access: 'Steep, with steps.',
    sources: [BLUFF, 'https://www.startribune.com/hiking-red-wing-s-barn-bluff/215174431', MAP],
  },

  // --- Levee Park ---
  {
    ...redWingRiverfront,
    id: 'redWing-red-wing-riverfront-lead',
    lead: true,
    category: 'takeABreak',
    body: 'Find a place to sit by the water, and look up at where you’ve just been.',
    sources: [],
  },
  {
    ...redWingRiverfront,
    id: 'redWing-red-wing-riverfront-lead-family',
    lead: true,
    category: 'familyMission',
    groups: ['Family'],
    body: 'Wave at every boat that goes past, and count how many wave back.',
    sources: [],
  },
  {
    ...redWingRiverfront,
    id: 'redWing-red-wing-riverfront-cultural-moment',
    category: 'culturalMoment',
    title: 'Remembering the Sea Wing',
    body: 'Look for the memorial to the Sea Wing. On July 13, 1890, a storm turned the excursion boat over on the lake downriver, and 98 people drowned. They’d set out from near here that morning for a day at the lake.',
    sources: [SEA_WING, MAP],
  },
  {
    ...redWingRiverfront,
    id: 'redWing-red-wing-riverfront-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'There’s an accessible one about a minute away, toward the depot.',
    sources: [MAP],
  },
]
