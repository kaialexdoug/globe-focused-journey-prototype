// What to do at each stop of the Nikko journey (aiJourneys/nikko.js), for
// While You're Here (whileHere.js says how these are written, and how they're
// picked). Looked up in December 2026, at the `sources` on each one. Nobody
// from Unfold has checked them on the spot.

import shinkyoSpot from '../assets/journey/nikko/photo-spot-shinkyo.jpg'

// The same on all of them.
const HERE = { journeyId: 'nikko', checked: '2026-12-20', status: 'published' }

const tobuNikko = { ...HERE, stopId: 'tobuNikko', stage: 'departure' }
const shinkyo = { ...HERE, stopId: 'shinkyo', stage: 'discovery' }
const rinnoji = { ...HERE, stopId: 'rinnoji', stage: 'build' }
const taiyuin = { ...HERE, stopId: 'taiyuin', stage: 'detour' }
const toshogu = { ...HERE, stopId: 'toshogu', stage: 'peak' }
const kanmangafuchi = { ...HERE, stopId: 'kanmangafuchi', stage: 'afterglow' }

// Where things were looked up.
const MAP = 'https://www.openstreetmap.org'
const JR_STATION = 'https://ja.wikipedia.org/wiki/日光駅'
const BRIDGE = 'https://ja.wikipedia.org/wiki/神橋'
const RINNOJI = 'https://ja.wikipedia.org/wiki/輪王寺'
const TAIYUIN = 'https://www.mlit.go.jp/tagengo-db/common/001559255.pdf'
const YOMEIMON = 'https://www.mlit.go.jp/tagengo-db/en/R2-00012.html'
const TOSHOGU = 'https://japan-guide.com/e/e3801.html'
const SLEEPING_CAT = 'https://ja.wikipedia.org/wiki/眠り猫'
const JIZO = 'https://www.visitnikko.jp/en/spots/kanmangafuchi-abyss/'
const GORGE = 'https://ja.wikipedia.org/wiki/憾満ヶ淵'

