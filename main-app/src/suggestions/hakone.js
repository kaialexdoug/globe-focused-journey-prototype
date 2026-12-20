// What to do at each stop of the Hakone journey (aiJourneys/hakone.js), for
// While You're Here (whileHere.js says how these are written, and how they're
// picked). Looked up in December 2026, at the `sources` on each one. Nobody
// from Unfold has checked them on the spot.

import hakoneCedarAvenueSpot from '../assets/journey/hakone/photo-spot-hakone-cedar-avenue.jpg'

// The same on all of them.
const HERE = { journeyId: 'hakone', checked: '2026-12-20', status: 'published' }

const hakoneYumoto = { ...HERE, stopId: 'hakoneYumoto', stage: 'departure' }
const hakoneOpenAirMuseum = { ...HERE, stopId: 'hakoneOpenAirMuseum', stage: 'discovery' }
const owakudani = { ...HERE, stopId: 'owakudani', stage: 'build' }
const hakoneCheckpoint = { ...HERE, stopId: 'hakoneCheckpoint', stage: 'detour' }
const hakoneShrine = { ...HERE, stopId: 'hakoneShrine', stage: 'peak' }
const hakoneCedarAvenue = { ...HERE, stopId: 'hakoneCedarAvenue', stage: 'afterglow' }

// Where things were looked up.
const MAP = 'https://www.openstreetmap.org'
const RAILWAY = 'https://ja.wikipedia.org/wiki/箱根登山鉄道鉄道線'
const OAM = 'https://www.hakone-oam.or.jp/en/'
const OAM_JA = 'https://ja.wikipedia.org/wiki/彫刻の森美術館'
const VALLEY = 'https://japan-guide.com/e/e5203.html'
const GEO = 'https://hakone-geomuseum.jp/'
const CHECKPOINT = 'https://www.hakonesekisyo.jp/'
const CHECKPOINT_JA = 'https://ja.wikipedia.org/wiki/箱根関所'
const SHRINE = 'https://ja.wikipedia.org/wiki/箱根神社'
const PARK = 'https://www.kanagawa-park.or.jp/onsisite/'
const PARK_JA = 'https://ja.wikipedia.org/wiki/恩賜箱根公園'

