// What to do at each stop of the Taylors Falls journey
// (aiJourneys/taylorsFalls.js), for While You're Here (whileHere.js says how
// these are written, and how they're picked). Looked up in December 2026, at
// the `sources` on each one. Nobody from Unfold has checked them on the spot.

import dallesOfTheStCroixSpot from '../assets/journey/taylors-falls/photo-spot-dalles-of-the-st-croix.jpg'

// The same on all of them.
const HERE = { journeyId: 'taylorsFalls', checked: '2026-12-20', status: 'published' }

const angelHill = { ...HERE, stopId: 'angelHill', stage: 'departure' }
const benchStreet = { ...HERE, stopId: 'benchStreet', stage: 'discovery' }
const glacialPotholes = { ...HERE, stopId: 'glacialPotholes', stage: 'build' }
const stCroixRiverboat = { ...HERE, stopId: 'stCroixRiverboat', stage: 'detour' }
const dallesOfTheStCroix = { ...HERE, stopId: 'dallesOfTheStCroix', stage: 'peak' }
const franconia = { ...HERE, stopId: 'franconia', stage: 'afterglow' }

// Where things were looked up.
const MAP = 'https://www.openstreetmap.org'
const TOWN = 'https://en.wikipedia.org/wiki/Taylors_Falls,_Minnesota'
const FOLSOM = 'https://www.mnhs.org/folsomhouse'
const INTERSTATE = 'https://en.wikipedia.org/wiki/Interstate_State_Park'
const BOAT = 'https://taylorsfallsboat.com/'
const FRANCONIA = 'https://www.franconia.org/visit/'

