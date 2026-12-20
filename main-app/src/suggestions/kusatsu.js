// What to do at each stop of the Kusatsu journey (aiJourneys/kusatsu.js), for
// While You're Here (whileHere.js says how these are written, and how they're
// picked). Looked up in December 2026, at the `sources` on each one. Nobody
// from Unfold has checked them on the spot.

// The same on all of them.
const HERE = { journeyId: 'kusatsu', checked: '2026-12-20', status: 'published' }

const kusatsuBusTerminal = { ...HERE, stopId: 'kusatsuBusTerminal', stage: 'departure' }
const sainokawaraDori = { ...HERE, stopId: 'sainokawaraDori', stage: 'discovery' }
const sainokawaraPark = { ...HERE, stopId: 'sainokawaraPark', stage: 'build' }
const netsunoyu = { ...HERE, stopId: 'netsunoyu', stage: 'detour' }
const yubatake = { ...HERE, stopId: 'yubatake', stage: 'peak' }
const otakinoyu = { ...HERE, stopId: 'otakinoyu', stage: 'afterglow' }

// Where things were looked up.
const MAP = 'https://www.openstreetmap.org'
const TOWN = 'https://ja.wikipedia.org/wiki/草津温泉'
const YUMOMI = 'https://www.kusatsu-onsen.ne.jp/netsunoyu/'
const PARK = 'https://japan-guide.com/e/e7404.html'
const PARK_WALK = 'https://www.mlit.go.jp/tagengo-db/common/001559342.pdf'
const BATH = 'https://www.mlit.go.jp/tagengo-db/en/H30-00373.html'

