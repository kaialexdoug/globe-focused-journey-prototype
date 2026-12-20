// What to do at each stop of the Ōhara journey (aiJourneys/ohara.js), for
// While You're Here (whileHere.js says how these are written, and how they're
// picked). Looked up in December 2026, at the `sources` on each one. Nobody
// from Unfold has checked them on the spot.

// The same on all of them.
const HERE = { journeyId: 'ohara', checked: '2026-12-20', status: 'published' }

const oharaApproach = { ...HERE, stopId: 'oharaApproach', stage: 'departure' }
const sanzenIn = { ...HERE, stopId: 'sanzenIn', stage: 'discovery' }
const raigoIn = { ...HERE, stopId: 'raigoIn', stage: 'build' }
const hosenIn = { ...HERE, stopId: 'hosenIn', stage: 'peak' }
const jakkoIn = { ...HERE, stopId: 'jakkoIn', stage: 'afterglow' }

// Where things were looked up.
const MAP = 'https://www.openstreetmap.org'
const OHARA = 'https://japan-guide.com/e/e3932.html'
const SANZENIN = 'http://www.sanzenin.or.jp/en/'
const SANZENIN_JA = 'https://ja.wikipedia.org/wiki/三千院'
const HOSENIN = 'http://www.hosenin.net/'
const JAKKOIN_JA = 'https://ja.wikipedia.org/wiki/寂光院'

export default [
  // --- The Ōhara Valley ---
  {
    ...oharaApproach,
    id: 'ohara-ohara-approach-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Put your phone on silent here. You can always turn it back on at the bus stop.',
    sources: [],
  },
  {
    ...oharaApproach,
    id: 'ohara-ohara-approach-taste-local',
    category: 'tasteLocal',
    title: 'A taste of red pickles',
    body: 'At a pickle shop on the lane, ask to try the shibazuke. It’s eggplant and red shiso, and the story goes that villagers here first gave it to an empress who’d lost everything. You’ll meet her at the last stop.',
    sources: ['https://ja.wikipedia.org/wiki/しば漬け'],
  },
  {
    ...oharaApproach,
    id: 'ohara-ohara-approach-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms, and the last bus',
    body: 'The nearest restrooms are up the hill, about 6 minutes’ walk east, before Sanzen-in. Check the time of the bus back to Kyoto while you’re still at the stop.',
    sources: [MAP],
  },

  // --- Sanzen-in ---
  {
    ...sanzenIn,
    id: 'ohara-sanzen-in-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Order the tea, choose your place on the tatami, and stay until the bowl’s cold.',
    sources: [SANZENIN],
  },
  {
    ...sanzenIn,
    id: 'ohara-sanzen-in-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'Children in the moss',
    body: 'In the moss garden, look for small stone faces: the Warabe Jizo. One’s lying on its front, with its chin in its hands.',
    sources: [MAP, SANZENIN_JA],
  },
  {
    ...sanzenIn,
    id: 'ohara-sanzen-in-look-closer',
    category: 'lookCloser',
    title: 'Kneeling to leave',
    body: 'In the hall with the boat-shaped roof, look at the two figures beside the Buddha. They’re kneeling, and leaning forward a little, as if they’re just getting up to come and meet you.',
    sources: [SANZENIN_JA],
  },
  {
    ...sanzenIn,
    id: 'ohara-sanzen-in-good-to-know',
    category: 'goodToKnow',
    title: 'Tickets and restrooms',
    body: 'Open from 9 AM, and it closes at 5 PM, or 4:30 PM in winter. There are restrooms by the entrance.',
    cost: '700 yen.',
    sources: [SANZENIN, OHARA, MAP],
  },

  // --- Raigō-in and the Silent Waterfall ---
  {
    ...raigoIn,
    id: 'ohara-raigo-in-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Sing one low note on the path, quietly, and let the stream answer.',
    sources: [],
  },
  {
    ...raigoIn,
    id: 'ohara-raigo-in-lead-solo',
    lead: true,
    category: 'quietMoment',
    groups: ['Solo'],
    body: 'Stay at the falls until you’ve stopped waiting for something to happen.',
    sources: [],
  },
  {
    ...raigoIn,
    id: 'ohara-raigo-in-look-closer',
    category: 'lookCloser',
    title: 'Hear it for yourself',
    body: 'This temple was founded as a place to practice shōmyō, the chanting that Ohara’s known for. Stand outside the hall for a moment before you go in, and listen.',
    sources: ['https://ja.wikipedia.org/wiki/来迎院_(京都市左京区)'],
  },
  {
    ...raigoIn,
    id: 'ohara-raigo-in-good-to-know',
    category: 'goodToKnow',
    title: 'The path to the falls',
    body: 'It’s about 10 minutes up a stony path beside the stream, and slippery after rain. The nearest restrooms are back by Sanzen-in.',
    cost: 'Raigo-in, 400 yen.',
    sources: [MAP, OHARA],
  },

  // --- Hōsen-in ---
  {
    ...hosenIn,
    id: 'ohara-hosen-in-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Drink the tea while it’s hot, and then don’t do anything at all.',
    sources: [HOSENIN],
  },
  {
    ...hosenIn,
    id: 'ohara-hosen-in-look-closer',
    category: 'lookCloser',
    title: 'Look up, too',
    body: 'The garden gets all the attention. When you’ve finished your tea, look up at the boards over the corridor, and remember whose they were.',
    sources: [],
  },
  {
    ...hosenIn,
    id: 'ohara-hosen-in-good-to-know',
    category: 'goodToKnow',
    title: 'Tickets',
    body: 'Open from 9 AM, with last entry at 4:30 PM. Your ticket includes the tea and sweet.',
    cost: '1,000 yen.',
    sources: [HOSENIN, OHARA],
  },

  // --- Jakkō-in ---
  {
    ...jakkoIn,
    id: 'ohara-jakko-in-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Read the story once more, then look at the pond. She looked at this, too.',
    sources: [JAKKOIN_JA],
  },
  {
    ...jakkoIn,
    id: 'ohara-jakko-in-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'Where she lived',
    body: 'Follow the sign to the place where Kenreimon-in’s own little hut stood. There’s only a stone there now, in the trees.',
    sources: [MAP, JAKKOIN_JA],
  },
  {
    ...jakkoIn,
    id: 'ohara-jakko-in-memory-keeping',
    category: 'memoryKeeping',
    title: 'One line about today',
    body: 'Write a postcard to yourself before you take the bus. Say what was quietest.',
    sources: [],
  },
  {
    ...jakkoIn,
    id: 'ohara-jakko-in-good-to-know',
    category: 'goodToKnow',
    title: 'Tickets and restrooms',
    body: 'Open from 9 AM, and it closes at 5 PM, or 4:30 PM in winter. There are public restrooms about 2 minutes down the lane.',
    cost: '600 yen.',
    access: 'A long flight of stone steps.',
    sources: [OHARA, MAP],
  },
]
