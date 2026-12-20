// What to do at each stop of the Marunouchi journey
// (aiJourneys/marunouchi.js), for While You're Here (whileHere.js says how
// these are written, and how they're picked). Looked up in December 2026, at
// the `sources` on each one. Nobody from Unfold has checked them on the spot.

import nijubashiSpot from '../assets/journey/marunouchi/photo-spot-nijubashi.jpg'

// The same on all of them.
const HERE = { journeyId: 'marunouchi', checked: '2026-12-20', status: 'published' }

const hibiyaGinkgo = { ...HERE, stopId: 'hibiyaGinkgo', stage: 'departure' }
const nijubashi = { ...HERE, stopId: 'nijubashi', stage: 'discovery' }
const wadakuraFountains = { ...HERE, stopId: 'wadakuraFountains', stage: 'build' }
const kitteGarden = { ...HERE, stopId: 'kitteGarden', stage: 'peak' }
const tokyoStationDome = { ...HERE, stopId: 'tokyoStationDome', stage: 'afterglow' }

// Where things were looked up.
const MAP = 'https://www.openstreetmap.org'
const HIBIYA = 'https://ja.wikipedia.org/wiki/日比谷公園'
const OUTER = 'https://ja.wikipedia.org/wiki/皇居外苑'
const STATION = 'https://ja.wikipedia.org/wiki/東京駅'
const IMT = 'https://ja.wikipedia.org/wiki/東京大学総合研究博物館'

