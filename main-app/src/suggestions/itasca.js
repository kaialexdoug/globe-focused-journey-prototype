// What to do at each stop of the Itasca State Park journey
// (aiJourneys/itasca.js), for While You're Here (whileHere.js says how these
// are written, and how they're picked). Looked up in December 2026, at the
// `sources` on each one. Nobody from Unfold has checked them on the spot.

import mississippiHeadwatersSpot from '../assets/journey/itasca/photo-spot-mississippi-headwaters.jpg'

// The same on all of them.
const HERE = { journeyId: 'itasca', checked: '2026-12-20', status: 'published' }

const douglasLodge = { ...HERE, stopId: 'douglasLodge', stage: 'departure' }
const preachersGrove = { ...HERE, stopId: 'preachersGrove', stage: 'discovery' }
const headwatersCenter = { ...HERE, stopId: 'headwatersCenter', stage: 'build' }
const aitonHeights = { ...HERE, stopId: 'aitonHeights', stage: 'detour' }
const mississippiHeadwaters = { ...HERE, stopId: 'mississippiHeadwaters', stage: 'peak' }
const lakeItasca = { ...HERE, stopId: 'lakeItasca', stage: 'afterglow' }

// Where things were looked up.
const PARK = 'https://en.wikipedia.org/wiki/Itasca_State_Park'
const LODGE = 'https://naturalhistorymn.lib.umn.edu/2014/04/21/itasca-state-park-week-douglas-lodge'
const MAP = 'https://www.openstreetmap.org'

