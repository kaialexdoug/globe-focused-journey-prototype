// What to do at each stop of the Yanaka journey (aiJourneys/yanaka.js), for
// While You're Here (whileHere.js says how these are written, and how they're
// picked). Looked up in December 2026, at the `sources` on each one. Nobody
// from Unfold has checked them on the spot.

import yanakaGinzaSpot from '../assets/journey/yanaka/photo-spot-yanaka-ginza.jpg'

// The same on all of them.
const HERE = { journeyId: 'yanaka', checked: '2026-12-20', status: 'published' }

const nippori = { ...HERE, stopId: 'nippori', stage: 'departure' }
const yanakaCemetery = { ...HERE, stopId: 'yanakaCemetery', stage: 'discovery' }
const yanakaGinza = { ...HERE, stopId: 'yanakaGinza', stage: 'build' }
const scaiTheBathhouse = { ...HERE, stopId: 'scaiTheBathhouse', stage: 'detour' }
const nezuShrine = { ...HERE, stopId: 'nezuShrine', stage: 'peak' }
const shinobazuPond = { ...HERE, stopId: 'shinobazuPond', stage: 'afterglow' }

// Where things were looked up.
const MAP = 'https://www.openstreetmap.org'
const TOKYO_GUIDE = 'https://www.gotokyo.org/en/destinations/northern-tokyo/yanaka-and-nezu/index.html'
const CEMETERY = 'https://ja.wikipedia.org/wiki/谷中霊園'
const SCAI = 'https://www.scaithebathhouse.com/en/'
const NEZU = 'https://ja.wikipedia.org/wiki/根津神社'
const POND = 'https://ja.wikipedia.org/wiki/不忍池'

