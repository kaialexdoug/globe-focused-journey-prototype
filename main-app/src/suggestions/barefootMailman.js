// What to do at each stop of the Pompano Beach journey
// (aiJourneys/barefootMailman.js), for While You're Here (whileHere.js says
// how these are written, and how they're picked). Looked up in December 2026,
// at the `sources` on each one. Nobody from Unfold has checked them on the
// spot.

import hillsboroInletParkSpot from '../assets/journey/barefoot-mailman/photo-spot-hillsboro-inlet-park.jpg'

// The same on all of them.
const HERE = { journeyId: 'barefootMailman', checked: '2026-12-20', status: 'published' }

const pompanoPier = { ...HERE, stopId: 'pompanoPier', stage: 'departure' }
const mailmansBeach = { ...HERE, stopId: 'mailmansBeach', stage: 'discovery' }
const hillsboroInletPark = { ...HERE, stopId: 'hillsboroInletPark', stage: 'build' }
const hillsboroLighthouse = { ...HERE, stopId: 'hillsboroLighthouse', stage: 'peak' }
const walkBack = { ...HERE, stopId: 'walkBack', stage: 'afterglow' }

// Where things were looked up.
const MAP = 'https://www.openstreetmap.org'
const PIER = 'https://parks.pompanobeachfl.gov/fisher-family-pier/pier-information'
const MAILMEN = 'https://en.wikipedia.org/wiki/Barefoot_mailman'
const LIGHT = 'https://en.wikipedia.org/wiki/Hillsboro_Inlet_Light'
const TOURS = 'https://hillsborolighthouse.org/tours/'

