// What to do at each stop of the Duluth journey (aiJourneys/duluthCurious.js),
// for While You're Here (whileHere.js says how these are written, and how
// they're picked). Looked up in December 2026, at the `sources` on each one.
// Nobody from Unfold has checked them on the spot.

// The same on all of them.
const HERE = { journeyId: 'duluthCurious', checked: '2026-12-20', status: 'published' }

const duluthDepot = { ...HERE, stopId: 'duluthDepot', stage: 'departure' }
const claytonJacksonMcGhie = { ...HERE, stopId: 'claytonJacksonMcGhie', stage: 'discovery' }
const dylanFirstHome = { ...HERE, stopId: 'dylanFirstHome', stage: 'build' }
const duluthArmory = { ...HERE, stopId: 'duluthArmory', stage: 'peak' }
const duluthRoseGarden = { ...HERE, stopId: 'duluthRoseGarden', stage: 'afterglow' }

// Where things were looked up.
const MAP = 'https://www.openstreetmap.org'
const TRAINS = 'https://en.wikipedia.org/wiki/Lake_Superior_Railroad_Museum'
const TRAINS_VISIT = 'https://lsrm.org/visitors/'
const MEMORIAL = 'https://claytonjacksonmcghie.org/?p=5838'
const ROSES = 'https://duluthmn.gov/parks/parks-listing/rose-garden/'
const ARMORY = 'https://en.wikipedia.org/wiki/Duluth_Armory'

export default [
  // --- The Depot ---
  {
    ...duluthDepot,
    id: 'dulcur-duluth-depot-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Stand where the waiting room was, and listen for how far a voice carries. Now fill it with 50 trains a day.',
    sources: [],
  },
  {
    ...duluthDepot,
    id: 'dulcur-duluth-depot-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'Minnesota’s first engine',
    body: 'Downstairs is the William Crooks, the first locomotive ever to run in Minnesota, in 1861. A few steps away is a Yellowstone, one of the biggest steam engines ever made.',
    sources: [TRAINS],
  },
  {
    ...duluthDepot,
    id: 'dulcur-duluth-depot-look-closer',
    category: 'lookCloser',
    title: 'A plow like a propeller',
    body: 'Look for the old snowplow with a giant wheel of blades on the front. It’s from 1887, and it’s the oldest one of its kind left in the world.',
    sources: [TRAINS],
  },
  {
    ...duluthDepot,
    id: 'dulcur-duluth-depot-good-to-know',
    category: 'goodToKnow',
    title: 'Tickets and hours',
    body: 'The railroad museum opens every day at 10 AM, except on a few holidays, and closes earlier at the end of the week.',
    cost: 'Adults $14, children 3 to 13 $7.',
    sources: [TRAINS_VISIT],
  },

  // --- Clayton Jackson McGhie Memorial ---
  {
    ...claytonJacksonMcGhie,
    id: 'dulcur-clayton-jackson-mc-ghie-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Say the three names out loud, slowly: Elias Clayton. Elmer Jackson. Isaac McGhie.',
    sources: [MEMORIAL],
  },
  {
    ...claytonJacksonMcGhie,
    id: 'dulcur-clayton-jackson-mc-ghie-look-closer',
    category: 'lookCloser',
    title: 'Words from all over the world',
    body: 'Anthony Porter, who chose the quotes on the walls, looked for people from many times and places. Read until you find the one you’ll take home.',
    sources: [MEMORIAL],
  },
  {
    ...claytonJacksonMcGhie,
    id: 'dulcur-clayton-jackson-mc-ghie-cultural-moment',
    category: 'culturalMoment',
    title: 'Three faces, in bronze',
    body: 'Carla Stetson made the three men in bronze, across the street from where they died. Stand in front of each of them for as long as it takes to look him in the face.',
    sources: [MEMORIAL, 'https://en.wikipedia.org/wiki/1920_Duluth_lynchings'],
  },
  {
    ...claytonJacksonMcGhie,
    id: 'dulcur-clayton-jackson-mc-ghie-good-to-know',
    category: 'goodToKnow',
    title: 'A place to be quiet',
    body: 'Come as you would to a grave. Please don’t climb on it or pose for jokes. The nearest public restrooms are about 4 minutes downhill, toward the lake.',
    cost: 'Free, day and night.',
    sources: [MAP],
  },

  // --- Bob Dylan’s First Home ---
  {
    ...dylanFirstHome,
    id: 'dulcur-dylan-first-home-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Think of the first street you remember. Then go and look at his.',
    sources: [],
  },
  {
    ...dylanFirstHome,
    id: 'dulcur-dylan-first-home-look-closer',
    category: 'lookCloser',
    title: 'How steep it is',
    body: 'Look down the hill, and imagine it in January, with a sled.',
    sources: [],
  },
  {
    ...dylanFirstHome,
    id: 'dulcur-dylan-first-home-good-to-know',
    category: 'goodToKnow',
    title: 'A private home',
    body: 'People live here, so look from the sidewalk, keep your voices down, and don’t go up to the door. There aren’t any public restrooms nearby.',
    sources: [MAP],
  },

  // --- The Duluth Armory ---
  {
    ...duluthArmory,
    id: 'dulcur-duluth-armory-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Find the big doors, and imagine standing outside them at 17, in January, with a ticket in your glove.',
    sources: [ARMORY],
  },
  {
    ...duluthArmory,
    id: 'dulcur-duluth-armory-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'Nearly lost',
    body: 'The city was ready to tear the Armory down. Volunteers got a stay, then another, and even after heavy snow brought some of the bricks down in 2013, they kept going.',
    sources: [ARMORY],
  },
  {
    ...duluthArmory,
    id: 'dulcur-duluth-armory-good-to-know',
    category: 'goodToKnow',
    title: 'It’s still a building site',
    body: 'You can’t usually go inside while it’s being restored. There are accessible public restrooms about a minute southeast, by the Rose Garden.',
    sources: [ARMORY, MAP],
  },

  // --- The Rose Garden ---
  {
    ...duluthRoseGarden,
    id: 'dulcur-duluth-rose-garden-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Close your eyes and find one rose by its smell alone.',
    sources: [ROSES],
  },
  {
    ...duluthRoseGarden,
    id: 'dulcur-duluth-rose-garden-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'The highway’s underneath you',
    body: 'Stand in the middle of the garden and listen for it. If you can’t hear Interstate 35, that’s because it’s under the roses.',
    sources: [],
  },
  {
    ...duluthRoseGarden,
    id: 'dulcur-duluth-rose-garden-explore-more',
    category: 'exploreMore',
    title: 'Down to the water',
    body: 'It’s only a couple of minutes from here to the Lakewalk. Follow it toward the tall bridge, and you’ll come back to where you started.',
    sources: [MAP],
  },
  {
    ...duluthRoseGarden,
    id: 'dulcur-duluth-rose-garden-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'There are accessible ones about a minute northeast, open in the warm months.',
    cost: 'Free.',
    sources: [ROSES, MAP],
  },
]