export default [
  // --- Hibiya Park ---
  {
    ...hibiyaGinkgo,
    id: 'marunouchi-hibiya-ginkgo-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Put your hands on the trunk, one of you on each side. Somebody once risked everything for this tree.',
    sources: [],
  },
  {
    ...hibiyaGinkgo,
    id: 'marunouchi-hibiya-ginkgo-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'Read the benches',
    body: 'Look at the little plates on the backs of the benches. From 2003, for the park’s 100th birthday, people paid for a bench and put a message on it. See if you can find one written for somebody they loved.',
    sources: [HIBIYA],
  },
  {
    ...hibiyaGinkgo,
    id: 'marunouchi-hibiya-ginkgo-look-closer',
    category: 'lookCloser',
    title: 'A wolf in the park',
    body: 'Around the park, look for things other countries gave it. There’s a copy of Rome’s she-wolf with the twins, and an American Liberty Bell.',
    sources: [HIBIYA],
  },
  {
    ...hibiyaGinkgo,
    id: 'marunouchi-hibiya-ginkgo-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'There are accessible ones about 2 minutes away in almost every direction. The palace plaza’s close at 4 PM, so go here if it’s late.',
    sources: [MAP],
  },

  // --- Nijūbashi ---
  {
    ...nijubashi,
    id: 'marunouchi-nijubashi-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Listen to the gravel as you walk. It’s very hard to cross this plaza without being heard.',
    sources: [],
  },
  {
    ...nijubashi,
    id: 'marunouchi-nijubashi-lead-couple',
    lead: true,
    category: 'momentTogether',
    groups: ['Couple'],
    body: 'Find the pine that leans the most, and stand under it for a minute.',
    sources: [OUTER],
  },
  {
    ...nijubashi,
    id: 'marunouchi-nijubashi-photo-spot',
    category: 'photoSpot',
    title: 'The bridge and the watchtower',
    body: 'The stone bridge, the moat, and a white tower of the old castle above the trees.',
    photo: {
      src: nijubashiSpot,
      alt: 'The two stone arches of the Imperial Palace’s main gate bridge over a still moat, with the white Fushimi watchtower among the trees behind',
      author: 'くろふね',
      license: 'CC BY 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/3.0/',
      source: 'https://commons.wikimedia.org/wiki/File:%E6%AD%A3%E9%96%80%E7%9F%B3%E6%A9%8B_-_panoramio.jpg',
    },
    guide: {
      stand: 'At the railing by the moat, to one side of the bridge.',
      face: 'West-northwest, across the moat.',
      frame: 'Keep both arches whole, with their reflection, and put the white tower in the space above the right one.',
      camera: 'The normal lens (1×), held sideways. Rest your phone on the railing.',
      light: 'Morning, when the sun’s on the bridge. By late afternoon, you’re looking straight into it.',
      access: 'The gravel’s hard work with wheels. Stay behind the railing, and don’t block the gate.',
    },
    place: {
      name: 'In front of the stone bridge',
      point: { lat: 35.68026, lng: 139.754672 },
      from: 'OpenStreetMap, checked against photos taken there',
      checked: '2026-12-20',
      approach: 'Walk across the gravel toward the gate, and go to the railing by the water, where everyone else has stopped. Find a gap a little to one side.',
    },
    sources: [
      'https://commons.wikimedia.org/wiki/File:%E6%AD%A3%E9%96%80%E7%9F%B3%E6%A9%8B_-_panoramio.jpg',
      'https://www.openstreetmap.org',
    ],
  },
  {
    ...nijubashi,
    id: 'marunouchi-nijubashi-cultural-moment',
    category: 'culturalMoment',
    title: 'The warrior on the horse',
    body: 'At the south end of the plaza is Kusunoki Masashige, the samurai who stayed loyal to his emperor when he knew he’d lose. Look at how hard the horse is pulling.',
    sources: [OUTER],
  },
  {
    ...nijubashi,
    id: 'marunouchi-nijubashi-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'The nearest are about 3 minutes south, and they’re open 9 AM to 4 PM.',
    cost: 'Free.',
    sources: [MAP, OUTER],
  },

  // --- Wadakura Fountain Park ---
  {
    ...wadakuraFountains,
    id: 'marunouchi-wadakura-fountains-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Wait until the big fountain goes as high as it can. Then make up your minds about dinner.',
    sources: [OUTER],
  },
  {
    ...wadakuraFountains,
    id: 'marunouchi-wadakura-fountains-lead-romantic',
    lead: true,
    category: 'momentTogether',
    moods: ['Romantic'],
    body: 'If it’s after sunset, walk round it slowly, until you can see each other through the water.',
    sources: [OUTER],
  },
  {
    ...wadakuraFountains,
    id: 'marunouchi-wadakura-fountains-look-closer',
    category: 'lookCloser',
    title: 'Eight and a half meters',
    body: 'That’s as high as the tallest jets go. Stand at the edge and see which way the wind is blowing, before you choose your bench.',
    sources: [OUTER],
  },
  {
    ...wadakuraFountains,
    id: 'marunouchi-wadakura-fountains-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'The ones in the park are accessible, and there are more on the far side of the road.',
    cost: 'Free.',
    sources: [MAP],
  },

  // --- KITTE Garden ---
  {
    ...kitteGarden,
    id: 'marunouchi-kitte-garden-lead',
    lead: true,
    category: 'memoryKeeping',
    body: 'Write to each other at the postmaster’s window. Don’t read it until you’re home.',
    sources: [],
  },
  {
    ...kitteGarden,
    id: 'marunouchi-kitte-garden-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'A museum in the post office',
    body: 'On the second and third floors is the Intermediatheque, where the University of Tokyo shows off its skeletons, minerals and strange old instruments. It’s closed on Mondays.',
    time: '11 AM to 6 PM, and to 8 PM on Fridays and Saturdays.',
    cost: 'Free.',
    sources: [IMT, MAP],
  },
  {
    ...kitteGarden,
    id: 'marunouchi-kitte-garden-look-closer',
    category: 'lookCloser',
    title: 'Watch the trains, too',
    body: 'Everyone stands on the station side. Walk along to the end of the garden, and you can look straight down on the tracks, with bullet trains sliding in and out.',
    sources: [MAP],
  },
  {
    ...kitteGarden,
    id: 'marunouchi-kitte-garden-good-to-know',
    category: 'goodToKnow',
    title: 'Rain and wind',
    body: 'The garden’s out in the open on the sixth floor, so it may close in bad weather. There are restrooms in the building.',
    cost: 'Free.',
    sources: [MAP],
  },

  // --- Tokyo Station ---
  {
    ...tokyoStationDome,
    id: 'marunouchi-tokyo-station-dome-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Stand right in the middle of the floor and turn round slowly, looking up, until you’ve seen every eagle.',
    sources: [STATION],
  },
  {
    ...tokyoStationDome,
    id: 'marunouchi-tokyo-station-dome-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'A mark on the floor',
    body: 'Two prime ministers were attacked in this station. One of them, Hara Takashi, was killed in 1921, right by this south entrance. Look for a small mark in the floor, and the sign near it that tells the story.',
    sources: [STATION],
  },
  {
    ...tokyoStationDome,
    id: 'marunouchi-tokyo-station-dome-memory-keeping',
    category: 'memoryKeeping',
    title: 'Red bricks at blue hour',
    body: 'Go out to the plaza about 20 minutes after sunset, when the sky’s still blue and the station’s lit up.',
    sources: [],
  },
  {
    ...tokyoStationDome,
    id: 'marunouchi-tokyo-station-dome-good-to-know',
    category: 'goodToKnow',
    title: 'Two domes',
    body: 'If it’s crowded here, walk along to the north entrance. The dome there is the same, and often quieter. There are accessible restrooms just inside.',
    sources: [MAP, STATION],
  },
]