export default [
  // --- Kusatsu Onsen Bus Terminal ---
  {
    ...kusatsuBusTerminal,
    id: 'kusatsu-kusatsu-bus-terminal-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Close your eyes when you get off the bus, and find the hot springs with your nose.',
    sources: [TOWN],
  },
  {
    ...kusatsuBusTerminal,
    id: 'kusatsu-kusatsu-bus-terminal-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'A library of hot springs',
    body: 'The town’s library is right here at the bus terminal, and its name tells you what people here care about. It’s called the Hot Spring Library.',
    sources: [MAP],
  },
  {
    ...kusatsuBusTerminal,
    id: 'kusatsu-kusatsu-bus-terminal-good-to-know',
    category: 'goodToKnow',
    title: 'Maps and restrooms',
    body: 'There are restrooms in the terminal, and accessible ones about 2 minutes’ walk toward the Yubatake. The streets down are steep, and icy in winter.',
    sources: [MAP],
  },

  // --- Sainokawara-dori ---
  {
    ...sainokawaraDori,
    id: 'kusatsu-sainokawara-dori-lead',
    lead: true,
    category: 'tasteLocal',
    body: 'Eat your manju standing up, while it’s still too hot to hold.',
    sources: [],
  },
  {
    ...sainokawaraDori,
    id: 'kusatsu-sainokawara-dori-lead-friends',
    lead: true,
    category: 'familyMission',
    groups: ['Friends / Group'],
    body: 'Everybody chooses a present for somebody else here. You’ve got 10 minutes, and 1,000 yen.',
    sources: [],
  },
  {
    ...sainokawaraDori,
    id: 'kusatsu-sainokawara-dori-look-closer',
    category: 'lookCloser',
    title: 'Wash your hands in hot spring water',
    body: 'Around town, look for little basins marked as hand baths. The water’s about as acidic as lemon juice, so keep it out of your eyes.',
    sources: [TOWN, MAP],
  },
  {
    ...sainokawaraDori,
    id: 'kusatsu-sainokawara-dori-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'The accessible ones are near the park end of the street, about 2 minutes away.',
    sources: [MAP],
  },

  // --- Sainokawara Park ---
  {
    ...sainokawaraPark,
    id: 'kusatsu-sainokawara-park-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Follow the warm stream with your eyes, up to where it starts. Then go there.',
    sources: [PARK],
  },
  {
    ...sainokawaraPark,
    id: 'kusatsu-sainokawara-park-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'The demon’s kettle',
    body: 'Near the start of the path, find the stone that marks Oni no Chagama, the demon’s kettle. Then look at the steam around you, and decide if they got the name right.',
    sources: [PARK_WALK],
  },
  {
    ...sainokawaraPark,
    id: 'kusatsu-sainokawara-park-take-a-break',
    category: 'takeABreak',
    title: 'Feet in the water',
    body: 'There’s a free foot bath by the warm waterfall. Bring a small towel.',
    cost: 'Free.',
    sources: [PARK],
  },
  {
    ...sainokawaraPark,
    id: 'kusatsu-sainokawara-park-cultural-moment',
    category: 'culturalMoment',
    title: 'The big outdoor bath',
    body: 'At the top of the park is one of the biggest open-air baths in Japan, with separate sides for men and women. Wash before you get in, and you bathe with nothing on.',
    time: '7 AM to 8 PM. From December to March, it opens at 9 AM.',
    cost: '800 yen.',
    sources: [PARK, BATH],
  },
  {
    ...sainokawaraPark,
    id: 'kusatsu-sainokawara-park-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'There are accessible public restrooms at the bottom of the park. The path is uneven in places.',
    sources: [MAP],
  },

  // --- Netsunoyu (the detour) ---
  {
    ...netsunoyu,
    id: 'kusatsu-netsunoyu-lead-family',
    lead: true,
    category: 'familyMission',
    groups: ['Family'],
    body: 'Learn the song before you leave. You’ll be humming it all day anyway.',
    sources: [YUMOMI],
  },
  {
    ...netsunoyu,
    id: 'kusatsu-netsunoyu-lead',
    lead: true,
    category: 'culturalMoment',
    body: 'Listen for the moment when the boards and the singing fall into time with each other.',
    sources: [YUMOMI],
  },
  {
    ...netsunoyu,
    id: 'kusatsu-netsunoyu-moment-together',
    category: 'momentTogether',
    title: 'Have a go',
    body: 'At midday, between the shows, visitors can try stirring the water themselves.',
    time: '11:30 AM to 12:50 PM.',
    cost: '300 yen.',
    sources: [YUMOMI],
  },
  {
    ...netsunoyu,
    id: 'kusatsu-netsunoyu-good-to-know',
    category: 'goodToKnow',
    title: 'Show times',
    body: 'There are usually six shows a day, at 10, 10:30 and 11 AM, and 3:30, 4 and 4:30 PM. Check the website on the day, because they change.',
    cost: '700 yen. Children 350 yen.',
    sources: [YUMOMI],
  },

  // --- Yubatake ---
  {
    ...yubatake,
    id: 'kusatsu-yubatake-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Come back here after dinner. It’s the same place, and it’s a different one.',
    sources: [TOWN],
  },
  {
    ...yubatake,
    id: 'kusatsu-yubatake-lead-couple-romantic',
    lead: true,
    category: 'momentTogether',
    groups: ['Couple'],
    moods: ['Romantic'],
    body: 'Walk round it once in each direction, in the steam, after dark.',
    sources: [],
  },
  {
    ...yubatake,
    id: 'kusatsu-yubatake-look-closer',
    category: 'lookCloser',
    title: 'The shogun’s corner',
    body: 'In 1717, the shogun Yoshimune had water from here carried all the way to Edo Castle, so he could bathe in it. Look for the wooden frame in the Yubatake that marks where his was drawn.',
    sources: [TOWN, 'https://www.asahi-net.or.jp/~UE3T-CB/spa/sirohatanoyu/sirohatanoyu.htm'],
  },
  {
    ...yubatake,
    id: 'kusatsu-yubatake-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'Growing flowers of hot water',
    body: 'The long wooden channels do two jobs. They cool the water, and they catch the minerals in it, which are scraped off and sold as yu-no-hana, “flowers of the hot water.”',
    sources: [TOWN],
  },
  {
    ...yubatake,
    id: 'kusatsu-yubatake-cultural-moment',
    category: 'culturalMoment',
    title: 'Bathe with the neighbors',
    body: 'Shirahata no Yu, the little wooden bathhouse beside the Yubatake, is one of the town’s own free baths. These are small, and the water’s very hot, so ladle some over yourself first, and don’t stay in long.',
    cost: 'Free.',
    sources: [
      'https://stay.rakuten.co.jp/discover/area/kusatsu_public-bath/',
      'https://japan-guide.com/e/e7402.html',
    ],
  },
  {
    ...yubatake,
    id: 'kusatsu-yubatake-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'There are accessible public ones about 2 minutes’ walk uphill to the south.',
    sources: [MAP],
  },

  // --- Otakinoyu ---
  {
    ...otakinoyu,
    id: 'kusatsu-otakinoyu-lead',
    lead: true,
    category: 'quietMoment',
    body: 'When you get too hot, sit on the edge and watch the steam go up into the roof.',
    sources: [],
  },
  {
    ...otakinoyu,
    id: 'kusatsu-otakinoyu-cultural-moment',
    category: 'culturalMoment',
    title: 'From warm to very hot',
    body: 'The bath to look for is the awase-yu: a set of small wooden pools, each at a different temperature. Start with the coolest, and stop when you’ve had enough.',
    sources: ['https://japan-guide.com/e/e7402.html', 'https://onsen-kusatsu.com/ohtakinoyu/'],
  },
  {
    ...otakinoyu,
    id: 'kusatsu-otakinoyu-good-to-know',
    category: 'goodToKnow',
    title: 'Look after yourself',
    body: 'The water here is strongly acidic. Rinse off with plain water if your skin’s sensitive, keep it out of your eyes, and leave your jewelry in the locker.',
    sources: [TOWN],
  },
]
