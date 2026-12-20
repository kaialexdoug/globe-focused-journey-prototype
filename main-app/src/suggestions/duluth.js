// What to do at each stop of the Duluth journey (aiJourneys/duluth.js), for
// While You're Here (whileHere.js says how these are written, and how they're
// picked). Looked up in December 2026, at the `sources` on each one. Nobody
// from Unfold has checked them on the spot.

import liftBridgeSpot from '../assets/journey/duluth/photo-spot-lift-bridge.jpg'

// The same on all of them.
const HERE = { journeyId: 'duluth', checked: '2026-12-20', status: 'published' }

const canalPark = { ...HERE, stopId: 'canalPark', stage: 'departure' }
const liftBridge = { ...HERE, stopId: 'liftBridge', stage: 'discovery' }
const lakewalk = { ...HERE, stopId: 'lakewalk', stage: 'build' }
const glensheen = { ...HERE, stopId: 'glensheen', stage: 'detour' }
const engerTower = { ...HERE, stopId: 'engerTower', stage: 'peak' }
const parkPoint = { ...HERE, stopId: 'parkPoint', stage: 'afterglow' }

// Where things were looked up.
const MAP = 'https://www.openstreetmap.org'
const MARITIME = 'https://en.wikipedia.org/wiki/Lake_Superior_Maritime_Visitor_Center'
const LSMMA = 'https://lsmma.com/'
const BRIDGE = 'https://en.wikipedia.org/wiki/Aerial_Lift_Bridge'
const CITY = 'https://en.wikipedia.org/wiki/Duluth,_Minnesota'
const LEIF = 'https://duluthmn.gov/parks/parks-listing/leif-erikson-park/'
const LAKEWALK = 'https://duluthmn.gov/parks/parks-listing/lakewalk/'
const GLENSHEEN = 'https://tickets.umn.edu/glensheen/Online/article/GLNGrounds'
const ENGER = 'https://duluthmn.gov/parks/parks-listing/enger-park/'
const POINT = 'https://en.wikipedia.org/wiki/Minnesota_Point'
const BEACH = 'https://parkpointbeach.org/'

