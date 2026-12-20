// What to do at each stop of the San Francisco journey
// (aiJourneys/sanFrancisco.js), for While You're Here (whileHere.js says how
// these are written, and how they're picked). Looked up in December 2026, at
// the `sources` on each one. Nobody from Unfold has checked them on the spot.

import lombardStreetSpot from '../assets/journey/san-francisco/photo-spot-lombard-street.jpg'
import seaLionsSpot from '../assets/journey/san-francisco/photo-spot-sea-lions.jpg'

// The same on all of them.
const HERE = { journeyId: 'sanFrancisco', checked: '2026-12-20', status: 'published' }

const powellMarket = { ...HERE, stopId: 'powellMarket', stage: 'departure' }
const lombardStreet = { ...HERE, stopId: 'lombardStreet', stage: 'discovery' }
const hydeStreet = { ...HERE, stopId: 'hydeStreet', stage: 'build' }
const museeMecanique = { ...HERE, stopId: 'museeMecanique', stage: 'peak' }
const seaLions = { ...HERE, stopId: 'seaLions', stage: 'afterglow' }

// Where things were looked up.
const MAP = 'https://www.openstreetmap.org'
const CARS = 'https://en.wikipedia.org/wiki/San_Francisco_cable_car_system'
const LOMBARD = 'https://en.wikipedia.org/wiki/Lombard_Street_(San_Francisco)'
const ALCATRAZ = 'https://en.wikipedia.org/wiki/Alcatraz_Island'
const MACHINES = 'https://en.wikipedia.org/wiki/Mus%C3%A9e_M%C3%A9canique'
const SEALIONS = 'https://www.pier39.com/sealions/'

