// What to do at each stop of the Miami Beach journey
// (aiJourneys/miamiBeach.js), for While You're Here (whileHere.js says how
// these are written, and how they're picked). Looked up in December 2026, at
// the `sources` on each one. Nobody from Unfold has checked them on the spot.

import southPointeParkSpot from '../assets/journey/miami-beach/photo-spot-south-pointe-park.jpg'

// The same on all of them.
const HERE = { journeyId: 'miamiBeach', checked: '2026-12-20', status: 'published' }

const lincolnRoad = { ...HERE, stopId: 'lincolnRoad', stage: 'departure' }
const espanolaWay = { ...HERE, stopId: 'espanolaWay', stage: 'discovery' }
const artDecoWelcomeCenter = { ...HERE, stopId: 'artDecoWelcomeCenter', stage: 'build' }
const wolfsonian = { ...HERE, stopId: 'wolfsonian', stage: 'detour' }
const colonyHotel = { ...HERE, stopId: 'colonyHotel', stage: 'peak' }
const southPointePark = { ...HERE, stopId: 'southPointePark', stage: 'afterglow' }

// Where things were looked up.
const MAP = 'https://www.openstreetmap.org'
const LINCOLN = 'https://en.wikipedia.org/wiki/Lincoln_Road'
const WOLF = 'https://wolfsonian.org/visit'

