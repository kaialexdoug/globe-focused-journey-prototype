// What to do at each stop of the Castaway Cay journey
// (aiJourneys/castawayCay.js), for While You're Here (whileHere.js says how
// these are written, and how they're picked). Looked up in December 2026, at
// the `sources` on each one. Nobody from Unfold has checked them on the spot.

// The same on all of them.
const HERE = { journeyId: 'castawayCay', checked: '2026-12-20', status: 'published' }

const castawayPier = { ...HERE, stopId: 'castawayPier', stage: 'departure' }
const observationTower = { ...HERE, stopId: 'observationTower', stage: 'discovery' }
const snorkelLagoon = { ...HERE, stopId: 'snorkelLagoon', stage: 'build' }
const pelicanPlunge = { ...HERE, stopId: 'pelicanPlunge', stage: 'peak' }
const castawayPostOffice = { ...HERE, stopId: 'castawayPostOffice', stage: 'afterglow' }

// Where things were looked up.
const ISLAND = 'https://en.wikipedia.org/wiki/Castaway_Cay'
const CRUISE = 'https://disneycruiselineblog.com/ports-of-call/castaway-cay/'
const MAP = 'https://www.openstreetmap.org'

export default [
  // --- The Pier ---
  {
    ...castawayPier,
    id: 'castaway-castaway-pier-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Stop at the end of the pier and look back at the ship. It won’t look this big again until it’s time to go.',
    sources: [],
  },
  {
    ...castawayPier,
    id: 'castaway-castaway-pier-lead-family',
    lead: true,
    category: 'familyMission',
    groups: ['Family'],
    body: 'Before you step off the ship, each say the one thing you’d save if it sank. No phones.',
    sources: [],
  },
  {
    ...castawayPier,
    id: 'castaway-castaway-pier-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'It had already sunk once',
    body: 'The ship that went down near here in 1657 was carrying silver that had been rescued from another wreck, off Ecuador. So some of that treasure’s been at the bottom of two oceans. Keep an eye on the sand.',
    sources: [ISLAND],
  },
  {
    ...castawayPier,
    id: 'castaway-castaway-pier-good-to-know',
    category: 'goodToKnow',
    title: 'What to bring',
    body: 'Your room key is your way back on board, so don’t leave it on the beach. Bring hats, water shoes and sunscreen.',
    sources: [],
  },

  // --- The Observation Tower ---
  {
    ...observationTower,
    id: 'castaway-observation-tower-lead',
    lead: true,
    category: 'familyMission',
    body: 'Be the lookout. Report one thing in every direction, loudly, to the captain.',
    sources: [],
  },
  {
    ...observationTower,
    id: 'castaway-observation-tower-explore-more',
    category: 'exploreMore',
    title: 'Go by bike',
    body: 'You can rent bikes on the island, and the old runway’s the best road on it: flat, straight, and with no traffic at all.',
    sources: [CRUISE],
  },
  {
    ...observationTower,
    id: 'castaway-observation-tower-good-to-know',
    category: 'goodToKnow',
    title: 'Water, and restrooms',
    body: 'It’s hot out here, and we couldn’t find a restroom on the map near the tower. Go first, and fill your bottles.',
    sources: [MAP],
  },

  // --- Family Beach and the Lagoon ---
  {
    ...snorkelLagoon,
    id: 'castaway-snorkel-lagoon-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Float face down for a whole minute without kicking. The fish will forget that you’re there.',
    sources: [],
  },
  {
    ...snorkelLagoon,
    id: 'castaway-snorkel-lagoon-lead-family',
    lead: true,
    category: 'familyMission',
    groups: ['Family'],
    body: 'Agree on underwater signals before you go in: a fish, a submarine, and “look behind you”.',
    sources: [],
  },
  {
    ...snorkelLagoon,
    id: 'castaway-snorkel-lagoon-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'Retired submarines',
    body: 'At Walt Disney World, those submarines only pretended to dive. They had to come here to see the bottom of the sea.',
    sources: [ISLAND, 'https://en.wikipedia.org/wiki/20,000_Leagues_Under_the_Sea:_Submarine_Voyage'],
  },
  {
    ...snorkelLagoon,
    id: 'castaway-snorkel-lagoon-take-a-break',
    category: 'takeABreak',
    title: 'Swim while they eat',
    body: 'Everyone gets hungry at the same time, so stay in the water while they’re having lunch, and have yours when they come back.',
    sources: [],
  },
  {
    ...snorkelLagoon,
    id: 'castaway-snorkel-lagoon-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'There are some about 2 minutes east, behind the beach.',
    sources: [MAP],
  },

  // --- Pelican Plunge ---
  {
    ...pelicanPlunge,
    id: 'castaway-pelican-plunge-lead',
    lead: true,
    category: 'familyMission',
    body: 'Give every splash a score out of 10. Grown-ups have to go last, and they have to go.',
    sources: [],
  },
  {
    ...pelicanPlunge,
    id: 'castaway-pelican-plunge-moment-together',
    category: 'momentTogether',
    title: 'One slide each way',
    body: 'Let the youngest choose the first slide for everybody. Then let the oldest choose the last.',
    sources: [],
  },
  {
    ...pelicanPlunge,
    id: 'castaway-pelican-plunge-good-to-know',
    category: 'goodToKnow',
    title: 'Swimming out',
    body: 'Small children need a life jacket, and a grown-up next to them all the way there and back. There are restrooms about a minute east.',
    sources: [MAP],
  },

  // --- The Post Office ---
  {
    ...castawayPostOffice,
    id: 'castaway-castaway-post-office-lead',
    lead: true,
    category: 'memoryKeeping',
    body: 'Write what your feet feel like right now. It’s the first thing you’ll forget.',
    sources: [],
  },
  {
    ...castawayPostOffice,
    id: 'castaway-castaway-post-office-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'Two tiny things to keep',
    body: 'The stamp is Bahamian, and the postmark’s only for Disney’s ships. Ask them to stamp it clearly, because it’s the best souvenir on the island.',
    sources: [ISLAND],
  },
]