export default [
  // --- The Cable Car Turntable ---
  {
    ...powellMarket,
    id: 'sanfran-powell-market-lead',
    lead: true,
    category: 'familyMission',
    body: 'Listen near the slot in the street. That hum is the cable, going past under your feet.',
    sources: [CARS],
  },
  {
    ...powellMarket,
    id: 'sanfran-powell-market-cultural-moment',
    category: 'culturalMoment',
    title: 'Listen to the bell',
    body: 'Everybody who rings it has their own way, and once a year there’s a contest for the best. Before you get off, decide how many points you’d give yours.',
    sources: [CARS],
  },
  {
    ...powellMarket,
    id: 'sanfran-powell-market-explore-more',
    category: 'exploreMore',
    title: 'See what’s pulling you',
    body: 'The Cable Car Museum’s on the way, and it’s free. It’s inside the building where the engines pull every cable in the city. It’s closed on Mondays.',
    cost: 'Free.',
    sources: ['https://www.cablecarmuseum.org/'],
  },
  {
    ...powellMarket,
    id: 'sanfran-powell-market-good-to-know',
    category: 'goodToKnow',
    title: 'Tickets and restrooms',
    body: 'Buy your tickets before you join the line, at the kiosk or with a Clipper card. The price goes up on January 4, 2027. There are restrooms about a minute southeast.',
    cost: '$9 a ride, then $12.',
    sources: ['https://www.sfmta.com/node/46055', 'https://www.sfmta.com/node/617', MAP],
  },

  // --- Lombard Street ---
  {
    ...lombardStreet,
    id: 'sanfran-lombard-street-lead',
    lead: true,
    category: 'familyMission',
    body: 'Race a car to the bottom. You’ve got the steps, and it’s got eight corners. You’ll win.',
    sources: [LOMBARD],
  },
  {
    ...lombardStreet,
    id: 'sanfran-lombard-street-photo-spot',
    category: 'photoSpot',
    title: 'Look up from the bottom',
    body: 'From the foot of the hill, the flowers fill the whole street, and you can’t see how the cars are going to get down.',
    photo: {
      src: lombardStreetSpot,
      alt: 'The foot of Lombard Street seen from Leavenworth Street, with the brick road curving out of sight behind beds of pink and white hydrangeas',
      author: 'Jana Taylor',
      license: 'CC BY-SA 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
      source: 'https://commons.wikimedia.org/wiki/File:Empty_Lombard_from_Leavenworth_St,_SF.jpg',
    },
    guide: {
      stand: 'On the corner of Leavenworth Street, at the bottom. Not in the crosswalk.',
      face: 'West, up the hill.',
      frame: 'Hold your phone upright, and go up as far as the sky between the houses.',
      camera: 'Zoom in to about 2×, and the bends will stack up on top of each other.',
      light: 'Morning, with the sun behind you. The hydrangeas are out in early summer.',
      access: 'Cars come out right here, and everyone’s looking the other way. Use the sidewalk.',
    },
    // No pin: the photo’s tag is only the middle of the block.
    sources: ['https://commons.wikimedia.org/wiki/File:Empty_Lombard_from_Leavenworth_St,_SF.jpg'],
  },
  {
    ...lombardStreet,
    id: 'sanfran-lombard-street-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'Is it really the crookedest?',
    body: 'Don’t say it too loudly, but Vermont Street, across the city, is steeper and says it’s more crooked. It’s only got seven turns, though, and no crowds.',
    sources: [LOMBARD, 'https://en.wikipedia.org/wiki/Vermont_Street_(San_Francisco)'],
  },
  {
    ...lombardStreet,
    id: 'sanfran-lombard-street-good-to-know',
    category: 'goodToKnow',
    title: 'People live here',
    body: 'Keep to the steps, stay off the gardens, and don’t stand in the road for a photo. The nearest restrooms are about 3 minutes southeast.',
    sources: [MAP],
  },

  // --- Hyde Street and Alcatraz ---
  {
    ...hydeStreet,
    id: 'sanfran-hyde-street-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Wait for a cable car to come over the top of the hill, and watch it drop toward the water.',
    sources: [],
  },
  {
    ...hydeStreet,
    id: 'sanfran-hyde-street-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'The island of pelicans',
    body: 'That’s what Alcatraz is thought to mean. The prison closed in 1963, and the seabirds have moved back in. Even the guards’ old gardens are growing again.',
    sources: [ALCATRAZ],
  },
  {
    ...hydeStreet,
    id: 'sanfran-hyde-street-explore-more',
    category: 'exploreMore',
    title: 'Old ships',
    body: 'Hyde Street Pier, at the bottom of the hill, has real old ships tied up along it, and you can go aboard some of them.',
    sources: ['https://en.wikipedia.org/wiki/Hyde_Street_Pier'],
  },
  {
    ...hydeStreet,
    id: 'sanfran-hyde-street-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'There are some about 2 minutes east, and accessible ones about 3 minutes southwest.',
    sources: [MAP],
  },

  // --- Musée Mécanique ---
  {
    ...museeMecanique,
    id: 'sanfran-musee-mecanique-lead',
    lead: true,
    category: 'familyMission',
    body: 'Give everybody the same number of quarters. Whoever still has one left at the end gets everyone’s respect.',
    sources: [MACHINES],
  },
  {
    ...museeMecanique,
    id: 'sanfran-musee-mecanique-look-closer',
    category: 'lookCloser',
    title: 'She’s laughing at you',
    body: 'Find Laffing Sal, who’s six feet tall, and laughs. Some people love her. Some people have to leave the room.',
    sources: [MACHINES],
  },
  {
    ...museeMecanique,
    id: 'sanfran-musee-mecanique-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'Built out of toothpicks',
    body: 'Look for the machines made of toothpicks. Somebody had a lot of time.',
    sources: [MACHINES],
  },
  {
    ...museeMecanique,
    id: 'sanfran-musee-mecanique-good-to-know',
    category: 'goodToKnow',
    title: 'Quarters and restrooms',
    body: 'You pay for each machine, so bring quarters if you can. There are restrooms about a minute south.',
    cost: 'Free to go in.',
    sources: [MACHINES, MAP],
  },

  // --- The Sea Lions of Pier 39 ---
  {
    ...seaLions,
    id: 'sanfran-sea-lions-lead',
    lead: true,
    category: 'familyMission',
    body: 'Give your sea lion a name and a job. Then take turns to say what it’s shouting about.',
    sources: [SEALIONS],
  },
  {
    ...seaLions,
    id: 'sanfran-sea-lions-photo-spot',
    category: 'photoSpot',
    title: 'A pile of them',
    body: 'Nobody here has heard of personal space.',
    photo: {
      src: seaLionsSpot,
      alt: 'Dozens of brown sea lions piled on top of one another on a dock at Pier 39, with a few heads raised',
      author: 'Tony Hisgett',
      license: 'CC BY 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
      source: 'https://commons.wikimedia.org/wiki/File:Pier_39_Sea_Lions_(15589793651).jpg',
    },
    guide: {
      stand: 'At the railing over the docks, at the west side of the end of the pier.',
      face: 'Down, to the nearest full dock.',
      frame: 'Fill the picture with them. No sky, no signs.',
      camera: 'Zoom in as far as it stays sharp, and wait for one to look up.',
      light: 'Any time. Softer light, or a bit of fog, is kinder to wet fur.',
      access: 'It’s crowded, so let the small people in front.',
    },
    place: {
      name: 'Sea lion railing',
      point: { lat: 37.810805, lng: -122.411301 },
      from: 'OpenStreetMap, checked against photos taken there',
      checked: '2026-12-20',
      approach: 'Walk to the bay end of Pier 39, and go round to the left-hand side. Follow the barking.',
    },
    sources: [
      'https://commons.wikimedia.org/wiki/File:Pier_39_Sea_Lions_(15589793651).jpg',
      'https://www.openstreetmap.org',
    ],
  },
  {
    ...seaLions,
    id: 'sanfran-sea-lions-look-closer',
    category: 'lookCloser',
    title: 'Who’s the boss?',
    body: 'Look for the biggest one with a bump on its forehead. That’s a grown-up male, and that’s his spot.',
    sources: ['https://en.wikipedia.org/wiki/California_sea_lion'],
  },
  {
    ...seaLions,
    id: 'sanfran-sea-lions-memory-keeping',
    category: 'memoryKeeping',
    title: 'Record the noise',
    body: 'Ten seconds of barking, no talking over it. You’ll play it again more often than you’ll look at the photos.',
    sources: [],
  },
  {
    ...seaLions,
    id: 'sanfran-sea-lions-good-to-know',
    category: 'goodToKnow',
    title: 'If there’s hardly anyone home',
    body: 'In June and July, most of them leave for a while to have their pups farther south. In the spring of 2024, there were more than 2,000. There are restrooms about a minute east.',
    sources: [SEALIONS, 'https://en.wikipedia.org/wiki/Pier_39', MAP],
  },
]
