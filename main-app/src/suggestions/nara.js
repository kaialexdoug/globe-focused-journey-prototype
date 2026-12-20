// What to do at each stop of the Nara journey (aiJourneys/nara.js), for While
// You're Here (whileHere.js says how these are written, and how they're
// picked). Looked up in December 2026, at the `sources` on each one. Nobody
// from Unfold has checked them on the spot.

import nigatsudoSpot from '../assets/journey/nara/photo-spot-nigatsudo.jpg'

// The same on all of them.
const HERE = { journeyId: 'nara', checked: '2026-12-20', status: 'published' }

const gyokiStatue = { ...HERE, stopId: 'gyokiStatue', stage: 'departure' }
const naraDeer = { ...HERE, stopId: 'naraDeer', stage: 'discovery' }
const nandaimon = { ...HERE, stopId: 'nandaimon', stage: 'build' }
const daibutsuden = { ...HERE, stopId: 'daibutsuden', stage: 'peak' }
const nigatsudo = { ...HERE, stopId: 'nigatsudo', stage: 'afterglow' }

// Where things were looked up.
const MAP = 'https://www.openstreetmap.org'
const CRACKERS = 'https://soranews24.com/2019/10/01/naras-deer-cookie-rice-crackers-get-their-first-price-increase-in-28-years/'
const PARK = 'https://japan-guide.com/e/e4103.html'
const TODAIJI = 'https://japan-guide.com/e/e4100.html'
const TODAIJI_JA = 'https://ja.wikipedia.org/wiki/東大寺'
const GATE = 'https://www.todaiji.or.jp/en/information/nandaimon/'
const NIGATSU = 'https://en.wikipedia.org/wiki/Shuni-e'

