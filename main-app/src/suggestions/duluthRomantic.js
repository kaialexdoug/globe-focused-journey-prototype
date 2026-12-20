// What to do at each stop of the Duluth journey
// (aiJourneys/duluthRomantic.js), for While You're Here (whileHere.js says how
// these are written, and how they're picked). Looked up in December 2026, at
// the `sources` on each one. Nobody from Unfold has checked them on the spot.

import hawkRidgeSpot from '../assets/journey/duluth-romantic/photo-spot-hawk-ridge.jpg'

// The same on all of them.
const HERE = { journeyId: 'duluthRomantic', checked: '2026-12-20', status: 'published' }

const lesterRiverMouth = { ...HERE, stopId: 'lesterRiverMouth', stage: 'departure' }
const lesterPark = { ...HERE, stopId: 'lesterPark', stage: 'discovery' }
const sevenBridgesRoad = { ...HERE, stopId: 'sevenBridgesRoad', stage: 'build' }
const hawkRidge = { ...HERE, stopId: 'hawkRidge', stage: 'peak' }
const brightonBeach = { ...HERE, stopId: 'brightonBeach', stage: 'afterglow' }

// Where things were looked up.
const MAP = 'https://www.openstreetmap.org'
const LESTER = 'https://duluthmn.gov/parks/parks-listing/lester-park/'
const HAWKS = 'https://www.hawkridge.org/plan-your-visit/visitors-guide/'
const BEACH = 'https://duluthmn.gov/parks/parks-listing/brighton-beach-park-kitchi-gammi/'

