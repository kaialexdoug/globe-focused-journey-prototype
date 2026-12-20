// What to do at each stop of the Key Biscayne journey
// (aiJourneys/keyBiscayne.js), for While You're Here (whileHere.js says how
// these are written, and how they're picked). Looked up in December 2026, at
// the `sources` on each one. Nobody from Unfold has checked them on the spot.

// The same on all of them.
const HERE = { journeyId: 'keyBiscayne', checked: '2026-12-20', status: 'published' }

const hobieSkyline = { ...HERE, stopId: 'hobieSkyline', stage: 'departure' }
const biscayneNatureCenter = { ...HERE, stopId: 'biscayneNatureCenter', stage: 'discovery' }
const crandonBeach = { ...HERE, stopId: 'crandonBeach', stage: 'build' }
const crandonGardens = { ...HERE, stopId: 'crandonGardens', stage: 'peak' }
const noNameHarbor = { ...HERE, stopId: 'noNameHarbor', stage: 'afterglow' }

// Where things were looked up.
const MAP = 'https://www.openstreetmap.org'
const ISLAND = 'https://en.wikipedia.org/wiki/Key_Biscayne'
const CAUSEWAY = 'https://en.wikipedia.org/wiki/Rickenbacker_Causeway'
const NATURE = 'https://www.biscaynenaturecenter.org/'
const CRANDON = 'https://en.wikipedia.org/wiki/Crandon_Park'
const BAGGS = 'https://en.wikipedia.org/wiki/Bill_Baggs_Cape_Florida_State_Park'

export default [
  // --- The Causeway View ---
  {
    ...hobieSkyline,
    id: 'keybis-hobie-skyline-lead',
    lead: true,
    category: 'familyMission',
    body: 'Everybody point to where they think you’re going, then look at the map and see who was closest.',
    sources: [],
  },
  {
    ...hobieSkyline,
    id: 'keybis-hobie-skyline-good-to-know',
    category: 'goodToKnow',
    title: 'Toll and restrooms',
    body: 'The causeway’s a toll road, and you pay without stopping. There are restrooms about 3 minutes northwest.',
    sources: [CAUSEWAY, MAP],
  },

  // --- The Fossil Reef ---
  {
    ...biscayneNatureCenter,
    id: 'keybis-biscayne-nature-center-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Touch the old roots, if the tide’s let you, and then touch a living tree. One became the other.',
    sources: [NATURE],
  },
  {
    ...biscayneNatureCenter,
    id: 'keybis-biscayne-nature-center-explore-more',
    category: 'exploreMore',
    title: 'Four trails',
    body: 'There are four trails around the center, with guides you can read on your phone. Ask at the desk which one’s good for the tide and the time you’ve got.',
    sources: [NATURE],
  },
  {
    ...biscayneNatureCenter,
    id: 'keybis-biscayne-nature-center-family-mission',
    category: 'familyMission',
    title: 'Look in the tanks first',
    body: 'Inside, find out what lives in the seagrass. Then, when you look at the bay, you’ll know who’s hiding in it.',
    sources: [NATURE],
  },
  {
    ...biscayneNatureCenter,
    id: 'keybis-biscayne-nature-center-good-to-know',
    category: 'goodToKnow',
    title: 'Hours',
    body: 'The center’s open every day, and has restrooms. Parking at Crandon Park costs extra.',
    time: '9 AM to 4 PM.',
    sources: [NATURE, CRANDON],
  },

  // --- Crandon Beach ---
  {
    ...crandonBeach,
    id: 'keybis-crandon-beach-lead-family',
    lead: true,
    category: 'familyMission',
    groups: ['Family'],
    body: 'Build something on the sand that a ship could see.',
    sources: [],
  },
  {
    ...crandonBeach,
    id: 'keybis-crandon-beach-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Float on your back, with your ears under the water.',
    sources: [],
  },
  {
    ...crandonBeach,
    id: 'keybis-crandon-beach-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'There are some about 2 minutes west, and accessible ones farther along to the southwest.',
    sources: [MAP],
  },

  // --- The Gardens at Crandon Park ---
  {
    ...crandonGardens,
    id: 'keybis-crandon-gardens-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Find somewhere an elephant could have stood.',
    sources: [CRANDON],
  },
  {
    ...crandonGardens,
    id: 'keybis-crandon-gardens-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'It started with a stranded circus',
    body: 'Some of the zoo’s first animals, with lions, an elephant and a rhinoceros among them, came from a circus that had got stuck in Miami. The city found room for them here.',
    sources: [CRANDON],
  },
  {
    ...crandonGardens,
    id: 'keybis-crandon-gardens-good-to-know',
    category: 'goodToKnow',
    title: 'Peacocks and restrooms',
    body: 'The peacocks can peck and kick if they’re cornered, so let them come to you, and don’t feed them. There are accessible restrooms about 2 minutes southwest.',
    sources: [MAP],
  },

  // --- No Name Harbor ---
  {
    ...noNameHarbor,
    id: 'keybis-no-name-harbor-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Say nothing until the sun’s touched the land. Then everybody say what they liked best.',
    sources: [],
  },
  {
    ...noNameHarbor,
    id: 'keybis-no-name-harbor-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'The way out',
    body: 'In the early 1820s, about 300 people who’d escaped from slavery, many of them Black Seminoles, left from this end of the island. They crossed to the Bahamas in canoes and small boats, to be free.',
    sources: [BAGGS, ISLAND],
  },
  {
    ...noNameHarbor,
    id: 'keybis-no-name-harbor-explore-more',
    category: 'exploreMore',
    title: 'Houses in the sea',
    body: 'From the seawall farther south, look out across the bay for a few wooden houses standing in the water on legs, a mile from land. That’s what’s left of Stiltsville.',
    sources: ['https://en.wikipedia.org/wiki/Stiltsville', MAP],
  },
  {
    ...noNameHarbor,
    id: 'keybis-no-name-harbor-good-to-know',
    category: 'goodToKnow',
    title: 'Closing time and restrooms',
    body: 'The park shuts at sunset, so be ready to leave as soon as the sun’s down. The accessible restrooms are about 2 minutes southwest.',
    cost: '$8 per car.',
    sources: ['https://floridastateparks.org/hours-and-fees/Cape-Florida', MAP],
  },
]