export default [
  // --- Douglas Lodge ---
  {
    ...douglasLodge,
    id: 'itasca-douglas-lodge-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Find the date carved in the beam over the archway, and think of getting here in that year, by horse.',
    sources: ['https://sah-archipedia.org/buildings/MN-01-029-0077'],
  },
  {
    ...douglasLodge,
    id: 'itasca-douglas-lodge-taste-local',
    category: 'tasteLocal',
    title: 'Dinner with a view of the lake',
    body: 'The lodge still has its dining room, with the lake outside the windows. It’s only open in the warm months, so check before you count on it.',
    sources: [
      LODGE,
      'https://www.minnesotamonthly.com/travel-recreation/itasca-state-park-2015s-vacation-of-the-year/',
    ],
  },
  {
    ...douglasLodge,
    id: 'itasca-douglas-lodge-explore-more',
    category: 'exploreMore',
    title: 'Arrive by bike',
    body: 'A paved trail runs about six miles through the forest, from the lodge to the headwaters. If you’ve got bikes, it’s the best way to get there.',
    access: 'Paved, with hills.',
    sources: ['https://www.lrl.mn.gov/docs/pre2003/mandated/880401.pdf'],
  },
  {
    ...douglasLodge,
    id: 'itasca-douglas-lodge-good-to-know',
    category: 'goodToKnow',
    title: 'A permit for the car',
    body: 'You need a vehicle permit to park in a Minnesota state park. It’s good for every state park in Minnesota.',
    cost: '$7 for a day, or $35 for a year.',
    sources: ['https://www.dnr.state.mn.us/state-parks/permit.html'],
  },

  // --- Preacher’s Grove ---
  {
    ...preachersGrove,
    id: 'itasca-preachers-grove-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Find the sound first. Wind in old pines doesn’t sound like wind in anything else.',
    sources: [],
  },
  {
    ...preachersGrove,
    id: 'itasca-preachers-grove-lead-family',
    lead: true,
    category: 'familyMission',
    groups: ['Family'],
    body: 'How many of you does it take to hug the biggest pine?',
    sources: [],
  },
  {
    ...preachersGrove,
    id: 'itasca-preachers-grove-look-closer',
    category: 'lookCloser',
    title: 'Black marks on the bark',
    body: 'Red pines grow where fires come through, and they have thick bark low down to live through them. See if you can find a trunk with an old black scar.',
    sources: ['https://en.wikipedia.org/wiki/Pinus_resinosa'],
  },
  {
    ...preachersGrove,
    id: 'itasca-preachers-grove-good-to-know',
    category: 'goodToKnow',
    title: 'Nothing here but trees',
    body: 'There aren’t any restrooms at the grove, so stop at the lodge first. In summer, bring bug spray, and check for ticks afterward.',
    sources: [MAP],
  },

  // --- Mary Gibbs Headwaters Center ---
  {
    ...headwatersCenter,
    id: 'itasca-headwaters-center-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Ask yourself what you’d have done when he raised the gun.',
    sources: [],
  },
  {
    ...headwatersCenter,
    id: 'itasca-headwaters-center-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'People were here first, by a long way',
    body: 'In 1937, road builders in the park dug up the bones of bison, and the stone tools of people who hunted them here thousands of years ago.',
    sources: [PARK],
  },
  {
    ...headwatersCenter,
    id: 'itasca-headwaters-center-good-to-know',
    category: 'goodToKnow',
    title: 'Last stop before the river',
    body: 'Fill your bottles and use the restrooms here. It’s a short, easy walk from here to where the river starts.',
    sources: [MAP],
  },

  // --- Aiton Heights Fire Tower (the detour) ---
  {
    ...aitonHeights,
    id: 'itasca-aiton-heights-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Hold the rail, and stay up there long enough to see a cloud’s shadow cross the trees.',
    sources: [],
  },
  {
    ...aitonHeights,
    id: 'itasca-aiton-heights-good-to-know',
    category: 'goodToKnow',
    title: 'It moves',
    body: 'The tower sways in the wind, and that’s normal. Only six people are allowed up at a time, so you may have to wait. It’s open from spring to fall, and the walk in from the road is longer than you’d think.',
    sources: [
      'https://www.outdoorproject.com/node/9131',
      'https://www.npr.org/sections/pictureshow/2021/11/28/1051888803/see-how-minnesota-fire-towers-help-preserve-a-5-000-year-old-bog',
      'https://hikingproject.com/delete-difficulty/7033665',
    ],
  },

  // --- Mississippi Headwaters ---
  {
    ...mississippiHeadwaters,
    id: 'itasca-mississippi-headwaters-lead-family',
    lead: true,
    category: 'familyMission',
    groups: ['Family'],
    body: 'Send a pinecone to New Orleans. Give it a name before you let go.',
    sources: [],
  },
  {
    ...mississippiHeadwaters,
    id: 'itasca-mississippi-headwaters-lead',
    lead: true,
    category: 'momentTogether',
    body: 'Hold hands across the Mississippi, one of you on each bank. You can’t do that anywhere else.',
    sources: [],
  },
  {
    ...mississippiHeadwaters,
    id: 'itasca-mississippi-headwaters-photo-spot',
    category: 'photoSpot',
    title: 'Where it starts',
    body: 'The line of stones, with the lake on one side and the Mississippi on the other.',
    photo: {
      src: mississippiHeadwatersSpot,
      alt: 'A line of rocks across the outlet of Lake Itasca, with the still lake on the left, the young Mississippi on the right, and pines under a sky full of clouds',
      author: 'Randen Pederson',
      license: 'CC BY 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
      source: 'https://commons.wikimedia.org/wiki/File:Source_of_the_Mississippi.jpg',
    },
    guide: {
      stand: 'On the bank at one end of the stones.',
      face: 'Across the stones, with the lake on your left.',
      frame: 'Run the stones from the bottom corner up to the trees, so you can see both the lake and the river.',
      camera: 'The wide lens, held low.',
      light: 'First thing, or late in the day, when the water’s still and there’s no line to cross.',
      access: 'Let people finish crossing before you take it. The stones are very slippery.',
    },
    place: {
      name: 'The end of the stones',
      point: { lat: 47.239882, lng: -95.207807 },
      from: 'OpenStreetMap, checked against photos taken there',
      checked: '2026-12-20',
      approach: 'Follow the path to the headwaters, past the big wooden post. Stop on the bank beside the stones.',
    },
    sources: [
      'https://commons.wikimedia.org/wiki/File:Source_of_the_Mississippi.jpg',
      'https://www.openstreetmap.org',
    ],
  },
  {
    ...mississippiHeadwaters,
    id: 'itasca-mississippi-headwaters-look-closer',
    category: 'lookCloser',
    title: 'Why there are rocks',
    body: 'Look at how tidy the line of stones is. There’s a small dam underneath. In the 1930s, the Civilian Conservation Corps drained the swamp here and dug the channel, so that the start of a great river would look like one.',
    sources: [
      'https://en.wikipedia.org/wiki/Lake_Itasca',
      'https://clui.org/ludb/site/headwaters-mississippi-river',
    ],
  },
  {
    ...mississippiHeadwaters,
    id: 'itasca-mississippi-headwaters-quiet-moment',
    category: 'quietMoment',
    title: 'Early or late',
    body: 'Most people come in the middle of the day. If you can, come back first thing or near sunset, and you may have the Mississippi to yourselves.',
    sources: [],
  },
  {
    ...mississippiHeadwaters,
    id: 'itasca-mississippi-headwaters-good-to-know',
    category: 'goodToKnow',
    title: 'Slippery rocks, and restrooms',
    body: 'The stepping stones are wet and smooth, so take it slowly, and bring a dry pair of socks. There are restrooms about a minute’s walk north.',
    sources: [MAP],
  },

  // --- Lake Itasca ---
  {
    ...lakeItasca,
    id: 'itasca-lake-itasca-lead',
    lead: true,
    category: 'quietMoment',
    body: 'When you hear a loon, don’t say anything. Wait for the one that answers.',
    sources: [],
  },
  {
    ...lakeItasca,
    id: 'itasca-lake-itasca-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'Eight hundred years in a hillside',
    body: 'On the northeast shore are ten burial mounds, made by people who lived by this lake about 800 years ago. If you visit, walk around them, never on them.',
    sources: [PARK],
  },
  {
    ...lakeItasca,
    id: 'itasca-lake-itasca-good-to-know',
    category: 'goodToKnow',
    title: 'After dark',
    body: 'It gets very dark here, which is the point. Keep a flashlight for the walk back to the car, and look up before you turn it on.',
    sources: [],
  },
]