export default [
  // --- Lincoln Road ---
  {
    ...lincolnRoad,
    id: 'sobe-lincoln-road-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Don’t look in the windows. Look up, above the shop signs, where the old street still is.',
    sources: [LINCOLN],
  },
  {
    ...lincolnRoad,
    id: 'sobe-lincoln-road-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'A parking garage worth a detour',
    body: 'At the west end of the road, look for a parking garage with no outside walls, like a house of cards. It’s by Herzog & de Meuron, who are better known for museums and stadiums.',
    sources: ['https://en.wikipedia.org/wiki/1111_Lincoln_Road'],
  },
  {
    ...lincolnRoad,
    id: 'sobe-lincoln-road-happening',
    category: 'happening',
    title: 'Concerts on a wall',
    body: 'Close by, the New World Center shows some of its concerts outside, for free, on a huge white wall, and people bring blankets. Look up the dates, because it’s only on some nights in the season.',
    cost: 'Free.',
    sources: ['https://en.wikipedia.org/wiki/New_World_Center'],
  },
  {
    ...lincolnRoad,
    id: 'sobe-lincoln-road-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'There’s one about 2 minutes east.',
    sources: [MAP],
  },

  // --- Española Way ---
  {
    ...espanolaWay,
    id: 'sobe-espanola-way-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Walk the middle of the street once without stopping. Then go back for the thing you keep thinking about.',
    sources: [],
  },
  {
    ...espanolaWay,
    id: 'sobe-espanola-way-lead-couple',
    lead: true,
    category: 'momentTogether',
    groups: ['Couple'],
    body: 'One of you be 1925, and the other 1935. What are you each doing on this street tonight?',
    sources: [],
  },
  {
    ...espanolaWay,
    id: 'sobe-espanola-way-look-closer',
    category: 'lookCloser',
    title: 'Behind the tables',
    body: 'The restaurants are what you see first. Look over them, at the balconies and the twisted columns. That’s the village Roney paid for.',
    sources: ['https://en.wikipedia.org/wiki/Espa%C3%B1ola_Way'],
  },

  // --- Art Deco Welcome Center ---
  {
    ...artDecoWelcomeCenter,
    id: 'sobe-art-deco-welcome-center-lead',
    lead: true,
    category: 'culturalMoment',
    body: 'Say thank you to Barbara Capitman. Out loud, if nobody’s looking.',
    sources: [],
  },
  {
    ...artDecoWelcomeCenter,
    id: 'sobe-art-deco-welcome-center-explore-more',
    category: 'exploreMore',
    title: 'Walk with someone who knows',
    body: 'The League she started runs a walking tour from here. It takes about two hours, and it’s best to book, because groups are small.',
    time: '10:30 AM, most days.',
    cost: '$50 for adults, $35 for ages 13 to 17, free for 12 and under.',
    sources: ['https://www.miamiandbeaches.com/event/art-deco-walking-tour/43752'],
  },
  {
    ...artDecoWelcomeCenter,
    id: 'sobe-art-deco-welcome-center-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'There are accessible ones just across the street, on 10th Street.',
    sources: [MAP],
  },

  // --- The Wolfsonian–FIU (the detour) ---
  {
    ...wolfsonian,
    id: 'sobe-wolfsonian-lead',
    lead: true,
    category: 'lookCloser',
    body: 'In every room, choose the one thing you’d have locked up here for the summer.',
    sources: [WOLF],
  },
  {
    ...wolfsonian,
    id: 'sobe-wolfsonian-look-closer',
    category: 'lookCloser',
    title: 'The small things are the best',
    body: 'It isn’t only furniture. Look at the posters, the books and the everyday objects. Somebody designed every one of them to make you want the future.',
    sources: ['https://en.wikipedia.org/wiki/Wolfsonian-FIU'],
  },
  {
    ...wolfsonian,
    id: 'sobe-wolfsonian-good-to-know',
    category: 'goodToKnow',
    title: 'Hours and tickets',
    body: 'It’s closed on Monday and Tuesday. There are restrooms inside.',
    time: '10 AM to 6 PM, and to 9 PM on Friday.',
    cost: '$12. Free from 6 PM on Friday, and always for Florida residents.',
    sources: [WOLF],
  },

  // --- The Colony Hotel ---
  {
    ...colonyHotel,
    id: 'sobe-colony-hotel-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Stand across the street, by the park, and cover the sign with your thumb. Is it still the same hotel?',
    sources: [],
  },
  {
    ...colonyHotel,
    id: 'sobe-colony-hotel-photo-memory',
    category: 'photoMemory',
    title: 'Come back when it’s lit',
    body: 'Come just after sunset, before the sky’s gone black. That’s when the neon looks the way you remember it, even if you’ve never been here.',
    sources: [],
  },
  {
    ...colonyHotel,
    id: 'sobe-colony-hotel-good-to-know',
    category: 'goodToKnow',
    title: 'Cross to the park side',
    body: 'The sidewalk’s full of tables, so you’ll see the buildings better from the park. The nearest restrooms are about 3 minutes south, on 6th Street.',
    sources: [MAP],
  },

  // --- South Pointe Park ---
  {
    ...southPointePark,
    id: 'sobe-south-pointe-park-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Stand at the very end of the pier, and watch a ship go out until you can’t see it.',
    sources: [MAP],
  },
  {
    ...southPointePark,
    id: 'sobe-south-pointe-park-photo-spot',
    category: 'photoSpot',
    title: 'The whole beach in one go',
    body: 'The rocks, the sand and the towers, with Miami Beach running away up the coast.',
    photo: {
      src: southPointeParkSpot,
      alt: 'South Pointe Beach from the pier, with a line of gray boulders, pale sand, tall white towers and turquoise water',
      author: 'Cristo Vlahos',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      source: 'https://commons.wikimedia.org/wiki/File:Mia_beach_2.jpeg',
    },
    guide: {
      stand: 'At the start of the pier, at the railing on the beach side.',
      face: 'North-northwest, up the beach.',
      frame: 'Let the rocks lead in from the bottom corner, and keep the towers off to the left.',
      camera: 'The wide lens, held sideways and level.',
      light: 'Morning, when the sun’s on the buildings. This one was taken at about 9 AM.',
      access: 'Flat and paved. People fish here, so watch for hooks behind you.',
    },
    place: {
      name: 'South Pointe Pier',
      point: { lat: 25.763611, lng: -80.13 },
      from: 'The photographer’s own position, checked against OpenStreetMap',
      checked: '2026-12-20',
      approach: 'Follow the path through the park to the sea, and walk onto the pier. Stop after the first few steps.',
    },
    sources: ['https://commons.wikimedia.org/wiki/File:Mia_beach_2.jpeg', 'https://www.openstreetmap.org'],
  },
  {
    ...southPointePark,
    id: 'sobe-south-pointe-park-family-mission',
    category: 'familyMission',
    title: 'Choose your lifeguard tower',
    body: 'They’re all different, so walk up the beach until you’ve found the one you’d live in.',
    sources: [],
  },
  {
    ...southPointePark,
    id: 'sobe-south-pointe-park-taste-local',
    category: 'tasteLocal',
    title: 'Stone crab',
    body: 'Joe’s Stone Crab, a few blocks away, goes back to 1913. Fresh claws are only in season from October 15 to May 1. Only a claw is taken, and the crab goes back in the sea to grow another.',
    sources: [
      'https://en.wikipedia.org/wiki/Joe%27s_Stone_Crab',
      'https://en.wikipedia.org/wiki/Florida_stone_crab',
    ],
  },
  {
    ...southPointePark,
    id: 'sobe-south-pointe-park-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'There are accessible ones about a minute east, in the park.',
    cost: 'Free.',
    sources: [MAP],
  },
]
