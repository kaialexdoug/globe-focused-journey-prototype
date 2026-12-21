// What to do at each stop of White Thread from a Bag, for While You're Here
// (whileHere.js says how these are written, and how they're picked). Each one
// was looked up on 21 Dec 2026, and its `sources` are where. Nobody from
// Unfold has stood there yet.
//
// They follow the journey's thread, a poem about the falls: count its beats at
// the station, write a line of your own at the end, and post it in one of the
// town's haiku boxes.
//
// The light show in the tunnel ends on 31 Jan 2027, and the bus and train
// times change: take the first out and check the others after that.

import firstDeckSpot from '../assets/journey/fukuroda/photo-spot-first-deck.jpg'
import bridgeSpot from '../assets/journey/fukuroda/photo-spot-bridge.jpg'

// The same on all of them.
const HERE = { journeyId: 'fukuroda', checked: '2026-12-21', status: 'published' }

const station = { ...HERE, stopId: 'fukurodaStation', stage: 'departure' }
const fallsRoad = { ...HERE, stopId: 'takimiBridge', stage: 'discovery' }
const tunnel = { ...HERE, stopId: 'fukurodaTunnel', stage: 'build' }
const falls = { ...HERE, stopId: 'fukurodaFalls', stage: 'peak' }
const bridge = { ...HERE, stopId: 'fukurodaSuspensionBridge', stage: 'afterglow' }

// Where things were looked up more than once.
const TOWN = 'https://www.daigo-kanko.jp'
const ACCESS = `${TOWN}/fukuroda-falls/access.html`
const DECKS = `${TOWN}/fukuroda-falls/kanbakudai.html`
const HAIKU = `${TOWN}/haiku-post.html`
const LOCAL_FOOD = `${TOWN}/tokusan.html`
const SEASONS = `${TOWN}/fukuroda-falls/season.html`
const MAPPLE = 'https://www.mapple.net/article/891/'
const VISIT = 'https://skyticket.jp/guide/450966/'
const TRAINS = 'https://timetables.jreast.co.jp/timetable/list1358.html'
const MAP = 'https://www.openstreetmap.org'

const SIGMA = {
  author: 'Σ64',
  license: 'CC BY 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/3.0/',
}

