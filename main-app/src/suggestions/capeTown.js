// What to do at each stop of the Cape Town journey (aiJourneys/capeTown.js),
// for While You're Here (whileHere.js says how these are written, and how
// they're picked). Looked up in December 2026, at the `sources` on each one.
// Nobody from Unfold has checked them on the spot.

import waleStreetSpot from '../assets/journey/cape-town/photo-spot-wale-street.jpg'
import signalHillSpot from '../assets/journey/cape-town/photo-spot-signal-hill.jpg'

// The same on all of them.
const HERE = { journeyId: 'capeTown', checked: '2026-12-20', status: 'published' }

const companysGarden = { ...HERE, stopId: 'companysGarden', stage: 'departure' }
const slaveLodge = { ...HERE, stopId: 'slaveLodge', stage: 'discovery' }
const waleStreet = { ...HERE, stopId: 'waleStreet', stage: 'build' }
const dorpStreet = { ...HERE, stopId: 'dorpStreet', stage: 'peak' }
const signalHill = { ...HERE, stopId: 'signalHill', stage: 'afterglow' }

// Where things were looked up.
const MAP = 'https://www.openstreetmap.org'
const GARDEN = 'https://en.wikipedia.org/wiki/Company%27s_Garden'
const LODGE = 'https://www.iziko.org.za/museums/slave-lodge/'
const BOKAAP = 'https://www.iziko.org.za/museums/bo-kaap-museum/'
const AREA = 'https://en.wikipedia.org/wiki/Bo-Kaap'
const MOSQUE = 'https://en.wikipedia.org/wiki/Auwal_Mosque'
const HILL = 'https://en.wikipedia.org/wiki/Signal_Hill_(Cape_Town)'