export default [
  // --- Canal Park ---
  {
    ...canalPark,
    id: 'duluth-canal-park-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Walk out along the pier until the town goes quiet behind you. Notice where the air turns cold.',
    sources: [],
  },
  {
    ...canalPark,
    id: 'duluth-canal-park-lead-family',
    lead: true,
    category: 'familyMission',
    groups: ['Family'],
    body: 'In the Maritime Visitor Center, find the pilothouse and take turns at being captain.',
    sources: [MARITIME],
  },
  {
    ...canalPark,
    id: 'duluth-canal-park-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'Big pieces of big ships',
    body: 'Around the Maritime Visitor Center, look for an anchor, a ship’s propeller and the old tug Bayfield. Stand next to them, and you’ll see how big the ships are before one even arrives.',
    sources: [MAP],
  },
  {
    ...canalPark,
    id: 'duluth-canal-park-cultural-moment',
    category: 'culturalMoment',
    title: 'Three Coast Guardsmen and a storm',
    body: 'Near the canal is a memorial to Edgar Culbertson. On April 30, 1967, he went out along the pier in a storm, roped to two others, to look for three boys the waves had taken. He didn’t come back.',
    sources: [MAP, 'https://en.wikipedia.org/wiki/Edgar_Culbertson'],
  },
  {
    ...canalPark,
    id: 'duluth-canal-park-good-to-know',
    category: 'goodToKnow',
    title: 'Ships, and restrooms',
    body: 'The Maritime Visitor Center is free, and has restrooms and a steam engine three stories tall. Its opening days change with the seasons, so check before you count on it.',
    cost: 'Free. Donations are welcome.',
    sources: [MARITIME, LSMMA],
  },

  // --- Aerial Lift Bridge ---
  {
    ...liftBridge,
    id: 'duluth-lift-bridge-lead',
    lead: true,
    category: 'quietMoment',
    body: 'If a ship’s due, be here 10 minutes early. They look still from far away, and then suddenly they’re right beside you.',
    sources: [LSMMA],
  },
  {
    ...liftBridge,
    id: 'duluth-lift-bridge-lead-couple',
    lead: true,
    category: 'momentTogether',
    groups: ['Couple'],
    body: 'Stand close enough to the canal to feel the horn in your chest. Hold on to each other.',
    sources: [],
  },
  {
    ...liftBridge,
    id: 'duluth-lift-bridge-photo-spot',
    category: 'photoSpot',
    title: 'A ship under the bridge',
    body: 'A ship sliding past, close enough to hear, with the bridge up behind it.',
    photo: {
      src: liftBridgeSpot,
      alt: 'The lake freighter American Mariner sailing out through Duluth’s ship canal, with the raised Aerial Lift Bridge behind it',
      author: 'Sharon Mollerus',
      license: 'CC BY 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
      source: 'https://commons.wikimedia.org/wiki/File:American_Mariner,_Duluth_9-13-18_%5Elakefreighter_%5Eshipping_%5Elakesuperior_%5Egreatlakes_%5Ecanalpark_%5Eliftbridge_-_Flickr_-_Sharon_Mollerus.jpg',
    },
    guide: {
      stand: 'On the north pier, about halfway out to the lighthouse, by the wall.',
      face: 'Back toward the bridge.',
      frame: 'Keep the wall of the pier along one side, and wait until the whole bridge is clear behind the ship.',
      camera: 'The wide lens: it’ll be much closer than you think. Take a few as it comes.',
      light: 'Whenever the ship comes. In the late afternoon, you’re looking into the sun, so the ship will be dark against the sky.',
      access: 'The pier’s flat and paved. Stay back from the edge, and off it altogether when there are waves or ice.',
    },
    // No pin: the photo’s tag is out in the canal, not on the pier.
    sources: [
      'https://commons.wikimedia.org/wiki/File:American_Mariner,_Duluth_9-13-18_%5Elakefreighter_%5Eshipping_%5Elakesuperior_%5Egreatlakes_%5Ecanalpark_%5Eliftbridge_-_Flickr_-_Sharon_Mollerus.jpg',
    ],
  },
  {
    ...liftBridge,
    id: 'duluth-lift-bridge-family-mission',
    category: 'familyMission',
    title: 'Answer the captain',
    body: 'Learn the Captain’s Salute, one long and two short, and practice it out loud together. Then you’ll know it when the real one comes.',
    sources: [BRIDGE],
  },
  {
    ...liftBridge,
    id: 'duluth-lift-bridge-good-to-know',
    category: 'goodToKnow',
    title: 'When’s the next ship?',
    body: 'The marine museum’s Boat Watchers page lists the ships on their way in and out. Times move around with the weather, so look again just before you set off.',
    sources: [LSMMA],
  },

  // --- The Lakewalk ---
  {
    ...lakewalk,
    id: 'duluth-lakewalk-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Go down onto the rocks and put a hand in the lake. Even in August, it’s cold.',
    sources: [],
  },
  {
    ...lakewalk,
    id: 'duluth-lakewalk-lead-couple',
    lead: true,
    category: 'momentTogether',
    groups: ['Couple'],
    body: 'Walk as far as the rose garden, then find a bench that faces the water.',
    sources: [LEIF],
  },
  {
    ...lakewalk,
    id: 'duluth-lakewalk-look-closer',
    category: 'lookCloser',
    title: 'The stage by the lake',
    body: 'The park has an old stone theater, with Lake Superior for its backdrop. Stand on it, say something, and see how far your voice goes.',
    sources: [LEIF],
  },
  {
    ...lakewalk,
    id: 'duluth-lakewalk-explore-more',
    category: 'exploreMore',
    title: 'Keep going',
    body: 'The Lakewalk runs for nearly eight miles, from Canal Park all the way to Brighton Beach. Pick a point you can see, and walk to it.',
    access: 'It’s paved, and shared with bicycles.',
    sources: [LAKEWALK],
  },
  {
    ...lakewalk,
    id: 'duluth-lakewalk-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'There’s one in the park, less than a minute’s walk up from the water.',
    sources: [MAP],
  },

  // --- Glensheen (the detour) ---
  {
    ...glensheen,
    id: 'duluth-glensheen-lead',
    lead: true,
    category: 'quietMoment',
    body: 'After the house, go down to the pier and sit with your back to it. This is the view the family had every day.',
    sources: [GLENSHEEN],
  },
  {
    ...glensheen,
    id: 'duluth-glensheen-lead-curious',
    lead: true,
    category: 'hiddenDiscovery',
    moods: ['Curious'],
    body: 'As you walk through the house, look for the rooms that kept it running, not only the ones built to impress.',
    sources: [GLENSHEEN],
  },
  {
    ...glensheen,
    id: 'duluth-glensheen-explore-more',
    category: 'exploreMore',
    title: 'Just the grounds',
    body: 'You don’t have to tour the house. A grounds ticket covers the gardens and the shore, with 12 signs to follow at your own pace.',
    time: 'Regular hours are 10 AM to 4 PM.',
    cost: 'Sold at the Ticket House, on the day.',
    sources: [GLENSHEEN],
  },
  {
    ...glensheen,
    id: 'duluth-glensheen-memory-keeping',
    category: 'memoryKeeping',
    title: 'From the end of the pier',
    body: 'Take one photo from the far end of the pier, looking back, with the house, the gardens and the boathouse all in it.',
    sources: [GLENSHEEN],
  },

  // --- Enger Tower ---
  {
    ...engerTower,
    id: 'duluth-enger-tower-lead',
    lead: true,
    category: 'culturalMoment',
    body: 'Find the Japanese Peace Bell, a few minutes from the tower, and ring it once. Then listen until it’s really gone.',
    sources: [ENGER, MAP],
  },
  {
    ...engerTower,
    id: 'duluth-enger-tower-lead-family',
    lead: true,
    category: 'familyMission',
    groups: ['Family'],
    body: 'From the top, find the Lift Bridge, then the lake, then the place you had breakfast.',
    sources: [],
  },
  {
    ...engerTower,
    id: 'duluth-enger-tower-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'A bell from a sister city',
    body: 'The Peace Bell was a present from Duluth’s sister city in Japan, Ohara, which is now part of Isumi.',
    sources: [ENGER, CITY],
  },
  {
    ...engerTower,
    id: 'duluth-enger-tower-good-to-know',
    category: 'goodToKnow',
    title: 'Closed in winter',
    body: 'When the snow comes, the city shuts the park gate and the door to the tower until spring. The restrooms here are only open in summer.',
    cost: 'Free.',
    sources: [ENGER],
  },

  // --- Park Point Beach ---
  {
    ...parkPoint,
    id: 'duluth-park-point-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Take your shoes off and walk toward Wisconsin for 10 minutes. Then turn around.',
    sources: [],
  },
  {
    ...parkPoint,
    id: 'duluth-park-point-lead-couple-romantic',
    lead: true,
    category: 'momentTogether',
    groups: ['Couple'],
    moods: ['Romantic'],
    body: 'Stay for the last of the light. Write your names in the sand, and let the lake take them.',
    sources: [],
  },
  {
    ...parkPoint,
    id: 'duluth-park-point-family-mission',
    category: 'familyMission',
    title: 'Beach glass',
    body: 'Walk along the line where the waves stop, and look for glass worn smooth by the lake. First one to find a piece that isn’t brown or green wins.',
    sources: [],
  },
  {
    ...parkPoint,
    id: 'duluth-park-point-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'The old pines',
    body: 'Far down the point, past the little airport, is an old-growth forest of red and white pines. Eighteen acres of it are a protected natural area, so leave everything as you find it.',
    sources: [POINT],
  },
  {
    ...parkPoint,
    id: 'duluth-park-point-good-to-know',
    category: 'goodToKnow',
    title: 'Read the flags',
    body: 'Colored flags on the road to the beach house show how dangerous the water is. Red means stay out: this beach has strong rip currents, and they give no warning. The restrooms are by the beach house.',
    sources: [
      BEACH,
      'https://duluthmn.gov/web-subscriptions/View-press-release/?prid=5443',
      'https://www.weather.gov/dlh/surfzoneforecast',
      MAP,
    ],
  },
]
