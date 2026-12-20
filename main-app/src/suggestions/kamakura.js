// What to do at each stop of the Kamakura journey (aiJourneys/kamakura.js),
// for While You're Here (whileHere.js says how these are written, and how
// they're picked). Looked up in December 2026, at the `sources` on each one.
// Nobody from Unfold has checked them on the spot.

import hokokujiSpot from '../assets/journey/kamakura/photo-spot-hokokuji.jpg'

// The same on all of them.
const HERE = { journeyId: 'kamakura', checked: '2026-12-20', status: 'published' }

const kamakuraStation = { ...HERE, stopId: 'kamakuraStation', stage: 'departure' }
const komachiDori = { ...HERE, stopId: 'komachiDori', stage: 'discovery' }
const tsurugaokaHachimangu = { ...HERE, stopId: 'tsurugaokaHachimangu', stage: 'build' }
const hokokuji = { ...HERE, stopId: 'hokokuji', stage: 'detour' }
const greatBuddha = { ...HERE, stopId: 'greatBuddha', stage: 'peak' }
const yuigahama = { ...HERE, stopId: 'yuigahama', stage: 'afterglow' }

// Where things were looked up.
const MAP = 'https://www.openstreetmap.org'
const STATION = 'https://ja.wikipedia.org/wiki/鎌倉駅'
const AVENUE = 'https://en.wikipedia.org/wiki/Wakamiya_%C5%8Cji'
const SHRINE = 'https://en.wikipedia.org/wiki/Tsurugaoka_Hachimang%C5%AB'
const SHRINE_GUIDE = 'https://japan-guide.com/e/e3102.html'
const HOKOKUJI = 'https://houkokuji.or.jp/en/'
const BUDDHA = 'https://www.kotoku-in.jp/en/'
const BUDDHA_HISTORY = 'https://en.wikipedia.org/wiki/K%C5%8Dtoku-in'
const SANDALS = 'https://www.mlit.go.jp/tagengo-db/en/R1-01386.html'
const BEACH = 'https://ja.wikipedia.org/wiki/由比ヶ浜'

