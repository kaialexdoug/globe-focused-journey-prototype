// What to do at each stop of the Narita journey (aiJourneys/narita.js), for
// While You're Here (whileHere.js says how these are written, and how they're
// picked). Looked up in December 2026, at the `sources` on each one. Nobody
// from Unfold has checked them on the spot.

// The same on all of them.
const HERE = { journeyId: 'narita', checked: '2026-12-20', status: 'published' }

const naritaStation = { ...HERE, stopId: 'naritaStation', stage: 'departure' }
const naritaOmotesando = { ...HERE, stopId: 'naritaOmotesando', stage: 'discovery' }
const naritasanShinshoji = { ...HERE, stopId: 'naritasanShinshoji', stage: 'build' }
const naritaCalligraphyMuseum = { ...HERE, stopId: 'naritaCalligraphyMuseum', stage: 'detour' }
const naritaPeacePagoda = { ...HERE, stopId: 'naritaPeacePagoda', stage: 'peak' }
const kawatoyo = { ...HERE, stopId: 'kawatoyo', stage: 'afterglow' }

// Where things were looked up.
const MAP = 'https://www.openstreetmap.org'
const TEMPLE = 'https://ja.wikipedia.org/wiki/成田山新勝寺'
const GOMA = 'https://www.mlit.go.jp/tagengo-db/en/H30-00429.html'
const PAVILION = 'https://www.expedia.com/Narita-Tourist-Pavilion-Nakamachi.d553248621562274697.Vacation-Attraction'
const CALLIGRAPHY = 'https://www.naritashodo.jp/'

