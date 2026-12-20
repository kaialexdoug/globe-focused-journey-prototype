// What to do at each stop of the Stillwater journey
// (aiJourneys/stillwater.js), for While You're Here (whileHere.js says how
// these are written, and how they're picked). Looked up in December 2026, at
// the `sources` on each one. Nobody from Unfold has checked them on the spot.

import stillwaterLiftBridgeSpot from '../assets/journey/stillwater/photo-spot-stillwater-lift-bridge.jpg'

// The same on all of them.
const HERE = { journeyId: 'stillwater', checked: '2026-12-20', status: 'published' }

const lowellPark = { ...HERE, stopId: 'lowellPark', stage: 'departure' }
const stillwaterMainStreet = { ...HERE, stopId: 'stillwaterMainStreet', stage: 'discovery' }
const stillwaterCourthouse = { ...HERE, stopId: 'stillwaterCourthouse', stage: 'build' }
const wardensHouse = { ...HERE, stopId: 'wardensHouse', stage: 'detour' }
const stillwaterLiftBridge = { ...HERE, stopId: 'stillwaterLiftBridge', stage: 'peak' }
const stillwaterRiverfront = { ...HERE, stopId: 'stillwaterRiverfront', stage: 'afterglow' }

// Where things were looked up.
const MAP = 'https://www.openstreetmap.org'
const TOWN = 'https://en.wikipedia.org/wiki/Stillwater,_Minnesota'
const BOOM = 'https://en.wikipedia.org/wiki/St._Croix_Boom_Site'
const WARDEN = 'https://en.wikipedia.org/wiki/Warden%27s_House_Museum'
const COURTHOUSE = 'https://en.wikipedia.org/wiki/Washington_County_Courthouse_(Minnesota)'
const LIFTS = 'https://www.dot.state.mn.us/stillwaterliftbridge/index.html'

