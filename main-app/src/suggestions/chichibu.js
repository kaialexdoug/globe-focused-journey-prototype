// What to do at each stop of the Chichibu journey (aiJourneys/chichibu.js),
// for While You're Here (whileHere.js says how these are written, and how
// they're picked). Looked up in December 2026, at the `sources` on each one.
// Nobody from Unfold has checked them on the spot.

import iwadatamiSpot from '../assets/journey/chichibu/photo-spot-iwadatami.jpg'

// The same on all of them.
const HERE = { journeyId: 'chichibu', checked: '2026-12-20', status: 'published' }

const seibuChichibu = { ...HERE, stopId: 'seibuChichibu', stage: 'departure' }
const hitsujiyama = { ...HERE, stopId: 'hitsujiyama', stage: 'discovery' }
const chichibuShrine = { ...HERE, stopId: 'chichibuShrine', stage: 'build' }
const chichibuMatsuriKaikan = { ...HERE, stopId: 'chichibuMatsuriKaikan', stage: 'detour' }
const iwadatami = { ...HERE, stopId: 'iwadatami', stage: 'peak' }
const hodosanShrine = { ...HERE, stopId: 'hodosanShrine', stage: 'afterglow' }

// Where things were looked up.
const MAP = 'https://www.openstreetmap.org'
const MATSURI_NO_YU = 'https://www.seibu-leisure.co.jp/matsuri/'
const HITSUJIYAMA = 'https://ja.wikipedia.org/wiki/羊山公園'
const PARK_GUIDE = 'https://japan-guide.com/e/e6555.html'
const CARVINGS = 'https://www.chichibu-omotenashi.com/en/guide/spot_08.html'
const FESTIVAL = 'https://ja.wikipedia.org/wiki/秩父夜祭'
const HALL = 'https://www.chichibu-matsuri.jp/'
const BOATS = 'https://www.chichibu-railway.co.jp/nagatoro/boat.html'
const HODOSAN = 'https://www.mlit.go.jp/tagengo-db/en/R1-01217.html'
const HODOSAN_JA = 'https://ja.wikipedia.org/wiki/宝登山神社'
const ROPEWAY = 'https://www.hodosan-ropeway.co.jp/'