export default [
  // --- Hakone-Yumoto Station ---
  {
    ...hakoneYumoto,
    id: 'hakone-hakone-yumoto-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Walk out onto the Ajisai Bridge by the station, and watch the river come down from where you’re going.',
    sources: [MAP],
  },
  {
    ...hakoneYumoto,
    id: 'hakone-hakone-yumoto-lead-family',
    lead: true,
    category: 'familyMission',
    groups: ['Family'],
    body: 'On the train, take turns being the lookout. Who can spot the next place where it changes direction?',
    sources: [RAILWAY],
  },
  {
    ...hakoneYumoto,
    id: 'hakone-hakone-yumoto-look-closer',
    category: 'lookCloser',
    title: 'The steepest climb',
    body: 'Between here and Kowakidani, the line rises 80 metres for every kilometre. That’s the steepest of any railway in Japan that runs on its wheels alone, without a cable or a cog.',
    sources: [RAILWAY],
  },
  {
    ...hakoneYumoto,
    id: 'hakone-hakone-yumoto-good-to-know',
    category: 'goodToKnow',
    title: 'Maps, notices and restrooms',
    body: 'The town’s tourist information center is across from the station, and can tell you whether the ropeway and boats are running today. There are public restrooms beside it.',
    sources: [MAP, 'https://www.hakone.or.jp/'],
  },

  // --- Hakone Open-Air Museum ---
  {
    ...hakoneOpenAirMuseum,
    id: 'hakone-hakone-open-air-museum-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Choose one sculpture and walk all the way round it. Most of them look like something else from behind.',
    sources: [],
  },
  {
    ...hakoneOpenAirMuseum,
    id: 'hakone-hakone-open-air-museum-lead-family',
    lead: true,
    category: 'familyMission',
    groups: ['Family'],
    body: 'Each find a sculpture whose pose you can copy. Best copy wins.',
    sources: [],
  },
  {
    ...hakoneOpenAirMuseum,
    id: 'hakone-hakone-open-air-museum-look-closer',
    category: 'lookCloser',
    title: 'Inside the stained glass',
    body: 'Find the tower called the Symphonic Sculpture. It’s 18 metres tall, and its inside is lined with 480 panels of stained glass, with a spiral stair up the middle to a lookout at the top.',
    sources: [OAM_JA],
  },
  {
    ...hakoneOpenAirMuseum,
    id: 'hakone-hakone-open-air-museum-good-to-know',
    category: 'goodToKnow',
    title: 'Hours and restrooms',
    body: 'It’s open every day, 9 AM to 5 PM, with last entry at 4:30 PM. There are restrooms by the entrance and further into the grounds.',
    sources: [OAM, MAP],
  },

  // --- Owakudani ---
  {
    ...owakudani,
    id: 'hakone-owakudani-lead',
    lead: true,
    category: 'hiddenDiscovery',
    body: 'Stop and listen as well as look. You can hear the valley working.',
    sources: [],
  },
  {
    ...owakudani,
    id: 'hakone-owakudani-lead-friends',
    lead: true,
    category: 'tasteLocal',
    groups: ['Friends / Group'],
    body: 'Buy one bag of black eggs between you, and work out how many years you’ve just gained.',
    sources: [VALLEY],
  },
  {
    ...owakudani,
    id: 'hakone-owakudani-cultural-moment',
    category: 'culturalMoment',
    title: 'The Jizo of long life',
    body: 'By the valley is a little hall to Enmei Jizo, the Jizo who lengthens lives. Stop there before or after your egg.',
    sources: [MAP],
  },
  {
    ...owakudani,
    id: 'hakone-owakudani-look-closer',
    category: 'lookCloser',
    title: 'Why the eggs turn black',
    body: 'The Hakone Geomuseum, on the ground floor of the Black Egg House, explains what’s going on under your feet.',
    time: '9 AM to 4 PM.',
    sources: [GEO],
  },
  {
    ...owakudani,
    id: 'hakone-owakudani-good-to-know',
    category: 'goodToKnow',
    title: 'Gas, and restrooms',
    body: 'Volcanic gas comes up all the time here. If you have asthma or any lung or heart condition, or a pacemaker, the prefecture asks you not to visit the valley. If you’re pregnant or with a baby, think twice, too. There are restrooms by the Black Egg House, with an accessible one.',
    sources: [
      MAP,
      'https://www.pref.kanagawa.jp/docs/f4y/hakone/fujihakoneizu/oowakudani.html',
      'https://www.kanagawa-park.or.jp/owakudani/static/assets/illust/gas_chirashi.pdf',
    ],
  },

  // --- Hakone Checkpoint (the detour) ---
  {
    ...hakoneCheckpoint,
    id: 'hakone-hakone-checkpoint-lead',
    lead: true,
    category: 'culturalMoment',
    body: 'Walk in as a traveler would have: hat off, papers ready, and one good answer for where you’re going.',
    sources: [CHECKPOINT_JA],
  },
  {
    ...hakoneCheckpoint,
    id: 'hakone-hakone-checkpoint-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'The women who searched women',
    body: 'Among the guards were two women, the hitomi-onna, whose job was to check the women travelers. Look for where they worked.',
    sources: [CHECKPOINT_JA],
  },
  {
    ...hakoneCheckpoint,
    id: 'hakone-hakone-checkpoint-look-closer',
    category: 'lookCloser',
    title: 'The lookout on the hill',
    body: 'Climb the 69 stone steps to the lookout post. Up there, guards kept watch day and night for anyone trying to slip past across the lake by boat.',
    sources: ['https://rurubu.jp/andmore/article/19896', CHECKPOINT_JA],
  },
  {
    ...hakoneCheckpoint,
    id: 'hakone-hakone-checkpoint-good-to-know',
    category: 'goodToKnow',
    title: 'Tickets and restrooms',
    body: 'Open 9 AM to 5 PM, and to 4:30 PM from December to February. Last entry is 30 minutes before. There are accessible restrooms about 2 minutes’ walk away.',
    cost: '500 yen. Children 250 yen.',
    sources: [CHECKPOINT, MAP],
  },

  // --- Hakone Shrine ---
  {
    ...hakoneShrine,
    id: 'hakone-hakone-shrine-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Take the steps slowly. The cedars get quieter as you climb, and that’s part of the visit.',
    sources: [],
  },
  {
    ...hakoneShrine,
    id: 'hakone-hakone-shrine-lead-couple',
    lead: true,
    category: 'momentTogether',
    groups: ['Couple'],
    body: 'This shrine has been somewhere to pray for good bonds for a very long time. Make one wish each, and don’t tell.',
    sources: [],
  },
  {
    ...hakoneShrine,
    id: 'hakone-hakone-shrine-look-closer',
    category: 'lookCloser',
    title: 'The gate that means peace',
    body: 'The torii in the lake is the Heiwa no Torii, the Gate of Peace. It went up in 1952 to mark Japan’s peace treaty. The sign on it, written by the prime minister who signed the treaty, Shigeru Yoshida, came in 1964.',
    sources: [SHRINE],
  },
  {
    ...hakoneShrine,
    id: 'hakone-hakone-shrine-cultural-moment',
    category: 'culturalMoment',
    title: 'The dragon’s own shrine',
    body: 'Beside the main hall, the red one is the Kuzuryū Shrine, for the nine-headed dragon of the lake. It was built here in 2000, so people could visit without the long walk to the old one on the shore.',
    sources: [SHRINE],
  },
  {
    ...hakoneShrine,
    id: 'hakone-hakone-shrine-good-to-know',
    category: 'goodToKnow',
    title: 'The torii’s closed over New Year',
    body: 'The shrine closes the area around the lake torii from the evening of December 28, 2026 to February 10, 2027, to keep the crowds safe. You can still see it from the boat, and from the lakeside at Moto-Hakone. There are restrooms about a minute from the main hall.',
    sources: ['https://hakonejinja.or.jp/common/pdf/heiwa_kinshi08.pdf', MAP],
  },

  // --- Old Tokaido Cedar Avenue ---
  {
    ...hakoneCedarAvenue,
    id: 'hakone-hakone-cedar-avenue-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Walk to the middle, stop, and don’t say anything for a minute.',
    sources: [],
  },
  {
    ...hakoneCedarAvenue,
    id: 'hakone-hakone-cedar-avenue-lead-adventurous-curious',
    lead: true,
    category: 'hiddenDiscovery',
    moods: ['Adventurous', 'Curious'],
    body: 'Walk it at a traveler’s pace. From here, it was still days on foot to Edo.',
    sources: [],
  },
  {
    ...hakoneCedarAvenue,
    id: 'hakone-hakone-cedar-avenue-photo-spot',
    category: 'photoSpot',
    title: 'Fuji, the lake and the red gate',
    body: 'On a clear day, everything’s in one picture: Mount Fuji, the water, a pirate ship if you’re lucky, and the red torii at the edge.',
    photo: {
      src: hakoneCedarAvenueSpot,
      alt: 'Snow-covered Mount Fuji over Lake Ashi, with a sightseeing ship on the water and the red torii of Hakone Shrine at the far right',
      author: 'Quercus acuta',
      license: 'CC0',
      licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
      source: 'https://commons.wikimedia.org/wiki/File:View_of_Mount_Fuji_from_Lake_Ashi.jpg',
    },
    guide: {
      stand: 'By the water at Moto-Hakone, next to the boat piers.',
      face: 'Northwest, across the lake.',
      frame: 'Put Fuji on the left and the red torii on the right, and wait for a ship to sail in between.',
      camera: 'Zoom in to about 2×, so Fuji looks as big as it does to you.',
      light: 'Early on a cold, clear morning. This one was taken in January. In summer, the mountain hides for days.',
      access: 'Flat, but stay off the piers unless you’re getting on a boat.',
    },
    place: {
      name: 'Moto-Hakone lakeside',
      point: { lat: 35.199317, lng: 139.029515 },
      from: 'The photographer’s own position, checked against OpenStreetMap',
      checked: '2026-12-20',
      approach: 'From the north end of the cedars, cross the road and keep going along the lake for a few minutes, to the boat piers at Moto-Hakone.',
    },
    sources: [
      'https://commons.wikimedia.org/wiki/File:View_of_Mount_Fuji_from_Lake_Ashi.jpg',
      'https://www.openstreetmap.org',
    ],
  },
  {
    ...hakoneCedarAvenue,
    id: 'hakone-hakone-cedar-avenue-explore-more',
    category: 'exploreMore',
    title: 'The emperor’s garden on the lake',
    body: 'Onshi-Hakone Park, a few minutes west, is where the imperial villa stood. From its lakeside building, you can see Fuji on a clear day.',
    cost: 'Free. The building is closed December 29 to January 3.',
    sources: [PARK, PARK_JA],
  },
  {
    ...hakoneCedarAvenue,
    id: 'hakone-hakone-cedar-avenue-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'There are accessible public restrooms by the car park to the west, about 3 minutes’ walk away.',
    sources: [MAP],
  },
]
