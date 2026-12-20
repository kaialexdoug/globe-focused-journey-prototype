// What to do at each stop of the Hollywood journey
// (aiJourneys/hollywoodBeach.js), for While You're Here (whileHere.js says how
// these are written, and how they're picked). Looked up in December 2026, at
// the `sources` on each one. Nobody from Unfold has checked them on the spot.

// The same on all of them.
const HERE = { journeyId: 'hollywoodBeach', checked: '2026-12-20', status: 'published' }

const johnsonStreet = { ...HERE, stopId: 'johnsonStreet', stage: 'departure' }
const broadwalk = { ...HERE, stopId: 'broadwalk', stage: 'discovery' }
const northBroadwalk = { ...HERE, stopId: 'northBroadwalk', stage: 'build' }
const kolbTower = { ...HERE, stopId: 'kolbTower', stage: 'peak' }
const kolbBoardwalk = { ...HERE, stopId: 'kolbBoardwalk', stage: 'afterglow' }

// Where things were looked up.
const MAP = 'https://www.openstreetmap.org'
const MANGROVE = 'https://en.wikipedia.org/wiki/Mangrove'
const KOLB = 'https://www.broward.org/Parks/Pages/park.aspx?park=1'

export default [
  // --- Hollywood Beach Theatre ---
  {
    ...johnsonStreet,
    id: 'hollywood-johnson-street-lead',
    lead: true,
    category: 'familyMission',
    body: 'Choose a song. Everybody gets one line on the stage, and the last one takes the bow.',
    sources: [],
  },
  {
    ...johnsonStreet,
    id: 'hollywood-johnson-street-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms and water',
    body: 'There are accessible restrooms about a minute west, and water fountains by the Broadwalk.',
    cost: 'Free.',
    sources: [MAP],
  },

  // --- The Broadwalk ---
  {
    ...broadwalk,
    id: 'hollywood-broadwalk-lead-family',
    lead: true,
    category: 'familyMission',
    groups: ['Family'],
    body: 'Count how many different ways people are getting along here: feet, wheels, paws.',
    sources: [],
  },
  {
    ...broadwalk,
    id: 'hollywood-broadwalk-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Sit on the low wall, and watch one person until they’ve gone. Make up who they are.',
    sources: [],
  },
  {
    ...broadwalk,
    id: 'hollywood-broadwalk-good-to-know',
    category: 'goodToKnow',
    title: 'Wheels and feet',
    body: 'Bikes and walkers have their own lanes, so check which one you’re standing in before you stop for a photo. The accessible restrooms are about 3 minutes southwest.',
    access: 'Paved and flat.',
    sources: [MAP],
  },

  // --- North Along the Sand ---
  {
    ...northBroadwalk,
    id: 'hollywood-north-broadwalk-lead-family',
    lead: true,
    category: 'momentTogether',
    groups: ['Family'],
    body: 'Everybody lie on their backs, and find one animal in the clouds.',
    sources: [],
  },
  {
    ...northBroadwalk,
    id: 'hollywood-north-broadwalk-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Swim, then lie in the sun until you’re dry. No towel.',
    sources: [],
  },
  {
    ...northBroadwalk,
    id: 'hollywood-north-broadwalk-look-closer',
    category: 'lookCloser',
    title: 'Little feet at the edge',
    body: 'Watch the small birds running in and out with the waves. They’re after tiny things buried in the wet sand, and they never get their feet wet for long.',
    sources: ['https://en.wikipedia.org/wiki/Sanderling'],
  },
  {
    ...northBroadwalk,
    id: 'hollywood-north-broadwalk-good-to-know',
    category: 'goodToKnow',
    title: 'Swim near a tower',
    body: 'Look at the colored flags on the lifeguard stands before you go in. If you’re pulled out, swim along the beach, not against the current.',
    sources: ['https://en.wikipedia.org/wiki/Rip_current'],
  },

  // --- The Observation Tower ---
  {
    ...kolbTower,
    id: 'hollywood-kolb-tower-lead',
    lead: true,
    category: 'familyMission',
    body: 'At each level, stop and say what’s got bigger and what’s got smaller.',
    sources: [],
  },
  {
    ...kolbTower,
    id: 'hollywood-kolb-tower-look-closer',
    category: 'lookCloser',
    title: 'Trees that walk',
    body: 'From up here, the forest looks solid. It’s really standing on stilts. The mangroves hold themselves up out of the mud on arched roots, so they can breathe.',
    sources: [MANGROVE],
  },
  {
    ...kolbTower,
    id: 'hollywood-kolb-tower-good-to-know',
    category: 'goodToKnow',
    title: 'Open air, and restrooms',
    body: 'Take water up with you, and hold on to hats. The restrooms are by the nature center, less than a minute away. The county charges a small fee at weekends.',
    sources: [MAP, KOLB],
  },

  // --- The Mangrove Boardwalk ---
  {
    ...kolbBoardwalk,
    id: 'hollywood-kolb-boardwalk-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Stand still until the crabs come back out. They will.',
    sources: [MANGROVE],
  },
  {
    ...kolbBoardwalk,
    id: 'hollywood-kolb-boardwalk-lead-family',
    lead: true,
    category: 'familyMission',
    groups: ['Family'],
    body: 'Everybody whisper what they’d be if they lived in here.',
    sources: [],
  },
  {
    ...kolbBoardwalk,
    id: 'hollywood-kolb-boardwalk-look-closer',
    category: 'lookCloser',
    title: 'Trees that cry salt',
    body: 'Mangroves live in water that would kill most trees. Some kinds push the salt out through their leaves. Look for tiny white crystals, and if you find some, taste one.',
    sources: [MANGROVE],
  },
  {
    ...kolbBoardwalk,
    id: 'hollywood-kolb-boardwalk-good-to-know',
    category: 'goodToKnow',
    title: 'Bugs and restrooms',
    body: 'Bring bug spray, above all in summer and near sunset. There are restrooms less than a minute northwest.',
    sources: [MAP],
  },
]
