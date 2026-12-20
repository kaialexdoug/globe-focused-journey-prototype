// What to do at each stop of the Kanazawa journey (aiJourneys/kanazawa.js),
// for While You're Here (whileHere.js says how these are written, and how
// they're picked). Looked up in December 2026, at the `sources` on each one.
// Nobody from Unfold has checked them on the spot.

import kenrokuenSpot from '../assets/journey/kanazawa/photo-spot-kenrokuen.jpg'

// The same on all of them.
const HERE = { journeyId: 'kanazawa', checked: '2026-12-20', status: 'published' }

const nagamachi = { ...HERE, stopId: 'nagamachi', stage: 'departure' }
const oyamaShrine = { ...HERE, stopId: 'oyamaShrine', stage: 'discovery' }
const kenrokuen = { ...HERE, stopId: 'kenrokuen', stage: 'build' }
const higashiChaya = { ...HERE, stopId: 'higashiChaya', stage: 'peak' }
const kazuemachi = { ...HERE, stopId: 'kazuemachi', stage: 'afterglow' }

// Where things were looked up.
const MAP = 'https://www.openstreetmap.org'
const NAGAMACHI = 'https://www.mlit.go.jp/tagengo-db/en/H30-00644.html'
const WALLS = 'https://www.mlit.go.jp/tagengo-db/en/H30-00648.html'
const NOMURA = 'https://visitkanazawa.jp/en/spot/detail_50073.html'
const OYAMA = 'https://ja.wikipedia.org/wiki/尾山神社'
const GARDEN = 'https://ja.wikipedia.org/wiki/兼六園'
const GARDEN_GUIDE = 'https://japan-guide.com/e/e4200.html'
const CHAYA = 'https://japan-guide.com/e/e4206.html'
const KAZUEMACHI = 'https://ja.wikipedia.org/wiki/主計町茶屋街'

