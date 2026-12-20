// What to do at each stop of the Chefchaouen journey
// (aiJourneys/chefchaouen.js), for While You're Here (whileHere.js says how
// these are written, and how they're picked). Looked up in December 2026, at
// the `sources` on each one. Nobody from Unfold has checked them on the spot.

import spanishMosqueSpot from '../assets/journey/chefchaouen/photo-spot-spanish-mosque.jpg'

// The same on all of them.
const HERE = { journeyId: 'chefchaouen', checked: '2026-12-20', status: 'published' }

const kasbah = { ...HERE, stopId: 'kasbah', stage: 'departure' }
const blueLanes = { ...HERE, stopId: 'blueLanes', stage: 'discovery' }
const rasElMaa = { ...HERE, stopId: 'rasElMaa', stage: 'build' }
const spanishMosque = { ...HERE, stopId: 'spanishMosque', stage: 'peak' }
const plazaEvening = { ...HERE, stopId: 'plazaEvening', stage: 'afterglow' }

// Where things were looked up.
const MAP = 'https://www.openstreetmap.org'
const TOWN = 'https://en.wikipedia.org/wiki/Chefchaouen'
const TEA = 'https://en.wikipedia.org/wiki/Maghrebi_mint_tea'

export default [
  // --- The Kasbah ---
  {
    ...kasbah,
    id: 'chaouen-kasbah-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Sit in the kasbah’s garden, and let one cat come to you.',
    sources: [],
  },
  {
    ...kasbah,
    id: 'chaouen-kasbah-cultural-moment',
    category: 'culturalMoment',
    title: 'Who came here',
    body: 'Many of the families who built this town were Muslims and Jews who’d been driven out of Spain. Look for whitewashed walls, tiled roofs and small courtyards. They were building the home they’d lost.',
    sources: [TOWN],
  },
  {
    ...kasbah,
    id: 'chaouen-kasbah-look-closer',
    category: 'lookCloser',
    title: 'Eight sides',
    body: 'Find the minaret beside the square, and count its sides. Most in Morocco have four. This one has eight.',
    sources: [
      'https://en.wikipedia.org/wiki/Great_Mosque_of_Chefchaouen',
      'https://en.wikipedia.org/wiki/Minaret',
    ],
  },
  {
    ...kasbah,
    id: 'chaouen-kasbah-good-to-know',
    category: 'goodToKnow',
    title: 'Going in, and toilets',
    body: 'There’s a small fee for the kasbah, and prices we found didn’t agree, so have some cash. The mosque’s only for Muslims. There are toilets less than a minute southwest.',
    sources: [MAP, 'https://en.wikipedia.org/wiki/Great_Mosque_of_Chefchaouen'],
  },

  // --- The Blue Lanes ---
  {
    ...blueLanes,
    id: 'chaouen-blue-lanes-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Put the map away, and turn wherever it’s bluer. You can’t get lost for long.',
    sources: [],
  },
  {
    ...blueLanes,
    id: 'chaouen-blue-lanes-lead-couple',
    lead: true,
    category: 'momentTogether',
    groups: ['Couple'],
    body: 'One of you lead with your eyes open, and the other follow with theirs closed. Ten steps, then swap.',
    sources: [],
  },
  {
    ...blueLanes,
    id: 'chaouen-blue-lanes-look-closer',
    category: 'lookCloser',
    title: 'It goes over the steps, too',
    body: 'Look at the bottom of the walls, where the paint runs out over the ground. Then look at the corners, where years of coats have made them round.',
    sources: [],
  },
  {
    ...blueLanes,
    id: 'chaouen-blue-lanes-taste-local',
    category: 'tasteLocal',
    title: 'Goat’s cheese',
    body: 'It’s called jben, and the hills here are known for it. Look for soft, white rounds wrapped in palm leaves, and have it with bread, olives or honey.',
    sources: ['https://www.fondazioneslowfood.com/en/ark-of-taste-slow-food/chefchaouen-goats-jben/'],
  },
  {
    ...blueLanes,
    id: 'chaouen-blue-lanes-good-to-know',
    category: 'goodToKnow',
    title: 'Paid photo spots',
    body: 'Some corners have been decorated for photos, and you’ll be asked to pay. That’s fine, but you can find a better wall yourself, for nothing, two turns away.',
    sources: [MAP],
  },

  // --- Ras el-Maa ---
  {
    ...rasElMaa,
    id: 'chaouen-ras-el-maa-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Sit with your feet in the water until you can’t feel them.',
    sources: [],
  },
  {
    ...rasElMaa,
    id: 'chaouen-ras-el-maa-moment-together',
    category: 'momentTogether',
    title: 'One orange juice, cold',
    body: 'The cafés by the stream keep their bottles in the water. Have something to drink, and stay much longer than you meant to.',
    sources: [],
  },
  {
    ...rasElMaa,
    id: 'chaouen-ras-el-maa-good-to-know',
    category: 'goodToKnow',
    title: 'Before the climb',
    body: 'The path to the mosque starts across the bridge. It’s uphill, with no shade, so fill your bottle and go to the toilet here: there’s a paid one about a minute southwest.',
    sources: [MAP],
  },

  // --- The Spanish Mosque ---
  {
    ...spanishMosque,
    id: 'chaouen-spanish-mosque-lead',
    lead: true,
    category: 'quietMoment',
    body: 'When the call to prayer starts, stop whatever you’re doing. It comes from several places at once.',
    sources: [],
  },
  {
    ...spanishMosque,
    id: 'chaouen-spanish-mosque-photo-spot',
    category: 'photoSpot',
    title: 'All of it at once',
    body: 'The whole blue town, poured down the side of the mountain.',
    photo: {
      src: spanishMosqueSpot,
      alt: 'Chefchaouen from the Spanish Mosque, hundreds of white and pale blue houses covering a green hillside below the mountains',
      author: 'YoTuT',
      license: 'CC BY 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
      source: 'https://commons.wikimedia.org/wiki/File:Chefchaouen,_Morocco_(5410143066)_(4).jpg',
    },
    guide: {
      stand: 'On the wall in front of the mosque, or the bank just below it.',
      face: 'West, across the valley to the town.',
      frame: 'Fill the picture with houses, and leave only a strip of mountain along the top.',
      camera: 'Zoom in to 2×, and the blue gets much bluer.',
      light: 'The last hour before sunset, when the light’s soft, until the first lamps come on.',
      access: 'It’s a rough, uphill path, about 20 minutes from the river. Bring a torch for the way down.',
    },
    place: {
      name: 'The Spanish Mosque',
      point: { lat: 35.165593, lng: -5.255748 },
      from: 'OpenStreetMap, checked against photos taken there',
      checked: '2026-12-20',
      approach: 'Follow the path up from the river to the white mosque on the hill. The wall’s on the side facing the town.',
    },
    sources: [
      'https://commons.wikimedia.org/wiki/File:Chefchaouen,_Morocco_(5410143066)_(4).jpg',
      'https://www.openstreetmap.org',
    ],
  },
  {
    ...spanishMosque,
    id: 'chaouen-spanish-mosque-look-closer',
    category: 'lookCloser',
    title: 'Find your own way',
    body: 'From up here, trace today’s walk: the square, the lanes, and the line of trees where the water comes down.',
    sources: [MAP],
  },
  {
    ...spanishMosque,
    id: 'chaouen-spanish-mosque-good-to-know',
    category: 'goodToKnow',
    title: 'Coming down',
    body: 'It gets dark quickly, and there aren’t any lights on the path, so bring a torch. You may be offered hashish on the way. It’s illegal. Say no, thank you, and keep walking.',
    sources: ['https://en.wikipedia.org/wiki/Cannabis_in_Morocco'],
  },

  // --- Outa el-Hammam at Night ---
  {
    ...plazaEvening,
    id: 'chaouen-plaza-evening-lead',
    lead: true,
    category: 'culturalMoment',
    body: 'Let the waiter pour. The higher the pot, the better the tea.',
    sources: [TEA],
  },
  {
    ...plazaEvening,
    id: 'chaouen-plaza-evening-taste-local',
    category: 'tasteLocal',
    title: 'Three glasses',
    body: 'There’s an old saying about mint tea. The first glass is bitter like life, the second’s strong like love, and the third is gentle. So don’t stop at one.',
    sources: [TEA],
  },
  {
    ...plazaEvening,
    id: 'chaouen-plaza-evening-memory-keeping',
    category: 'memoryKeeping',
    title: 'The name of the blue',
    body: 'Each of you invent a name for the bluest blue you saw today. Write them both down.',
    sources: [],
  },
]
