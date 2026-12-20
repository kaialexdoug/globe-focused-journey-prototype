// What to do at each stop of the Dunmore Town journey
// (aiJourneys/harbourIsland.js), for While You're Here (whileHere.js says how
// these are written, and how they're picked). Looked up in December 2026, at
// the `sources` on each one. Nobody from Unfold has checked them on the spot.

// The same on all of them.
const HERE = { journeyId: 'harbourIsland', checked: '2026-12-20', status: 'published' }

const harbourFront = { ...HERE, stopId: 'harbourFront', stage: 'departure' }
const dunmoreTown = { ...HERE, stopId: 'dunmoreTown', stage: 'discovery' }
const pinkSands = { ...HERE, stopId: 'pinkSands', stage: 'build' }
const sunsetDock = { ...HERE, stopId: 'sunsetDock', stage: 'peak' }
const bayStreet = { ...HERE, stopId: 'bayStreet', stage: 'afterglow' }

// Where things were looked up.
const ISLAND = 'https://en.wikipedia.org/wiki/Harbour_Island,_Bahamas'

export default [
  // --- The Harbour ---
  {
    ...harbourFront,
    id: 'briland-harbour-front-lead-couple',
    lead: true,
    category: 'momentTogether',
    groups: ['Couple'],
    body: 'Whoever’s driving the golf cart doesn’t get to choose where you stop.',
    sources: [],
  },
  {
    ...harbourFront,
    id: 'briland-harbour-front-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Sit by the water, and wait for one boat to come in.',
    sources: [],
  },
  {
    ...harbourFront,
    id: 'briland-harbour-front-good-to-know',
    category: 'goodToKnow',
    title: 'Golf carts',
    body: 'Drive on the left, even in a golf cart. If you’d rather walk, nothing in town is more than a few minutes away.',
    sources: ['https://en.wikipedia.org/wiki/Transport_in_the_Bahamas'],
  },

  // --- Dunmore Town ---
  {
    ...dunmoreTown,
    id: 'briland-dunmore-town-lead-couple-romantic',
    lead: true,
    category: 'momentTogether',
    groups: ['Couple'],
    moods: ['Romantic'],
    body: 'Choose your cottage, then agree on who’d be late for dinner, and why.',
    sources: [],
  },
  {
    ...dunmoreTown,
    id: 'briland-dunmore-town-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Look for the small things: a shell on a gatepost, a name by a door, a cat that owns the street.',
    sources: [],
  },
  {
    ...dunmoreTown,
    id: 'briland-dunmore-town-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'The man with the pineapple',
    body: 'Before he came to the Bahamas, Lord Dunmore built a summer house in Scotland, with a roof in the shape of a giant stone pineapple. It’s still there, and you can stay in it.',
    sources: [
      'https://en.wikipedia.org/wiki/Dunmore_Pineapple',
      'https://en.wikipedia.org/wiki/John_Murray,_4th_Earl_of_Dunmore',
    ],
  },

  // --- Pink Sands Beach ---
  {
    ...pinkSands,
    id: 'briland-pink-sands-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Walk until you can’t see anybody else. It doesn’t take long.',
    sources: [ISLAND],
  },
  {
    ...pinkSands,
    id: 'briland-pink-sands-look-closer',
    category: 'lookCloser',
    title: 'Wet, then dry',
    body: 'Take a pinch of wet sand, and look again when it’s dry. Try it at the edge of the water, and then at the top of the beach. Where’s it pinkest?',
    sources: ['https://en.wikipedia.org/wiki/Homotrema_rubrum', ISLAND],
  },
  {
    ...pinkSands,
    id: 'briland-pink-sands-memory-keeping',
    category: 'memoryKeeping',
    title: 'Leave it here',
    body: 'It’s tempting to fill a jar. Take a photo of it in your hand instead, next to something white, so you’ll remember how pink it was.',
    sources: [],
  },
  {
    ...pinkSands,
    id: 'briland-pink-sands-good-to-know',
    category: 'goodToKnow',
    title: 'When to come',
    body: 'The colour’s easiest to see early in the morning and late in the afternoon, when the light’s low. There’s no natural shade.',
    cost: 'Free.',
    sources: [],
  },

  // --- The Sunset Side ---
  {
    ...sunsetDock,
    id: 'briland-sunset-dock-lead-couple',
    lead: true,
    category: 'momentTogether',
    groups: ['Couple'],
    body: 'Don’t talk until the sun’s gone. Then don’t talk about the sun.',
    sources: [],
  },
  {
    ...sunsetDock,
    id: 'briland-sunset-dock-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Listen to the ropes, and the water under the dock.',
    sources: [],
  },

  // --- Bay Street ---
  {
    ...bayStreet,
    id: 'briland-bay-street-lead-couple-romantic',
    lead: true,
    category: 'momentTogether',
    groups: ['Couple'],
    moods: ['Romantic'],
    body: 'Each tell the other one thing you noticed them looking at today.',
    sources: [],
  },
  {
    ...bayStreet,
    id: 'briland-bay-street-lead',
    lead: true,
    category: 'tasteLocal',
    body: 'Ask what came off the boats today, and have that.',
    sources: [],
  },
  {
    ...bayStreet,
    id: 'briland-bay-street-taste-local',
    category: 'tasteLocal',
    title: 'Start with conch',
    body: 'If you haven’t tried it, have conch salad: raw, chopped small, with lime and hot pepper. Share one first.',
    sources: ['https://en.wikipedia.org/wiki/Conch'],
  },
]