export default [
  // --- The Lester River ---
  {
    ...lesterRiverMouth,
    id: 'dulrom-lester-river-mouth-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Stand where you can hear the river behind you and the lake in front of you.',
    sources: [],
  },
  {
    ...lesterRiverMouth,
    id: 'dulrom-lester-river-mouth-lead-couple',
    lead: true,
    category: 'momentTogether',
    groups: ['Couple'],
    body: 'Each find the other a stone. Keep it in your pocket until tonight.',
    sources: [],
  },
  {
    ...lesterRiverMouth,
    id: 'dulrom-lester-river-mouth-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'The nearest public ones are about 8 minutes’ walk northeast along the shore, at Brighton Beach, your last stop.',
    sources: [MAP],
  },

  // --- Lester Park ---
  {
    ...lesterPark,
    id: 'dulrom-lester-park-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Sit close enough to the water that you have to lean in to hear each other.',
    sources: [],
  },
  {
    ...lesterPark,
    id: 'dulrom-lester-park-look-closer',
    category: 'lookCloser',
    title: 'Water the color of tea',
    body: 'Look at the color of the river where it’s deep. It isn’t dirty. Rivers here soak through bogs and forest on their way, and come out brown, like tea.',
    sources: ['https://en.wikipedia.org/wiki/Blackwater_river'],
  },
  {
    ...lesterPark,
    id: 'dulrom-lester-park-good-to-know',
    category: 'goodToKnow',
    title: 'Paths and bikes',
    body: 'There are more than nine miles of trails in the park, and some are shared with mountain bikes. Listen for them, and step to one side.',
    sources: [LESTER],
  },

  // --- Seven Bridges Road ---
  {
    ...sevenBridgesRoad,
    id: 'dulrom-seven-bridges-road-lead',
    lead: true,
    category: 'momentTogether',
    body: 'On every bridge, tell each other one thing you’d never have guessed when you met.',
    sources: [],
  },
  {
    ...sevenBridgesRoad,
    id: 'dulrom-seven-bridges-road-lead-solo',
    lead: true,
    category: 'quietMoment',
    groups: ['Solo'],
    body: 'Stop on one bridge, switch off the engine, and roll down the windows.',
    sources: [],
  },
  {
    ...sevenBridgesRoad,
    id: 'dulrom-seven-bridges-road-good-to-know',
    category: 'goodToKnow',
    title: 'Narrow and twisting',
    body: 'It’s a small road with tight bends, and people walk and ride along it. Only stop where there’s room to pull right off. In winter, the upper part may not be plowed, so check first.',
    sources: [MAP],
  },

  // --- Hawk Ridge ---
  {
    ...hawkRidge,
    id: 'dulrom-hawk-ridge-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Lie back on the rock and look straight up for a full minute before you say anything.',
    sources: [],
  },
  {
    ...hawkRidge,
    id: 'dulrom-hawk-ridge-photo-spot',
    category: 'photoSpot',
    title: 'The edge of the lake',
    body: 'A sea of trees, then a real one. There’s nothing on the other side but sky.',
    photo: {
      src: hawkRidgeSpot,
      alt: 'The view from Hawk Ridge over miles of fall trees to the dark blue line of Lake Superior under a clear sky',
      author: 'Northfielder',
      license: 'CC BY 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
      source: 'https://commons.wikimedia.org/wiki/File:View_from_Hawk_Ridge,_Duluth,_MN_(29964026922).jpg',
    },
    guide: {
      stand: 'On the Overlook Trail, a minute down from the road.',
      face: 'Southeast, toward Lake Superior.',
      frame: 'Keep the horizon level, and give the sky more than half of the picture.',
      camera: 'A panorama, or the wide lens.',
      light: 'Late afternoon, with the sun behind you. This one was taken on October 1.',
      access: 'A rough path with steps, and bare rock that’s slippery when it’s wet.',
    },
    place: {
      name: 'Overlook Trail',
      point: { lat: 46.847027, lng: -92.031106 },
      from: 'The photographer’s own position, checked against OpenStreetMap',
      checked: '2026-12-20',
      approach: 'From the main overlook on the road, take the steps down onto the Overlook Trail. Stop where the trees open up.',
    },
    sources: [
      'https://commons.wikimedia.org/wiki/File:View_from_Hawk_Ridge,_Duluth,_MN_(29964026922).jpg',
      'https://www.openstreetmap.org',
    ],
  },
  {
    ...hawkRidge,
    id: 'dulrom-hawk-ridge-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'The day the sky was full',
    body: 'On September 15, 2003, the counters here saw 101,698 birds of prey go over in one day. Nearly all of them were broad-winged hawks, on their way to South America.',
    sources: [
      'https://midwestweekends.com/plan-a-trip/nature/birds-wildlife/hawk-watching-duluth/',
      'https://en.wikipedia.org/wiki/Broad-winged_hawk',
    ],
  },
  {
    ...hawkRidge,
    id: 'dulrom-hawk-ridge-cultural-moment',
    category: 'culturalMoment',
    title: 'Borrow their binoculars',
    body: 'In September and October, there are people here every day who know every shape in the sky. They’ll lend you binoculars for free, and tell you what you’re looking at.',
    time: '9 AM to 4 PM, September and October.',
    cost: 'Free. Donations are welcome.',
    sources: [HAWKS],
  },
  {
    ...hawkRidge,
    id: 'dulrom-hawk-ridge-good-to-know',
    category: 'goodToKnow',
    title: 'When to come',
    body: 'Hawks fly best in the middle of the day, from about 10 AM to 2 PM, and on days with a northwest wind. In the fall, there’s a portable restroom near the overlook.',
    sources: [
      HAWKS,
      'https://www.hmana.org/wp-content/uploads/2021/10/Hawk-Ridge-Bird-Observatory-Flyer.pdf',
    ],
  },

  // --- Brighton Beach ---
  {
    ...brightonBeach,
    id: 'dulrom-brighton-beach-lead-couple-romantic',
    lead: true,
    category: 'momentTogether',
    groups: ['Couple'],
    moods: ['Romantic'],
    body: 'Give back the stones from this morning. Keep them, or throw them in together.',
    sources: [],
  },
  {
    ...brightonBeach,
    id: 'dulrom-brighton-beach-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Find a flat rock that’s still warm from the sun, and stay on it until it isn’t.',
    sources: [],
  },
  {
    ...brightonBeach,
    id: 'dulrom-brighton-beach-look-closer',
    category: 'lookCloser',
    title: 'Lava under your feet',
    body: 'The big flat rocks here are old lava, smoothed by ice and waves. Run your hand over one, and look for little round holes where there were once bubbles of gas.',
    sources: ['https://en.wikipedia.org/wiki/Midcontinent_Rift_System'],
  },
  {
    ...brightonBeach,
    id: 'dulrom-brighton-beach-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms and picnics',
    body: 'There’s a public restroom in the park, and picnic tables and grills. It cools down fast when the sun’s gone, even in July.',
    cost: 'Free.',
    sources: [BEACH, MAP],
  },
]