export default [
  // --- Pompano Beach Pier ---
  {
    ...pompanoPier,
    id: 'mailman-pompano-pier-lead',
    lead: true,
    category: 'momentTogether',
    body: 'Write each other a note, and swap. You’re the mail today, so nobody reads theirs until the lighthouse.',
    sources: [],
  },
  {
    ...pompanoPier,
    id: 'mailman-pompano-pier-look-closer',
    category: 'lookCloser',
    title: 'Look straight down',
    body: 'The water’s clear enough here to see fish around the legs of the pier. Look on the shady side, where it’s easiest to see in.',
    sources: ['https://www.visitflorida.com/travel-ideas/articles/beach-guide-pompano-beach'],
  },
  {
    ...pompanoPier,
    id: 'mailman-pompano-pier-good-to-know',
    category: 'goodToKnow',
    title: 'Hours and restrooms',
    body: 'It’s free to walk out on the pier. There are public restrooms about 3 minutes southwest, and none on the route until the inlet.',
    time: '7 AM to 10 PM, every day.',
    cost: 'Free. Fishing is $7.',
    sources: [PIER, MAP],
  },

  // --- The Mail Route ---
  {
    ...mailmansBeach,
    id: 'mailman-mailmans-beach-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Match each other’s steps for a hundred paces. Six days is a long time to walk with someone.',
    sources: [MAILMEN],
  },
  {
    ...mailmansBeach,
    id: 'mailman-mailmans-beach-cultural-moment',
    category: 'culturalMoment',
    title: 'Six days, for $600 a year',
    body: 'The round trip was 136 miles, some of it by boat, and it took six days. They’d leave Palm Beach on Monday morning, get home on Saturday, and set out again on Monday.',
    sources: [MAILMEN],
  },
  {
    ...mailmansBeach,
    id: 'mailman-mailmans-beach-good-to-know',
    category: 'goodToKnow',
    title: 'Sun and tide',
    body: 'There’s no shade, and the hard sand goes under at high tide, so it’s easiest within a few hours of low tide. Take more water than you think you’ll need.',
    access: 'Sand all the way.',
    sources: [],
  },

  // --- Hillsboro Inlet Park ---
  {
    ...hillsboroInletPark,
    id: 'mailman-hillsboro-inlet-park-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Stop talking for one minute, for James Hamilton.',
    sources: [MAILMEN],
  },
  {
    ...hillsboroInletPark,
    id: 'mailman-hillsboro-inlet-park-photo-spot',
    category: 'photoSpot',
    title: 'The lighthouse across the water',
    body: 'Palms, a boat heading home, and the iron lighthouse standing over the inlet he tried to cross.',
    photo: {
      src: hillsboroInletParkSpot,
      alt: 'The black and white iron lighthouse at Hillsboro Inlet among palm trees, with a white fishing boat passing in front',
      author: 'Richard Mc Neil',
      license: 'CC BY 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/3.0/',
      source: 'https://commons.wikimedia.org/wiki/File:Bateau_p%C3%A9n%C3%A9trant_dans_l%27Inlet_de_Lighthouse_Point,_Florida._Boat_sailing_in_the_Inlet_-_panoramio.jpg',
    },
    guide: {
      stand: 'At the edge of the park, by the water.',
      face: 'Southeast, across the inlet to the lighthouse.',
      frame: 'Put the lighthouse to the right, and wait for a boat to come in on the left.',
      camera: 'Zoom in to 2× or 3×.',
      light: 'Afternoon, with the sun behind you.',
      access: 'The lighthouse is only open for tours a few times a year, so this is as close as most people get.',
    },
    // No pin: the photo’s tag is in the water by the docks, so it may have been
    // taken from a boat. The view’s the same from the park.
    sources: [
      'https://commons.wikimedia.org/wiki/File:Bateau_p%C3%A9n%C3%A9trant_dans_l%27Inlet_de_Lighthouse_Point,_Florida._Boat_sailing_in_the_Inlet_-_panoramio.jpg',
      'https://en.wikipedia.org/wiki/Hillsboro_Inlet_Light',
    ],
  },
  {
    ...hillsboroInletPark,
    id: 'mailman-hillsboro-inlet-park-look-closer',
    category: 'lookCloser',
    title: 'Was it really the sea?',
    body: 'Some people thought he drowned. Others said it was a shark, or an alligator. A stranger was suspected of taking the boat, but nobody was ever found guilty.',
    sources: [MAILMEN],
  },
  {
    ...hillsboroInletPark,
    id: 'mailman-hillsboro-inlet-park-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'There’s one less than a minute east.',
    sources: [MAP],
  },

  // --- Hillsboro Inlet Lighthouse ---
  {
    ...hillsboroLighthouse,
    id: 'mailman-hillsboro-lighthouse-lead-couple-romantic',
    lead: true,
    category: 'momentTogether',
    groups: ['Couple'],
    moods: ['Romantic'],
    body: 'Now you can read the notes.',
    sources: [],
  },
  {
    ...hillsboroLighthouse,
    id: 'mailman-hillsboro-lighthouse-lead',
    lead: true,
    category: 'quietMoment',
    body: 'When the light starts, count the seconds between flashes. Breathe with it.',
    sources: [LIGHT],
  },
  {
    ...hillsboroLighthouse,
    id: 'mailman-hillsboro-lighthouse-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'The lighthouse that started fires',
    body: 'When it was new, people kept finding fires out in the Everglades, and nobody knew why. It was the lens. When it stopped at the wrong angle in the morning, it worked like a giant magnifying glass.',
    sources: [LIGHT],
  },
  {
    ...hillsboroLighthouse,
    id: 'mailman-hillsboro-lighthouse-explore-more',
    category: 'exploreMore',
    title: 'Climb it',
    body: 'A few times a year, boats take visitors across the inlet to climb all 167 steps. Look up the next date before you travel.',
    cost: '$35 for the boat, for people who aren’t members.',
    sources: [TOURS],
  },
  {
    ...hillsboroLighthouse,
    id: 'mailman-hillsboro-lighthouse-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'There’s one about a minute northwest, in the park.',
    sources: [MAP],
  },

  // --- Back to the Pier ---
  {
    ...walkBack,
    id: 'mailman-walk-back-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Walk the last part in the water, up to your ankles. Your feet have earned it.',
    sources: [],
  },
  {
    ...walkBack,
    id: 'mailman-walk-back-lead-couple',
    lead: true,
    category: 'memoryKeeping',
    groups: ['Couple'],
    body: 'Post a real card tomorrow, to somebody who’d never expect it. Tell them who used to carry it.',
    sources: [],
  },
  {
    ...walkBack,
    id: 'mailman-walk-back-good-to-know',
    category: 'goodToKnow',
    title: 'Getting back',
    body: 'It’ll be dark, or nearly, so stay near the water where the sand’s flat, and don’t use bright lights from March to October, when sea turtles are nesting.',
    sources: ['https://www.broward.org/marineresources/SeaTurtles'],
  },
]
