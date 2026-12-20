// What to do at each stop of the Little Havana journey
// (aiJourneys/littleHavana.js), for While You're Here (whileHere.js says how
// these are written, and how they're picked). Looked up in December 2026, at
// the `sources` on each one. Nobody from Unfold has checked them on the spot.

// The same on all of them.
const HERE = { journeyId: 'littleHavana', checked: '2026-12-20', status: 'published' }

const cubanMemorial = { ...HERE, stopId: 'cubanMemorial', stage: 'departure' }
const walkOfFame = { ...HERE, stopId: 'walkOfFame', stage: 'discovery' }
const towerTheater = { ...HERE, stopId: 'towerTheater', stage: 'build' }
const dominoPark = { ...HERE, stopId: 'dominoPark', stage: 'peak' }
const versailles = { ...HERE, stopId: 'versailles', stage: 'afterglow' }

// Where things were looked up.
const MAP = 'https://www.openstreetmap.org'
const AREA = 'https://en.wikipedia.org/wiki/Little_Havana'
const CEIBA = 'https://en.wikipedia.org/wiki/Ceiba_pentandra'
const COFFEE = 'https://en.wikipedia.org/wiki/Cuban_espresso'
const HOURS = 'https://www.versaillesrestaurant.com/'

export default [
  // --- Cuban Memorial Boulevard ---
  {
    ...cubanMemorial,
    id: 'havana-cuban-memorial-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Find the huge tree with roots like walls. People leave small gifts there, so look, but don’t touch.',
    sources: [CEIBA],
  },
  {
    ...cubanMemorial,
    id: 'havana-cuban-memorial-lead-family',
    lead: true,
    category: 'familyMission',
    groups: ['Family'],
    body: 'Start the rooster count now. Painted ones count, and real ones count double.',
    sources: [],
  },
  {
    ...cubanMemorial,
    id: 'havana-cuban-memorial-cultural-moment',
    category: 'culturalMoment',
    title: 'A tree people talk to',
    body: 'It’s a ceiba. Many Cubans think of it as holy, and there are old customs about how to treat one. You might see fruit, coins or candles among the roots.',
    sources: [CEIBA],
  },
  {
    ...cubanMemorial,
    id: 'havana-cuban-memorial-quiet-moment',
    category: 'quietMoment',
    title: 'The names on the stone',
    body: 'The flame burns for the men who died at the Bay of Pigs. Their names are cut in the monument. Read a few of them, quietly.',
    sources: ['https://en.wikipedia.org/wiki/Bay_of_Pigs_Monument'],
  },

  // --- The Walk of Fame ---
  {
    ...walkOfFame,
    id: 'havana-walk-of-fame-lead',
    lead: true,
    category: 'familyMission',
    body: 'Everybody choose a star, strike a pose on it, and say what you’re famous for.',
    sources: [AREA],
  },
  {
    ...walkOfFame,
    id: 'havana-walk-of-fame-lead-family',
    lead: true,
    category: 'familyMission',
    groups: ['Family'],
    body: 'Find the rooster that’s dressed most like somebody in your family.',
    sources: [],
  },
  {
    ...walkOfFame,
    id: 'havana-walk-of-fame-moment-together',
    category: 'momentTogether',
    title: 'Stop for the music',
    body: 'There’s often a song coming out of a doorway on this street. When you hear a good one, stop until it’s finished.',
    sources: [],
  },
  {
    ...walkOfFame,
    id: 'havana-walk-of-fame-happening',
    category: 'happening',
    title: 'The last Friday of the month',
    body: 'That’s Viernes Culturales, a free street festival with music and art, between 14th and 17th Avenues. If you can choose your day, choose that one. Check the date before you go.',
    cost: 'Free.',
    sources: [AREA, 'https://www.miamiandbeaches.com/event/viernes-culturales/201'],
  },

  // --- The Tower Theater ---
  {
    ...towerTheater,
    id: 'havana-tower-theater-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Look at what’s on the sign today, and see how much of it you can read.',
    sources: [],
  },
  {
    ...towerTheater,
    id: 'havana-tower-theater-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'One of the oldest in town',
    body: 'When it opened in December 1926, it was one of the smartest theaters in the South. After nearly sixty years, it closed in 1984. It took years of work to bring it back.',
    sources: ['https://en.wikipedia.org/wiki/Tower_Theater_(Miami,_Florida)'],
  },

  // --- Domino Park ---
  {
    ...dominoPark,
    id: 'havana-domino-park-lead',
    lead: true,
    category: 'culturalMoment',
    body: 'Watch one pair of hands through a whole game. You’ll know who’s winning before the score does.',
    sources: [],
  },
  {
    ...dominoPark,
    id: 'havana-domino-park-taste-local',
    category: 'tasteLocal',
    title: 'Abuela María',
    body: 'A few steps away, Azucar makes an ice cream named after somebody’s grandmother, with guava, cream cheese and broken-up María cookies. It’s the one to try.',
    sources: ['https://azucaricecream.com/menu', 'https://www.saveur.com/cuban-ice-cream-queen-miami/'],
  },
  {
    ...dominoPark,
    id: 'havana-domino-park-family-mission',
    category: 'familyMission',
    title: 'Learn it tonight',
    body: 'Buy or borrow a box of dominoes, and play one round before bed. The tiles have to be slapped down, or it doesn’t count.',
    sources: [],
  },
  {
    ...dominoPark,
    id: 'havana-domino-park-good-to-know',
    category: 'goodToKnow',
    title: 'Watching, and restrooms',
    body: 'Stand back a little, and ask before you take anybody’s photo. We couldn’t find a public restroom on this street, so go when you stop to eat.',
    sources: [MAP],
  },

  // --- Versailles ---
  {
    ...versailles,
    id: 'havana-versailles-lead',
    lead: true,
    category: 'tasteLocal',
    body: 'Order at the window, and drink it standing up, like everyone else.',
    sources: [COFFEE],
  },
  {
    ...versailles,
    id: 'havana-versailles-taste-local',
    category: 'tasteLocal',
    title: 'One cup, lots of people',
    body: 'Ask for a colada, and you’ll get one big cup of strong, sweet coffee and a stack of tiny ones. It’s made for sharing. Children can have a fresh juice, or a pastelito.',
    sources: [COFFEE],
  },
  {
    ...versailles,
    id: 'havana-versailles-memory-keeping',
    category: 'memoryKeeping',
    title: 'The final count',
    body: 'Add up the roosters. Whoever was closest chooses the pastries for tomorrow’s breakfast, from the bakery next door.',
    sources: [HOURS],
  },
  {
    ...versailles,
    id: 'havana-versailles-good-to-know',
    category: 'goodToKnow',
    title: 'Hours',
    body: 'It’s open late. There are restrooms inside.',
    time: 'From 8 AM, or 9 AM on Sunday, until midnight or later.',
    sources: [HOURS],
  },
]