export default [
  // --- Gyōki’s Statue ---
  {
    ...gyokiStatue,
    id: 'nara-gyoki-statue-lead',
    lead: true,
    category: 'culturalMoment',
    body: 'Say thank you to Gyōki before you go. People here still use him as a place to meet.',
    sources: [],
  },
  {
    ...gyokiStatue,
    id: 'nara-gyoki-statue-family-mission',
    category: 'familyMission',
    title: 'Pass it on',
    body: 'Gyōki built the Great Buddha by asking everyone for a little. Today, take turns: each of you is in charge of one stop.',
    sources: [],
  },
  {
    ...gyokiStatue,
    id: 'nara-gyoki-statue-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'There’s one right beside the statue. The accessible ones are about 3 minutes west.',
    sources: [MAP],
  },

  // --- The Deer of Nara Park ---
  {
    ...naraDeer,
    id: 'nara-nara-deer-lead',
    lead: true,
    category: 'familyMission',
    body: 'Walk as slowly as the slowest deer. You’ll see ten times more.',
    sources: [PARK],
  },
  {
    ...naraDeer,
    id: 'nara-nara-deer-lead-couple',
    lead: true,
    category: 'quietMoment',
    groups: ['Couple'],
    body: 'Find a deer that’s lying down, sit a little way off, and keep each other company for a while.',
    sources: [PARK],
  },
  {
    ...naraDeer,
    id: 'nara-nara-deer-look-closer',
    category: 'lookCloser',
    title: 'Who taught whom?',
    body: 'Some of the deer have learned to bow to people who have food. Bow first, and see if one answers.',
    sources: [PARK],
  },
  {
    ...naraDeer,
    id: 'nara-nara-deer-cultural-moment',
    category: 'culturalMoment',
    title: 'Who makes the crackers',
    body: 'The crackers are the only thing you should feed them, and they help the deer twice. The people who look after the deer own the name, and what the cracker makers pay them goes toward that care.',
    cost: 'About 200 yen a pack.',
    sources: [PARK, CRACKERS],
  },
  {
    ...naraDeer,
    id: 'nara-nara-deer-good-to-know',
    category: 'goodToKnow',
    title: 'Wild animals, and restrooms',
    body: 'They’re wild, and they can kick and bite, so stay with small children and keep maps and bags closed. There are accessible restrooms about 2 minutes south.',
    sources: [PARK, MAP],
  },

  // --- The Great South Gate ---
  {
    ...nandaimon,
    id: 'nara-nandaimon-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Stand right between the two guardians and look up at both. That’s exactly where you’re meant to feel small.',
    sources: [TODAIJI],
  },
  {
    ...nandaimon,
    id: 'nara-nandaimon-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'Lions at the back',
    body: 'Walk through the gate, then turn round. Behind the guardians sit two stone lions, and almost nobody looks at them.',
    sources: ['https://ja.wikipedia.org/wiki/東大寺の仏像'],
  },
  {
    ...nandaimon,
    id: 'nara-nandaimon-look-closer',
    category: 'lookCloser',
    title: 'Wood that goes all the way up',
    body: 'Look straight up inside the gate. There’s no ceiling, only beams crossing beams, and 18 giant pillars, each about 19 meters tall, that hold up the roof.',
    sources: [GATE, 'https://tabi-mag.jp/na0114/'],
  },
  {
    ...nandaimon,
    id: 'nara-nandaimon-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'There are accessible ones about 2 minutes southwest.',
    sources: [MAP],
  },

  // --- The Great Buddha Hall ---
  {
    ...daibutsuden,
    id: 'nara-daibutsuden-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Look at his open hand. People used to say that a whole family could stand on it. How many of yours would fit?',
    sources: [],
  },
  {
    ...daibutsuden,
    id: 'nara-daibutsuden-lead-family',
    lead: true,
    category: 'familyMission',
    groups: ['Family'],
    body: 'Find the pillar with a square hole through it. Who in your family would fit?',
    sources: [TODAIJI],
  },
  {
    ...daibutsuden,
    id: 'nara-daibutsuden-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'As big as his nostril',
    body: 'That hole in the pillar is said to be the same size as the Great Buddha’s nostril. People who get through it are promised enlightenment in their next life. If it’s closed off today, just measure it with your eyes.',
    sources: [TODAIJI, MAP],
  },
  {
    ...daibutsuden,
    id: 'nara-daibutsuden-cultural-moment',
    category: 'culturalMoment',
    title: 'The lantern that’s seen everything',
    body: 'In front of the hall stands a bronze lantern with eight sides. It’s been there since the 700s, and it came through the fires that burned the hall. Look for the musicians on its sides.',
    sources: [TODAIJI_JA, 'https://tabi-mag.jp/na0114/'],
  },
  {
    ...daibutsuden,
    id: 'nara-daibutsuden-look-closer',
    category: 'lookCloser',
    title: 'Gently, where it hurts',
    body: 'To the right of the doors sits a wooden figure, Binzuru. People say that if you touch him where something hurts you, and then touch yourself, it’ll get better.',
    sources: ['https://muza-chan.net/japan/index.php/blog/nadebotoke-binzuru-statue-at-todai-ji'],
  },
  {
    ...daibutsuden,
    id: 'nara-daibutsuden-good-to-know',
    category: 'goodToKnow',
    title: 'Tickets and restrooms',
    body: 'Open 7:30 AM to 5:30 PM from April to October, and 8 AM to 5 PM from November to March. The restrooms are about 3 minutes southwest.',
    cost: '800 yen.',
    sources: [TODAIJI, MAP],
  },

  // --- Nigatsu-dō ---
  {
    ...nigatsudo,
    id: 'nara-nigatsudo-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Lean on the rail and stay until somebody in your family says something nice.',
    sources: [],
  },
  {
    ...nigatsudo,
    id: 'nara-nigatsudo-photo-spot',
    category: 'photoSpot',
    title: 'The balcony over the city',
    body: 'The great wooden balcony with its lanterns, and all of Nara’s rooftops behind it.',
    photo: {
      src: nigatsudoSpot,
      alt: 'The wooden balcony of Nigatsu-do hung with lanterns, with visitors at the rail, looking out over temple roofs and the city of Nara under a deep blue sky',
      author: 'Tomi Mäkitalo',
      license: 'CC BY-SA 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
      source: 'https://commons.wikimedia.org/wiki/File:Nigatsu-do_-_panoramio_(1).jpg',
    },
    guide: {
      stand: 'At the top of the stone steps on the south side of the hall, before you go up onto the balcony.',
      face: 'Northwest, with the hall on your right.',
      frame: 'Let the corner of the roof fill the top right, and the city fill the left. The people at the rail show how big it is.',
      camera: 'The normal lens (1×) is about right, held sideways.',
      light: 'Late afternoon, when the sun’s going down over the city. In the morning, the hall’s in shade.',
      access: 'It’s busy at the top of the steps, so stand to one side. People come here to pray.',
    },
    place: {
      name: 'South side of Nigatsu-dō',
      point: { lat: 34.689281, lng: 135.844316 },
      from: 'The photographer’s own position, checked against OpenStreetMap',
      checked: '2026-12-20',
      approach: 'Come up the stone steps on the south side. Stop at the top, before the balcony, and turn to your left.',
    },
    sources: [
      'https://commons.wikimedia.org/wiki/File:Nigatsu-do_-_panoramio_(1).jpg',
      'https://www.openstreetmap.org',
    ],
  },
  {
    ...nigatsudo,
    id: 'nara-nigatsudo-cultural-moment',
    category: 'culturalMoment',
    title: 'Fire from the balcony',
    body: 'Every year from March 1 to 14, huge burning torches are run along this balcony after dark, some of them 8 meters long. The ceremony has been held every year since 752.',
    sources: [NIGATSU],
  },
  {
    ...nigatsudo,
    id: 'nara-nigatsudo-explore-more',
    category: 'exploreMore',
    title: 'The back way down',
    body: 'Don’t go back the way you came. The lane at the side of the hall goes down toward the Great Buddha Hall, and it’s one of the prettiest and quietest streets here.',
    sources: [TODAIJI],
  },
  {
    ...nigatsudo,
    id: 'nara-nigatsudo-good-to-know',
    category: 'goodToKnow',
    title: 'Steps and restrooms',
    body: 'It’s a steep climb with stone steps. There are restrooms about a minute away, and accessible ones 2 minutes back down the hill.',
    sources: [MAP],
  },
]
