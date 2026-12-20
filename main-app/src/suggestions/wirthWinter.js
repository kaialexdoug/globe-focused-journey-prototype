// What to do at each stop of the winter journey at Theodore Wirth Park
// (aiJourneys/wirthWinter.js), for While You're Here (whileHere.js says how
// these are written, and how they're picked). Looked up in December 2026, at
// the `sources` on each one. Nobody from Unfold has checked them on the spot.

import markerSpot from '../assets/journey/wirth-winter/45th-parallel.jpg'

// The same on all of them.
const HERE = { journeyId: 'wirthWinter', checked: '2026-12-20', status: 'published' }

const parallelMarker = { ...HERE, stopId: 'parallelMarker', stage: 'departure' }
const wirthStatue = { ...HERE, stopId: 'wirthStatue', stage: 'discovery' }
const sleddingHill = { ...HERE, stopId: 'sleddingHill', stage: 'build' }
const tubingHill = { ...HERE, stopId: 'tubingHill', stage: 'peak' }
const trailhead = { ...HERE, stopId: 'trailhead', stage: 'afterglow' }

// Where things were looked up.
const MARKER = 'https://www.minnpost.com/stroll/2014/12/45th-parallel-markers-make-note-minneapolis-distinction/'
const PARK = 'https://www.minneapolisparks.org/parks-destinations/parks-lakes/theodore_wirth_regional_park/'
const SLEDDING = 'https://loppet.org/Experiences/sledding/'
const TUBING = 'https://www.loppet.org/trailhead/tubing/'
const TRAILHEAD = 'https://loppet.org/trailheads-trails/'
const WIRTH = 'https://en.wikipedia.org/wiki/Theodore_Wirth'

