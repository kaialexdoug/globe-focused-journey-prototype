// What to do at each stop of the Waseda journey, for While You're Here
// (whileHere.js says how these are written, and how they're picked). Looked up
// in December 2026, at the `sources` on each one. Nobody from Unfold has
// checked them on the spot.

import okumaAuditoriumSpot from '../assets/journey/waseda/photo-spot-okuma-auditorium.jpg'

// The same on all of them.
const HERE = { journeyId: 'wasedaTest', checked: '2026-12-20', status: 'published' }

const takadanobabaStation = { ...HERE, stopId: 'takadanobabaStation', stage: 'departure' }
const kansenen = { ...HERE, stopId: 'kansenen', stage: 'discovery' }
const anahachiman = { ...HERE, stopId: 'anahachiman', stage: 'build' }
const murakamiLibrary = { ...HERE, stopId: 'murakamiLibrary', stage: 'detour' }
const okumaAuditorium = { ...HERE, stopId: 'okumaAuditorium', stage: 'peak' }
const higoHosokawa = { ...HERE, stopId: 'higoHosokawa', stage: 'afterglow' }

// Where things were looked up.
const MAP = 'https://www.openstreetmap.org'
const TAKADANOBABA = 'https://ja.wikipedia.org/wiki/高田馬場駅'
const LIBRARY = 'https://www.waseda.jp/culture/wihl/en'
const HORAIFUKU = 'https://ja.wikipedia.org/wiki/穴八幡宮'
const HOSOKAWA = 'https://ja.wikipedia.org/wiki/肥後細川庭園'
const EISEI = 'https://ja.wikipedia.org/wiki/永青文庫'

