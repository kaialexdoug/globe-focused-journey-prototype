// What to do at each stop of the Northern Lights journey in Chaska
// (aiJourneys/forestFilledWithLight.js), for While You're Here (whileHere.js
// says how these are written, and how they're picked). Most of them are from
// Dad's file for the journey. The rest were looked up in December 2026, at the
// `sources` on each one. Nobody from Unfold has checked them on the spot.
//
// Dad's file has three photo moments, but no exact places to stand. A Photo Op
// Spot needs a photo of its own shot, and there isn't one of this year's show
// we can use yet, so they're Photo Memories for now.

// The same on all of them.
const HERE = { journeyId: 'us-mn-chaska-northern-lights-2026-family', checked: '2026-12-22', status: 'published' }

const snyder = { ...HERE, stopId: 'departure-snyder', stage: 'departure' }
const vibrantVitae = { ...HERE, stopId: 'discovery-vibrant-vitae', stage: 'discovery' }
const geometricGardens = { ...HERE, stopId: 'build-geometric-gardens', stage: 'build' }
const shadowPlay = { ...HERE, stopId: 'peak-shadow-play', stage: 'peak' }
const rootstock = { ...HERE, stopId: 'afterglow-rootstock', stage: 'afterglow' }

// Where things were looked up.
const GUIDE = 'https://arb.umn.edu/northernlights/guide'
const FAQ = 'https://arb.umn.edu/northernlights/faqs'
const SHOW = 'https://arb.umn.edu/northernlights'
const BLOG = 'https://arb.umn.edu/blog/2026/11/16/flipping-switch-northern-lights'
const ROOTSTOCK = 'https://arb.umn.edu/rootstock'
const VISIT = 'https://dianapierce.substack.com/p/i-almost-missed-the-aurora-at-the'
const HALFWAY = 'https://twincitiesfamily.com/northern-lights-at-the-arboretum/'

export default [
  // --- Snyder Building ---
  {
    ...snyder,
    id: 'forest-light-snyder-lead',
    lead: true,
    category: 'familyMission',
    body: 'Ask everyone to choose a favorite light color to spot along the route.',
    sources: [],
  },
  {
    ...snyder,
    id: 'forest-light-snyder-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms first',
    body: 'Use the restrooms in the Snyder Building before you head outside.',
    sources: [GUIDE],
  },
  {
    ...snyder,
    id: 'forest-light-snyder-quiet-moment',
    category: 'quietMoment',
    title: 'Getting used to the dark',
    body: 'If the children need time to adjust to the dark, begin slowly near the building.',
    sources: [],
  },
  {
    ...snyder,
    id: 'forest-light-snyder-taste',
    category: 'tasteLocal',
    title: 'Something hot for the walk',
    body: 'Skol Square, inside the building, has hot drinks and snacks to take with you.',
    time: '4:30–9 PM.',
    sources: [GUIDE],
  },

  // --- Vibrant Vitae ---
  {
    ...vibrantVitae,
    id: 'forest-light-vitae-lead',
    lead: true,
    category: 'familyMission',
    body: 'See whether you can spot a pattern in the changing colors.',
    sources: [],
  },
  {
    ...vibrantVitae,
    id: 'forest-light-vitae-photo',
    category: 'photoMemory',
    title: 'Colorful trees across the pond',
    body: 'Take it from a viewing area on the path. Hold the phone still, and leave the flash off. Stay behind the barriers, and away from the edge of the pond and the fires.',
    sources: [FAQ],
  },
  {
    ...vibrantVitae,
    id: 'forest-light-vitae-moment',
    category: 'momentTogether',
    title: 'Name that tune',
    body: 'There’s music all along the path. One visitor picked out songs from Frozen, The Nutcracker, and Vivaldi’s Winter. Whoever names the next one first gets to choose the hot drinks.',
    sources: [VISIT],
  },

  // --- Geometric Gardens ---
  {
    ...geometricGardens,
    id: 'forest-light-geometric-lead',
    lead: true,
    category: 'familyMission',
    body: 'Find a triangle, a circle or a repeating pattern together.',
    sources: [],
  },
  {
    ...geometricGardens,
    id: 'forest-light-geometric-photo',
    category: 'photoMemory',
    title: 'A glowing shape in the dark',
    body: 'From the path beside a sculpture, frame it against the dark trees, with its shadows on the ground. Don’t climb on it or touch it, unless a sign says you can.',
    sources: [SHOW],
  },
  {
    ...geometricGardens,
    id: 'forest-light-geometric-quiet-moment',
    category: 'quietMoment',
    title: 'Sit down for this one',
    body: 'There are plenty of benches around here. Take one, and watch how other people walk through the patterns.',
    sources: [VISIT],
  },
  {
    ...geometricGardens,
    id: 'forest-light-geometric-break',
    category: 'takeABreak',
    title: 'Cocoa halfway around',
    body: 'If anybody’s getting cold, look on the Arboretum’s map for the Warming Hut. It’s about halfway around the route, with hot cocoa and s’mores.',
    time: '4:30–9 PM.',
    sources: [GUIDE, HALFWAY],
  },

  // --- Shadow Play ---
  {
    ...shadowPlay,
    id: 'forest-light-shadow-lead',
    lead: true,
    category: 'momentTogether',
    body: 'Make a silly family pose, and let each child invent a shadow shape.',
    sources: [],
  },
  {
    ...shadowPlay,
    id: 'forest-light-shadow-photo',
    category: 'photoMemory',
    title: 'Our colorful shadows',
    body: 'This is the picture to keep. Face the wall, and take the shadows rather than the faces, with the flash off. Try to leave other families out of it, and watch for slick spots.',
    sources: [SHOW],
  },
  {
    ...shadowPlay,
    id: 'forest-light-shadow-quiet-moment',
    category: 'quietMoment',
    title: 'Watch from the side',
    body: 'If the lights, the sounds or the crowd feel like too much, step to the side for a while. It’s just as good to watch.',
    sources: [],
  },
  {
    ...shadowPlay,
    id: 'forest-light-shadow-explore',
    category: 'exploreMore',
    title: 'Prince’s Paisley Path',
    body: 'The last lights outside are for Prince, who lived nearby and was a member of the Arboretum. They were made with Paisley Park, and there are disco balls.',
    sources: [BLOG, VISIT],
  },

  // --- Rootstock Cafe ---
  {
    ...rootstock,
    id: 'forest-light-rootstock-lead',
    lead: true,
    category: 'memoryKeeping',
    body: 'Ask everyone which light installation they would visit again.',
    sources: [],
  },
  {
    ...rootstock,
    id: 'forest-light-rootstock-taste',
    category: 'tasteLocal',
    title: 'Comfort food, Minnesota style',
    body: 'Look for turkey wild rice soup, hotdish, or Minnesota cottage pie. For children, there’s a hot dog with macaroni and cheese. Menus change, so check what’s on tonight.',
    time: '4:30–8:30 PM.',
    sources: [ROOTSTOCK],
  },
  {
    ...rootstock,
    id: 'forest-light-rootstock-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms, and if it’s full',
    body: 'There are restrooms here in the Oswald Visitor Center. If the cafe is full or closed, use another warm spot, or finish without food.',
    sources: [GUIDE],
  },
  {
    ...rootstock,
    id: 'forest-light-rootstock-look-closer',
    category: 'lookCloser',
    title: 'A tree made of poinsettias',
    body: 'There’s one in the visitor center, and this year it’s all white.',
    sources: [VISIT],
  },
]
