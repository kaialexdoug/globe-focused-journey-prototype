// What to do at each stop of the Kawagoe journey (aiJourneys/kawagoe.js), for
// While You're Here (whileHere.js says how these are written, and how they're
// picked). Looked up in December 2026, at the `sources` on each one. Nobody
// from Unfold has checked them on the spot.

import tokiNoKaneSpot from '../assets/journey/kawagoe/photo-spot-toki-no-kane.jpg'

// The same on all of them.
const HERE = { journeyId: 'kawagoe', checked: '2026-12-20', status: 'published' }

const kawagoeStation = { ...HERE, stopId: 'kawagoeStation', stage: 'departure' }
const imofukudo = { ...HERE, stopId: 'imofukudo', stage: 'discovery' }
const tokiNoKane = { ...HERE, stopId: 'tokiNoKane', stage: 'build' }
const kawagoeMuseum = { ...HERE, stopId: 'kawagoeMuseum', stage: 'detour' }
const kawagoeCastle = { ...HERE, stopId: 'kawagoeCastle', stage: 'detour' }
const hikawaShrine = { ...HERE, stopId: 'hikawaShrine', stage: 'peak' }
const maruya = { ...HERE, stopId: 'maruya', stage: 'afterglow' }

// Where things were looked up.
const MAP = 'https://www.openstreetmap.org'
const SWEETS = 'https://ja.wikipedia.org/wiki/菓子屋横丁'
const SWEETS_GUIDE = 'https://koedo.or.jp/spot_003/'
const BELL = 'https://ja.wikipedia.org/wiki/時の鐘_(川越市)'
const CHIPS = 'https://www.imofukudo.com/'
const PALACE = 'https://www.gltjp.com/ja/directory/item/15235/'
const SHRINE = 'https://ja.wikipedia.org/wiki/川越氷川神社'