export default [
  // --- JR Narita Station ---
  {
    ...naritaStation,
    id: 'narita-narita-station-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Look for the zodiac animals on the way down. Small statues of them stand along the street. Find your own.',
    sources: ['https://www.mlit.go.jp/tagengo-db/common/001559391.pdf'],
  },
  {
    ...naritaStation,
    id: 'narita-narita-station-good-to-know',
    category: 'goodToKnow',
    title: 'Maps and restrooms',
    body: 'There’s a tourist information center by the station, with maps in English. The accessible restrooms are right by the station.',
    sources: [MAP],
  },

  // --- Narita Omotesando ---
  {
    ...naritaOmotesando,
    id: 'narita-narita-omotesando-lead',
    lead: true,
    category: 'tasteLocal',
    body: 'Don’t buy anything on the way down. Choose the three best things you see, and come back for one of them.',
    sources: [],
  },
  {
    ...naritaOmotesando,
    id: 'narita-narita-omotesando-lead-friends',
    lead: true,
    category: 'tasteLocal',
    groups: ['Friends / Group'],
    body: 'One bag of something each, all from different shops. Then swap.',
    sources: [],
  },
  {
    ...naritaOmotesando,
    id: 'narita-narita-omotesando-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'A museum of sweet bean jelly',
    body: 'Yōkan is a firm jelly of sweet beans, and the shop Yoneya has been making it in Narita for generations. Behind the shop, there’s a little museum about it.',
    time: '10 AM to 4 PM.',
    cost: 'Free.',
    sources: ['https://ja.wikipedia.org/wiki/成田羊羹資料館', MAP],
  },
  {
    ...naritaOmotesando,
    id: 'narita-narita-omotesando-cultural-moment',
    category: 'culturalMoment',
    title: 'The tourist pavilion',
    body: 'About 2 minutes further down is the Narita Tourist Pavilion, where you can see things from the town’s summer festival. There are restrooms, too.',
    time: 'Closed on Mondays.',
    cost: 'Free.',
    sources: [PAVILION, MAP],
  },

  // --- Naritasan Shinshoji ---
  {
    ...naritasanShinshoji,
    id: 'narita-naritasan-shinshoji-lead',
    lead: true,
    category: 'culturalMoment',
    body: 'When the drums start, find a place at the back of the hall, and let them go through you.',
    sources: [GOMA],
  },
  {
    ...naritasanShinshoji,
    id: 'narita-naritasan-shinshoji-look-closer',
    category: 'lookCloser',
    title: 'The lantern that isn’t paper',
    body: 'In the Niōmon gate, built in 1831, look at the great lantern hanging in the middle. It’s made of bronze, not paper, and it weighs about 800 kilograms. The characters on it say “fish market.”',
    sources: [
      'https://www.mlit.go.jp/tagengo-db/H30-00413.html',
      'https://www.gltjp.com/zh-hant/article/item/20425/',
    ],
  },
  {
    ...naritasanShinshoji,
    id: 'narita-naritasan-shinshoji-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'The hall this one replaced',
    body: 'The great hall you see first is from 1968. To its left is the Shakadō, the main hall before that, from 1858. Its wooden walls are covered in carvings, and far fewer people stop there.',
    sources: [TEMPLE],
  },
  {
    ...naritasanShinshoji,
    id: 'narita-naritasan-shinshoji-good-to-know',
    category: 'goodToKnow',
    title: 'The ritual, and restrooms',
    body: 'The fire ritual is held several times a day, at set times. They’re on the temple’s website, and by the hall. There are accessible restrooms just southwest of the hall.',
    cost: 'Free.',
    sources: [GOMA, MAP, 'https://www.naritasan.or.jp/'],
  },

  // --- Naritasan Calligraphy Museum (the detour) ---
  {
    ...naritaCalligraphyMuseum,
    id: 'narita-narita-calligraphy-museum-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Pick one piece, and follow the brush with your eyes from where it started to where it stopped.',
    sources: [CALLIGRAPHY],
  },
  {
    ...naritaCalligraphyMuseum,
    id: 'narita-narita-calligraphy-museum-family-mission',
    category: 'familyMission',
    title: 'Try it in the air',
    body: 'Choose a character you like, and draw it in the air with one finger. Try to go at the speed the writer did.',
    sources: [],
  },
  {
    ...naritaCalligraphyMuseum,
    id: 'narita-narita-calligraphy-museum-good-to-know',
    category: 'goodToKnow',
    title: 'Tickets',
    body: 'Open 9 AM to 4 PM, with last entry at 3:30 PM. It’s closed on Mondays, and between exhibitions.',
    cost: '800 yen. Free for high school students and younger.',
    sources: [CALLIGRAPHY],
  },

  // --- Great Pagoda of Peace ---
  {
    ...naritaPeacePagoda,
    id: 'narita-narita-peace-pagoda-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Sit on the steps for a while. Everyone who walks up past you has come a long way to be here.',
    sources: [],
  },
  {
    ...naritaPeacePagoda,
    id: 'narita-narita-peace-pagoda-lead-couple',
    lead: true,
    category: 'momentTogether',
    groups: ['Couple'],
    body: 'Take the path down into the park, and don’t check where it goes.',
    sources: [TEMPLE],
  },
  {
    ...naritaPeacePagoda,
    id: 'narita-narita-peace-pagoda-explore-more',
    category: 'exploreMore',
    title: 'Into the trees',
    body: 'Behind the pagoda, the temple’s big park goes down the hill to its ponds. In February, look for the plum trees, right by the pagoda.',
    sources: [TEMPLE, MAP],
  },
  {
    ...naritaPeacePagoda,
    id: 'narita-narita-peace-pagoda-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'The nearest accessible ones are about 2 minutes’ walk southwest.',
    sources: [MAP],
  },

  // --- Kawatoyo ---
  {
    ...kawatoyo,
    id: 'narita-kawatoyo-lead',
    lead: true,
    category: 'tasteLocal',
    body: 'Eat the first bite without any pepper. Then add a little sanshō, and see what changes.',
    sources: [],
  },
  {
    ...kawatoyo,
    id: 'narita-kawatoyo-lead-couple',
    lead: true,
    category: 'momentTogether',
    groups: ['Couple'],
    body: 'Order one box to share first, and see if you still want the second.',
    sources: [],
  },
  {
    ...kawatoyo,
    id: 'narita-kawatoyo-cultural-moment',
    category: 'culturalMoment',
    title: 'Watch the hands',
    body: 'Stop at the front and watch one eel from start to finish. It’s over in seconds, and it takes years to learn.',
    sources: ['https://www.kawatoyo.com/'],
  },
  {
    ...kawatoyo,
    id: 'narita-kawatoyo-good-to-know',
    category: 'goodToKnow',
    title: 'There’s usually a wait',
    body: 'It’s the street’s busiest eel shop, so come early, or between lunch and dinner. The public restrooms are just across the way, by the tourist pavilion.',
    sources: [MAP, 'https://www.kawatoyo.com/'],
  },
]
