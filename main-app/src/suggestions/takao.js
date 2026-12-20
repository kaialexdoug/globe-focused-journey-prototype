// What to do at each stop of the Mount Takao journey (aiJourneys/takao.js),
// for While You're Here (whileHere.js says how these are written, and how
// they're picked). Looked up in December 2026, at the `sources` on each one.
// Nobody from Unfold has checked them on the spot.

import takaoSummitSpot from '../assets/journey/takao/photo-spot-takao-summit.jpg'

// The same on all of them.
const HERE = { journeyId: 'takao', checked: '2026-12-20', status: 'published' }

const takaosanguchi = { ...HERE, stopId: 'takaosanguchi', stage: 'departure' }
const takaoCableCar = { ...HERE, stopId: 'takaoCableCar', stage: 'discovery' }
const yakuoin = { ...HERE, stopId: 'yakuoin', stage: 'build' }
const takaoMonkeyPark = { ...HERE, stopId: 'takaoMonkeyPark', stage: 'detour' }
const takaoSummit = { ...HERE, stopId: 'takaoSummit', stage: 'peak' }
const gokurakuyu = { ...HERE, stopId: 'gokurakuyu', stage: 'afterglow' }

// Where things were looked up.
const MAP = 'https://www.openstreetmap.org'
const MOUNTAIN = 'https://ja.wikipedia.org/wiki/高尾山'
const MUSEUM_599 = 'https://gltjp.com/en/directory/item/15136'
const FARES = 'https://www.takaotozan.co.jp/timeprice/'
const YAKUOIN = 'https://gltjp.com/en/directory/item/13517'
const YAKUOIN_GUIDE = 'https://en.mttakaomagazine.com/spot/yakuoin'
const MONKEYS = 'https://www.gltjp.com/en/directory/item/14451/'
const TAKAO_GUIDE = 'https://japan-guide.com/e/e3029.html'
const ONSEN = 'https://www.gotokyo.org/en/spot/693/'
const ONSEN_SITE = 'https://www.takaosan-onsen.jp/'