export default [
  // --- Takadanobaba Station ---
  {
    ...takadanobabaStation,
    id: 'waseda-takadanobaba-station-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Look for the students. Follow them, and you’re going the right way.',
    sources: [],
  },
  {
    ...takadanobabaStation,
    id: 'waseda-takadanobaba-station-taste-local',
    category: 'tasteLocal',
    title: 'Ramen before or after',
    body: 'The streets around the station are packed with ramen shops, and students decide which ones last. Choose one with a line of people on their own.',
    sources: [TAKADANOBABA],
  },
  {
    ...takadanobabaStation,
    id: 'waseda-takadanobaba-station-memory-keeping',
    category: 'memoryKeeping',
    title: 'Keep the tune',
    body: 'Record a few seconds of the Astro Boy tune as a train leaves the Yamanote Line platform.',
    sources: [TAKADANOBABA],
  },
  {
    ...takadanobabaStation,
    id: 'waseda-takadanobaba-station-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'The station’s are inside the ticket gates, so go before you come out.',
    sources: [],
  },

  // --- Kansen-en Garden ---
  {
    ...kansenen,
    id: 'waseda-kansenen-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Walk all the way round the pond once before you sit down.',
    sources: [],
  },
  {
    ...kansenen,
    id: 'waseda-kansenen-lead-solo',
    lead: true,
    category: 'quietMoment',
    groups: ['Solo'],
    body: 'Write down one sound you can hear in the garden, and one you can’t.',
    sources: [],
  },
  {
    ...kansenen,
    id: 'waseda-kansenen-look-closer',
    category: 'lookCloser',
    title: 'The pines wear ropes, too',
    body: 'In winter, gardeners tie ropes to the pines here, the way they do in snowy Kanazawa, to hold up the branches.',
    sources: ['https://ja.wikipedia.org/wiki/甘泉園公園'],
  },
  {
    ...kansenen,
    id: 'waseda-kansenen-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'There are some in the garden, about a minute’s walk northeast of the pond.',
    cost: 'Free.',
    sources: [MAP],
  },

  // --- Anahachiman Shrine ---
  {
    ...anahachiman,
    id: 'waseda-anahachiman-lead',
    lead: true,
    category: 'culturalMoment',
    body: 'Bow twice, clap twice, bow once. Then turn round at the top of the steps and look at the town.',
    sources: [],
  },
  {
    ...anahachiman,
    id: 'waseda-anahachiman-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'The temple next door',
    body: 'Hōshō-ji, right beside the shrine, was once part of the same place. In winter, the two of them give out charms with almost the same name.',
    sources: [MAP, HORAIFUKU],
  },
  {
    ...anahachiman,
    id: 'waseda-anahachiman-look-closer',
    category: 'lookCloser',
    title: 'How wood holds wood',
    body: 'A minute away is the Kigumi Museum, a small museum of Japanese joinery: beams that lock together without a nail. Check that it’s open, because the days are limited.',
    sources: [MAP, 'http://www.kigumi.tokyo/'],
  },
  {
    ...anahachiman,
    id: 'waseda-anahachiman-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'There are public ones about a minute southeast, at the crossroads.',
    sources: [MAP],
  },

  // --- Haruki Murakami Library (the detour) ---
  {
    ...murakamiLibrary,
    id: 'waseda-murakami-library-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Take a book you’ve never heard of to a chair, and give it 10 minutes.',
    sources: [LIBRARY],
  },
  {
    ...murakamiLibrary,
    id: 'waseda-murakami-library-look-closer',
    category: 'lookCloser',
    title: 'Listen to his records',
    body: 'Murakami’s own record collection is kept here, along with his manuscripts. Ask where you can hear something from it, and sit down for one whole side.',
    sources: [LIBRARY, 'https://ja.wikipedia.org/wiki/早稲田大学国際文学館'],
  },
  {
    ...murakamiLibrary,
    id: 'waseda-murakami-library-explore-more',
    category: 'exploreMore',
    title: 'A theater on paper',
    body: 'Next door is the Theatre Museum, in a building from 1928 that’s modelled on a playhouse from Shakespeare’s London.',
    cost: 'Free.',
    sources: [MAP, 'https://enpaku.w.waseda.jp/en/'],
  },
  {
    ...murakamiLibrary,
    id: 'waseda-murakami-library-good-to-know',
    category: 'goodToKnow',
    title: 'Opening days',
    body: 'It’s usually closed on Wednesdays, and when the university’s on holiday, so check before you come. The nearest public restrooms are about 3 minutes southwest, on campus.',
    sources: [LIBRARY, MAP],
  },

  // --- Okuma Auditorium ---
  {
    ...okumaAuditorium,
    id: 'waseda-okuma-auditorium-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Listen for the bells in the clock tower. They came all the way from Baltimore, through the Panama Canal.',
    sources: ['https://ja.wikipedia.org/wiki/早稲田大学大隈記念講堂'],
  },
  {
    ...okumaAuditorium,
    id: 'waseda-okuma-auditorium-lead-friends',
    lead: true,
    category: 'photoMemory',
    groups: ['Friends / Group'],
    body: 'Throw something in the air on the steps, the way graduates do.',
    sources: [],
  },
  {
    ...okumaAuditorium,
    id: 'waseda-okuma-auditorium-photo-spot',
    category: 'photoSpot',
    title: 'The whole hall, and its tower',
    body: 'The clock tower and the three great arches, from across the street.',
    photo: {
      src: okumaAuditoriumSpot,
      alt: 'Okuma Auditorium at Waseda University, with its tall clock tower and three arched doorways, under a deep blue sky',
      author: 'ktanaka',
      license: 'CC BY 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/3.0/',
      source: 'https://commons.wikimedia.org/wiki/File:Waseda_University_-_panoramio.jpg',
    },
    guide: {
      stand: 'Across the street from the hall, by the university’s main gate.',
      face: 'East, toward the hall.',
      frame: 'Put the tower on the left, with sky above the top of it, and let the long wall run off to the right.',
      camera: 'The normal lens (1×). If the tower won’t fit, use the wide lens and hold it level.',
      light: 'Afternoon, when the sun’s on the front.',
      access: 'Stay on the pavement: there are cars and buses in front of the hall.',
    },
    place: {
      name: 'By Waseda’s main gate',
      point: { lat: 35.708808, lng: 139.720897 },
      from: 'The photographer’s own position, checked against OpenStreetMap',
      checked: '2026-12-20',
      approach: 'With your back to the hall, cross the street to the campus gate, and turn around.',
    },
    sources: [
      'https://commons.wikimedia.org/wiki/File:Waseda_University_-_panoramio.jpg',
      'https://www.openstreetmap.org',
    ],
  },
  {
    ...okumaAuditorium,
    id: 'waseda-okuma-auditorium-quiet-moment',
    category: 'quietMoment',
    title: 'The garden behind',
    body: 'Okuma’s own garden is just behind the hall, with a wide lawn and a pond. He gave it to the university, and anyone can walk in when it’s open.',
    sources: [MAP, 'https://ja.wikipedia.org/wiki/大隈庭園'],
  },
  {
    ...okumaAuditorium,
    id: 'waseda-okuma-auditorium-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'There are accessible ones on campus, open all day and night, about 3 minutes west.',
    sources: [MAP],
  },

  // --- Higo Hosokawa Garden ---
  {
    ...higoHosokawa,
    id: 'waseda-higo-hosokawa-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Find the place where you can’t see a single building. It’s there.',
    sources: [HOSOKAWA],
  },
  {
    ...higoHosokawa,
    id: 'waseda-higo-hosokawa-lead-couple',
    lead: true,
    category: 'momentTogether',
    groups: ['Couple'],
    body: 'Sit down together in the old house by the pond, and choose which window you’d keep.',
    sources: [HOSOKAWA],
  },
  {
    ...higoHosokawa,
    id: 'waseda-higo-hosokawa-explore-more',
    category: 'exploreMore',
    title: 'A lord’s treasure house',
    body: 'Go up the slope behind the pond, and you come out at the Eisei Bunko, the museum of the Hosokawa family’s treasures. It opens only when there’s an exhibition.',
    sources: [EISEI, MAP],
  },
  {
    ...higoHosokawa,
    id: 'waseda-higo-hosokawa-memory-keeping',
    category: 'memoryKeeping',
    title: 'The streetcar home',
    body: 'The Toden Arakawa Line starts close by, at Waseda. It’s the last one left of the old city streetcars. Sit right at the front.',
    sources: ['https://en.wikipedia.org/wiki/Toden_Arakawa_Line'],
  },
  {
    ...higoHosokawa,
    id: 'waseda-higo-hosokawa-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'There are some in the garden, about a minute northwest of the pond.',
    cost: 'Free.',
    sources: [MAP],
  },
]
