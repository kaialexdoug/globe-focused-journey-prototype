// What to do at each stop of the Nassau journey (aiJourneys/nassau.js), for
// While You're Here (whileHere.js says how these are written, and how they're
// picked). Looked up in December 2026, at the `sources` on each one. Nobody
// from Unfold has checked them on the spot.

import queensStaircaseSpot from '../assets/journey/nassau/photo-spot-queens-staircase.jpg'

// The same on all of them.
const HERE = { journeyId: 'nassau', checked: '2026-12-20', status: 'published' }

const parliamentSquare = { ...HERE, stopId: 'parliamentSquare', stage: 'departure' }
const queensStaircase = { ...HERE, stopId: 'queensStaircase', stage: 'discovery' }
const governmentHouse = { ...HERE, stopId: 'governmentHouse', stage: 'build' }
const watlingsDistillery = { ...HERE, stopId: 'watlingsDistillery', stage: 'detour' }
const fortCharlotte = { ...HERE, stopId: 'fortCharlotte', stage: 'peak' }
const arawakCayFishFry = { ...HERE, stopId: 'arawakCayFishFry', stage: 'afterglow' }

// Where things were looked up.
const MAP = 'https://www.openstreetmap.org'
const HOUSE = 'https://en.wikipedia.org/wiki/Government_House,_The_Bahamas'
const RUM = 'https://www.johnwatlings.com/'
const CONCH = 'https://en.wikipedia.org/wiki/Conch'