export default [
  // --- Takaosanguchi Station ---
  {
    ...takaosanguchi,
    id: 'takao-takaosanguchi-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Listen as you walk up from the station. At some point, you’ll stop hearing the trains and start hearing the river.',
    sources: [],
  },
  {
    ...takaosanguchi,
    id: 'takao-takaosanguchi-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'The museum at the foot of the mountain',
    body: 'Takao 599 Museum, about 4 minutes away, shows you the animals and flowers you might meet on the way up. See them here first, then look for the real ones.',
    time: '8 AM to 5 PM. Closes at 4 PM from December to March.',
    cost: 'Free.',
    sources: [MUSEUM_599, MAP],
  },
  {
    ...takaosanguchi,
    id: 'takao-takaosanguchi-taste-local',
    category: 'tasteLocal',
    title: 'A bowl before the climb',
    body: 'Tororo soba is the mountain’s own dish: buckwheat noodles with grated mountain yam. Walkers have been eating it here for a long time.',
    sources: [TAKAO_GUIDE, 'https://en.mttakaomagazine.com/'],
  },
  {
    ...takaosanguchi,
    id: 'takao-takaosanguchi-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'The accessible ones are by the bottom of the cable car, about 4 minutes’ walk up the road.',
    sources: [MAP],
  },

  // --- Takao Cable Car ---
  {
    ...takaoCableCar,
    id: 'takao-takao-cable-car-lead-family',
    lead: true,
    category: 'familyMission',
    groups: ['Family'],
    body: 'Guess which second will be the steepest, and shout when you think you’re there.',
    sources: [FARES],
  },
  {
    ...takaoCableCar,
    id: 'takao-takao-cable-car-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Pick one tree below you and watch how far the car tilts past it.',
    sources: [FARES],
  },
  {
    ...takaoCableCar,
    id: 'takao-takao-cable-car-explore-more',
    category: 'exploreMore',
    title: 'Or ride in the open air',
    body: 'There’s a chairlift too, with seats for two and nothing but forest under your feet. It costs the same as the cable car, so you could take one up and the other down.',
    sources: [FARES, TAKAO_GUIDE],
  },
  {
    ...takaoCableCar,
    id: 'takao-takao-cable-car-good-to-know',
    category: 'goodToKnow',
    title: 'Tickets and restrooms',
    body: 'The cable car takes about 6 minutes. There are restrooms right by the bottom station, with an accessible one.',
    cost: '490 yen one way, 980 return. Children 250 and 500 yen.',
    sources: [FARES, MAP],
  },

  // --- Yakuoin ---
  {
    ...yakuoin,
    id: 'takao-yakuoin-lead',
    lead: true,
    category: 'culturalMoment',
    body: 'Walk through the big stone ring with one wish in mind. Then strike the tall metal staff behind it, so it’s heard.',
    sources: [YAKUOIN_GUIDE, YAKUOIN],
  },
  {
    ...yakuoin,
    id: 'takao-yakuoin-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'Ten thousand cedars',
    body: 'Stones along the path are carved with gifts to the mountain: 10,000 cedar saplings, 15,000 cedar saplings. People whose wishes came true here have planted trees to say thank you for centuries.',
    sources: [MAP, YAKUOIN],
  },
  {
    ...yakuoin,
    id: 'takao-yakuoin-look-closer',
    category: 'lookCloser',
    title: 'Turn the stone wheels',
    body: 'On the way up, you’ll find stone wheels set into posts. They’re for clearing the six senses: turn one, and let go of whatever you carried up with you.',
    sources: ['https://livejapan.com/en/in-tokyo/in-pref-tokyo/in-mount_takao/article-a0003390/'],
  },
  {
    ...yakuoin,
    id: 'takao-yakuoin-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'There are accessible ones about a minute from the main hall.',
    sources: [MAP],
  },

  // --- Monkey Park (the detour) ---
  {
    ...takaoMonkeyPark,
    id: 'takao-takao-monkey-park-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Choose one monkey, and follow only that one for a few minutes.',
    sources: [MONKEYS],
  },
  {
    ...takaoMonkeyPark,
    id: 'takao-takao-monkey-park-lead-family',
    lead: true,
    category: 'familyMission',
    groups: ['Family'],
    body: 'Find the monkey that’s most like someone in your family. Don’t tell them until you’re outside.',
    sources: [MONKEYS],
  },
  {
    ...takaoMonkeyPark,
    id: 'takao-takao-monkey-park-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'The wildflower garden',
    body: 'Your ticket covers the garden as well, where about 500 kinds of the mountain’s plants grow. Most people walk straight past it.',
    sources: [TAKAO_GUIDE, MONKEYS],
  },
  {
    ...takaoMonkeyPark,
    id: 'takao-takao-monkey-park-good-to-know',
    category: 'goodToKnow',
    title: 'Tickets',
    body: 'It opens at 9:30 AM, and closes at 4 or 4:30 PM, depending on the season.',
    cost: '500 yen. Children 250 yen.',
    sources: [MONKEYS, 'https://www.gotokyo.org/en/spot/438/index.html'],
  },

  // --- Mount Takao Summit ---
  {
    ...takaoSummit,
    id: 'takao-takao-summit-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Walk past the crowd by the summit sign, and find somewhere to sit where you can see the furthest mountain.',
    sources: [MAP],
  },
  {
    ...takaoSummit,
    id: 'takao-takao-summit-lead-friends',
    lead: true,
    category: 'tasteLocal',
    groups: ['Friends / Group'],
    body: 'Put everyone’s snacks in the middle, and eat them facing Fuji.',
    sources: [],
  },
  {
    ...takaoSummit,
    id: 'takao-takao-summit-photo-spot',
    category: 'photoSpot',
    title: 'Now turn around',
    body: 'Everyone’s facing Fuji. Behind them is one of the biggest cities in the world, all the way to the horizon.',
    photo: {
      src: takaoSummitSpot,
      alt: 'The view east from the top of Mount Takao over dark winter hills to the vast plain of Tokyo, under a blue sky with small clouds',
      author: 'Syced',
      license: 'CC0',
      licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
      source: 'https://commons.wikimedia.org/wiki/File:View_of_Tokyo_from_Mount_Takao.jpg',
    },
    guide: {
      stand: 'On the summit, on the side away from the Fuji viewing area.',
      face: 'East, toward Tokyo.',
      frame: 'Let the hills fill the bottom, and put the horizon about halfway up.',
      camera: 'Take one wide, then zoom right in and look for the towers.',
      light: 'A clear day in winter. This one was taken in February.',
      access: 'Flat at the top, but it’s packed on weekends and in November.',
    },
    place: {
      name: 'Mount Takao summit, city side',
      point: { lat: 35.625144, lng: 139.243561 },
      from: 'The photographer’s own position, checked against OpenStreetMap',
      checked: '2026-12-20',
      approach: 'From the summit sign, turn your back to Fuji, and look for a gap in the trees at the other edge of the clearing.',
    },
    sources: [
      'https://commons.wikimedia.org/wiki/File:View_of_Tokyo_from_Mount_Takao.jpg',
      'https://www.openstreetmap.org',
    ],
  },
  {
    ...takaoSummit,
    id: 'takao-takao-summit-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'When the sun lands on Fuji',
    body: 'For a few days around the winter solstice, the sun sets right on top of Fuji from here. They call it Diamond Fuji.',
    time: 'Around December 22, at sunset.',
    sources: [MOUNTAIN],
  },
  {
    ...takaoSummit,
    id: 'takao-takao-summit-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms and the way down',
    body: 'There are restrooms just west of the summit, and accessible ones a little further down, open until 4:30 PM. Check the time of the last cable car before you settle in.',
    sources: [MAP, FARES],
  },

  // --- Gokurakuyu Hot Spring ---
  {
    ...gokurakuyu,
    id: 'takao-gokurakuyu-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Get into the outdoor bath, let your shoulders go under, and don’t talk for a while.',
    sources: [ONSEN_SITE],
  },
  {
    ...gokurakuyu,
    id: 'takao-gokurakuyu-moment-together',
    category: 'momentTogether',
    title: 'Best and hardest',
    body: 'Over something cold to drink afterwards, each say the best part of the mountain, and the hardest.',
    sources: [],
  },
  {
    ...gokurakuyu,
    id: 'takao-gokurakuyu-good-to-know',
    category: 'goodToKnow',
    title: 'Before you bathe',
    body: 'Wash first, and keep your towel out of the water. People with tattoos aren’t let in, even small ones. Last entry is 45 minutes before closing.',
    time: '8 AM to 10:30 PM.',
    cost: 'From 1,100 yen. It changes with the season.',
    sources: [ONSEN, 'https://japan-trails.com/media/onsen-in-tokyo/'],
  },
]