export default [
  // --- Seibu-Chichibu Station ---
  {
    ...seibuChichibu,
    id: 'chichibu-seibu-chichibu-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Find Mount Buko before you do anything else. It’s in almost every view you’ll have today.',
    sources: [PARK_GUIDE],
  },
  {
    ...seibuChichibu,
    id: 'chichibu-seibu-chichibu-take-a-break',
    category: 'takeABreak',
    title: 'Save this for last',
    body: 'Matsuri no Yu, joined on to the station, has hot-spring baths, places to eat and local food to take home. It’s a good way to wait for the train back.',
    sources: [MATSURI_NO_YU],
  },
  {
    ...seibuChichibu,
    id: 'chichibu-seibu-chichibu-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'Use the ones in the station building before you set off. The next ones on the way are in Hitsujiyama Park.',
    sources: [MAP],
  },

  // --- Hitsujiyama Park ---
  {
    ...hitsujiyama,
    id: 'chichibu-hitsujiyama-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Go to the lookout they call Miharashi-no-oka, and find the streets you’re about to walk through.',
    sources: [HITSUJIYAMA],
  },
  {
    ...hitsujiyama,
    id: 'chichibu-hitsujiyama-lead-family',
    lead: true,
    category: 'familyMission',
    groups: ['Family'],
    body: 'Find the station you came in at. Then the shrine, hidden in its trees.',
    sources: [HITSUJIYAMA],
  },
  {
    ...hitsujiyama,
    id: 'chichibu-hitsujiyama-look-closer',
    category: 'lookCloser',
    title: 'A mountain with a bite out of it',
    body: 'The steps cut into Mount Buko are from mining its limestone, which is used to make cement. People here have worked on it, and prayed to it, for generations.',
    sources: ['https://ja.wikipedia.org/wiki/武甲山'],
  },
  {
    ...hitsujiyama,
    id: 'chichibu-hitsujiyama-good-to-know',
    category: 'goodToKnow',
    title: 'Flower season, and restrooms',
    body: 'The moss phlox is out from about mid-April to early May, and you pay to go in then. There are restrooms in the park, about 3 minutes south of the lookout.',
    cost: '300 yen in the flower season. Free the rest of the year.',
    sources: [PARK_GUIDE, MAP],
  },

  // --- Chichibu Shrine ---
  {
    ...chichibuShrine,
    id: 'chichibu-chichibu-shrine-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Go round the hall slowly, with the wall on your left. There’s something different on each side.',
    sources: [CARVINGS],
  },
  {
    ...chichibuShrine,
    id: 'chichibu-chichibu-shrine-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'The mother who’s a leopard',
    body: 'On the front, find the tigers playing with their cubs. The mother has a leopard’s spots. There were no tigers in Japan, and the carver seems to have thought leopards were the females.',
    sources: [CARVINGS],
  },
  {
    ...chichibuShrine,
    id: 'chichibu-chichibu-shrine-cultural-moment',
    category: 'culturalMoment',
    title: 'Monkeys who do listen',
    body: 'On the west side are three monkeys, but not the ones you know. Chichibu’s look hard, listen well and speak up.',
    sources: [CARVINGS],
  },
  {
    ...chichibuShrine,
    id: 'chichibu-chichibu-shrine-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms, and the fences',
    body: 'There are public restrooms about a minute southwest of the hall. Please stay outside the little fences when you take pictures of the carvings.',
    sources: [MAP, CARVINGS],
  },

  // --- Chichibu Matsuri Kaikan (the detour) ---
  {
    ...chichibuMatsuriKaikan,
    id: 'chichibu-chichibu-matsuri-kaikan-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Pick one float and look for a nail. They’re built without any, so they can be taken apart every year.',
    sources: [FESTIVAL],
  },
  {
    ...chichibuMatsuriKaikan,
    id: 'chichibu-chichibu-matsuri-kaikan-cultural-moment',
    category: 'culturalMoment',
    title: 'Hear the drums',
    body: 'Ask when the next film or drumming is. The festival’s drums are played by people hidden inside the float, and you feel them before you see anyone.',
    sources: [HALL, FESTIVAL],
  },
  {
    ...chichibuMatsuriKaikan,
    id: 'chichibu-chichibu-matsuri-kaikan-good-to-know',
    category: 'goodToKnow',
    title: 'Tickets',
    body: 'It opens at 9 AM from April to November, and 10 AM from December to March. Last entry is 4:30 PM. It’s closed on some Tuesdays: every one from December to February.',
    cost: '500 yen. Children 250 yen.',
    sources: [HALL, 'https://livejapan.com/en/spot/lj0002225/'],
  },

  // --- Nagatoro Iwadatami ---
  {
    ...iwadatami,
    id: 'chichibu-iwadatami-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Find a flat rock near the water that’s been in the sun, and lie down on it.',
    sources: [],
  },
  {
    ...iwadatami,
    id: 'chichibu-iwadatami-lead-adventurous-playful',
    lead: true,
    category: 'exploreMore',
    moods: ['Adventurous', 'Playful'],
    body: 'See how far along the rocks you can get before you have to turn back.',
    sources: [MAP],
  },
  {
    ...iwadatami,
    id: 'chichibu-iwadatami-photo-spot',
    category: 'photoSpot',
    title: 'A boat in the autumn leaves',
    body: 'One of the long wooden boats, gliding past the rocks under a hillside of red and gold.',
    photo: {
      src: iwadatamiSpot,
      alt: 'A long wooden boat full of passengers on the Arakawa River at Nagatoro, below gray rocks and a hillside of orange and gold autumn trees',
      author: '赤カメラ',
      license: 'CC BY 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/3.0/',
      source: 'https://commons.wikimedia.org/wiki/File:Nagatoro,_Chichibu_District,_Saitama_Prefecture_369-1305,_Japan_-_panoramio_(7).jpg',
    },
    guide: {
      stand: 'On the flat rocks near the river, a good step back from the edge.',
      face: 'Along the river, the way the boats are coming from.',
      frame: 'Keep a piece of the rock on one side, and leave empty water in front of the boat for it to move into.',
      camera: 'Zoom in a little, 2× or so. Take a few, because the boat’s past before you know it.',
      light: 'This one was taken in mid-November, when the leaves were at their best. Late in the day, they glow.',
      access: 'The rocks are uneven, and slippery when they’re wet. Don’t walk backward while you’re looking at your screen.',
    },
    // No pin: the photo’s own tag is only roughly right, and the stop’s pin is
    // about 30 metres away, on the same rocks.
    sources: [
      'https://commons.wikimedia.org/wiki/File:Nagatoro,_Chichibu_District,_Saitama_Prefecture_369-1305,_Japan_-_panoramio_(7).jpg',
    ],
  },
  {
    ...iwadatami,
    id: 'chichibu-iwadatami-explore-more',
    category: 'exploreMore',
    title: 'See it from the water',
    body: 'The long wooden boats run from about March to early December. In January and February, there’s a slow boat with a heated table and blankets on board instead.',
    time: 'Daytime only. They stop when the river’s too high or too low.',
    sources: [BOATS, 'https://japan-guide.com/e/e6556.html'],
  },
  {
    ...iwadatami,
    id: 'chichibu-iwadatami-look-closer',
    category: 'lookCloser',
    title: 'Holes drilled by the river',
    body: 'Look for round holes in the rock. The river made them: stones got caught in a dip, and the current spun them round and round until they wore right down.',
    sources: ['https://ja.wikipedia.org/wiki/長瀞渓谷'],
  },
  {
    ...iwadatami,
    id: 'chichibu-iwadatami-good-to-know',
    category: 'goodToKnow',
    title: 'Wear good shoes',
    body: 'The rocks are uneven, and slippery when they’re wet, so keep back from the edge. There are free, accessible restrooms about a minute southwest.',
    sources: [MAP],
  },

  // --- Hodosan Shrine ---
  {
    ...hodosanShrine,
    id: 'chichibu-hodosan-shrine-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Come in slowly. The trees here are part of the shrine.',
    sources: [HODOSAN],
  },
  {
    ...hodosanShrine,
    id: 'chichibu-hodosan-shrine-look-closer',
    category: 'lookCloser',
    title: 'Stories about good children',
    body: 'The carvings above the doors are from a famous set of stories from China, about people who looked after their parents. Can you tell what each one’s doing?',
    sources: [HODOSAN, HODOSAN_JA],
  },
  {
    ...hodosanShrine,
    id: 'chichibu-hodosan-shrine-cultural-moment',
    category: 'culturalMoment',
    title: 'Protected from fire',
    body: 'Because of the dog that put out the flames, people come here to ask for protection from fire. Think of someone whose home you’d like kept safe.',
    sources: [HODOSAN_JA, HODOSAN],
  },
  {
    ...hodosanShrine,
    id: 'chichibu-hodosan-shrine-explore-more',
    category: 'exploreMore',
    title: 'Up Mount Hodo',
    body: 'The ropeway, a little further up the road, takes 5 minutes to get near the top. The smaller, older shrine is up there among the trees.',
    sources: [ROPEWAY, HODOSAN_JA],
  },
  {
    ...hodosanShrine,
    id: 'chichibu-hodosan-shrine-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'The nearest public ones are about 2 minutes southeast of the main hall.',
    sources: [MAP],
  },
]
