// What to do at each stop of the Minneapolis journey
// (aiJourneys/minneapolis.js), for While You're Here (whileHere.js says how
// these are written, and how they're picked). Looked up in December 2026, at
// the `sources` on each one. Nobody from Unfold has checked them on the spot.

// The same on all of them.
const HERE = { journeyId: 'minneapolis', checked: '2026-12-20', status: 'published' }

const usBankStadium = { ...HERE, stopId: 'usBankStadium', stage: 'departure' }
const goldMedalPark = { ...HERE, stopId: 'goldMedalPark', stage: 'discovery' }
const millCityMuseum = { ...HERE, stopId: 'millCityMuseum', stage: 'build' }
const guthrieEndlessBridge = { ...HERE, stopId: 'guthrieEndlessBridge', stage: 'detour' }
const stoneArchBridge = { ...HERE, stopId: 'stoneArchBridge', stage: 'peak' }
const stAnthonyMain = { ...HERE, stopId: 'stAnthonyMain', stage: 'afterglow' }

// Where things were looked up.
const MAP = 'https://www.openstreetmap.org'
const STADIUM = 'https://en.wikipedia.org/wiki/U.S._Bank_Stadium'
const PARK = 'https://en.wikipedia.org/wiki/Gold_Medal_Park'
const MILL = 'https://www.mnhs.org/millcity'
const MILL_MUSEUM = 'https://en.wikipedia.org/wiki/Mill_City_Museum'
const MARKET = 'https://millcityfarmersmarket.org/'
const GUTHRIE = 'https://en.wikipedia.org/wiki/Guthrie_Theater'
const BRIDGE = 'https://en.wikipedia.org/wiki/Stone_Arch_Bridge_(Minneapolis)'
const FALLS = 'https://en.wikipedia.org/wiki/Saint_Anthony_Falls'
const GODFREY = 'https://en.wikipedia.org/wiki/Ard_Godfrey_House'
const ISLAND = 'https://en.wikipedia.org/wiki/Nicollet_Island'

