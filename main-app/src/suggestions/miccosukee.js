// What to do at each stop of the Everglades journey
// (aiJourneys/miccosukee.js), for While You're Here (whileHere.js says how
// these are written, and how they're picked). Looked up in December 2026, at
// the `sources` on each one. Nobody from Unfold has checked them on the spot.

// The same on all of them.
const HERE = { journeyId: 'miccosukee', checked: '2026-12-20', status: 'published' }

const tamiamiTrail = { ...HERE, stopId: 'tamiamiTrail', stage: 'departure' }
const miccosukeeMuseum = { ...HERE, stopId: 'miccosukeeMuseum', stage: 'discovery' }
const alligatorShow = { ...HERE, stopId: 'alligatorShow', stage: 'build' }
const airboatRide = { ...HERE, stopId: 'airboatRide', stage: 'peak' }
const sharkValley = { ...HERE, stopId: 'sharkValley', stage: 'afterglow' }

// Where things were looked up.
const MAP = 'https://www.openstreetmap.org'
const TRIBE = 'https://en.wikipedia.org/wiki/Miccosukee_Tribe_of_Indians_of_Florida'
const VILLAGE = 'https://miccosukee.com/resort/experiences/village-museum/'
const SHARK = 'https://www.nps.gov/ever/planyourvisit/svdirections.htm'

export default [
  // --- The Village on the Trail ---
  {
    ...tamiamiTrail,
    id: 'micco-tamiami-trail-lead',
    lead: true,
    category: 'familyMission',
    body: 'Switch everything off for a minute, and listen. What can you hear that you can’t hear at home?',
    sources: [],
  },
  {
    ...tamiamiTrail,
    id: 'micco-tamiami-trail-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'A clever bit of diplomacy',
    body: 'In 1959, the Miccosukee still weren’t recognized by Washington. So a young leader called Buffalo Tiger took a group to Cuba, where Fidel Castro offered to recognize them. Not long after, the United States did, too.',
    sources: [TRIBE],
  },
  {
    ...tamiamiTrail,
    id: 'micco-tamiami-trail-good-to-know',
    category: 'goodToKnow',
    title: 'Check before you drive out',
    body: 'The village isn’t open every day. It’s been Thursday to Sunday, 9 AM to 4 PM, and it closes for some other days in the year, so look at its website or call first.',
    sources: [VILLAGE],
  },

  // --- The Miccosukee Museum ---
  {
    ...miccosukeeMuseum,
    id: 'micco-miccosukee-museum-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Pick one face in the old photographs, and stay with it until you’ve noticed three things.',
    sources: [VILLAGE],
  },
  {
    ...miccosukeeMuseum,
    id: 'micco-miccosukee-museum-cultural-moment',
    category: 'culturalMoment',
    title: 'Say hello',
    body: 'The people who work here aren’t playing a part. It’s their family’s story. Ask one of them what they’d most like you to remember.',
    sources: [VILLAGE],
  },
  {
    ...miccosukeeMuseum,
    id: 'micco-miccosukee-museum-look-closer',
    category: 'lookCloser',
    title: 'No walls',
    body: 'Look at how a chickee is made: cypress logs, a raised floor and a roof of palm leaves. Why would you leave out the walls, if you lived here in August?',
    sources: ['https://en.wikipedia.org/wiki/Chickee'],
  },
  {
    ...miccosukeeMuseum,
    id: 'micco-miccosukee-museum-memory-keeping',
    category: 'memoryKeeping',
    title: 'Made here',
    body: 'If you’d like to take something home, look in the gift shop for patchwork or beadwork, and ask who made it.',
    sources: [VILLAGE],
  },

  // --- The Alligator Show ---
  {
    ...alligatorShow,
    id: 'micco-alligator-show-lead',
    lead: true,
    category: 'familyMission',
    body: 'Guess how many teeth. Then ask the handler, because they’ll know.',
    sources: [],
  },
  {
    ...alligatorShow,
    id: 'micco-alligator-show-moment-together',
    category: 'momentTogether',
    title: 'Nobody has to',
    body: 'Holding the baby alligator is up to you. Watching from behind somebody bigger counts just as well.',
    sources: [],
  },
  {
    ...alligatorShow,
    id: 'micco-alligator-show-good-to-know',
    category: 'goodToKnow',
    title: 'Wash your hands',
    body: 'Reptiles can carry germs that make children ill, so wash your hands well after touching one, before anybody eats.',
    sources: ['https://www.cdc.gov/healthy-pets/about/reptiles-and-amphibians.html'],
  },

  // --- Into the River of Grass ---
  {
    ...airboatRide,
    id: 'micco-airboat-ride-lead',
    lead: true,
    category: 'quietMoment',
    body: 'When the engine stops, don’t be the first to speak.',
    sources: [],
  },
  {
    ...airboatRide,
    id: 'micco-airboat-ride-family-mission',
    category: 'familyMission',
    title: 'Eyes only',
    body: 'An alligator in the water looks like two small bumps. Agree on a silent signal for when you see one, because nobody will hear you shout.',
    sources: [],
  },
  {
    ...airboatRide,
    id: 'micco-airboat-ride-taste-local',
    category: 'tasteLocal',
    title: 'Fry bread',
    body: 'Afterward, try the fry bread or pumpkin bread at the tribe’s restaurant along the road. Get one to share, then see if you still want to share it.',
    sources: [],
  },
  {
    ...airboatRide,
    id: 'micco-airboat-ride-good-to-know',
    category: 'goodToKnow',
    title: 'Hats and ears',
    body: 'It’s fast and very loud. Take off anything that could blow away, and use the ear protection, above all for small children.',
    sources: [],
  },

  // --- Shark Valley ---
  {
    ...sharkValley,
    id: 'micco-shark-valley-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Stop halfway along the boardwalk, and stay until something moves.',
    sources: [SHARK],
  },
  {
    ...sharkValley,
    id: 'micco-shark-valley-explore-more',
    category: 'exploreMore',
    title: 'Out to the tower',
    body: 'A long loop road starts here, with a lookout tower 7 miles out. You can go by tram, or rent a bike. Sometimes the road floods, so ask first.',
    sources: [SHARK, 'https://www.sharkvalleytramtours.com/'],
  },
  {
    ...sharkValley,
    id: 'micco-shark-valley-look-closer',
    category: 'lookCloser',
    title: 'How far is 15 feet?',
    body: 'That’s how much room you have to leave between you and any animal. It’s about one car long. If it’s lying on the path, let it have the path.',
    sources: [SHARK],
  },
  {
    ...sharkValley,
    id: 'micco-shark-valley-good-to-know',
    category: 'goodToKnow',
    title: 'Entry, parking and restrooms',
    body: 'The parking lot fills up between 10 AM and 3 PM, and they don’t take cash. There are restrooms by the visitor center.',
    time: '8:30 AM to 6 PM.',
    cost: '$35 per car. Adults from outside the US pay $100 more each, unless they have a yearly pass.',
    sources: [
      'https://www.nps.gov/ever/planyourvisit/fees.htm',
      'https://www.nps.gov/ever/planyourvisit/hours.htm',
      SHARK,
      MAP,
    ],
  },
]
