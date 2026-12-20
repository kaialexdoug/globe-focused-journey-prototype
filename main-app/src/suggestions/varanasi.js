// What to do at each stop of the Varanasi journey (aiJourneys/varanasi.js),
// for While You're Here (whileHere.js says how these are written, and how
// they're picked). Looked up in December 2026, at the `sources` on each one.
// Nobody from Unfold has checked them on the spot.

// The same on all of them.
const HERE = { journeyId: 'varanasi', checked: '2026-12-20', status: 'published' }

const assiGhat = { ...HERE, stopId: 'assiGhat', stage: 'departure' }
const harishchandraGhat = { ...HERE, stopId: 'harishchandraGhat', stage: 'discovery' }
const kedarGhat = { ...HERE, stopId: 'kedarGhat', stage: 'build' }
const dashashwamedh = { ...HERE, stopId: 'dashashwamedh', stage: 'peak' }
const diya = { ...HERE, stopId: 'diya', stage: 'afterglow' }

// Where things were looked up.
const MAP = 'https://www.openstreetmap.org'
const ASSI = 'https://www.incredibleindia.gov.in/en/uttar-pradesh/varanasi/assi-ghat'
const GHATS = 'https://en.wikipedia.org/wiki/Ghats_in_Varanasi'
const KING = 'https://en.wikipedia.org/wiki/Harishchandra'
const AARTI = 'https://incredibleindia.gov.in/en/uttar-pradesh/varanasi/dashashwamedh-ghat'

export default [
  // --- Assi Ghat ---
  {
    ...assiGhat,
    id: 'varanasi-assi-ghat-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Choose one person on the steps, and notice how carefully they do one small thing.',
    sources: [],
  },
  {
    ...assiGhat,
    id: 'varanasi-assi-ghat-cultural-moment',
    category: 'culturalMoment',
    title: 'If you’re up before the sun',
    body: 'Come back another day for Subah-e-Banaras, the morning programme here: lamps, chanting and music, and then yoga that anyone can join. The time moves with the sunrise, so ask the evening before.',
    sources: [ASSI],
  },
  {
    ...assiGhat,
    id: 'varanasi-assi-ghat-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'The poet’s last steps',
    body: 'Next door, at Tulsi Ghat, lived Tulsidas, who told the story of Rama in the language people really spoke. He’s said to have died here, at Assi, about four hundred years ago.',
    sources: ['https://en.wikipedia.org/wiki/Assi_Ghat', 'https://en.wikipedia.org/wiki/Tulsidas'],
  },
  {
    ...assiGhat,
    id: 'varanasi-assi-ghat-good-to-know',
    category: 'goodToKnow',
    title: 'Before you set off',
    body: 'The steps are uneven, and can be slippery near the water. After heavy rain, some are under the river. We couldn’t find a public toilet on this part of the walk, so go at your hotel or a café.',
    sources: [MAP],
  },

  // --- Harishchandra Ghat ---
  {
    ...harishchandraGhat,
    id: 'varanasi-harishchandra-ghat-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Put your phone in your bag before you get here, not after.',
    sources: [],
  },
  {
    ...harishchandraGhat,
    id: 'varanasi-harishchandra-ghat-cultural-moment',
    category: 'culturalMoment',
    title: 'The king who wouldn’t lie',
    body: 'Harishchandra lost his kingdom and his family rather than break a promise. He’s so well known for it that people in India still use his name for somebody who always tells the truth.',
    sources: [KING],
  },
  {
    ...harishchandraGhat,
    id: 'varanasi-harishchandra-ghat-good-to-know',
    category: 'goodToKnow',
    title: 'Kind strangers',
    body: 'Somebody may offer to show you a better view, or ask for money for wood. You don’t have to say yes. Thank them, and walk on.',
    sources: [],
  },

  // --- Kedar Ghat ---
  {
    ...kedarGhat,
    id: 'varanasi-kedar-ghat-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Listen for the moment when the laughing and the praying are the same sound.',
    sources: [],
  },
  {
    ...kedarGhat,
    id: 'varanasi-kedar-ghat-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'Eighty-four',
    body: 'There are 84 ghats in Varanasi, and you’re walking past about a third of them. Look for the names painted on the walls, and say each one as you go by.',
    sources: [GHATS, MAP],
  },

  // --- Dashashwamedh Ghat ---
  {
    ...dashashwamedh,
    id: 'varanasi-dashashwamedh-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Listen with your eyes closed for one whole song. Then open them.',
    sources: [AARTI],
  },
  {
    ...dashashwamedh,
    id: 'varanasi-dashashwamedh-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'Ten horses',
    body: 'That’s what the name means: the ghat of ten horse sacrifices. One story says that it was the god Brahma who made them.',
    sources: ['https://en.wikipedia.org/wiki/Dashashwamedh_Ghat'],
  },
  {
    ...dashashwamedh,
    id: 'varanasi-dashashwamedh-cultural-moment',
    category: 'culturalMoment',
    title: 'You can join in',
    body: 'When people raise their hands, or pass the flame and touch their foreheads, you’re welcome to do the same. You’re just as welcome to watch.',
    sources: ['https://en.wikipedia.org/wiki/Arti_(Hinduism)'],
  },
  {
    ...dashashwamedh,
    id: 'varanasi-dashashwamedh-good-to-know',
    category: 'goodToKnow',
    title: 'Come early, sit anywhere',
    body: 'It starts around sunset, and lasts about 45 minutes. Be there an hour before, and keep your bag on your lap. There’s a public toilet about 2 minutes northeast.',
    cost: 'Free from the steps.',
    sources: [AARTI, MAP],
  },

  // --- A Lamp on the River ---
  {
    ...diya,
    id: 'varanasi-diya-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Think of one person, and send it to them. You don’t have to say who.',
    sources: [],
  },
  {
    ...diya,
    id: 'varanasi-diya-taste-local',
    category: 'tasteLocal',
    title: 'In a clay cup',
    body: 'Have a lassi from a shop that serves it in an unglazed clay cup. It’s thick enough to need a spoon. In winter, ask for malaiyo, a sweet foam of milk that’s made overnight.',
    sources: ['https://en.wikipedia.org/wiki/Lassi', 'https://en.wikipedia.org/wiki/Makhan_malai'],
  },
  {
    ...diya,
    id: 'varanasi-diya-good-to-know',
    category: 'goodToKnow',
    title: 'Leaves, not plastic',
    body: 'Choose a lamp in a leaf cup, with no plastic in it, so that it goes back to the river. Set it down low, and keep your scarf away from the flame.',
    sources: [],
  },
]