export default [
  // --- Lowell Park ---
  {
    ...lowellPark,
    id: 'still-lowell-park-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Sit with your feet pointing at the water, and watch the river going nowhere in a hurry.',
    sources: [],
  },
  {
    ...lowellPark,
    id: 'still-lowell-park-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'Fifteen miles of logs',
    body: 'Try to picture it: in a busy summer, logs waiting to be sorted could back up for 15 miles along this river. Each one had its owner’s mark cut into it, like a brand on a cow.',
    sources: [BOOM],
  },
  {
    ...lowellPark,
    id: 'still-lowell-park-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'There are accessible ones in the park, about a minute southwest.',
    sources: [MAP],
  },

  // --- Main Street ---
  {
    ...stillwaterMainStreet,
    id: 'still-stillwater-main-street-lead',
    lead: true,
    category: 'familyMission',
    body: 'Everybody gets 10 minutes and five dollars in an antique shop. Meet outside, and explain yourselves.',
    sources: [],
  },
  {
    ...stillwaterMainStreet,
    id: 'still-stillwater-main-street-lead-solo',
    lead: true,
    category: 'lookCloser',
    groups: ['Solo'],
    body: 'Find a book somebody’s written in, and read what they said.',
    sources: [],
  },
  {
    ...stillwaterMainStreet,
    id: 'still-stillwater-main-street-look-closer',
    category: 'lookCloser',
    title: 'Look above the shop signs',
    body: 'The shops change, but the second floors haven’t. Look up for the dates and names the lumber money left in the brick.',
    sources: [TOWN],
  },
  {
    ...stillwaterMainStreet,
    id: 'still-stillwater-main-street-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'There are accessible ones about 2 minutes north, by the river.',
    sources: [MAP],
  },

  // --- Historic Courthouse ---
  {
    ...stillwaterCourthouse,
    id: 'still-stillwater-courthouse-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Catch your breath on the steps. You’ve just climbed 100 years.',
    sources: [COURTHOUSE],
  },
  {
    ...stillwaterCourthouse,
    id: 'still-stillwater-courthouse-look-closer',
    category: 'lookCloser',
    title: 'The oldest of them all',
    body: 'Walk all the way around the outside. It cost $60,000 in 1870, and it’s still one of the oldest courthouses standing in Minnesota.',
    sources: [COURTHOUSE],
  },
  {
    ...stillwaterCourthouse,
    id: 'still-stillwater-courthouse-good-to-know',
    category: 'goodToKnow',
    title: 'Check before you go in',
    body: 'It’s used for weddings and events, so it isn’t always open to look around. The nearest public restrooms are back down the hill, about 4 minutes away.',
    sources: [MAP],
  },

  // --- Warden’s House Museum (the detour) ---
  {
    ...wardensHouse,
    id: 'still-wardens-house-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Ask which rooms the warden’s children slept in. They grew up next door to bank robbers.',
    sources: [WARDEN],
  },
  {
    ...wardensHouse,
    id: 'still-wardens-house-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'Things the Youngers left',
    body: 'Among the rooms, look for things that belonged to the Younger brothers. They were here for a robbery that went wrong in Northfield, in 1876.',
    sources: [WARDEN, 'https://en.wikipedia.org/wiki/Cole_Younger'],
  },
  {
    ...wardensHouse,
    id: 'still-wardens-house-good-to-know',
    category: 'goodToKnow',
    title: 'Opening times',
    body: 'It’s a small museum run by the county’s historical society, and it isn’t open every day, so check before you walk up. There are 14 rooms to see.',
    sources: [WARDEN, 'https://wchsmn.org/museums/wardens-house/'],
  },

  // --- Stillwater Lift Bridge ---
  {
    ...stillwaterLiftBridge,
    id: 'still-stillwater-lift-bridge-lead-couple-romantic',
    lead: true,
    category: 'momentTogether',
    groups: ['Couple'],
    moods: ['Romantic'],
    body: 'One of you stand in Minnesota, the other in Wisconsin. Then kiss across the line.',
    sources: [],
  },
  {
    ...stillwaterLiftBridge,
    id: 'still-stillwater-lift-bridge-lead',
    lead: true,
    category: 'momentTogether',
    body: 'Stand in two states at the same time, and wave at somebody on a boat.',
    sources: [],
  },
  {
    ...stillwaterLiftBridge,
    id: 'still-stillwater-lift-bridge-photo-spot',
    category: 'photoSpot',
    title: 'The bridge, going up',
    body: 'The middle of the old bridge in the air, and a riverboat slipping through underneath.',
    photo: {
      src: stillwaterLiftBridgeSpot,
      alt: 'The Stillwater Lift Bridge with its middle raised, a red and white paddleboat passing beneath it on the St. Croix, and stone posts along the riverside lawn',
      author: 'McGhiever',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      source: 'https://commons.wikimedia.org/wiki/File:Stillwater_Lift_Bridge_lowering.jpg',
    },
    guide: {
      stand: 'On the riverside walk south of the bridge, by the stone posts.',
      face: 'North-northeast, up the river.',
      frame: 'Keep both towers in, and let the line of posts lead your eye toward them.',
      camera: 'Zoom in a little, 1.5× to 2×, until the bridge fills the width.',
      light: 'Late morning to afternoon, with the sun behind you. From early May to late October, it can lift every half hour if boats are waiting.',
      access: 'A flat, paved path.',
    },
    place: {
      name: 'Riverside walk',
      point: { lat: 45.055007, lng: -92.803391 },
      from: 'The photographer’s own position, checked against OpenStreetMap',
      checked: '2026-12-20',
      approach: 'From the bridge, follow the river south for about 3 minutes, along the walk with the stone posts. Then turn around.',
    },
    sources: [
      'https://commons.wikimedia.org/wiki/File:Stillwater_Lift_Bridge_lowering.jpg',
      'https://www.openstreetmap.org',
    ],
  },
  {
    ...stillwaterLiftBridge,
    id: 'still-stillwater-lift-bridge-explore-more',
    category: 'exploreMore',
    title: 'Keep going into Wisconsin',
    body: 'The path doesn’t stop at the bridge. It goes on through Wisconsin and back over the river on the new highway bridge, in a loop of nearly five miles. It’s good on a bike.',
    sources: [LIFTS],
  },
  {
    ...stillwaterLiftBridge,
    id: 'still-stillwater-lift-bridge-good-to-know',
    category: 'goodToKnow',
    title: 'When it goes up',
    body: 'From early May to late October, the middle can go up every half hour if there are boats waiting. The nearest accessible restrooms are about 4 minutes west, in Lowell Park.',
    sources: [LIFTS, MAP],
  },

  // --- The Riverfront at Dusk ---
  {
    ...stillwaterRiverfront,
    id: 'still-stillwater-riverfront-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Don’t check the time. The lights will tell you.',
    sources: [],
  },
  {
    ...stillwaterRiverfront,
    id: 'still-stillwater-riverfront-lead-friends',
    lead: true,
    category: 'momentTogether',
    groups: ['Friends / Group'],
    body: 'Everybody say the best thing somebody else did today.',
    sources: [],
  },
  {
    ...stillwaterRiverfront,
    id: 'still-stillwater-riverfront-look-closer',
    category: 'lookCloser',
    title: 'Sounds over water',
    body: 'Once it’s dark, listen. You can hear people talking on boats you can’t even see.',
    sources: [],
  },
  {
    ...stillwaterRiverfront,
    id: 'still-stillwater-riverfront-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'The nearest are less than a minute’s walk south.',
    sources: [MAP],
  },
]