export default [
  // --- The Company’s Garden ---
  {
    ...companysGarden,
    id: 'cape-companys-garden-lead',
    lead: true,
    category: 'familyMission',
    body: 'Everybody plant something. Choose one vegetable you’d have wanted after four months at sea.',
    sources: [GARDEN],
  },
  {
    ...companysGarden,
    id: 'cape-companys-garden-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'The tree on crutches',
    body: 'Look for an old pear tree that’s held up by metal supports. It’s thought to have been planted around 1652, by the very first gardeners, which would make it the oldest of its kind in the country.',
    sources: [GARDEN],
  },
  {
    ...companysGarden,
    id: 'cape-companys-garden-good-to-know',
    category: 'goodToKnow',
    title: 'Toilets and bags',
    body: 'There are toilets about 3 minutes north. It’s a busy city park, so keep your phone and bags close, and come in the daytime.',
    cost: 'Free.',
    sources: [MAP],
  },

  // --- The Slave Lodge ---
  {
    ...slaveLodge,
    id: 'cape-slave-lodge-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Say the name you chose out loud. Once is enough.',
    sources: [LODGE],
  },
  {
    ...slaveLodge,
    id: 'cape-slave-lodge-moment-together',
    category: 'momentTogether',
    title: 'Children can ask anything',
    body: 'Some of this is hard. If somebody asks a question you can’t answer, say so, and look for the answer together in the next room.',
    sources: [],
  },
  {
    ...slaveLodge,
    id: 'cape-slave-lodge-look-closer',
    category: 'lookCloser',
    title: 'Where the tree stood',
    body: 'On a traffic island in Spin Street, just round the corner, a stone marks where the Old Slave Tree stood. People have always said that the enslaved were sold under it. Historians haven’t found the proof, but the stone remembers them.',
    sources: [
      'https://www.theheritageportal.co.za/article/slave-sales-and-cape-towns-slave-tree-memorial',
      'https://www.sahistory.org.za/place/old-slave-tree-memorial',
    ],
  },
  {
    ...slaveLodge,
    id: 'cape-slave-lodge-good-to-know',
    category: 'goodToKnow',
    title: 'Tickets and hours',
    body: 'It’s closed on Sundays. Prices went up in 2026.',
    time: '9 AM to 5 PM, Monday to Saturday.',
    cost: 'International visitors R100. South Africans R60, children R40.',
    sources: [LODGE],
  },

  // --- Wale Street, Bo-Kaap ---
  {
    ...waleStreet,
    id: 'cape-wale-street-lead',
    lead: true,
    category: 'familyMission',
    body: 'Stand in front of your colour, and be as still as a photo. Then try it looking grumpy.',
    sources: [],
  },
  {
    ...waleStreet,
    id: 'cape-wale-street-photo-spot',
    category: 'photoSpot',
    title: 'Every colour in one street',
    body: 'Pink, orange, yellow and green, all the way along, with the mosque on one side and the mountain at the end.',
    photo: {
      src: waleStreetSpot,
      alt: 'Chiappini Street in the Bo-Kaap, with bright pink, orange and green houses, a white mosque on the right, and Lion’s Head behind',
      author: 'PIERRE ANDRE LECLERCQ',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      source: 'https://commons.wikimedia.org/wiki/File:120-130_Chiappini_Street,_Bo-Kaap_with_Mosque_Shafee_(01).jpg',
    },
    guide: {
      stand: 'On the pavement of Chiappini Street, just up from the Shafee Mosque.',
      face: 'Southwest, along the street.',
      frame: 'Let the line of houses run away from you, with the mountain at the top.',
      camera: 'Zoom in to about 2×, so the colours stack up.',
      light: 'Morning, when the sun’s on the fronts of the houses.',
      access: 'These are people’s homes. Stay off their steps, ask before you photograph anyone, and watch for cars.',
    },
    place: {
      name: 'Chiappini Street',
      point: { lat: -33.920256, lng: 18.414956 },
      from: 'OpenStreetMap, checked against photos taken there',
      checked: '2026-12-20',
      approach: 'From the museum, go up Wale Street to the corner of Chiappini Street. Turn right, and walk along to the white mosque. The view’s beside it.',
    },
    sources: [
      'https://commons.wikimedia.org/wiki/File:120-130_Chiappini_Street,_Bo-Kaap_with_Mosque_Shafee_(01).jpg',
      'https://www.openstreetmap.org',
    ],
  },
  {
    ...waleStreet,
    id: 'cape-wale-street-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'Once, they were all white',
    body: 'When these houses were rented out, they had to be white. The colours came later, and most are from the last fifty years or so. Ask somebody who lives here why they chose theirs.',
    sources: [AREA],
  },
  {
    ...waleStreet,
    id: 'cape-wale-street-taste-local',
    category: 'tasteLocal',
    title: 'A koesister on a Sunday',
    body: 'Not the plaited, syrupy one. The Cape Malay kind is a soft, spicy doughnut, with cinnamon, cardamom and coconut. Families here have them for Sunday breakfast.',
    sources: ['https://en.wikipedia.org/wiki/Koesister'],
  },
  {
    ...waleStreet,
    id: 'cape-wale-street-good-to-know',
    category: 'goodToKnow',
    title: 'It’s a neighbourhood',
    body: 'People live behind those doors, so don’t sit on their steps or look in at the windows. The museum’s in one of the oldest houses, from 1768.',
    time: 'Museum 9 AM to 5 PM, Monday to Saturday.',
    sources: [BOKAAP],
  },

  // --- Dorp Street and the Auwal Masjid ---
  {
    ...dorpStreet,
    id: 'cape-dorp-street-lead',
    lead: true,
    category: 'quietMoment',
    body: 'If it’s nearly time for prayers, stop and wait for the call. It’s been heard here for more than 200 years.',
    sources: [MOSQUE],
  },
  {
    ...dorpStreet,
    id: 'cape-dorp-street-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'She gave it away',
    body: 'The land belonged to Coridon, but it was his daughter who gave it for the mosque. Her name was Saartjie van de Kaap. Say that one, too.',
    sources: [MOSQUE],
  },
  {
    ...dorpStreet,
    id: 'cape-dorp-street-cultural-moment',
    category: 'culturalMoment',
    title: 'Written in Afrikaans, in Arabic letters',
    body: 'The children who studied here learned to write in Arabic letters, and used them for the language they spoke at home. Some of the first books in Afrikaans were written that way.',
    sources: ['https://en.wikipedia.org/wiki/Arabic_Afrikaans'],
  },

  // --- Signal Hill ---
  {
    ...signalHill,
    id: 'cape-signal-hill-lead',
    lead: true,
    category: 'familyMission',
    body: 'Find the lion. Lion’s Head is the pointed hill, and you’re sitting on its back.',
    sources: [HILL],
  },
  {
    ...signalHill,
    id: 'cape-signal-hill-photo-spot',
    category: 'photoSpot',
    title: 'The mountain in a frame',
    body: 'Somebody’s already done the framing for you: there’s a giant yellow picture frame up here, with Table Mountain in it.',
    photo: {
      src: signalHillSpot,
      alt: 'A big yellow metal frame on Signal Hill with Table Mountain framed inside it, under a blue sky',
      author: 'Darren Glanville',
      license: 'CC BY-SA 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
      source: 'https://commons.wikimedia.org/wiki/File:Signal_Hill_(11339417455).jpg',
    },
    guide: {
      stand: 'A few steps back from the yellow frame, on the side away from the mountain.',
      face: 'Southeast, toward Table Mountain.',
      frame: 'Put the flat top straight across the middle. Then take one with everybody inside it.',
      camera: 'The normal lens (1×), held level, or at a slant if you’re feeling silly.',
      light: 'Late afternoon, when the sun’s on the mountain.',
      access: 'There’s usually a short queue. It’s windy, so hold on to hats and small children.',
    },
    place: {
      name: 'The yellow frame',
      point: { lat: -33.918098, lng: 18.402331 },
      from: 'OpenStreetMap, checked against photos taken there',
      checked: '2026-12-20',
      approach: 'From the car park at the top, walk toward Table Mountain. You can’t miss it.',
    },
    sources: [
      'https://commons.wikimedia.org/wiki/File:Signal_Hill_(11339417455).jpg',
      'https://www.openstreetmap.org',
    ],
  },
  {
    ...signalHill,
    id: 'cape-signal-hill-cultural-moment',
    category: 'culturalMoment',
    title: 'The bang at noon',
    body: 'Every day but Sunday, a gun’s been fired from this hill at 12 o’clock, since 1806. Sailors set their clocks by it. People in town still jump.',
    sources: ['https://en.wikipedia.org/wiki/Noon_Gun'],
  },
  {
    ...signalHill,
    id: 'cape-signal-hill-look-closer',
    category: 'lookCloser',
    title: 'The tablecloth',
    body: 'If a white cloud’s pouring over the edge of Table Mountain, that’s the tablecloth. The story says that a pirate called Van Hunks is up there, having a smoking contest with the Devil.',
    sources: ['https://en.wikipedia.org/wiki/Table_Mountain'],
  },
  {
    ...signalHill,
    id: 'cape-signal-hill-good-to-know',
    category: 'goodToKnow',
    title: 'Wind, and going down',
    body: 'It’s cold up here once the sun’s gone, even in summer. Drive up or take a taxi, and leave with everyone else, rather than walking down in the dark. There are toilets about 2 minutes southwest.',
    cost: 'Free.',
    sources: [MAP],
  },
]