export default [
  // --- Nippori Station ---
  {
    ...nippori,
    id: 'yanaka-nippori-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Slow down now, not later. In this part of town, the best things are in the side lanes, at walking pace.',
    sources: [TOKYO_GUIDE],
  },
  {
    ...nippori,
    id: 'yanaka-nippori-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'A Buddha from 1690',
    body: 'At the top of the slope, go in at the gate of Tennoji. Sitting outside in the garden is a big bronze Buddha, cast in 1690.',
    sources: ['https://www.gpsmycity.com/attractions/tennoji-temple-4105.html', MAP],
  },
  {
    ...nippori,
    id: 'yanaka-nippori-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'There are public ones about a minute northwest of the station, and an accessible one in the cemetery, on the way.',
    sources: [MAP],
  },

  // --- Yanaka Cemetery ---
  {
    ...yanakaCemetery,
    id: 'yanaka-yanaka-cemetery-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Walk down the middle of the avenue, under the cherry trees, and let other people pass you.',
    sources: [CEMETERY],
  },
  {
    ...yanakaCemetery,
    id: 'yanaka-yanaka-cemetery-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'Flower shops called teahouses',
    body: 'The flower shops on the avenue are still called “teahouses” by people who work here. They began as real ones, serving the crowds who came to the temple for its lottery.',
    sources: [CEMETERY],
  },
  {
    ...yanakaCemetery,
    id: 'yanaka-yanaka-cemetery-look-closer',
    category: 'lookCloser',
    title: 'The last shogun’s grave',
    body: 'Look for the signs to Tokugawa Yoshinobu. He gave up power in 1867, and his grave is a round mound behind a fence, not a grand mausoleum like the shoguns before him.',
    sources: [CEMETERY, 'https://en.wikipedia.org/wiki/Tokugawa_Yoshinobu'],
  },
  {
    ...yanakaCemetery,
    id: 'yanaka-yanaka-cemetery-good-to-know',
    category: 'goodToKnow',
    title: 'Go gently',
    body: 'Families still visit graves here, so keep your voices down, and don’t photograph people. There’s an accessible restroom about 2 minutes south of the pagoda’s remains.',
    sources: [MAP],
  },

  // --- Yanaka Ginza ---
  {
    ...yanakaGinza,
    id: 'yanaka-yanaka-ginza-lead',
    lead: true,
    category: 'tasteLocal',
    body: 'Come with a little room left, and buy from the shop where the owner’s talking to the neighbors.',
    sources: [],
  },
  {
    ...yanakaGinza,
    id: 'yanaka-yanaka-ginza-lead-couple',
    lead: true,
    category: 'momentTogether',
    groups: ['Couple'],
    body: 'Share one croquette on the sunset steps, and watch who comes home.',
    sources: [TOKYO_GUIDE],
  },
  {
    ...yanakaGinza,
    id: 'yanaka-yanaka-ginza-photo-spot',
    category: 'photoSpot',
    title: 'When the lamps come on',
    body: 'The old shopping street at dusk, with a deep blue sky and the shop lights warm against it.',
    photo: {
      src: yanakaGinzaSpot,
      alt: 'Yanaka Ginza at dusk, with lit lanterns and shop signs, people walking home, and a deep blue sky crossed by wires',
      author: 'Raita Futo',
      license: 'CC BY 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
      source: 'https://commons.wikimedia.org/wiki/File:Nippori_streets_(24356726253).jpg',
    },
    guide: {
      stand: 'Near the foot of the sunset steps, at the side of the street.',
      face: 'West, down the street.',
      frame: 'Let the lit-up shops run down one side, and keep some blue sky at the top.',
      camera: 'The normal lens (1×). Hold still, and wait for somebody to walk into the light.',
      light: 'The half hour after sunset. Any later, and the sky goes black.',
      access: 'It’s a narrow street, and people are doing their shopping. Keep the shop doors clear, and don’t photograph anyone close up without asking.',
    },
    place: {
      name: 'Foot of the sunset steps',
      point: { lat: 35.72773, lng: 139.766461 },
      from: 'The photographer’s own position, checked against OpenStreetMap',
      checked: '2026-12-20',
      approach: 'Walk up the street to the east, toward the wide steps at the end. Stop just before them, and turn around.',
    },
    sources: [
      'https://commons.wikimedia.org/wiki/File:Nippori_streets_(24356726253).jpg',
      'https://www.openstreetmap.org',
    ],
  },
  {
    ...yanakaGinza,
    id: 'yanaka-yanaka-ginza-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'Seven lucky cats',
    body: 'Seven carved cats are hiding around the street: on roofs, on signs, behind things. Try to find all seven before you reach the end.',
    sources: [TOKYO_GUIDE],
  },
  {
    ...yanakaGinza,
    id: 'yanaka-yanaka-ginza-take-a-break',
    category: 'takeABreak',
    title: 'Coffee in a 1916 house',
    body: 'Kayaba Coffee, on the corner by the cemetery, is in a wooden house from 1916. It’s been a coffee shop since 1938.',
    sources: [TOKYO_GUIDE],
  },
  {
    ...yanakaGinza,
    id: 'yanaka-yanaka-ginza-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'There are public ones about 3 minutes southeast, near the top of the steps.',
    sources: [MAP],
  },

  // --- SCAI The Bathhouse (the detour) ---
  {
    ...scaiTheBathhouse,
    id: 'yanaka-scai-the-bathhouse-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Look up before you look at the art. The high ceiling was there to let the steam out.',
    sources: [SCAI],
  },
  {
    ...scaiTheBathhouse,
    id: 'yanaka-scai-the-bathhouse-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'The old liquor shop next door',
    body: 'A minute away is the old Yoshidaya sake shop, set up inside just as it used to be. You can walk in and look around. It’s usually closed on Mondays.',
    cost: 'Free.',
    sources: [MAP, 'https://www.gotokyo.org/jp/spot/228/index.html'],
  },
  {
    ...scaiTheBathhouse,
    id: 'yanaka-scai-the-bathhouse-good-to-know',
    category: 'goodToKnow',
    title: 'Check there’s a show on',
    body: 'The gallery closes between shows, and over the New Year holidays, so look at its website first.',
    cost: 'Free.',
    sources: [SCAI],
  },

  // --- Nezu Shrine ---
  {
    ...nezuShrine,
    id: 'yanaka-nezu-shrine-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Go in by the red bridge, and stop on it. Then go on.',
    sources: [NEZU],
  },
  {
    ...nezuShrine,
    id: 'yanaka-nezu-shrine-lead-couple-romantic',
    lead: true,
    category: 'momentTogether',
    groups: ['Couple'],
    moods: ['Romantic'],
    body: 'Go through the small red gates one behind the other, without talking. See who turns round first.',
    sources: [NEZU],
  },
  {
    ...nezuShrine,
    id: 'yanaka-nezu-shrine-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'The shrine in the hillside',
    body: 'The path of red gates belongs to a smaller shrine, Otome Inari. It was built into a hollow in the slope when the big shrine moved here.',
    sources: [NEZU],
  },
  {
    ...nezuShrine,
    id: 'yanaka-nezu-shrine-cultural-moment',
    category: 'culturalMoment',
    title: 'Where novelists walked',
    body: 'Natsume Sōseki and Mori Ōgai both lived close by, and Ōgai put this shrine in one of his novels. Think of them out here, stuck on a chapter.',
    sources: [NEZU],
  },
  {
    ...nezuShrine,
    id: 'yanaka-nezu-shrine-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'There are accessible ones about a minute northwest of the main hall.',
    sources: [MAP],
  },

  // --- Shinobazu Pond ---
  {
    ...shinobazuPond,
    id: 'yanaka-shinobazu-pond-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Walk out to the island and then keep going, to the far side. Look back at the city from there.',
    sources: [POND],
  },
  {
    ...shinobazuPond,
    id: 'yanaka-shinobazu-pond-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'Thank you, blowfish',
    body: 'Around the hall on the island, look for stones put up to say thank you: to blowfish, to kitchen knives, to birds, to old calendars, even to eyeglasses.',
    sources: [POND, MAP],
  },
  {
    ...shinobazuPond,
    id: 'yanaka-shinobazu-pond-moment-together',
    category: 'momentTogether',
    title: 'Out on the water',
    body: 'You can rent a rowboat or a swan boat. People have been doing that here since 1931.',
    sources: [POND],
  },
  {
    ...shinobazuPond,
    id: 'yanaka-shinobazu-pond-look-closer',
    category: 'lookCloser',
    title: 'Right down by the lotus',
    body: 'There’s a deck on the south side that takes you out over the water, among the lotus. In July and August, come in the morning, when the flowers are open.',
    sources: [POND, MAP],
  },
  {
    ...shinobazuPond,
    id: 'yanaka-shinobazu-pond-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'The accessible ones are about 2 minutes east of the island, toward the station.',
    sources: [MAP],
  },
]