export default [
  // --- Kawagoe Station ---
  {
    ...kawagoeStation,
    id: 'kawagoe-kawagoe-station-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Notice where the modern town stops. Somewhere on this walk, the roofs change.',
    sources: [],
  },
  {
    ...kawagoeStation,
    id: 'kawagoe-kawagoe-station-good-to-know',
    category: 'goodToKnow',
    title: 'Maps and restrooms',
    body: 'There are town maps on boards outside the station. The accessible restrooms are about a minute southwest.',
    sources: [MAP],
  },

  // --- Imofukudo ---
  {
    ...imofukudo,
    id: 'kawagoe-imofukudo-lead',
    lead: true,
    category: 'tasteLocal',
    body: 'Taste it plain first. Then find out what the torch has done to the top.',
    sources: [],
  },
  {
    ...imofukudo,
    id: 'kawagoe-imofukudo-lead-friends',
    lead: true,
    category: 'tasteLocal',
    groups: ['Friends / Group'],
    body: 'Everyone order something different, and pass it all to the left.',
    sources: [],
  },
  {
    ...imofukudo,
    id: 'kawagoe-imofukudo-look-closer',
    category: 'lookCloser',
    title: 'Thinner than a coin',
    body: 'Their sweet potato chips are sliced less than a millimeter thick, then fried by hand in rice oil. Hold one up to the light.',
    sources: [CHIPS],
  },
  {
    ...imofukudo,
    id: 'kawagoe-imofukudo-memory-keeping',
    category: 'memoryKeeping',
    title: 'One for the train',
    body: 'The chips travel well, so they’re an easy present for someone who couldn’t come.',
    sources: [CHIPS],
  },
  {
    ...imofukudo,
    id: 'kawagoe-imofukudo-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'There are accessible public ones about a minute northwest.',
    sources: [MAP],
  },

  // --- Toki no Kane ---
  {
    ...tokiNoKane,
    id: 'kawagoe-toki-no-kane-lead',
    lead: true,
    category: 'culturalMoment',
    body: 'If it’s nearly noon, 3 PM or 6 PM, wait. You only get this four times a day.',
    sources: [BELL],
  },
  {
    ...tokiNoKane,
    id: 'kawagoe-toki-no-kane-lead-family',
    lead: true,
    category: 'tasteLocal',
    groups: ['Family'],
    body: 'Give everyone a few coins, and let them loose in the sweet-shop alley.',
    sources: [SWEETS],
  },
  {
    ...tokiNoKane,
    id: 'kawagoe-toki-no-kane-photo-spot',
    category: 'photoSpot',
    title: 'The tower, all of it',
    body: 'The bell tower from the bottom to the top, with the old black roofs leading up to it.',
    photo: {
      src: tokiNoKaneSpot,
      alt: 'The dark wooden bell tower of Toki no Kane, with three tiers, rising above a black-walled shop roof against a pale sky',
      author: 'Wei-Te Wong',
      license: 'CC BY-SA 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
      source: 'https://commons.wikimedia.org/wiki/File:%E6%99%82%E4%B9%8B%E9%90%98_(49287000406).jpg',
    },
    guide: {
      stand: 'A few steps past the tower, on its far side from the main street, right against the wall.',
      face: 'West, back toward the tower.',
      frame: 'Tilt up until you’ve got the point of the roof with some sky above it. Let the shop’s roof run up into the corner.',
      camera: 'Hold your phone upright and use the wide lens. If the tower leans, step back rather than tilting more.',
      light: 'Morning, when the sun’s behind you. At noon or 3 PM, you’ll hear the bell as well.',
      access: 'Cars use this street, and people stop in the middle of it. Stay at the side.',
    },
    place: {
      name: 'By the bell tower',
      point: { lat: 35.923458, lng: 139.48348 },
      from: 'The photographer’s own position, checked against OpenStreetMap',
      checked: '2026-12-20',
      approach: 'Walk past the tower from the main street, and stop after about 10 meters. Turn round and look up.',
    },
    sources: [
      'https://commons.wikimedia.org/wiki/File:%E6%99%82%E4%B9%8B%E9%90%98_(49287000406).jpg',
      'https://www.openstreetmap.org',
    ],
  },
  {
    ...tokiNoKane,
    id: 'kawagoe-toki-no-kane-taste-local',
    category: 'tasteLocal',
    title: 'Sweet-shop alley',
    body: 'Kashiya Yokocho is a lane of old-fashioned sweet shops, a few minutes away. In 1923, after the great earthquake, it made the sweets that Tokyo’s shops couldn’t. Follow your nose: the lane’s on a national list of 100 places that smell wonderful.',
    sources: [SWEETS, SWEETS_GUIDE],
  },
  {
    ...tokiNoKane,
    id: 'kawagoe-toki-no-kane-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'It has another name',
    body: 'People here don’t always say Toki no Kane. They call it the Kanetsuki-dō, the place where the bell is struck. Nobody strikes it by hand any more, though. It rings by itself.',
    sources: [BELL],
  },
  {
    ...tokiNoKane,
    id: 'kawagoe-toki-no-kane-good-to-know',
    category: 'goodToKnow',
    title: 'Cars, and restrooms',
    body: 'The street by the tower is open to traffic, so step in to the side when you look up. There are accessible public restrooms about 3 minutes northeast.',
    sources: [MAP],
  },

  // --- Kawagoe City Museum (the detour) ---
  {
    ...kawagoeMuseum,
    id: 'kawagoe-kawagoe-museum-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Find your way from the models to one real thing that somebody used every day.',
    sources: [],
  },
  {
    ...kawagoeMuseum,
    id: 'kawagoe-kawagoe-museum-cultural-moment',
    category: 'culturalMoment',
    title: 'The festival, indoors',
    body: 'If you can’t be here on the third weekend of October for the Kawagoe Festival, watch the film of it here: big floats meeting in the street, trying to drown out each other’s music.',
    sources: ['https://ja.wikipedia.org/wiki/川越まつり'],
  },
  {
    ...kawagoeMuseum,
    id: 'kawagoe-kawagoe-museum-good-to-know',
    category: 'goodToKnow',
    title: 'One ticket, or two',
    body: 'Ask about a ticket that covers the museum and the palace together, since they’re a minute apart. There are restrooms inside, and public ones just south.',
    sources: [MAP, PALACE],
  },

  // --- Kawagoe Castle (the detour) ---
  {
    ...kawagoeCastle,
    id: 'kawagoe-kawagoe-castle-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Sit on the edge of the wooden corridor, with your feet over the garden, and stay there for a while.',
    sources: [PALACE],
  },
  {
    ...kawagoeCastle,
    id: 'kawagoe-kawagoe-castle-look-closer',
    category: 'lookCloser',
    title: 'Painted pines',
    body: 'In the great hall, look for the pine trees painted on the wooden doors. Visitors looked at them while they waited for the lord.',
    sources: [PALACE],
  },
  {
    ...kawagoeCastle,
    id: 'kawagoe-kawagoe-castle-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'The men who run the domain',
    body: 'Walk through to the far rooms, where the lord’s senior advisers worked. They’re still there: life-size figures, in the middle of a meeting.',
    sources: [PALACE],
  },
  {
    ...kawagoeCastle,
    id: 'kawagoe-kawagoe-castle-good-to-know',
    category: 'goodToKnow',
    title: 'Tickets',
    body: 'Open 9 AM to 5 PM, with last entry at 4:30 PM. Closed on Mondays, on the fourth Friday of the month, and from December 29 to January 3.',
    cost: '100 yen. Students 50 yen. Free for younger children.',
    sources: [PALACE],
  },

  // --- Hikawa Shrine ---
  {
    ...hikawaShrine,
    id: 'kawagoe-hikawa-shrine-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Stand at the far end of the tunnel of wishes, and wait for a bit of wind.',
    sources: [SHRINE],
  },
  {
    ...hikawaShrine,
    id: 'kawagoe-hikawa-shrine-lead-couple-romantic',
    lead: true,
    category: 'momentTogether',
    groups: ['Couple'],
    moods: ['Romantic'],
    body: 'Catch your fortunes side by side, and read each other’s first.',
    sources: [SHRINE],
  },
  {
    ...hikawaShrine,
    id: 'kawagoe-hikawa-shrine-family-mission',
    category: 'familyMission',
    title: 'Fish for your fortune',
    body: 'Fortunes here come tucked inside small paper sea bream. You hook one with a tiny fishing rod.',
    sources: [SHRINE],
  },
  {
    ...hikawaShrine,
    id: 'kawagoe-hikawa-shrine-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'Twenty white pebbles',
    body: 'There’s an old belief that a pebble from in front of this shrine brings you a good match. Every morning from 8 AM, the shrine gives out just 20, wrapped in hemp and blessed.',
    sources: [SHRINE],
  },
  {
    ...hikawaShrine,
    id: 'kawagoe-hikawa-shrine-cultural-moment',
    category: 'culturalMoment',
    title: 'Two thousand wind chimes',
    body: 'From early July into September, the shrine hangs up more than 2,000 glass wind chimes, with wishes tied to them.',
    sources: [SHRINE],
  },
  {
    ...hikawaShrine,
    id: 'kawagoe-hikawa-shrine-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'Ask at the shrine, or use the public ones about 4 minutes southwest.',
    sources: [MAP],
  },

  // --- MARUYA ---
  {
    ...maruya,
    id: 'kawagoe-maruya-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Before the food comes, each say one thing you’d tell somebody at home about today.',
    sources: [],
  },
  {
    ...maruya,
    id: 'kawagoe-maruya-explore-more',
    category: 'exploreMore',
    title: 'One last walk',
    body: 'The street of clay-walled shops is around the corner. If you’ve got the energy, walk it once more, now that the shops are shutting.',
    sources: [MAP],
  },
  {
    ...maruya,
    id: 'kawagoe-maruya-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'The accessible public ones are about 3 minutes east.',
    sources: [MAP],
  },
]
