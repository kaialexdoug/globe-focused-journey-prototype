// What to do at each stop of the Lake Louise journey (aiJourneys/banff.js),
// for While You're Here (whileHere.js says how these are written, and how
// they're picked). Looked up in December 2026, at the `sources` on each one.
// Nobody from Unfold has checked them on the spot.

import lakeLouiseSpot from '../assets/journey/banff/photo-spot-lake-louise.jpg'
import bigBeehiveSpot from '../assets/journey/banff/photo-spot-big-beehive.jpg'

// The same on all of them.
const HERE = { journeyId: 'banff', checked: '2026-12-20', status: 'published' }

const lakeLouise = { ...HERE, stopId: 'lakeLouise', stage: 'departure' }
const mirrorLake = { ...HERE, stopId: 'mirrorLake', stage: 'discovery' }
const lakeAgnes = { ...HERE, stopId: 'lakeAgnes', stage: 'build' }
const bigBeehive = { ...HERE, stopId: 'bigBeehive', stage: 'peak' }
const backToLouise = { ...HERE, stopId: 'backToLouise', stage: 'afterglow' }

// Where things were looked up.
const MAP = 'https://www.openstreetmap.org'
const LAKE = 'https://en.wikipedia.org/wiki/Lake_Louise_(Alberta)'
const SHUTTLE = 'https://parks.canada.ca/pn-np/ab/banff/visit/parkbus/louise'
const TEA = 'https://www.lakeagnesteahouse.com/'