export default [
  // --- Tobu-Nikko Station ---
  {
    ...tobuNikko,
    id: 'nikko-tobu-nikko-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Before you go up, look for the mountains behind the town. The first temples here were built for them, not for the shoguns.',
    sources: [RINNOJI],
  },
  {
    ...tobuNikko,
    id: 'nikko-tobu-nikko-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'The station next door',
    body: 'JR Nikko Station has been there since 1912. In 1922, its guest room was done up for a visit from Britain’s crown prince.',
    sources: [JR_STATION],
  },
  {
    ...tobuNikko,
    id: 'nikko-tobu-nikko-good-to-know',
    category: 'goodToKnow',
    title: 'Walk, or take the bus',
    body: 'The shrines are 30 to 40 minutes’ walk up the main street, or 10 minutes on the bus. A day pass pays for itself if you ride twice. There are accessible restrooms a minute west of the station.',
    cost: 'Bus 350 yen one way. Day pass 600 yen.',
    sources: [TOSHOGU, MAP],
  },

  // --- Shinkyo Bridge ---
  {
    ...shinkyo,
    id: 'nikko-shinkyo-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Stand by the river and find its loudest part. Then look up at the bridge again.',
    sources: [BRIDGE],
  },
  {
    ...shinkyo,
    id: 'nikko-shinkyo-photo-spot',
    category: 'photoSpot',
    title: 'Red over blue-green',
    body: 'The curve of the sacred bridge, with the river running bright below it.',
    photo: {
      src: shinkyoSpot,
      alt: 'The red-lacquered Shinkyo Bridge arching over the blue-green Daiya River in Nikko, with bare winter trees on the rocky bank',
      author: 'くろふね',
      license: 'CC BY 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/3.0/',
      source: 'https://commons.wikimedia.org/wiki/File:%E7%A5%9E%E6%A9%8B_-_panoramio_(2).jpg',
    },
    guide: {
      stand: 'On the pavement of the ordinary road bridge, right next to the sacred one. It’s free, and it’s where the view is.',
      face: 'Toward the red bridge, so you can see all of its curve.',
      frame: 'Let the bridge come in from one side, and leave plenty of room below it for the river.',
      camera: 'The normal lens (1×). Hold it over the rail with both hands, and the strap round your wrist.',
      light: 'Early in the morning, before the buses. The leaves are usually at their best from mid-October to early November.',
      access: 'It’s a busy road, so stay on the pavement.',
    },
    // No pin: the photo’s tag is on the wrong side of the bridge for what it shows.
    sources: [
      'https://commons.wikimedia.org/wiki/File:%E7%A5%9E%E6%A9%8B_-_panoramio_(2).jpg',
      'https://www.visitnikko.jp/spots/shinkyo-bridge',
    ],
  },
  {
    ...shinkyo,
    id: 'nikko-shinkyo-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'The bridge that washed away',
    body: 'In 1902, a typhoon flood carried the sacred bridge off down the river. The one you’re looking at is the bridge they built in 1904 to take its place.',
    sources: [BRIDGE],
  },
  {
    ...shinkyo,
    id: 'nikko-shinkyo-taste-local',
    category: 'tasteLocal',
    title: 'Two kinds of yuba',
    body: 'Yuba is the skin that forms on warm soy milk. In Kyoto it’s lifted off as one thin sheet. In Nikko it’s folded double, so it’s thicker and softer. Try it on noodles.',
    sources: ['https://ja.wikipedia.org/wiki/湯葉'],
  },
  {
    ...shinkyo,
    id: 'nikko-shinkyo-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'There are accessible public restrooms about a minute east of the bridge.',
    sources: [MAP],
  },

  // --- Rinnoji ---
  {
    ...rinnoji,
    id: 'nikko-rinnoji-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Stand in front of the middle Buddha, and stay until you stop thinking about how big it is.',
    sources: [RINNOJI],
  },
  {
    ...rinnoji,
    id: 'nikko-rinnoji-look-closer',
    category: 'lookCloser',
    title: 'How tall is he?',
    body: 'With his base and the halo behind him, the Kannon with a thousand arms is just over seven meters tall. That’s four people standing on each other’s shoulders.',
    sources: [RINNOJI],
  },
  {
    ...rinnoji,
    id: 'nikko-rinnoji-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'The old cherry tree',
    body: 'In front of the hall grows the Kongō-zakura, a cherry about 500 years old that’s protected as a natural monument. It usually flowers from late April into early May.',
    sources: ['https://rurubu.jp/andmore/spot/80103035/'],
  },
  {
    ...rinnoji,
    id: 'nikko-rinnoji-good-to-know',
    category: 'goodToKnow',
    title: 'Tickets and restrooms',
    body: 'There are free, accessible restrooms about a minute north of the hall.',
    cost: 'Hall of the Three Buddhas, 400 yen. Taiyuin, 550 yen.',
    sources: [RINNOJI, MAP],
  },

  // --- Taiyuin (the detour) ---
  {
    ...taiyuin,
    id: 'nikko-taiyuin-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Stop on the steps between two gates and listen. There’s less here than at Toshogu, and that’s the point.',
    sources: [],
  },
  {
    ...taiyuin,
    id: 'nikko-taiyuin-look-closer',
    category: 'lookCloser',
    title: 'The four at the last gate',
    body: 'The last gate before the hall is the Yashamon. Four fierce guardians stand in it, one for each direction, and peonies are carved all over it, so people call it the Peony Gate, too.',
    sources: [TAIYUIN, 'https://www.mlit.go.jp/tagengo-db/common/001544371.docx'],
  },
  {
    ...taiyuin,
    id: 'nikko-taiyuin-cultural-moment',
    category: 'culturalMoment',
    title: 'Facing his grandfather',
    body: 'Iemitsu’s resting place is said to look toward Toshogu, so that he could go on paying his respects to his grandfather for good.',
    sources: ['https://pt.japantravel.com/tochigi/taiyu-in-reibyo-mausoleum-in-detail/12807'],
  },
  {
    ...taiyuin,
    id: 'nikko-taiyuin-good-to-know',
    category: 'goodToKnow',
    title: 'Steps and restrooms',
    body: 'There are a lot of steep stone steps. The accessible restrooms are at the bottom, near the entrance.',
    cost: '550 yen.',
    sources: [RINNOJI, MAP],
  },

  // --- Toshogu ---
  {
    ...toshogu,
    id: 'nikko-toshogu-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Stop trying to see all of it. Choose one animal on one gate, and really look at that.',
    sources: [YOMEIMON],
  },
  {
    ...toshogu,
    id: 'nikko-toshogu-lead-family',
    lead: true,
    category: 'familyMission',
    groups: ['Family'],
    body: 'Find the strangest animal on any building here, and make up its name.',
    sources: [TOSHOGU],
  },
  {
    ...toshogu,
    id: 'nikko-toshogu-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'The pillar that’s upside down',
    body: 'On the back of the Yomeimon, the pattern on one pillar was carved upside down on purpose. People believed that the moment a thing is perfect, it starts to fall apart.',
    sources: [YOMEIMON, 'https://ja.wikipedia.org/wiki/日光東照宮'],
  },
  {
    ...toshogu,
    id: 'nikko-toshogu-look-closer',
    category: 'lookCloser',
    title: 'Elephants by someone who’d never seen one',
    body: 'On the storehouse across from the monkeys, find the two elephants. Look at their ears and tails: the artist had only ever heard about elephants.',
    sources: [TOSHOGU],
  },
  {
    ...toshogu,
    id: 'nikko-toshogu-cultural-moment',
    category: 'culturalMoment',
    title: 'Behind the sleeping cat',
    body: 'After you’ve found the cat, go through the gateway and look at the other side of the same carving. There are sparrows playing there. Some people say it’s a picture of peace: the cat’s asleep, so the sparrows are safe.',
    sources: [SLEEPING_CAT],
  },
  {
    ...toshogu,
    id: 'nikko-toshogu-good-to-know',
    category: 'goodToKnow',
    title: 'Steps and restrooms',
    body: 'The climb to Ieyasu’s tomb is long, up stone steps. The accessible restrooms are outside the main gate.',
    sources: [TOSHOGU, MAP],
  },

  // --- Kanmangafuchi Abyss ---
  {
    ...kanmangafuchi,
    id: 'nikko-kanmangafuchi-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Walk as far as the little shelter over the water, sit down, and listen to the river.',
    sources: [GORGE, MAP],
  },
  {
    ...kanmangafuchi,
    id: 'nikko-kanmangafuchi-cultural-moment',
    category: 'culturalMoment',
    title: 'What the water says',
    body: 'People thought the river here sounded like a chant to Fudō, the fierce guardian. The chant ends with the word “kanman,” and that’s how the gorge got its name.',
    sources: [GORGE],
  },
  {
    ...kanmangafuchi,
    id: 'nikko-kanmangafuchi-look-closer',
    category: 'lookCloser',
    title: 'Made by a volcano',
    body: 'The dark rock came down from Mount Nantai as lava, about 7,000 years ago. There are about 70 Jizo sitting beside it, if you trust anybody’s count.',
    sources: [JIZO],
  },
  {
    ...kanmangafuchi,
    id: 'nikko-kanmangafuchi-good-to-know',
    category: 'goodToKnow',
    title: 'Before you walk in',
    body: 'There are no restrooms on the path. The nearest are about 4 minutes back toward town. It’s a riverside path through the trees, so go while there’s still light.',
    sources: [MAP],
  },
]
