// What to do at each stop of the Manhattan journey (aiJourneys/newYork.js),
// for While You're Here (whileHere.js says how these are written, and how
// they're picked). Looked up in December 2026, at the `sources` on each one.
// Nobody from Unfold has checked them on the spot.

import chryslerViewSpot from '../assets/journey/new-york/photo-spot-chrysler-view.jpg'

// The same on all of them.
const HERE = { journeyId: 'newYork', checked: '2026-12-20', status: 'published' }

const libraryLions = { ...HERE, stopId: 'libraryLions', stage: 'departure' }
const bryantPark = { ...HERE, stopId: 'bryantPark', stage: 'discovery' }
const mainConcourse = { ...HERE, stopId: 'mainConcourse', stage: 'build' }
const whisperingGallery = { ...HERE, stopId: 'whisperingGallery', stage: 'peak' }
const chryslerView = { ...HERE, stopId: 'chryslerView', stage: 'afterglow' }

// Where things were looked up.
const MAP = 'https://www.openstreetmap.org'
const LIBRARY = 'https://en.wikipedia.org/wiki/New_York_Public_Library_Main_Branch'
const BRYANT = 'https://en.wikipedia.org/wiki/Bryant_Park'
const CENTRAL = 'https://en.wikipedia.org/wiki/Grand_Central_Terminal'
const CHRYSLER = 'https://en.wikipedia.org/wiki/Chrysler_Building'