export default [
  // --- Parliament Square ---
  {
    ...parliamentSquare,
    id: 'nassau-parliament-square-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Find the other statues near the Queen. Who did the Bahamas choose for itself?',
    sources: [MAP],
  },
  {
    ...parliamentSquare,
    id: 'nassau-parliament-square-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'What pink is for',
    body: 'Once you’ve seen it, you’ll see it all day. Government House, at the top of the hill, is painted the same way: conch pink, like the inside of the shell.',
    sources: [HOUSE],
  },
  {
    ...parliamentSquare,
    id: 'nassau-parliament-square-cultural-moment',
    category: 'culturalMoment',
    title: 'Junkanoo',
    body: 'Two minutes away is a small museum about Junkanoo, the great street parade of goatskin drums, cowbells and giant costumes. The real thing comes around every Christmas.',
    sources: ['https://en.wikipedia.org/wiki/Junkanoo', MAP],
  },
  {
    ...parliamentSquare,
    id: 'nassau-parliament-square-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'There are some about 2 minutes north, by the harbour.',
    sources: [MAP],
  },

  // --- The Queen’s Staircase ---
  {
    ...queensStaircase,
    id: 'nassau-queens-staircase-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Put your hand flat on the wall, and find a mark left by a tool. Somebody made that one cut.',
    sources: ['https://en.wikipedia.org/wiki/Queen%27s_Staircase'],
  },
  {
    ...queensStaircase,
    id: 'nassau-queens-staircase-photo-spot',
    category: 'photoSpot',
    title: 'Light at the end',
    body: 'Dark walls, green leaves, and the bright staircase at the far end of it all.',
    photo: {
      src: queensStaircaseSpot,
      alt: 'The Queen’s Staircase in Nassau at the end of a deep, shady gorge with high stone walls, palms and trees',
      author: 'Oscar Flowers',
      license: 'CC BY-SA 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
      source: 'https://commons.wikimedia.org/wiki/File:The_Queen_Staircase_-_panoramio.jpg',
    },
    guide: {
      stand: 'In the bottom of the gorge, well back from the steps.',
      face: 'Straight toward the staircase.',
      frame: 'Hold your phone upright. Keep both walls in, so you can see how deep they cut.',
      camera: 'The wide lens. Tap on the steps, so that they’re not washed out.',
      light: 'Late morning, when the sun gets down between the walls. Go early if a cruise ship’s in.',
      access: 'It’s flat at the bottom, but it can be wet. You don’t need to climb up for this one.',
    },
    // No pin: the photo’s tag is at the top of the steps, and it was taken from
    // the bottom.
    sources: ['https://commons.wikimedia.org/wiki/File:The_Queen_Staircase_-_panoramio.jpg'],
  },
  {
    ...queensStaircase,
    id: 'nassau-queens-staircase-look-closer',
    category: 'lookCloser',
    title: 'A fort like a ship',
    body: 'At the top, look at the shape of Fort Fincastle. It’s like an old paddle steamer that’s run aground on a hill.',
    sources: ['https://en.wikipedia.org/wiki/Fort_Fincastle_(Bahamas)'],
  },
  {
    ...queensStaircase,
    id: 'nassau-queens-staircase-good-to-know',
    category: 'goodToKnow',
    title: 'Guides, and restrooms',
    body: 'Somebody may offer to tell you the story. It’s often a good one, and they’ll expect a tip, so agree on it first. There are restrooms less than a minute northwest.',
    cost: 'The staircase is free.',
    sources: [MAP],
  },

  // --- Government House ---
  {
    ...governmentHouse,
    id: 'nassau-government-house-lead-curious',
    lead: true,
    category: 'lookCloser',
    moods: ['Curious'],
    body: 'Look at the house, and guess which parts the Duchess didn’t like.',
    sources: [HOUSE],
  },
  {
    ...governmentHouse,
    id: 'nassau-government-house-lead',
    lead: true,
    category: 'culturalMoment',
    body: 'Stand where you can see both the statue and the town, and decide who should be on the steps.',
    sources: [HOUSE],
  },
  {
    ...governmentHouse,
    id: 'nassau-government-house-look-closer',
    category: 'lookCloser',
    title: 'Older than it looks, and newer',
    body: 'The house is from the early 1800s, but the front you’re looking at, with its four stout columns, is from the 1930s.',
    sources: [HOUSE],
  },
  {
    ...governmentHouse,
    id: 'nassau-government-house-good-to-know',
    category: 'goodToKnow',
    title: 'From outside',
    body: 'It’s still the governor-general’s home, so you’ll usually see it from the gates.',
    sources: [HOUSE],
  },

  // --- John Watling’s Distillery (the detour) ---
  {
    ...watlingsDistillery,
    id: 'nassau-watlings-distillery-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Before you taste anything, smell it, and say the first three things you think of.',
    sources: [RUM],
  },
  {
    ...watlingsDistillery,
    id: 'nassau-watlings-distillery-taste-local',
    category: 'tasteLocal',
    title: 'The tour’s free',
    body: 'You can just walk in. Somebody will show you round, and there’s a small taste of a cocktail with it.',
    time: '10 AM to 6 PM, every day except public holidays.',
    cost: 'Free.',
    sources: [RUM],
  },

  // --- Fort Charlotte ---
  {
    ...fortCharlotte,
    id: 'nassau-fort-charlotte-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Walk one whole side of the moat, and remember who dug it.',
    sources: [],
  },
  {
    ...fortCharlotte,
    id: 'nassau-fort-charlotte-look-closer',
    category: 'lookCloser',
    title: 'Read the walls',
    body: 'In the passages, look for the places where the wall isn’t made of blocks. That’s the hill itself, with a fort cut into it.',
    sources: [],
  },
  {
    ...fortCharlotte,
    id: 'nassau-fort-charlotte-good-to-know',
    category: 'goodToKnow',
    title: 'Dark and uneven',
    body: 'The tunnels are low, and the floors aren’t level, so use a light and mind your head.',
    sources: [],
  },

  // --- Arawak Cay Fish Fry ---
  {
    ...arawakCayFishFry,
    id: 'nassau-arawak-cay-fish-fry-lead',
    lead: true,
    category: 'tasteLocal',
    body: 'Choose the stall with the most Bahamians at it, and have whatever they’re having.',
    sources: [],
  },
  {
    ...arawakCayFishFry,
    id: 'nassau-arawak-cay-fish-fry-taste-local',
    category: 'tasteLocal',
    title: 'Conch, then duff',
    body: 'Conch salad’s only the start. Try it in hot fritters. Then have guava duff: warm, soft dough rolled up with fruit, with a sweet sauce on top.',
    sources: [CONCH, 'https://en.wikipedia.org/wiki/Duff_(dessert)'],
  },
  {
    ...arawakCayFishFry,
    id: 'nassau-arawak-cay-fish-fry-memory-keeping',
    category: 'memoryKeeping',
    title: 'Four words for the day',
    body: 'Forward, upward, onward, together. Each of you choose the one that fits today, and say why.',
    sources: ['https://en.wikipedia.org/wiki/Coat_of_arms_of_the_Bahamas'],
  },
]