export default [
  // --- Nagamachi ---
  {
    ...nagamachi,
    id: 'kanazawa-nagamachi-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Walk along the canal with one hand near the wall. It’s made of mud and straw, and it’s still doing its job.',
    sources: [NAGAMACHI],
  },
  {
    ...nagamachi,
    id: 'kanazawa-nagamachi-lead-couple',
    lead: true,
    category: 'momentTogether',
    groups: ['Couple'],
    body: 'Choose the gate you’d have come home to.',
    sources: [],
  },
  {
    ...nagamachi,
    id: 'kanazawa-nagamachi-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'Coats for the walls',
    body: 'In winter, from about December to March, the earth walls wear straw mats, so the wet clay doesn’t freeze and crack.',
    sources: [WALLS],
  },
  {
    ...nagamachi,
    id: 'kanazawa-nagamachi-good-to-know',
    category: 'goodToKnow',
    title: 'Rest and restrooms',
    body: 'The Nagamachi rest house, a minute away, is free to sit in. The Nomura house charges a small entry fee. There are public restrooms about 2 minutes south, open all day and night.',
    cost: 'Nomura house, 550 yen.',
    sources: [MAP, NOMURA],
  },

  // --- Oyama Shrine ---
  {
    ...oyamaShrine,
    id: 'kanazawa-oyama-shrine-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Come back here after dark if you can. The glass at the top of the gate is lit up at night.',
    sources: ['https://gltjp.com/en/directory/item/12724'],
  },
  {
    ...oyamaShrine,
    id: 'kanazawa-oyama-shrine-look-closer',
    category: 'lookCloser',
    title: 'A lightning rod from the 1870s',
    body: 'On the very top of the gate, look for a thin metal rod. It’s said to be the oldest lightning rod still standing in Japan.',
    sources: [OYAMA],
  },
  {
    ...oyamaShrine,
    id: 'kanazawa-oyama-shrine-explore-more',
    category: 'exploreMore',
    title: 'The back way to the castle',
    body: 'Behind the shrine, a bridge leads to the Nezumita Gate and straight into the castle grounds. Both were missing for more than a century, and opened again in 2020.',
    sources: [MAP, 'https://ja.wikipedia.org/wiki/金沢城'],
  },
  {
    ...oyamaShrine,
    id: 'kanazawa-oyama-shrine-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'There are some about a minute north, and accessible ones 2 minutes southeast, through the castle gate.',
    cost: 'Free.',
    sources: [MAP],
  },

  // --- Kenroku-en ---
  {
    ...kenrokuen,
    id: 'kanazawa-kenrokuen-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Choose one tree, and look at everything people have done to help it stand.',
    sources: [GARDEN],
  },
  {
    ...kenrokuen,
    id: 'kanazawa-kenrokuen-lead-couple',
    lead: true,
    category: 'momentTogether',
    groups: ['Couple'],
    body: 'Walk round the pond without taking a photo. Then go round again, and take just one.',
    sources: [GARDEN],
  },
  {
    ...kenrokuen,
    id: 'kanazawa-kenrokuen-photo-spot',
    category: 'photoSpot',
    title: 'The lantern with two legs',
    body: 'The most famous view in the garden: the Kotoji lantern, one foot in the pond and one on the bank.',
    photo: {
      src: kenrokuenSpot,
      alt: 'The two-legged Kotoji stone lantern at the edge of Kasumiga Pond in Kenroku-en, with pines and clouds reflected in the water',
      author: 'DannyWithLove',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      source: 'https://commons.wikimedia.org/wiki/File:Kenroku-en_in_Summer.jpg',
    },
    guide: {
      stand: 'On the path by the little stone bridge, across the water from the lantern.',
      face: 'East-southeast, over the pond.',
      frame: 'Put the lantern to the right, not in the middle, and give half the picture to the water and the sky.',
      camera: 'The normal lens (1×), held sideways. Get low to catch more of the reflection.',
      light: 'Just after the gates open, when the pond’s still and there’s nobody on the bridge.',
      access: 'There’s often a line for the bridge. The view from the path beside it is just as good.',
    },
    place: {
      name: 'By the Kotoji lantern',
      point: { lat: 36.5632, lng: 136.662983 },
      from: 'The photographer’s own position, checked against OpenStreetMap',
      checked: '2026-12-20',
      approach: 'Follow the signs to Kasumiga Pond, and walk to its north side. The little stone bridge is in front of the lantern.',
    },
    sources: [
      'https://commons.wikimedia.org/wiki/File:Kenroku-en_in_Summer.jpg',
      'https://www.openstreetmap.org',
    ],
  },
  {
    ...kenrokuen,
    id: 'kanazawa-kenrokuen-look-closer',
    category: 'lookCloser',
    title: 'A fountain with no pump',
    body: 'Below the big pond is one of the oldest fountains in Japan. Nothing drives it but the weight of the water in the pond above.',
    sources: [GARDEN_GUIDE],
  },
  {
    ...kenrokuen,
    id: 'kanazawa-kenrokuen-cultural-moment',
    category: 'culturalMoment',
    title: 'Ropes for the snow',
    body: 'From November to the middle of March, ropes spread down over the pines like the ribs of an umbrella, to hold up their branches under the snow.',
    sources: ['https://www.gltjp.com/en/directory/item/12565/'],
  },
  {
    ...kenrokuen,
    id: 'kanazawa-kenrokuen-good-to-know',
    category: 'goodToKnow',
    title: 'Hours and restrooms',
    body: 'Open from 7 AM from March to mid-October, and from 8 AM the rest of the year. There are accessible restrooms about 2 minutes northwest of the lantern.',
    cost: '320 yen. Children 100 yen.',
    sources: [GARDEN_GUIDE, 'https://travel.navitime.com/en/area/jp/spot/02301-14419660', MAP],
  },

  // --- Higashi Chaya ---
  {
    ...higashiChaya,
    id: 'kanazawa-higashi-chaya-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Look at the windows. From inside, you can see out. From the street, you can’t see in.',
    sources: [CHAYA],
  },
  {
    ...higashiChaya,
    id: 'kanazawa-higashi-chaya-look-closer',
    category: 'lookCloser',
    title: 'A room of gold',
    body: 'Hakuza, a gold-leaf shop on the main street, has a tea room covered in gold from floor to ceiling. Look for it inside, past the counter.',
    sources: [CHAYA],
  },
  {
    ...higashiChaya,
    id: 'kanazawa-higashi-chaya-cultural-moment',
    category: 'culturalMoment',
    title: 'Go upstairs at Shima',
    body: 'The Shima teahouse is kept as it was. You can see the rooms where geiko performed, the kitchen behind, and the instruments and combs they used.',
    cost: '500 yen.',
    sources: [CHAYA],
  },
  {
    ...higashiChaya,
    id: 'kanazawa-higashi-chaya-good-to-know',
    category: 'goodToKnow',
    title: 'Quiet lanes, and restrooms',
    body: 'People live and work in these houses, so don’t lean on the lattices, and leave geiko to get to work. There are accessible public restrooms a minute northeast.',
    sources: [MAP, CHAYA],
  },

  // --- Kazuemachi ---
  {
    ...kazuemachi,
    id: 'kanazawa-kazuemachi-lead-romantic-peaceful',
    lead: true,
    category: 'quietMoment',
    moods: ['Romantic', 'Peaceful'],
    body: 'Stay by the river until the first paper lantern comes on. Then listen for a shamisen.',
    sources: [KAZUEMACHI],
  },
  {
    ...kazuemachi,
    id: 'kanazawa-kazuemachi-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Walk along the river, then come back through the lane behind, where it’s barely wide enough for two.',
    sources: [KAZUEMACHI],
  },
  {
    ...kazuemachi,
    id: 'kanazawa-kazuemachi-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'The other slope',
    body: 'Near the dark slope, Kuragari-zaka, there’s a second flight of steps called Akari-zaka, the slope of light. The novelist Itsuki Hiroyuki wrote a story about it. Go up by one, and down by the other.',
    sources: [KAZUEMACHI, 'https://books.bunshun.jp/articles/-/3122'],
  },
  {
    ...kazuemachi,
    id: 'kanazawa-kazuemachi-cultural-moment',
    category: 'culturalMoment',
    title: 'A writer from this river',
    body: 'Izumi Kyōka, who wrote strange, beautiful ghost stories, was born close by. His museum stands where his family’s house was.',
    sources: [MAP, 'https://ja.wikipedia.org/wiki/泉鏡花記念館'],
  },
  {
    ...kazuemachi,
    id: 'kanazawa-kazuemachi-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'There are accessible public ones about 2 minutes northwest, open all day and night.',
    sources: [MAP],
  },
]