export default [
  // --- The Library Lions ---
  {
    ...libraryLions,
    id: 'nyc-library-lions-lead',
    lead: true,
    category: 'momentTogether',
    body: 'Choose a lion each: are you patience or fortitude? Then let your friends tell you if you’re right.',
    sources: [LIBRARY],
  },
  {
    ...libraryLions,
    id: 'nyc-library-lions-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'The real Winnie-the-Pooh',
    body: 'He’s inside. The toys that the stories were written about are here: Pooh, Eeyore, Piglet, Kanga and Tigger. They’re in the exhibition of the library’s treasures, and you’ll want to reserve a time.',
    cost: 'Free, with a timed ticket.',
    sources: [
      'https://www.nypl.org/events/exhibitions/treasures',
      'https://www.atlasobscura.com/places/the-real-winnie-the-pooh-and-pals',
    ],
  },
  {
    ...libraryLions,
    id: 'nyc-library-lions-explore-more',
    category: 'exploreMore',
    title: 'Upstairs',
    body: 'The main reading room is nearly as long as a football field, with painted skies on the ceiling. People are working there, so be quiet, and go where the guards tell you.',
    sources: [LIBRARY],
  },
  {
    ...libraryLions,
    id: 'nyc-library-lions-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'There are some inside, and some very good ones behind the library, at Bryant Park.',
    sources: [MAP],
  },

  // --- Bryant Park ---
  {
    ...bryantPark,
    id: 'nyc-bryant-park-lead',
    lead: true,
    category: 'takeABreak',
    body: 'Move two green chairs to where you want them. It’s allowed, and it’s the whole point.',
    sources: [BRYANT],
  },
  {
    ...bryantPark,
    id: 'nyc-bryant-park-moment-together',
    category: 'momentTogether',
    title: 'Play somebody',
    body: 'There are chess boards, backgammon and ping-pong tables that anybody can use. Losers buy the coffee.',
    sources: [BRYANT],
  },
  {
    ...bryantPark,
    id: 'nyc-bryant-park-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'The man who fed the pigeons',
    body: 'The corner of 40th Street and Sixth Avenue is named after the inventor Nikola Tesla. He lived in a hotel nearby at the end of his life, and used to feed the pigeons here.',
    sources: [BRYANT],
  },
  {
    ...bryantPark,
    id: 'nyc-bryant-park-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'They’re famous for good reason. Look for them behind the library, on the 42nd Street side.',
    cost: 'Free.',
    sources: [MAP, BRYANT],
  },

  // --- Grand Central’s Ceiling ---
  {
    ...mainConcourse,
    id: 'nyc-main-concourse-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Stand still by the clock for one minute, and let everybody go around you.',
    sources: [CENTRAL],
  },
  {
    ...mainConcourse,
    id: 'nyc-main-concourse-look-closer',
    category: 'lookCloser',
    title: 'Acorns everywhere',
    body: 'Look for oak leaves and acorns carved around the building. They belonged to the Vanderbilts, who built it. Their saying was that great oaks grow from little acorns.',
    sources: [CENTRAL],
  },
  {
    ...mainConcourse,
    id: 'nyc-main-concourse-photo-memory',
    category: 'photoMemory',
    title: 'From the stairs',
    body: 'Go halfway up the big staircase, and hold the camera still while everyone else moves.',
    sources: [],
  },
  {
    ...mainConcourse,
    id: 'nyc-main-concourse-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'They’re downstairs, on the Dining Concourse.',
    sources: [MAP],
  },

  // --- The Whispering Gallery ---
  {
    ...whisperingGallery,
    id: 'nyc-whispering-gallery-lead',
    lead: true,
    category: 'momentTogether',
    body: 'Don’t say hello. Tell each other something you’ve been meaning to say.',
    sources: [CENTRAL],
  },
  {
    ...whisperingGallery,
    id: 'nyc-whispering-gallery-look-closer',
    category: 'lookCloser',
    title: 'Who made the ceiling',
    body: 'The tiles are by the Guastavino company, started by a builder from Spain. His trick was to stick thin tiles together in layers, so that a light, curved ceiling could hold up a heavy floor.',
    sources: ['https://en.wikipedia.org/wiki/Guastavino_tile'],
  },
  {
    ...whisperingGallery,
    id: 'nyc-whispering-gallery-good-to-know',
    category: 'goodToKnow',
    title: 'Take turns',
    body: 'There’s often a line of people waiting for the corners. One good whisper each, then let the next ones in.',
    sources: [],
  },

  // --- The Chrysler Building ---
  {
    ...chryslerView,
    id: 'nyc-chrysler-view-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Find the metal wings sticking out from the corners, less than halfway up. They’re copies of the caps on a 1929 Chrysler car.',
    sources: [CHRYSLER],
  },
  {
    ...chryslerView,
    id: 'nyc-chrysler-view-photo-spot',
    category: 'photoSpot',
    title: 'From the little bridge',
    body: 'One of the best views of the building is one that most people walk underneath: it’s from the bridge over 42nd Street.',
    photo: {
      src: chryslerViewSpot,
      alt: 'The Chrysler Building’s silver spire rising over 42nd Street, seen from the Tudor City overpass between tall brick buildings',
      author: 'Kidfly182',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      source: 'https://commons.wikimedia.org/wiki/File:42nd_Street_from_Tudor_City.jpg',
    },
    guide: {
      stand: 'On the Tudor City overpass, in the middle, at the railing on the west side.',
      face: 'West-northwest, straight along 42nd Street.',
      frame: 'Let the street run up the middle, with the spire just to the right of it.',
      camera: 'Hold your phone upright, and zoom to about 2×. Take it between the bars.',
      light: 'Morning, with the sun behind you. Around May 28 and July 13, the sun sets right at the end of the street, and half the city’s up here.',
      access: 'You’ll share the railing with other people. Stay on the sidewalk, as cars use the bridge too.',
    },
    place: {
      name: 'Tudor City overpass',
      point: { lat: 40.749125, lng: -73.970516 },
      from: 'OpenStreetMap, checked against photos taken there',
      checked: '2026-12-20',
      approach: 'Walk east along 42nd Street, past Second Avenue. Take the stairs up beside the road to Tudor City Place, and walk out onto the bridge.',
    },
    sources: [
      'https://commons.wikimedia.org/wiki/File:42nd_Street_from_Tudor_City.jpg',
      'https://en.wikipedia.org/wiki/Manhattanhenge',
      'https://en.wikipedia.org/wiki/Tudor_City',
      'https://www.openstreetmap.org',
    ],
  },
  {
    ...chryslerView,
    id: 'nyc-chrysler-view-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'A building dressed as a car',
    body: 'On the same floor as the caps, there’s a band of gray and white that makes a pattern of wheels and fenders. Those are hubcaps, up there in the wall.',
    sources: [CHRYSLER],
  },
  {
    ...chryslerView,
    id: 'nyc-chrysler-view-explore-more',
    category: 'exploreMore',
    title: 'The lobby ceiling',
    body: 'If the doors are open, step inside the lobby and look up at a huge painting of workers, planes and machines. It’s an office building, so don’t count on it at the weekend.',
    sources: [CHRYSLER],
  },
  {
    ...chryslerView,
    id: 'nyc-chrysler-view-memory-keeping',
    category: 'memoryKeeping',
    title: 'Look closer, next time',
    body: 'On the way home, each of you find one thing nobody else is looking at. Send it to the group before midnight.',
    sources: [],
  },
]