export default [
  // --- Lake Louise ---
  {
    ...lakeLouise,
    id: 'banff-lake-louise-lead',
    lead: true,
    category: 'momentTogether',
    body: 'Everybody guess how long it’ll take to get up there. Write it down. Loser carries the bag back.',
    sources: [],
  },
  {
    ...lakeLouise,
    id: 'banff-lake-louise-photo-spot',
    category: 'photoSpot',
    title: 'The whole mountain, twice',
    body: 'Before the wind gets up, the lake’s a mirror, and the glacier’s in it upside down.',
    photo: {
      src: lakeLouiseSpot,
      alt: 'Victoria Glacier and dark mountain slopes reflected perfectly in the still water of Lake Louise in early morning light',
      author: 'Sheila Sund',
      license: 'CC BY 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
      source: 'https://commons.wikimedia.org/wiki/File:Mirror_(14707425279).jpg',
    },
    guide: {
      stand: 'On the shore in front of the hotel, right down by the water.',
      face: 'Southwest, along the lake to the glacier.',
      frame: 'Put the far shore exactly across the middle.',
      camera: 'Get your phone as low as you can, close to the water.',
      light: 'The first hour after sunrise. By mid-morning, there’s a breeze and canoes.',
      access: 'A flat, paved path, and then a few rocks.',
    },
    place: {
      name: 'The lakeshore',
      point: { lat: 51.416413, lng: -116.217107 },
      from: 'The photographer’s own position, checked against OpenStreetMap',
      checked: '2026-12-20',
      approach: 'Walk along the path in front of the hotel, with the water on your left, and stop before the trees begin.',
    },
    sources: [
      'https://commons.wikimedia.org/wiki/File:Mirror_(14707425279).jpg',
      'https://www.openstreetmap.org',
    ],
  },
  {
    ...lakeLouise,
    id: 'banff-lake-louise-cultural-moment',
    category: 'culturalMoment',
    title: 'Its first name',
    body: 'Long before there was a princess, the Stoney Nakoda people called this the Lake of the Little Fishes. Say that one today, and see if you look at it differently.',
    sources: [LAKE],
  },
  {
    ...lakeLouise,
    id: 'banff-lake-louise-good-to-know',
    category: 'goodToKnow',
    title: 'Getting here, and toilets',
    body: 'Parking by the lake is expensive, and fills up early. Most people book the Parks Canada shuttle, which runs from May to October. There are accessible toilets about 3 minutes northeast.',
    cost: 'Park entry $12.25 an adult a day, free for under 18s.',
    sources: [
      SHUTTLE,
      'https://parks.canada.ca/pn-np/ab/banff/visit/tarifs-fees',
      'https://dailyhive.com/edmonton/lake-louise-parking-fee-2026',
      MAP,
    ],
  },

  // --- Mirror Lake ---
  {
    ...mirrorLake,
    id: 'banff-mirror-lake-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Nobody throws a stone until everybody’s seen the reflection.',
    sources: [],
  },
  {
    ...mirrorLake,
    id: 'banff-mirror-lake-look-closer',
    category: 'lookCloser',
    title: 'Listen for the whistle',
    body: 'If you hear something like a referee up in the rocks, it’s a hoary marmot, telling the others about you. They’re as big as a fat cat.',
    sources: ['https://en.wikipedia.org/wiki/Hoary_marmot'],
  },
  {
    ...mirrorLake,
    id: 'banff-mirror-lake-good-to-know',
    category: 'goodToKnow',
    title: 'In winter and spring',
    body: 'There’s avalanche danger on this trail when there’s snow, so check the trail report before you set off, and turn round here if you’re not sure.',
    sources: [
      'https://parks.canada.ca/pn-np/ab/banff/activ/randonnee-hiking/etat-sentiers-trail-conditions',
    ],
  },

  // --- Lake Agnes Tea House ---
  {
    ...lakeAgnes,
    id: 'banff-lake-agnes-lead',
    lead: true,
    category: 'tasteLocal',
    body: 'One of you order for everybody, and don’t tell them what’s coming.',
    sources: [TEA],
  },
  {
    ...lakeAgnes,
    id: 'banff-lake-agnes-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'No electricity',
    body: 'Everything you’re eating was made by hand, up here, without any power. Even the windows and tables are from the first tea house.',
    sources: [TEA, 'https://en.wikipedia.org/wiki/Lake_Agnes_Tea_House'],
  },
  {
    ...lakeAgnes,
    id: 'banff-lake-agnes-look-closer',
    category: 'lookCloser',
    title: 'The bird that never forgets',
    body: 'A grey bird with black wings may come to look at your lunch. It’s a Clark’s nutcracker. It buries pine seeds by the thousand each autumn, and remembers where they are. Don’t feed it: it’s doing fine.',
    sources: ['https://en.wikipedia.org/wiki/Clark%27s_nutcracker'],
  },
  {
    ...lakeAgnes,
    id: 'banff-lake-agnes-good-to-know',
    category: 'goodToKnow',
    title: 'When it’s open',
    body: 'It’s only open in the warm months, and you can’t book, so there’s often a queue by late morning. Bring some cash, and take your rubbish back down.',
    time: '8 AM to 4 PM, early June to early October.',
    sources: [TEA],
  },

  // --- The Big Beehive ---
  {
    ...bigBeehive,
    id: 'banff-big-beehive-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Whoever gets there first, don’t say anything. Let the others see it for themselves.',
    sources: [],
  },
  {
    ...bigBeehive,
    id: 'banff-big-beehive-photo-spot',
    category: 'photoSpot',
    title: 'You started down there',
    body: 'The lake, the colour of toothpaste, with the enormous hotel shrunk to a dot at the end of it.',
    photo: {
      src: bigBeehiveSpot,
      alt: 'Lake Louise from the top of the Big Beehive, bright turquoise in a valley of dark forest, with the hotel tiny at its end',
      author: 'Christoph Strässler',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      source: 'https://commons.wikimedia.org/wiki/File:Lake_Louise_seen_from_the_Big_Beehive,_Banff_National_Park,_Canada_(54881218746).jpg',
    },
    guide: {
      stand: 'By the little shelter at the top, a good few steps back from the edge.',
      face: 'Northeast, down to the hotel.',
      frame: 'Get the whole lake in from corner to corner, with the hotel at one end.',
      camera: 'The wide lens first. Then zoom in on the hotel, and send that one to whoever stayed behind.',
      light: 'Late morning to early afternoon, when the sun’s high and the water’s brightest.',
      access: 'It’s a very long drop, with no fence. No group photos near the edge, and nobody walks backwards.',
    },
    place: {
      name: 'Big Beehive shelter',
      point: { lat: 51.414557, lng: -116.243432 },
      from: 'OpenStreetMap, checked against photos taken there',
      checked: '2026-12-20',
      approach: 'At the top of the switchbacks, turn left and follow the path along the ridge to the wooden shelter.',
    },
    sources: [
      'https://commons.wikimedia.org/wiki/File:Lake_Louise_seen_from_the_Big_Beehive,_Banff_National_Park,_Canada_(54881218746).jpg',
      'https://www.openstreetmap.org',
    ],
  },
  {
    ...bigBeehive,
    id: 'banff-big-beehive-look-closer',
    category: 'lookCloser',
    title: 'Trees that turn gold',
    body: 'In late September, look for trees like Christmas trees that have gone bright yellow. They’re larches, and they’re one of the few that drop their needles for the winter.',
    sources: ['https://en.wikipedia.org/wiki/Larix_lyallii'],
  },
  {
    ...bigBeehive,
    id: 'banff-big-beehive-moment-together',
    category: 'momentTogether',
    title: 'Phone a friend',
    body: 'Get out the guesses from this morning, and find out who won.',
    sources: [],
  },

  // --- Back to the Lake ---
  {
    ...backToLouise,
    id: 'banff-back-to-louise-lead',
    lead: true,
    category: 'momentTogether',
    body: 'Point at the top, and say it out loud: we were up there.',
    sources: [],
  },
  {
    ...backToLouise,
    id: 'banff-back-to-louise-memory-keeping',
    category: 'memoryKeeping',
    title: 'One rule for next time',
    body: 'Everyone add one rule for the group’s next walk. Write them on one phone, and send them round.',
    sources: [],
  },
  {
    ...backToLouise,
    id: 'banff-back-to-louise-explore-more',
    category: 'exploreMore',
    title: 'Out on the water',
    body: 'If you’ve any legs left, or rather arms, there are canoes to rent in summer, at the boathouse on the north side.',
    sources: [LAKE],
  },
]