export default [
  // --- Fukuroda Station ---
  {
    ...station,
    id: 'fukuroda-station-lead',
    lead: true,
    category: 'culturalMoment',
    body: 'Read Mitsukuni’s poem out loud, counting the beats on your fingers: 5, 7, 5, 7, 7.',
    sources: ['https://tetsudo-ch.com/9801657.html'],
  },
  {
    ...station,
    id: 'fukuroda-station-haiku-box',
    category: 'hiddenDiscovery',
    title: 'A postbox for haiku',
    body: 'The town keeps haiku boxes at places it’s proud of, and this station has one. Anyone can post a haiku about Daigo, in beats of 5, 7 and 5. You’ll be back here at the end of the day, so you’ve got until then to think of one.',
    sources: [HAIKU],
  },
  {
    ...station,
    id: 'fukuroda-station-building',
    category: 'lookCloser',
    title: 'A log cabin for a station',
    body: 'The station was rebuilt as a log cabin in 1991. Look for the second platform, across the tracks: trains used to pass each other here, and now it’s only used by the little model of the falls.',
    sources: ['https://ja.wikipedia.org/wiki/%E8%A2%8B%E7%94%B0%E9%A7%85'],
  },
  {
    ...station,
    id: 'fukuroda-station-practical',
    category: 'goodToKnow',
    title: 'Three buses a day',
    body: 'The bus to the falls leaves at 10:40 AM, 12:33 PM and 2:30 PM, a few minutes after a train from Mito gets in. There’s a restroom at the station. If you’ve missed the bus, a taxi takes about 10 minutes.',
    time: 'The last bus back leaves Takimoto at 3:30 PM (December 2026).',
    cost: '¥260 for adults, ¥130 for children.',
    sources: [ACCESS, TRAINS, 'https://ja.wikipedia.org/wiki/%E8%A2%8B%E7%94%B0%E9%A7%85'],
  },

  // --- Takimi Bridge and the Falls Road ---
  {
    ...fallsRoad,
    id: 'fukuroda-road-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Stop in the middle of the bridge and look upstream. Can you hear the falls from here, or only the stream?',
    sources: [],
  },
  {
    ...fallsRoad,
    id: 'fukuroda-road-ayu',
    category: 'tasteLocal',
    title: 'Ayu, and dango with yuzu',
    body: 'Ayu from the Kuji River are the town’s pride, and salt-grilled is the favourite way to have them. The river’s season opens on June 1, so in winter, ask what’s on the grill. Takinoya Kikuchi, a shop just before the tunnel, is known for its dango with yuzu miso.',
    cost: 'The dango were ¥350–400 a skewer in the guide we read.',
    sources: [VISIT, LOCAL_FOOD, `${TOWN}/events.html`, MAPPLE],
  },
  {
    ...fallsRoad,
    id: 'fukuroda-road-konnyaku',
    category: 'hiddenDiscovery',
    title: 'Food the cold makes',
    body: 'The cold that freezes the falls makes a local food too. Shimi-konnyaku is konnyaku that’s left out to freeze in the winter air, then dried, over and over, until it has a texture of its own. It’s an easy one to take home, if you see it in a souvenir shop.',
    sources: [LOCAL_FOOD],
  },
  {
    ...fallsRoad,
    id: 'fukuroda-road-practical',
    category: 'goodToKnow',
    title: 'Restrooms on the way',
    body: 'There are public restrooms by the Takimoto bus stop, just before this bridge, and again near the tunnel.',
    sources: [MAP],
  },

  // --- The Fukuroda Falls Tunnel ---
  {
    ...tunnel,
    id: 'fukuroda-tunnel-lead',
    lead: true,
    category: 'culturalMoment',
    body: 'Find the Kannon in the rock. Its name is Takimi, like the bridge: the one who looks at the falls.',
    sources: [VISIT],
  },
  {
    ...tunnel,
    id: 'fukuroda-tunnel-light',
    category: 'happening',
    title: 'A tunnel of light, and Godzilla',
    body: 'This winter the tunnel is a light show with music, and Godzilla turns up in it. Parts of the new film, Godzilla -0.0, were shot around Ibaraki, some of them here in Daigo. It’s included in your ticket.',
    time: 'Every day until January 31, 2027, 9 AM–7 PM. The falls are lit from 4:30 PM.',
    sources: [`${TOWN}/fukuroda-falls/daigolight.html`],
  },
  {
    ...tunnel,
    id: 'fukuroda-tunnel-ducks',
    category: 'lookCloser',
    title: 'Under the ducks',
    body: 'Everybody sees the heart over the two ducks. Look at the space below them as well: the design makes a second shape there, the sign for forever.',
    sources: [DECKS],
  },
  {
    ...tunnel,
    id: 'fukuroda-tunnel-practical',
    category: 'goodToKnow',
    title: 'The ticket, and wheelchairs',
    body: 'One ticket covers the tunnel, the lifts and both decks. The management office lends wheelchairs free of charge.',
    cost: '¥500 for adults, ¥300 for children.',
    sources: [`${TOWN}/fukuroda-falls.html`],
  },

  // --- Fukuroda Falls, from the Two Decks ---
  {
    ...falls,
    id: 'fukuroda-falls-lead',
    lead: true,
    category: 'quietMoment',
    body: 'There are benches on the first deck. Sit down before you take a picture, and follow one bit of water all the way to the bottom.',
    sources: [VISIT],
  },
  {
    ...falls,
    id: 'fukuroda-falls-photo-spot',
    category: 'photoSpot',
    title: 'Small, in front of something big',
    body: 'People along the railing as dark shapes, and the falls filling everything behind them.',
    photo: {
      ...SIGMA,
      src: firstDeckSpot,
      alt: 'A row of people in silhouette at the railing of the first deck, with the frozen falls filling the view behind them',
      source: 'https://commons.wikimedia.org/wiki/File:Fukuroda_Falls_61.jpg',
    },
    guide: {
      stand: 'At the back of the first deck, under the roof, not at the railing.',
      face: 'Straight out at the falls. Whoever’s in the picture stands at the railing, looking at them too.',
      frame: 'Keep a pillar and the edge of the roof in the picture. They’re what make it look like you’ve just come out of the hill.',
      camera: 'Tap on the falls to set the brightness. The deck goes dark, and the people turn into shapes.',
      light: 'Daytime, when the falls are much brighter than the deck. In winter, come early for the most ice.',
      access: 'Flat, from the tunnel. It gets busy, so let people past behind you.',
    },
    // The deck itself, not the falls: OpenStreetMap has it, and a photo on
    // Wikimedia Commons with the same pillars (File:Fukuroda 20060129
    // 110900.jpg) was taken within 10 metres of it.
    place: {
      name: 'First deck',
      point: { lat: 36.764685, lng: 140.406669 },
      from: 'OpenStreetMap, checked against a photo taken there',
      checked: '2026-12-21',
      approach:
        'It’s at the far end of the tunnel, on the right after the hall of the Yodo no Taki Fudō. You need a ticket to go in. The map doesn’t know the way through the hill, so it may send you round by the stream. Ignore it, and keep going to the end of the tunnel.',
    },
    sources: [DECKS, VISIT, MAP, 'https://commons.wikimedia.org/wiki/File:Fukuroda_Falls_61.jpg'],
  },
  {
    ...falls,
    id: 'fukuroda-falls-decks',
    category: 'exploreMore',
    title: 'Which level of the second deck?',
    body: 'The second deck has three levels, and the view isn’t the same from each. Go to the third to look down on the whole of the falls, and the second to see them with the hills around them.',
    access: 'The levels are joined by steps.',
    sources: [MAPPLE, DECKS],
  },
  {
    ...falls,
    id: 'fukuroda-falls-brocade',
    category: 'culturalMoment',
    title: 'The brocade poem',
    body: 'The other poem, the one the town credits to Saigyō, goes: 花もみち 経緯にして 山姫の 錦織出す 袋田の瀧. With flowers and red leaves for warp and weft, the mountain princess weaves her brocade: the falls of Fukuroda. What would she have to weave with today?',
    sources: [SEASONS],
  },

  // --- The Suspension Bridge ---
  {
    ...bridge,
    id: 'fukuroda-bridge-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Stand still in the middle until the bridge stops moving. Then look up at the falls one last time.',
    sources: [VISIT],
  },
  {
    ...bridge,
    id: 'fukuroda-bridge-photo-spot',
    category: 'photoSpot',
    title: 'The falls from the side',
    body: 'The whole slope of the falls coming down from the right, with the stream running toward you over the rocks.',
    photo: {
      ...SIGMA,
      src: bridgeSpot,
      alt: 'Fukuroda Falls from the side, half frozen, coming down from the right to a stream with snow on its banks',
      source: 'https://commons.wikimedia.org/wiki/File:Fukuroda_Falls_67.jpg',
    },
    guide: {
      stand: 'On the bridge, by the side nearest the falls.',
      face: 'Upstream, toward the falls. The first deck is on the left.',
      frame: 'Leave some of the stream in at the bottom, so you can see where the water goes next.',
      camera: 'Zoom in a little, about 2×, and hold your phone against the railing: the bridge moves when people walk on it.',
      light: 'An overcast day is easiest. In winter, the snow and the sky come out very bright, so tap on the ice.',
      access: 'Flat, from the branch in the tunnel. The bridge is narrow, so let people past.',
    },
    // The middle of the bridge, from OpenStreetMap. The town's page says the
    // falls are seen from it across the stream, as they are here.
    place: {
      name: 'Suspension bridge',
      point: { lat: 36.764105, lng: 140.406126 },
      from: 'OpenStreetMap, checked against the town’s own page',
      checked: '2026-12-21',
      approach:
        'From the decks, go back along the tunnel and take the branch marked for the bridge. From Takimi Bridge, the path beside the stream comes up to its far end.',
    },
    sources: [DECKS, MAPPLE, MAP, 'https://commons.wikimedia.org/wiki/File:Fukuroda_Falls_67.jpg'],
  },
  {
    ...bridge,
    id: 'fukuroda-bridge-haiku',
    category: 'memoryKeeping',
    title: 'Post your line',
    body: 'Turn the line you wrote into a haiku, and leave it here. There’s a haiku box at the mouth of the tunnel, and the one you passed at Fukuroda Station. The town picks its favourites twice a year, and puts them on its website.',
    sources: [HAIKU],
  },
  {
    ...bridge,
    id: 'fukuroda-bridge-tea',
    category: 'takeABreak',
    title: 'Oden with a view of the falls',
    body: 'Sanrokutei (三六亭) is a tea house across the stream from the falls, with a terrace that looks at them. It does oden, soba in a vegetable broth, and matcha floats. Look out for it on your way back.',
    time: 'It’s in one guide, without its hours, so don’t count on it in winter.',
    sources: [MAPPLE],
  },
  {
    ...bridge,
    id: 'fukuroda-bridge-practical',
    category: 'goodToKnow',
    title: 'Getting home',
    body: 'Buses leave Takimoto for the station at 1:53 PM and 3:30 PM, and that’s the last one. The trains to Mito after them leave at 2:14 and 3:49 PM, then 4:47, 5:52, 7:13 and 8:34 PM.',
    sources: [ACCESS, TRAINS],
  },
]
