// What to do at each stop of the North Shore journey
// (aiJourneys/northShore.js), for While You're Here (whileHere.js says how
// these are written, and how they're picked). Looked up in December 2026, at
// the `sources` on each one. Nobody from Unfold has checked them on the spot.

import gooseberryFallsSpot from '../assets/journey/north-shore/photo-spot-gooseberry-falls.jpg'

// The same on all of them.
const HERE = { journeyId: 'northShore', checked: '2026-12-20', status: 'published' }

const twoHarborsLighthouse = { ...HERE, stopId: 'twoHarborsLighthouse', stage: 'departure' }
const ednaG = { ...HERE, stopId: 'ednaG', stage: 'discovery' }
const gooseberryFalls = { ...HERE, stopId: 'gooseberryFalls', stage: 'build' }
const ionasBeach = { ...HERE, stopId: 'ionasBeach', stage: 'detour' }
const splitRock = { ...HERE, stopId: 'splitRock', stage: 'peak' }
const palisadeHead = { ...HERE, stopId: 'palisadeHead', stage: 'afterglow' }

// Where things were looked up.
const MAP = 'https://www.openstreetmap.org'
const TWO_HARBORS = 'https://en.wikipedia.org/wiki/Two_Harbors,_Minnesota'
const LIGHT = 'https://en.wikipedia.org/wiki/Two_Harbors_Light'
const COUNTY = 'https://www.lakecountyhistoricalsociety.org/'
const EDNA = 'https://en.wikipedia.org/wiki/Edna_G'
const GOOSEBERRY = 'https://en.wikipedia.org/wiki/Gooseberry_Falls_State_Park'
const SPLIT_ROCK = 'https://www.mnhs.org/splitrock'
const SPLIT_ROCK_MORE = 'https://en.wikipedia.org/wiki/Split_Rock_Lighthouse'
const PALISADE = 'https://en.wikipedia.org/wiki/Palisade_Head'