export default [
  // --- The 45th Parallel ---
  {
    ...parallelMarker,
    id: 'wirth-winter-marker-lead',
    lead: true,
    category: 'familyMission',
    body: 'Split up: half of you stand on the North Pole side of the boulder, and half on the Equator side. Then swap.',
    sources: [MARKER],
  },
  {
    ...parallelMarker,
    id: 'wirth-winter-marker-photo-spot',
    category: 'photoSpot',
    title: 'Halfway there',
    body: 'Everyone around the boulder, with the plaque in the middle, so you can read where you were.',
    photo: {
      src: markerSpot,
      alt: 'The 45th parallel boulder and its plaque, in summer, with grass around it',
      author: 'Baseball Bugs',
      license: 'Public domain',
      licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
      source: 'https://commons.wikimedia.org/wiki/File:45thParallelMinneapolis.jpg',
    },
    guide: {
      stand: 'A few steps in front of the plaque, on the grass, and well away from the road.',
      face: 'The boulder, with the plaque toward you.',
      frame: 'Get down to the height of the youngest, and fit in the whole boulder, with faces on both sides.',
      camera: 'The normal lens. If there’s snow, tap on a face to make the picture brighter.',
      light: 'Any time. Brush the snow off the plaque first.',
      access: 'It’s on a patch of grass at a road junction, so one grown-up should keep an eye on the traffic.',
    },
    // No pin: the photo doesn’t say where exactly it was taken from.
    sources: ['https://commons.wikimedia.org/wiki/File:45thParallelMinneapolis.jpg', MARKER],
  },
  {
    ...parallelMarker,
    id: 'wirth-winter-marker-explore-more',
    category: 'exploreMore',
    title: 'How far is it?',
    body: 'There’s a sign about the line beside the trail close by. It gives the distance to the North Pole, and to the Equator: 3,109 miles each way.',
    sources: ['https://ccxmedia.org/news/backyard-getaways-nature-around-golden-valleys-45th-parallel-marker'],
  },
  {
    ...parallelMarker,
    id: 'wirth-winter-marker-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'We didn’t find any here. Use the ones in the Trailhead building, about 5 minutes’ drive south, before or after.',
    sources: [TRAILHEAD],
  },

  // --- Theodore Wirth and the Chalet ---
  {
    ...wirthStatue,
    id: 'wirth-winter-statue-lead',
    lead: true,
    category: 'familyMission',
    body: 'One of you is Theodore Wirth. Everyone else is a child in his garden. Freeze, and swap.',
    sources: [PARK],
  },
  {
    ...wirthStatue,
    id: 'wirth-winter-statue-look-closer',
    category: 'lookCloser',
    title: 'A bit bigger than real',
    body: 'Wirth is about 15 percent larger than he was in life. Stand a grown-up beside him, and see if you can tell.',
    sources: [WIRTH],
  },
  {
    ...wirthStatue,
    id: 'wirth-winter-statue-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'The other Theodores',
    body: 'Wirth named a son Theodore, who became an admiral in the Navy, and his grandson Theodore designed this garden. Another son, Conrad, ran the whole National Park Service.',
    sources: [WIRTH],
  },

  // --- The Sledding Hill ---
  {
    ...sleddingHill,
    id: 'wirth-winter-sledding-lead',
    lead: true,
    category: 'momentTogether',
    body: 'Do one run with everybody on the hill at the same time, grown-ups included.',
    sources: [SLEDDING],
  },
  {
    ...sleddingHill,
    id: 'wirth-winter-sledding-memory',
    category: 'memoryKeeping',
    title: 'Draw your names',
    body: 'Find some snow nobody’s stepped in, at the edge, and write today’s date as big as you can.',
    sources: [],
  },
  {
    ...sleddingHill,
    id: 'wirth-winter-sledding-good-to-know',
    category: 'goodToKnow',
    title: 'No sled?',
    body: 'The Adventure Shop at the Trailhead lends them out. Stay off the groomed ski trail, and walk back up at the side of the hill.',
    cost: 'The hill is free.',
    time: 'From 7 AM to at least 9 PM.',
    sources: [SLEDDING, 'https://www.minneapolisparks.org/activities-events/winter_activities/sledding/'],
  },

  // --- The Tubing Hill ---
  {
    ...tubingHill,
    id: 'wirth-winter-tubing-lead',
    lead: true,
    category: 'familyMission',
    body: 'Before your last run, everyone has to say which one was the best, and why.',
    sources: [],
  },
  {
    ...tubingHill,
    id: 'wirth-winter-tubing-moment',
    category: 'momentTogether',
    title: 'Race fair',
    body: 'Ask at the top if you can go down side by side, then go on three. It’s one person to a tube.',
    sources: [TUBING],
  },
  {
    ...tubingHill,
    id: 'wirth-winter-tubing-break',
    category: 'takeABreak',
    title: 'Halfway through',
    body: 'A hundred minutes is long when you’re five. Go in at the halfway point for dry mittens, and come back out: your pass is still good until it runs out.',
    sources: [TUBING],
  },
  {
    ...tubingHill,
    id: 'wirth-winter-tubing-good-to-know',
    category: 'goodToKnow',
    title: 'Too small for the rope?',
    body: 'The tow rope is for ages 5 and up who are at least 44 inches tall. Under that, there’s a little hill with stairs right beside it, for them and a grown-up.',
    cost: '$17 with the rope, $10 for the stairs.',
    sources: [TUBING],
  },

  // --- The Trailhead ---
  {
    ...trailhead,
    id: 'wirth-winter-trailhead-lead',
    lead: true,
    category: 'momentTogether',
    body: 'Put all the wet mittens in one pile, get something hot, and let the youngest tell the story of the day.',
    sources: [TRAILHEAD],
  },
  {
    ...trailhead,
    id: 'wirth-winter-trailhead-explore',
    category: 'exploreMore',
    title: 'Try it on skis next time',
    body: 'The trails outside are where the World Cup was raced. You can rent cross-country skis here and go a short way on them yourselves.',
    sources: ['https://en.wikipedia.org/wiki/2024_Stifel_Loppet_Cup', TRAILHEAD],
  },
  {
    ...trailhead,
    id: 'wirth-winter-trailhead-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms and the café',
    body: 'Both are inside. Café hours can be shorter than the building’s, so have a snack in the car just in case.',
    time: 'In winter, 7:30 AM–9 PM, and to 8 PM at weekends.',
    access: 'Step-free, with accessible parking.',
    sources: [TRAILHEAD],
  },
]