export default [
  // --- Kamakura Station ---
  {
    ...kamakuraStation,
    id: 'kamakura-kamakura-station-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Go out of the west side first, and find the old clock tower in its little square.',
    sources: [STATION, MAP],
  },
  {
    ...kamakuraStation,
    id: 'kamakura-kamakura-station-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'The clock from the old station',
    body: 'The clock tower sat on the roof of the station that opened in 1916. When that was pulled down, people here couldn’t let it go, so it’s been standing in the square since 1984.',
    sources: [STATION],
  },
  {
    ...kamakuraStation,
    id: 'kamakura-kamakura-station-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'There are accessible public restrooms by the east exit, and more on the west side.',
    sources: [MAP],
  },

  // --- Komachi-dori ---
  {
    ...komachiDori,
    id: 'kamakura-komachi-dori-lead',
    lead: true,
    category: 'tasteLocal',
    body: 'Pick the stall with the shortest menu.',
    sources: [],
  },
  {
    ...komachiDori,
    id: 'kamakura-komachi-dori-lead-couple',
    lead: true,
    category: 'tasteLocal',
    groups: ['Couple'],
    body: 'Buy one of something, find a corner, and share it before you go on.',
    sources: [],
  },
  {
    ...komachiDori,
    id: 'kamakura-komachi-dori-explore-more',
    category: 'exploreMore',
    title: 'The path in the middle of the road',
    body: 'One street over is Dankazura, a raised path lined with cherry trees, right down the middle of the great avenue. It gets narrower toward the shrine, to make the way look longer than it is.',
    sources: [AVENUE, MAP],
  },
  {
    ...komachiDori,
    id: 'kamakura-komachi-dori-good-to-know',
    category: 'goodToKnow',
    title: 'Eat it here',
    body: 'Kamakura asks people not to walk around eating in the crowds, and black kites will take food right out of your hand. Stay by the shop until you’ve finished.',
    sources: ['https://www.city.kamakura.kanagawa.jp/'],
  },

  // --- Tsurugaoka Hachimangu ---
  {
    ...tsurugaokaHachimangu,
    id: 'kamakura-tsurugaoka-hachimangu-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Before the steps, go over to the ponds and watch the water for a minute.',
    sources: [SHRINE_GUIDE],
  },
  {
    ...tsurugaokaHachimangu,
    id: 'kamakura-tsurugaoka-hachimangu-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'Three islands and four',
    body: 'The ponds on either side of the path are a message. The one for the Minamoto, Yoritomo’s family, has three islands. The one for the enemy, the Taira, has four, because the word for four sounds like the word for death.',
    sources: [SHRINE_GUIDE, SHRINE],
  },
  {
    ...tsurugaokaHachimangu,
    id: 'kamakura-tsurugaoka-hachimangu-look-closer',
    category: 'lookCloser',
    title: 'What came back',
    body: 'The great ginkgo fell in a storm in 2010, after centuries here. Look by the foot of the steps: part of the trunk was planted again next to where it stood.',
    sources: [SHRINE, MAP],
  },
  {
    ...tsurugaokaHachimangu,
    id: 'kamakura-tsurugaoka-hachimangu-cultural-moment',
    category: 'culturalMoment',
    title: 'Two bows, two claps, one bow',
    body: 'That’s how to pay your respects at the top. If there’s a wedding on the stage below the steps, stop, and be quiet for them.',
    sources: [SHRINE],
  },
  {
    ...tsurugaokaHachimangu,
    id: 'kamakura-tsurugaoka-hachimangu-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'There are accessible ones about a minute northwest of the steps.',
    access: '61 steep stone steps to the main hall.',
    sources: [MAP, SHRINE_GUIDE],
  },

  // --- Hokokuji (the detour) ---
  {
    ...hokokuji,
    id: 'kamakura-hokokuji-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Order the matcha, sit facing the bamboo, and don’t pick up your phone until the bowl’s empty.',
    sources: [HOKOKUJI],
  },
  {
    ...hokokuji,
    id: 'kamakura-hokokuji-photo-spot',
    category: 'photoSpot',
    title: 'Into the bamboo',
    body: 'Nothing but green, all the way up and all the way back, with one stone path through it.',
    photo: {
      src: hokokujiSpot,
      alt: 'Tall green bamboo filling the whole picture at Hokoku-ji, with a path of flat stones winding between the trunks',
      author: 'KimonBerlin',
      license: 'CC BY-SA 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
      source: 'https://commons.wikimedia.org/wiki/File:Hokokuji_bamboo_forest_(5712271526).jpg',
    },
    guide: {
      stand: 'On the stone path in the bamboo garden, where it bends.',
      face: 'Into the thickest part of the grove.',
      frame: 'Leave out the sky. Let the stones lead in from the bottom corner, and fill everything else with bamboo.',
      camera: 'The normal lens (1×), held sideways. Then point it straight up for a second one.',
      light: 'Mid-morning or early afternoon, when the sun gets in from above and lights up the leaves.',
      access: 'Keep to the stones, and step aside for people behind you. The garden needs a ticket.',
    },
    // No pin: the garden’s paths are only a few steps long, and the stop’s own pin
    // is at the temple.
    sources: ['https://commons.wikimedia.org/wiki/File:Hokokuji_bamboo_forest_(5712271526).jpg'],
  },
  {
    ...hokokuji,
    id: 'kamakura-hokokuji-look-closer',
    category: 'lookCloser',
    title: 'Caves in the cliff',
    body: 'Behind the main hall, look for three caves cut into the soft rock. They’re yagura, samurai tombs, and members of the Ashikaga family are thought to be buried in them.',
    sources: [
      'https://www.mlit.go.jp/tagengo-db/common/001549816.docx',
      'https://www.mlit.go.jp/tagengo-db/common/001564702.pdf',
    ],
  },
  {
    ...hokokuji,
    id: 'kamakura-hokokuji-good-to-know',
    category: 'goodToKnow',
    title: 'Tickets and tea',
    body: 'Open 9 AM to 4 PM. It’s closed from December 29 to January 3, and sometimes in bad weather. There are restrooms about a minute from the grove.',
    cost: '400 yen. Matcha with a sweet, 600 yen more.',
    sources: [HOKOKUJI, MAP],
  },

  // --- The Great Buddha ---
  {
    ...greatBuddha,
    id: 'kamakura-great-buddha-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Find the spot where he seems to be looking at you, and stay there for a moment.',
    sources: [],
  },
  {
    ...greatBuddha,
    id: 'kamakura-great-buddha-lead-family',
    lead: true,
    category: 'familyMission',
    groups: ['Family'],
    body: 'Find his giant sandals, then work out what size his feet must be.',
    sources: [SANDALS],
  },
  {
    ...greatBuddha,
    id: 'kamakura-great-buddha-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'Inside the Buddha',
    body: 'He’s hollow, and you can go in. Look up to see how the pieces of bronze were locked together. Then come out, go round the back, and find the two windows between his shoulders.',
    time: 'Inside, until 4:30 PM.',
    cost: '50 yen more.',
    sources: [BUDDHA],
  },
  {
    ...greatBuddha,
    id: 'kamakura-great-buddha-cultural-moment',
    category: 'culturalMoment',
    title: 'Sandals from children',
    body: 'The straw sandals on the wall are almost two meters long. In 1951, children in Ibaraki made the first pair, so that he could go for a walk around Japan and help people after the war. New ones still come every three years.',
    sources: [SANDALS],
  },
  {
    ...greatBuddha,
    id: 'kamakura-great-buddha-look-closer',
    category: 'lookCloser',
    title: 'Petals without a flower',
    body: 'He was meant to sit on a great lotus flower. Of the 32 bronze petals for it, only four are left. Look for them behind him.',
    sources: [BUDDHA_HISTORY],
  },
  {
    ...greatBuddha,
    id: 'kamakura-great-buddha-good-to-know',
    category: 'goodToKnow',
    title: 'Tickets and restrooms',
    body: 'Open from 8 AM, until 5:30 PM from April to September, and 5 PM from October to March. There are restrooms in the grounds.',
    cost: '300 yen. Children 150 yen.',
    sources: [BUDDHA, MAP],
  },

  // --- Yuigahama Beach ---
  {
    ...yuigahama,
    id: 'kamakura-yuigahama-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Walk down to where the sand turns hard and dark. Then stand still, and let the water come to you.',
    sources: [],
  },
  {
    ...yuigahama,
    id: 'kamakura-yuigahama-lead-couple',
    lead: true,
    category: 'momentTogether',
    groups: ['Couple'],
    body: 'Don’t take the picture right away. Watch the sun all the way down first.',
    sources: [],
  },
  {
    ...yuigahama,
    id: 'kamakura-yuigahama-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'What’s under the sand',
    body: 'In samurai times, this was also where the town buried its dead. Builders near the beach still find their bones.',
    sources: [BEACH],
  },
  {
    ...yuigahama,
    id: 'kamakura-yuigahama-good-to-know',
    category: 'goodToKnow',
    title: 'Kites and restrooms',
    body: 'Black kites circle over the beach, and they’ll swoop down for food, so keep it covered. There are public restrooms behind the beach, about 4 minutes northeast.',
    sources: [MAP, 'https://www.city.kamakura.kanagawa.jp/'],
  },
]