export default [
  // --- Two Harbors Lighthouse ---
  {
    ...twoHarborsLighthouse,
    id: 'north-two-harbors-lighthouse-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Breathe in. That’s the lake, and it’s the last time today you’ll notice the smell.',
    sources: [],
  },
  {
    ...twoHarborsLighthouse,
    id: 'north-two-harbors-lighthouse-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'The front of a ship, on land',
    body: 'Next to the lighthouse is the pilothouse of an old ore boat, the Frontenac. Inside, there’s a small exhibit about shipwrecks.',
    sources: [LIGHT],
  },
  {
    ...twoHarborsLighthouse,
    id: 'north-two-harbors-lighthouse-explore-more',
    category: 'exploreMore',
    title: 'Sleep in the keeper’s house',
    body: 'The keeper’s quarters are a bed and breakfast now, run by the county’s historical society. Guests are keeping the place going, the same as the keepers did.',
    sources: [LIGHT, COUNTY],
  },
  {
    ...twoHarborsLighthouse,
    id: 'north-two-harbors-lighthouse-good-to-know',
    category: 'goodToKnow',
    title: 'Seasons and restrooms',
    body: 'The museums here close for the winter and open again in spring. There are accessible public restrooms about 2 minutes northwest.',
    sources: [COUNTY, MAP],
  },

  // --- The Edna G ---
  {
    ...ednaG,
    id: 'north-edna-g-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Stand by her bow, then look at the ore docks. She pushed boats against those, in ice.',
    sources: [EDNA],
  },
  {
    ...ednaG,
    id: 'north-edna-g-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'Who was Edna?',
    body: 'She was the daughter of the railroad’s president, J. L. Greatsinger. The G is for Greatsinger.',
    sources: [EDNA],
  },
  {
    ...ednaG,
    id: 'north-edna-g-explore-more',
    category: 'exploreMore',
    title: 'Two giant engines',
    body: 'A few minutes’ walk away, outside the old railroad depot, are two steam engines. One’s small and early. The other’s a Yellowstone, one of the biggest ever built. Stand next to its wheels.',
    sources: [TWO_HARBORS, MAP],
  },
  {
    ...ednaG,
    id: 'north-edna-g-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'The nearest public ones are about 8 minutes’ walk east, so go before you leave the lighthouse.',
    sources: [MAP],
  },

  // --- Gooseberry Falls ---
  {
    ...gooseberryFalls,
    id: 'north-gooseberry-falls-lead',
    lead: true,
    category: 'familyMission',
    body: 'Walk all the way down to the lake. Everybody has to bring back one thing they saw, not one thing they picked up.',
    sources: [GOOSEBERRY],
  },
  {
    ...gooseberryFalls,
    id: 'north-gooseberry-falls-photo-spot',
    category: 'photoSpot',
    title: 'Two falls at once',
    body: 'The river splits on the black rock and comes down on both sides of it, into one brown pool.',
    photo: {
      src: gooseberryFallsSpot,
      alt: 'The Gooseberry River falling in two white streams over dark rock into a pool at the lower falls',
      author: 'Christian Collins',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      source: 'https://commons.wikimedia.org/wiki/File:Lower_Gooseberry_falls.jpg',
    },
    guide: {
      stand: 'At the viewpoint below the falls, on the dry rock back from the pool.',
      face: 'Upstream, toward the falls.',
      frame: 'Get both streams in, with a little of the pool at the bottom.',
      camera: 'Zoom in a bit to lose the crowds. On an iPhone, take it as a Live Photo and choose Long Exposure, and the water will go soft.',
      light: 'A cloudy day, or early in the morning. This one was taken at about 9:30 AM in August.',
      access: 'The rocks are slippery, even when they look dry. Nobody needs to go closer than this.',
    },
    place: {
      name: 'Below the falls',
      point: { lat: 47.142605, lng: -91.467779 },
      from: 'OpenStreetMap, checked against photos taken there',
      checked: '2026-12-20',
      approach: 'From the visitor center, follow the paved path to the falls, then take the steps down toward the lower ones. Stop at the viewpoint by the pool.',
    },
    sources: [
      'https://commons.wikimedia.org/wiki/File:Lower_Gooseberry_falls.jpg',
      'https://www.openstreetmap.org',
    ],
  },
  {
    ...gooseberryFalls,
    id: 'north-gooseberry-falls-look-closer',
    category: 'lookCloser',
    title: 'Four colors of stone',
    body: 'Look closely at the walls and buildings here. The builders used red, blue, brown and black rock, and fitted it together by hand.',
    sources: [GOOSEBERRY],
  },
  {
    ...gooseberryFalls,
    id: 'north-gooseberry-falls-cultural-moment',
    category: 'culturalMoment',
    title: 'The men who built this',
    body: 'Near the visitor center, look for the statue of a young man from the Civilian Conservation Corps. Boys his age made almost everything you’re walking on.',
    sources: [MAP, GOOSEBERRY],
  },
  {
    ...gooseberryFalls,
    id: 'north-gooseberry-falls-good-to-know',
    category: 'goodToKnow',
    title: 'Slippery rocks, and restrooms',
    body: 'The rocks by the falls are slippery, even when they look dry. The accessible restrooms are right at the visitor center.',
    sources: [MAP],
  },

  // --- Iona’s Beach (the detour) ---
  {
    ...ionasBeach,
    id: 'north-ionas-beach-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Nobody talks until three waves have come and gone.',
    sources: [],
  },
  {
    ...ionasBeach,
    id: 'north-ionas-beach-look-closer',
    category: 'lookCloser',
    title: 'Leave a pink stone where it is',
    body: 'Pick up one flat stone, and feel how smooth it is. Then put it back. You’re not allowed to take any away, and the beach only sings if it keeps its stones.',
    sources: [
      'https://atlasobscura.com/places/ionas-beach',
      'https://www.fox9.com/news/exploring-minnesotas-singing-beach',
    ],
  },
  {
    ...ionasBeach,
    id: 'north-ionas-beach-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'They’re by the parking lot, about 3 minutes back along the path.',
    cost: 'Free.',
    sources: [MAP],
  },

  // --- Split Rock Lighthouse ---
  {
    ...splitRock,
    id: 'north-split-rock-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Find the spot from down on the shore where you can’t see any road, sign or car. That’s 1910.',
    sources: [SPLIT_ROCK],
  },
  {
    ...splitRock,
    id: 'north-split-rock-cultural-moment',
    category: 'culturalMoment',
    title: 'One night a year',
    body: 'The light was switched off in 1969. But every November 10, it shines again, for the 29 men lost on the Edmund Fitzgerald on that night in 1975.',
    sources: [SPLIT_ROCK, SPLIT_ROCK_MORE],
  },
  {
    ...splitRock,
    id: 'north-split-rock-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'The Madeira’s anchor',
    body: 'On the way to the lighthouse, find a big old anchor. It’s from the Madeira, the barge that sank near here in the storm that got the lighthouse built.',
    sources: [MAP],
  },
  {
    ...splitRock,
    id: 'north-split-rock-good-to-know',
    category: 'goodToKnow',
    title: 'Hours and restrooms',
    body: 'The lighthouse keeps different hours each season, so check before you drive. The restrooms are in the visitor center. Going down to the shore means a lot of steps back up.',
    sources: [SPLIT_ROCK],
  },

  // --- Palisade Head ---
  {
    ...palisadeHead,
    id: 'north-palisade-head-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Sit down well back from the edge, and stay until somebody says they’re hungry.',
    sources: [PALISADE],
  },
  {
    ...palisadeHead,
    id: 'north-palisade-head-look-closer',
    category: 'lookCloser',
    title: 'Falcons below you',
    body: 'Peregrine falcons nest on this cliff. Watch the air below you, not above. They’re the fastest animals in the world, and you may be looking down on one.',
    sources: [PALISADE, 'https://en.wikipedia.org/wiki/Peregrine_falcon'],
  },
  {
    ...palisadeHead,
    id: 'north-palisade-head-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'Find today’s stops',
    body: 'On a clear day, you can look back down the shore and see Split Rock Lighthouse. Try to find it before anyone else does.',
    sources: [PALISADE],
  },
  {
    ...palisadeHead,
    id: 'north-palisade-head-good-to-know',
    category: 'goodToKnow',
    title: 'No railings',
    body: 'There’s only bare rock and a sheer drop, so hold on to children, and keep dogs on a short leash. The road up is narrow and steep, with a small parking area. There are no restrooms up here.',
    sources: [PALISADE, MAP],
  },
]