export default [
  // --- Angel Hill ---
  {
    ...angelHill,
    id: 'taylors-angel-hill-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Choose the house you’d have written home from. Then decide what you’d have said about the winters.',
    sources: [],
  },
  {
    ...angelHill,
    id: 'taylors-angel-hill-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'Minnesota’s oldest schoolhouse',
    body: 'A couple of minutes from the Folsom House is a small white building from 1852. It’s the oldest public schoolhouse in the state.',
    sources: [TOWN, MAP],
  },
  {
    ...angelHill,
    id: 'taylors-angel-hill-good-to-know',
    category: 'goodToKnow',
    title: 'Inside the Folsom House',
    body: 'It opens for guided tours in the warm months, not every day, so check first. The nearest restrooms are down by the river, about 5 minutes away.',
    cost: 'Free. Donations are welcome.',
    sources: [FOLSOM, MAP],
  },

  // --- Bench Street ---
  {
    ...benchStreet,
    id: 'taylors-bench-street-lead',
    lead: true,
    category: 'tasteLocal',
    body: 'Buy something to eat that’ll still be good after being sat on. You’ll want it at the river.',
    sources: [],
  },
  {
    ...benchStreet,
    id: 'taylors-bench-street-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'Spend a night in jail',
    body: 'Up the side street is the town’s old jail, built in 1884, with walls made of boards stacked flat, one on top of another. It’s a bed and breakfast now.',
    sources: [
      'https://pjefamilyresearch.blogspot.com/2015/07/on-this-date-in-minnesota-history-july_15.html',
      MAP,
    ],
  },
  {
    ...benchStreet,
    id: 'taylors-bench-street-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'There aren’t any public ones on the street. The nearest are about 5 minutes south, in the state park.',
    sources: [MAP],
  },

  // --- Glacial Potholes ---
  {
    ...glacialPotholes,
    id: 'taylors-glacial-potholes-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Put your hand flat on the wall of a pothole. It’s smooth as a bowl, and it was made by a whirlpool.',
    sources: [INTERSTATE],
  },
  {
    ...glacialPotholes,
    id: 'taylors-glacial-potholes-lead-family',
    lead: true,
    category: 'familyMission',
    groups: ['Family'],
    body: 'Find a pothole for every person in your family, from smallest to biggest.',
    sources: [INTERSTATE],
  },
  {
    ...glacialPotholes,
    id: 'taylors-glacial-potholes-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'The ones you can’t see',
    body: 'Some of the holes are still full of water or mud, and nobody knows how deep they are. Find one, and guess.',
    sources: [INTERSTATE],
  },
  {
    ...glacialPotholes,
    id: 'taylors-glacial-potholes-good-to-know',
    category: 'goodToKnow',
    title: 'Edges and restrooms',
    body: 'There are cliffs and deep holes close to the path, and the rock’s slippery when wet. The restrooms are right by the start of the trail. You need a state park vehicle permit to park.',
    sources: [MAP, 'https://www.dnr.state.mn.us/state_parks/fees.html'],
  },

  // --- A Boat on the St. Croix (the detour) ---
  {
    ...stCroixRiverboat,
    id: 'taylors-st-croix-riverboat-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Stop taking photos at the narrowest part. Just look up.',
    sources: [],
  },
  {
    ...stCroixRiverboat,
    id: 'taylors-st-croix-riverboat-good-to-know',
    category: 'goodToKnow',
    title: 'Tickets and seasons',
    body: 'The boats run in the warm months, and a daily trip is about 80 minutes. Check the times before you come, because they change with the season. The restrooms are beside the dock.',
    time: 'About 80 minutes.',
    sources: [BOAT, MAP],
  },

  // --- The Dalles of the St. Croix ---
  {
    ...dallesOfTheStCroix,
    id: 'taylors-dalles-of-the-st-croix-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Find somewhere flat to sit, well back from the edge, and let the river do the talking.',
    sources: [],
  },
  {
    ...dallesOfTheStCroix,
    id: 'taylors-dalles-of-the-st-croix-photo-spot',
    category: 'photoSpot',
    title: 'From the top of the other side',
    body: 'The whole gorge from Summit Rock, on the Wisconsin bank, with the riverboat down where you were.',
    photo: {
      src: dallesOfTheStCroixSpot,
      alt: 'The St. Croix River from Summit Rock in fall, with a white riverboat at its landing, the highway bridge, and hills of orange and gold trees',
      author: 'mjdemay',
      license: 'CC BY-SA 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
      source: 'https://commons.wikimedia.org/wiki/File:Taylors_Falls_Fall_Scenery_-_panoramio.jpg',
    },
    guide: {
      stand: 'On Summit Rock, in Wisconsin’s half of the park. It’s the highest point on these bluffs.',
      face: 'North, up the river toward the bridge.',
      frame: 'Let the river run up the middle, and keep the boat in, to show how big the cliffs are.',
      camera: 'Zoom in to about 2× to pull the bridge closer.',
      light: 'Late morning, when the sun gets down into the gorge. This one was taken in mid-October.',
      access: 'A half-mile loop, rocky and uneven, with stone stairs and a long drop. Wisconsin asks for its own vehicle sticker.',
    },
    place: {
      name: 'Summit Rock',
      point: { lat: 45.397812, lng: -92.650692 },
      from: 'OpenStreetMap, checked against photos taken there',
      checked: '2026-12-20',
      approach: 'It’s on the other bank, so drive over the Highway 8 bridge to Wisconsin’s Interstate State Park. From the parking area, follow the signs for the Summit Rock Trail.',
    },
    sources: [
      'https://commons.wikimedia.org/wiki/File:Taylors_Falls_Fall_Scenery_-_panoramio.jpg',
      'https://dnr.wisconsin.gov/topic/parks/interstate/recreation/hiking',
      'https://www.openstreetmap.org',
    ],
  },
  {
    ...dallesOfTheStCroix,
    id: 'taylors-dalles-of-the-st-croix-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'The world’s worst traffic jam',
    body: 'In 1886, the river below you was jammed solid with logs for three miles. Dynamite didn’t shift it, and neither did steamboats. It took 175 men six weeks, working around the clock under electric lights.',
    sources: [INTERSTATE],
  },
  {
    ...dallesOfTheStCroix,
    id: 'taylors-dalles-of-the-st-croix-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'The nearest are about 3 minutes northeast, by the river.',
    sources: [MAP],
  },

  // --- Franconia Sculpture Park ---
  {
    ...franconia,
    id: 'taylors-franconia-lead-playful-family',
    lead: true,
    category: 'familyMission',
    groups: ['Family'],
    moods: ['Playful'],
    body: 'Give one sculpture a new name. Everybody votes.',
    sources: [],
  },
  {
    ...franconia,
    id: 'taylors-franconia-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Read the title last. Decide what you think it is first.',
    sources: [],
  },
  {
    ...franconia,
    id: 'taylors-franconia-cultural-moment',
    category: 'culturalMoment',
    title: 'Meet somebody making one',
    body: 'Artists live and work here for part of the year. If you hear hammering or see sparks, go and watch from a safe distance. Most of them don’t mind a question.',
    sources: ['https://en.wikipedia.org/wiki/Franconia_Sculpture_Park'],
  },
  {
    ...franconia,
    id: 'taylors-franconia-good-to-know',
    category: 'goodToKnow',
    title: 'Long grass, and golf carts',
    body: 'Wear shoes you don’t mind getting wet. If walking’s hard, you can rent a golf cart for $20, from mid-April to mid-October.',
    time: '8 AM to 8 PM, every day.',
    cost: 'Free. Donations are welcome.',
    sources: [FRANCONIA],
  },
]
