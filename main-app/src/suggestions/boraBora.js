// What to do at each stop of the Bora Bora journey (aiJourneys/boraBora.js),
// for While You're Here (whileHere.js says how these are written, and how
// they're picked). Looked up in December 2026, at the `sources` on each one.
// Nobody from Unfold has checked them on the spot.

// The same on all of them.
const HERE = { journeyId: 'boraBora', checked: '2026-12-20', status: 'published' }

const vaitape = { ...HERE, stopId: 'vaitape', stage: 'departure' }
const maraeFareOpu = { ...HERE, stopId: 'maraeFareOpu', stage: 'discovery' }
const faanuiBay = { ...HERE, stopId: 'faanuiBay', stage: 'build' }
const matiraBeach = { ...HERE, stopId: 'matiraBeach', stage: 'peak' }
const matiraEvening = { ...HERE, stopId: 'matiraEvening', stage: 'afterglow' }

// Where things were looked up.
const MAP = 'https://www.openstreetmap.org'
const ISLAND = 'https://en.wikipedia.org/wiki/Bora_Bora'
const NAVIGATE = 'https://en.wikipedia.org/wiki/Polynesian_navigation'

export default [
  // --- Vaitape ---
  {
    ...vaitape,
    id: 'bora-vaitape-lead-couple',
    lead: true,
    category: 'momentTogether',
    groups: ['Couple'],
    body: 'Find a tiare flower each. On the left ear means taken, and on the right means free. Choose carefully.',
    sources: ['https://en.wikipedia.org/wiki/Gardenia_taitensis'],
  },
  {
    ...vaitape,
    id: 'bora-vaitape-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Find the mountain from three different places in the village. It never looks the same twice.',
    sources: [ISLAND],
  },
  {
    ...vaitape,
    id: 'bora-vaitape-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'The man who sailed alone',
    body: 'In the village is the tomb of Alain Gerbault, a French tennis champion who sailed round the world by himself. He died far away in the war, and was brought back to these islands to be buried.',
    sources: ['https://en.wikipedia.org/wiki/Alain_Gerbault', MAP],
  },
  {
    ...vaitape,
    id: 'bora-vaitape-taste-local',
    category: 'tasteLocal',
    title: 'Lunch from a truck',
    body: 'Look for poisson cru: raw fish with lime juice and coconut milk. The food trucks and small snack bars are where people who live here eat.',
    sources: ['https://en.wikipedia.org/wiki/Poisson_cru'],
  },

  // --- Marae Fare Opu ---
  {
    ...maraeFareOpu,
    id: 'bora-marae-fare-opu-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Stand on the lagoon side, and arrive the way they did: from the water, with the mountain in front of you.',
    sources: [ISLAND],
  },
  {
    ...maraeFareOpu,
    id: 'bora-marae-fare-opu-look-closer',
    category: 'lookCloser',
    title: 'Two turtles',
    body: 'The carvings are on the north side. Two of the slabs there have turtles on them. They’re worn, so stand where the light comes from the side, and don’t touch them to find them.',
    sources: [ISLAND],
  },
  {
    ...maraeFareOpu,
    id: 'bora-marae-fare-opu-cultural-moment',
    category: 'culturalMoment',
    title: 'One of forty',
    body: 'There were once more than 40 of these on the island. This is one of the best that’s left, so walk round it, not over it.',
    sources: [ISLAND],
  },

  // --- Faanui Bay ---
  {
    ...faanuiBay,
    id: 'bora-faanui-bay-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Count slowly between one wave on the reef and the next. The sound takes a moment to reach you.',
    sources: [],
  },
  {
    ...faanuiBay,
    id: 'bora-faanui-bay-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'The guns are still here',
    body: 'The Americans put big naval guns on the hills, at least eight of them, to guard the lagoon. They never had to fire at anyone, and some are still up there in the bushes.',
    sources: [ISLAND],
  },
  {
    ...faanuiBay,
    id: 'bora-faanui-bay-cultural-moment',
    category: 'culturalMoment',
    title: 'No map, no compass',
    body: 'Those first voyagers watched birds. A white tern flies out to sea in the morning to fish, and goes home at night. Follow it in the evening, and you’ll find land.',
    sources: [NAVIGATE],
  },

  // --- Matira Beach ---
  {
    ...matiraBeach,
    id: 'bora-matira-beach-lead-couple-romantic',
    lead: true,
    category: 'momentTogether',
    groups: ['Couple'],
    moods: ['Romantic'],
    body: 'Don’t say it’s beautiful. Say something only the two of you would understand.',
    sources: [],
  },
  {
    ...matiraBeach,
    id: 'bora-matira-beach-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Stand still in the shallows until the fish come back to your feet.',
    sources: [],
  },
  {
    ...matiraBeach,
    id: 'bora-matira-beach-good-to-know',
    category: 'goodToKnow',
    title: 'Reef shoes and restrooms',
    body: 'Watch where you put your feet, and don’t stand on coral, because it’s alive, and it’s sharp. There’s a public restroom about 7 minutes southeast.',
    cost: 'Free.',
    sources: [MAP],
  },

  // --- Matira at Night ---
  {
    ...matiraEvening,
    id: 'bora-matira-evening-lead-couple',
    lead: true,
    category: 'momentTogether',
    groups: ['Couple'],
    body: 'Find one star each that you can’t see from home. Give it a name.',
    sources: [NAVIGATE],
  },
  {
    ...matiraEvening,
    id: 'bora-matira-evening-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Walk down to the water one more time before you go.',
    sources: [],
  },
  {
    ...matiraEvening,
    id: 'bora-matira-evening-cultural-moment',
    category: 'culturalMoment',
    title: 'How they found it',
    body: 'Every star comes up out of the sea in its own place. The navigators learned where, for dozens of them, and steered by whichever was rising. Watch one for ten minutes, and you’ll see it move.',
    sources: [NAVIGATE],
  },
]