export default [
  // --- U.S. Bank Stadium ---
  {
    ...usBankStadium,
    id: 'minneapolis-us-bank-stadium-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Walk around to the point of the building and look up. Does it look like ice, or a ship?',
    sources: [STADIUM],
  },
  {
    ...usBankStadium,
    id: 'minneapolis-us-bank-stadium-family-mission',
    category: 'familyMission',
    title: 'Find the Viking ship',
    body: 'Outside the stadium is a longship as long as half a football field, with a video screen for a sail and a dragon’s head looking at the skyline. Find it, then decide who’d row and who’d steer.',
    sources: [
      MAP,
      'https://www.vikings.com/news/vikings-msfa-announce-legacy-ship-fan-feature-outside-u-s-bank-stadium-16326001',
    ],
  },
  {
    ...usBankStadium,
    id: 'minneapolis-us-bank-stadium-good-to-know',
    category: 'goodToKnow',
    title: 'Before you set off',
    body: 'The next restrooms on the route that are easy to find are at Mill City Museum, so fill your bottle and go before you leave home.',
    sources: [],
  },

  // --- Gold Medal Park ---
  {
    ...goldMedalPark,
    id: 'minneapolis-gold-medal-park-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Lie down on the side of the mound for a minute, and look at nothing but sky.',
    sources: [],
  },
  {
    ...goldMedalPark,
    id: 'minneapolis-gold-medal-park-lead-family',
    lead: true,
    category: 'familyMission',
    groups: ['Family'],
    body: 'Race up the spiral path, then roll down the grass.',
    sources: [PARK],
  },
  {
    ...goldMedalPark,
    id: 'minneapolis-gold-medal-park-cultural-moment',
    category: 'culturalMoment',
    title: 'Thirteen columns',
    body: 'Across the road, by the river, is the Remembrance Garden, for the 13 people who died when the I-35W bridge fell on August 1, 2007. Walk through it slowly, and read the names.',
    sources: [PARK, 'https://en.wikipedia.org/wiki/I-35W_Mississippi_River_bridge', MAP],
  },
  {
    ...goldMedalPark,
    id: 'minneapolis-gold-medal-park-look-closer',
    category: 'lookCloser',
    title: 'Benches that glow',
    body: 'The benches were made to glow after dark. If you’re here at dusk, sit down and wait for them.',
    sources: [PARK],
  },

  // --- Mill City Museum ---
  {
    ...millCityMuseum,
    id: 'minneapolis-mill-city-museum-lead',
    lead: true,
    category: 'lookCloser',
    body: 'In the ruin courtyard, stand still and let your eyes go up, floor by floor, until you run out of wall.',
    sources: [MILL_MUSEUM],
  },
  {
    ...millCityMuseum,
    id: 'minneapolis-mill-city-museum-lead-family',
    lead: true,
    category: 'familyMission',
    groups: ['Family'],
    body: 'Go to the water lab first, and see who can make the river turn the wheel.',
    sources: [MILL],
  },
  {
    ...millCityMuseum,
    id: 'minneapolis-mill-city-museum-take-a-break',
    category: 'takeABreak',
    title: 'Something from the oven',
    body: 'The museum has a working baking lab. Follow your nose, and ask what they’re making today.',
    sources: [MILL, MILL_MUSEUM],
  },
  {
    ...millCityMuseum,
    id: 'minneapolis-mill-city-museum-taste-local',
    category: 'tasteLocal',
    title: 'The market next door',
    body: 'The Mill City Farmers Market sets up here on Saturdays. From May to October it’s outside. In winter, it moves indoors on the first and third Saturdays of the month.',
    time: 'Opens at 8 AM from May to September, and 9 AM the rest of the year. Ends at 1 PM.',
    sources: [MARKET],
  },
  {
    ...millCityMuseum,
    id: 'minneapolis-mill-city-museum-good-to-know',
    category: 'goodToKnow',
    title: 'Tickets',
    body: '15 dollars for adults, 12 for seniors, students and veterans, 8 for ages 5 to 17, and free for little ones. There are restrooms inside.',
    sources: [MILL],
  },

  // --- The Guthrie’s Endless Bridge (the detour) ---
  {
    ...guthrieEndlessBridge,
    id: 'minneapolis-guthrie-endless-bridge-lead',
    lead: true,
    category: 'quietMoment',
    body: 'At the end of the bridge, sit on the steps and watch the river through the window for a while.',
    sources: [GUTHRIE],
  },
  {
    ...guthrieEndlessBridge,
    id: 'minneapolis-guthrie-endless-bridge-look-closer',
    category: 'lookCloser',
    title: 'Faces on the walls',
    body: 'Photos from old plays cover the outside of the theater in huge, faint pictures. They’re easiest to see at night.',
    sources: [GUTHRIE],
  },
  {
    ...guthrieEndlessBridge,
    id: 'minneapolis-guthrie-endless-bridge-photo-memory',
    category: 'photoMemory',
    title: 'Everything in yellow',
    body: 'Go up to the Amber Box on Level 9, a room of yellow glass that sticks out from the front of the building. Take a picture of each other with a golden city behind you.',
    sources: [
      'https://www.guthrietheater.org/plan-your-visit/first-timers-guide/',
      'https://sah-archipedia.org/buildings/MN-01-053-0017',
    ],
  },
  {
    ...guthrieEndlessBridge,
    id: 'minneapolis-guthrie-endless-bridge-good-to-know',
    category: 'goodToKnow',
    title: 'No ticket needed',
    body: 'Anyone can walk out on the Endless Bridge when the theater’s open. The lobbies are closed on Mondays, unless there’s a show. There are restrooms inside.',
    cost: 'Free.',
    sources: [GUTHRIE, 'https://www.guthrietheater.org/plan-your-visit/first-timers-guide/'],
  },

  // --- Stone Arch Bridge ---
  {
    ...stoneArchBridge,
    id: 'minneapolis-stone-arch-bridge-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Stop in the middle, shut your eyes, and find the falls by their sound.',
    sources: [FALLS],
  },
  {
    ...stoneArchBridge,
    id: 'minneapolis-stone-arch-bridge-lead-couple',
    lead: true,
    category: 'momentTogether',
    groups: ['Couple'],
    body: 'Walk across hand in hand, stop in the middle, and look upriver before you look at the city.',
    sources: [],
  },
  {
    ...stoneArchBridge,
    id: 'minneapolis-stone-arch-bridge-look-closer',
    category: 'lookCloser',
    title: 'Two arches are missing',
    body: 'Look for the place where the stone gives way to steel. Two of the arches were taken out so that boats could get through to the lock.',
    sources: [BRIDGE],
  },
  {
    ...stoneArchBridge,
    id: 'minneapolis-stone-arch-bridge-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'The bridge that sagged',
    body: 'In the flood of 1965, the river undercut three of the piers, and the bridge dropped 14 inches. It was mended, and trains went on using it until 1978.',
    sources: [BRIDGE],
  },
  {
    ...stoneArchBridge,
    id: 'minneapolis-stone-arch-bridge-good-to-know',
    category: 'goodToKnow',
    title: 'Keep to your side',
    body: 'You share the bridge with bicycles, so step out of their lane when you stop for photos. There are restrooms at the east end, about 5 minutes away.',
    access: 'Flat and paved.',
    sources: [BRIDGE, MAP],
  },

  // --- St. Anthony Main ---
  {
    ...stAnthonyMain,
    id: 'minneapolis-st-anthony-main-lead',
    lead: true,
    category: 'takeABreak',
    body: 'Sit down facing the river. You’ve walked all the way around the thing this city was built on.',
    sources: [],
  },
  {
    ...stAnthonyMain,
    id: 'minneapolis-st-anthony-main-lead-couple',
    lead: true,
    category: 'momentTogether',
    groups: ['Couple'],
    body: 'Find two seats on the cobbles, and stay until the lights come on across the river.',
    sources: [],
  },
  {
    ...stAnthonyMain,
    id: 'minneapolis-st-anthony-main-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'The little yellow house',
    body: 'A couple of minutes away, in a small park, stands the Ard Godfrey House, built in 1849. It’s the oldest wooden house still standing in Minneapolis.',
    sources: [GODFREY, MAP],
  },
  {
    ...stAnthonyMain,
    id: 'minneapolis-st-anthony-main-explore-more',
    category: 'exploreMore',
    title: 'An island in the city',
    body: 'Cross over to Nicollet Island and walk among its old houses, with a river on both sides of you. Look for the big Grain Belt Beer sign, up since the 1940s.',
    sources: [ISLAND],
  },
  {
    ...stAnthonyMain,
    id: 'minneapolis-st-anthony-main-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'The nearest public ones are about 6 minutes’ walk away, to the northeast. Places to eat have their own.',
    sources: [MAP],
  },
]
