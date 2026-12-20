// From Polar Bears to Palm Trees (Como Park Zoo & Conservatory, St. Paul): a
// short, free winter morning for a family with children. One of the three
// winter family journeys made on 20 and 21 Dec 2026 to Dad's Journey Generator
// handoff (v1.0, kept in JOURNEY_GENERATOR.md), for Dad to try out.
//
// Its peak, chosen first: the Sunken Garden, a long glass room planted with
// flowers in the middle of winter. Everything before it is there to make it
// land: the cold first, with the polar bears, then a rainforest, then palms
// under a glass dome from 1915. The thread is the glass, with winter on one
// side of it and everything else on the other.
//
// Primary mood: Peaceful, then Curious. Audience: a family with children of
// any age, strollers included. All on foot, and mostly indoors.
//
// Looked up on 20 Dec 2026: Como's own pages (hours, the flower shows, the
// gardens, the rainforest, its history, its photography rules) and Wikipedia.
// Spots from OpenStreetMap, which has the buildings but not each room inside,
// so the last three stops share the conservatory's spot. The minutes between
// rooms are estimates.
//
// Each stop's narration stands on its own. What ties it to the others is in
// the Thread, its last section, marked `thread: true` (see storyThread.js).

import heroPhoto from '../assets/journey/como-winter/hero.jpg'
import bearsPhoto from '../assets/journey/como-winter/polar-bears.jpg'
import slothPhoto from '../assets/journey/como-winter/chloe.jpg'
import palmPhoto from '../assets/journey/como-winter/palm-dome.jpg'
import sunkenGardenPhoto from '../assets/journey/como-winter/sunken-garden.jpg'
import bonsaiPhoto from '../assets/journey/como-winter/bonsai.jpg'

import { DEPARTURE, DISCOVERY, BUILD, PEAK, AFTERGLOW, PEAK_CLOSE } from './parts.js'

const polarBears = {
  id: 'polarBears',
  name: 'Polar Bear Odyssey',
  summary: 'Polar bears, out in the weather they’re made for.',
  mapName: 'Polar Bears',
  photo: bearsPhoto,
  photoAlt: 'Two polar bears nose to nose in the snow at Como Zoo',
  memory: 'Cold noses with the polar bears.',
  mapPlace: 'Polar Bear Odyssey, Como Park Zoo, 1225 Estabrook Drive, St. Paul, MN',
  mapPoint: { lat: 44.9832, lng: -93.1534 },
  travelMode: 'walking',
  travelMinutes: 0,
  stayMinutes: [20, 30],
  ...DEPARTURE,
  narration: [
    { kind: 'heading', text: 'Dressed for it' },
    { text: 'A polar bear’s fur isn’t really white. Each long hair is hollow and see-through, and the skin underneath is black. Add a thick layer of fat, and a January morning in Minnesota is just a nice day out.' },
    { kind: 'heading', text: 'Room to dig' },
    { text: 'The zoo rebuilt this home for its bears in 2010, with deep pools and real ground to dig in. The zoo itself goes back to 1897, when it had three deer.' },
    { kind: 'find', text: 'Find a bear’s front paw, and hold up your own hand to compare.' },
    { kind: 'heading', text: 'Remember this cold', thread: true },
    { text: 'Notice how your nose feels right now. Today goes from here to somewhere with palm trees, and it’s about a seven-minute walk.', thread: true },
    { className: 'narrationClose', text: 'Head back to the Visitor Center, and go to its south end. Tap “I’m Here” at the door to Tropical Encounters.', thread: true },
  ],
}

const tropicalEncounters = {
  id: 'tropicalEncounters',
  name: 'Tropical Encounters',
  summary: 'An indoor rainforest, with a sloth somewhere in the branches.',
  mapName: 'Rainforest',
  photo: slothPhoto,
  photoAlt: 'Chloe the sloth hanging from a branch at Como, looking sideways',
  memory: 'Looking for Chloe the sloth.',
  mapPlace: 'Tropical Encounters, Como Park Zoo & Conservatory, 1225 Estabrook Drive, St. Paul, MN',
  mapPoint: { lat: 44.98156, lng: -93.1522 },
  travelMode: 'walking',
  distanceMeters: 456,
  travelMinutes: 7,
  effort: { level: 'easy', note: 'Outdoors, back to the Visitor Center' },
  stayMinutes: [20, 30],
  ...DISCOVERY,
  narration: [
    { kind: 'heading', text: 'Coats off' },
    { text: 'This is a small piece of a Central or South American rainforest, with a roof on it. The stingrays, the turtles, the frogs and the green anaconda all come from there, and so do the trees. The birds go wherever they like, so watch your head.' },
    { kind: 'heading', text: 'Somebody slow' },
    { text: 'Chloe lives up in the branches. She’s a two-toed sloth, and she isn’t in a hurry. From below she can look like a bundle of old leaves, so if you don’t see her, look again at anything that isn’t moving.' },
    { kind: 'find', text: 'Find Chloe. Whoever spots her first gets to tell everyone else “warmer” or “colder”.' },
    { kind: 'heading', text: 'Two sides of the glass', thread: true },
    { text: 'A few minutes ago you were standing in the snow with bears. It’s still out there, on the other side of the glass, and the next room has been keeping it out for more than a hundred years.', thread: true },
    { className: 'narrationClose', text: 'Go on into the Marjorie McNeely Conservatory, a couple of minutes away. Tap “I’m Here” when you’re under the dome.', thread: true },
  ],
}

const palmDome = {
  id: 'palmDome',
  name: 'The Palm Dome',
  summary: 'Palm trees under a glass dome from 1915.',
  photo: palmPhoto,
  photoAlt: 'The Palm Dome, with the bronze figure Crest of the Wave on its fountain and palms all around',
  memory: 'Palm trees in the middle of winter.',
  mapPlace: 'Palm Dome, Marjorie McNeely Conservatory, 1225 Estabrook Drive, St. Paul, MN',
  mapPoint: { lat: 44.9819, lng: -93.1513 },
  travelMode: 'walking',
  distanceMeters: 162,
  travelMinutes: 3,
  effort: { level: 'easy', note: 'From the Visitor Center into the conservatory' },
  stayMinutes: [15, 20],
  ...BUILD,
  narration: [
    { kind: 'heading', text: 'Opening day, 1915' },
    { text: 'Nearly 3,000 people came to see this glasshouse on the day it opened, November 7, 1915. The dome is 64 feet high, with more than 150 kinds of palms and their relatives under it. Some of the plants are over 100 years old.' },
    { kind: 'heading', text: 'The day the roof came in' },
    { text: 'In 1962, a hailstorm smashed more than half of the conservatory’s glass, and damaged a lot of the plants inside. The big repair, from 1987 to 1992, replaced the glass and saved the building.' },
    { kind: 'find', text: 'Find the leaf you’d most like to have as an umbrella.' },
    { kind: 'heading', text: 'One more door', thread: true },
    { text: 'Bears, then a rainforest, then palms. Each room has been a bit further from winter than the last. The next one is as far as it goes.', thread: true },
    { className: 'narrationClose', text: 'The Sunken Garden is in the long wing off the dome. Let the youngest go first, and tap “I’m Here” as you walk in.', thread: true },
  ],
}

const sunkenGarden = {
  id: 'sunkenGarden',
  name: 'The Sunken Garden',
  summary: 'A long glass room full of flowers, with snow outside.',
  photo: sunkenGardenPhoto,
  photoAlt: 'The Sunken Garden at Como in December, with rows of red poinsettias on both sides of a long pool',
  memory: 'The whole garden in flower, in winter.',
  mapPlace: 'Sunken Garden, Marjorie McNeely Conservatory, 1225 Estabrook Drive, St. Paul, MN',
  mapPoint: { lat: 44.98191, lng: -93.15147 },
  travelMode: 'walking',
  distanceMeters: 40,
  travelMinutes: 1,
  effort: { level: 'easy', note: 'Through the doors off the dome' },
  stayMinutes: [20, 30],
  ...PEAK,
  narration: [
    { kind: 'heading', text: 'Planted all over again' },
    { text: 'The gardeners change this whole room for every show, several times a year. December is poinsettias. From January to March, it’s azaleas, camellias and flowering bulbs. St. Paul has been coming to the holiday show here since 1925.' },
    { kind: 'heading', text: 'For anybody' },
    { text: 'The conservatory did two jobs when it opened. It grew the plants for parks all over St. Paul, and it gave people somewhere green to go all year round. It’s still free to walk in.' },
    { kind: 'find', text: 'Find a color you haven’t seen outside since October.' },
    { kind: 'heading', text: 'As far from winter as it goes', thread: true },
    { text: 'You made it. This is what the day was building toward: a garden in full flower, with the cold you started in right there behind the glass. There’s one more room, and everything in it is small.', thread: true },
    PEAK_CLOSE,
  ],
}

const bonsaiPavilion = {
  id: 'bonsaiPavilion',
  name: 'The Bonsai Pavilion',
  summary: 'Tiny old trees, and a window onto a Japanese garden in the snow.',
  mapName: 'Bonsai',
  photo: bonsaiPhoto,
  photoAlt: 'A ponderosa pine bonsai in a shallow brown pot at the Marjorie McNeely Conservatory',
  memory: 'Choosing our favorite tiny tree.',
  mapPlace: 'Ordway Gardens, Marjorie McNeely Conservatory, 1225 Estabrook Drive, St. Paul, MN',
  // The conservatory's spot again: the pavilion isn't on the map by itself.
  mapPoint: { lat: 44.98191, lng: -93.15147 },
  travelMode: 'walking',
  distanceMeters: 60,
  travelMinutes: 2,
  effort: { level: 'easy', note: 'Follow the signs to the Ordway Gardens' },
  stayMinutes: [15, 20],
  ...AFTERGLOW,
  narration: [
    { kind: 'heading', text: 'A tree in a pot' },
    { text: 'That’s all the word bonsai means. These are real trees, kept small by people who’ve trimmed and looked after them for years. Como has the largest public collection in the upper Midwest, and it started with a gift of trees from a bank in 1987.' },
    { kind: 'heading', text: 'A garden from Nagasaki' },
    { text: 'Look out of the windows. The Japanese Garden opened in 1979, with a design from Nagasaki, St. Paul’s sister city. Nobody’s walking in it at this time of year, so you get to see it with the snow left just as it fell.' },
    { kind: 'find', text: 'Choose a tiny tree. If you were small enough to climb it, where would you sit?' },
    { kind: 'heading', text: 'Back through the glass', thread: true },
    { text: 'Today you went from bears in the snow to a sloth in the treetops, then palms, then a garden in flower, and now you’re looking at winter again, from the warm side. Which room would you live in?', thread: true },
    { className: 'narrationClose', text: 'That’s the day. Mittens on, one more time.', thread: true },
  ],
}

export default {
  id: 'comoWinter',
  aiMade: true,
  name: 'From Polar Bears to Palm Trees',
  location: 'COMO PARK · MINNESOTA, USA',
  city: 'St. Paul',
  photo: heroPhoto,
  photoAlt: 'A polar bear looking straight at you over a bank of snow at Como Zoo, with snow falling',
  blurb: 'Polar bears in the snow, then a rainforest, a palm dome and a garden in flower, all a few minutes apart.',
  walking: 'Easy walking',
  stops: '~5 stops',
  difficulty: 'Easy',
  experienceLevel: 'simpleEscape',
  // Split for the Thread (see storyThread.js).
  editable: true,
  timeZone: 'America/Chicago',
  openingHours: {
    // The zoo has the rainforest, too, in the Visitor Center.
    'Como Zoo': '10:00-16:00',
    // Mondays run late, except the two here. It's 10 to 6 every day from May
    // to Labor Day (September 6 in 2027).
    'Marjorie McNeely Conservatory':
      'Tu-Su 10:00-16:00; Mo 10:00-18:00; May 01-Sep 06 10:00-18:00; 2026 Dec 21 10:00-16:00; 2027 Feb 22 10:00-16:00',
    // Closed while the flowers are changed over.
    'The Sunken Garden':
      'Tu-Su 10:00-16:00; Mo 10:00-18:00; May 01-Sep 06 10:00-18:00; 2026 Dec 21 10:00-16:00; 2027 Jan 04-08 off; 2027 Feb 22 10:00-16:00; 2027 Mar 15-19 unknown; 2027 Apr 26-29 off',
  },
  // Transportation & parking, short, for Get Ready (GettingThere.jsx says how
  // to write it): 100 words at most. The Details tab keeps the full list.
  transport: {
    ways: ['Car', 'Bus'],
    parking: [
      { name: 'Como’s own lots', detail: 'By the entrance on Estabrook Drive, with street parking around the park.', price: 'Check signs' },
    ],
    transit: [
      { name: 'Buses 3 and 83', detail: 'Metro Transit, to Como Park.', price: '$2 a ride' },
    ],
  },
  experiences: ['Nature', 'Interactive', 'Scenic', 'Historical'],
  departure: polarBears,
  discovery: tropicalEncounters,
  build: palmDome,
  peak: sunkenGarden,
  afterglow: bonsaiPavilion,
  startArea: 'Como Park, St. Paul, Minnesota, USA',
  bestTime: {
    season: 'December to mid-March',
    seasonNote: 'The colder it is, the better this works. The Holiday Flower Show runs to January 3, 2027, and the Winter Flower Show from January 9 to March 14. The Sunken Garden is closed in between.',
    timeOfDay: 'From 10 in the morning',
    timeNote: 'Everything opens at 10 AM, and Como closes at 4 PM most days.',
  },
  beforeYouGo: {
    checked: 'December 2026',
    bring: [
      'Coats, hats and mittens for the first half hour, and something light underneath: the rest is warm and damp.',
      'A bag big enough for everyone’s coats.',
      'A stroller, if you need one: Como rents wheelchairs and scooters, but not strollers.',
    ],
    costs: [
      { lead: 'Free', text: 'Como suggests a donation of $8 for an adult and $5 for a child, and you’re welcome either way.' },
      'Wheelchairs are $10 to rent, and electric scooters $30.',
    ],
    getting: [
      { lead: 'Parking', text: 'There are lots by the entrance at 1225 Estabrook Drive, and street parking around the park. Check the signs: we couldn’t confirm the rules for every lot.' },
      { lead: 'By bus', text: 'Metro Transit’s routes 3 and 83 stop at Como Park.' },
    ],
    access: [
      'The indoor rooms are joined up, and wheelchairs and electric scooters can be rented at the Visitor Center.',
      'The walk to the polar bears and back is outdoors, and can be icy.',
      'Como also runs sensory-friendly mornings from 9 to 10 AM on some dates: its website has the list.',
    ],
    restrictions: [
      { lead: 'The zoo', text: 'Open every day of the year, 10 AM–4 PM. In bad weather, some animals stay inside.' },
      { lead: 'The conservatory', text: '10 AM–4 PM from Tuesday to Sunday, and to 6 PM on Mondays, until the end of April 2027. On December 21, 2026 and February 22, 2027, it closes at 4 PM.' },
      { lead: 'The Sunken Garden', text: 'Closed January 4–8, 2027, between the holiday and winter shows. The winter show ends on March 14, and the spring one starts on March 20, so check before coming in between.' },
    ],
    rules: [
      { lead: 'Photos in the conservatory', text: 'Snapshots are fine, but not posed photo sessions, group portraits or tripods during public hours.' },
    ],
    tips: [
      'See the bears first. It’s the only cold part, and it makes everything after it feel better.',
      'In December 2026, the zoo’s calendar had a polar bear talk at 10:30 AM every day. Check the calendar for your date.',
      'If your glasses fog up when you go in, leave your camera in its bag for ten minutes too, so it can warm up.',
    ],
  },
  match: {
    moods: { Peaceful: 92, Adventurous: 25, Romantic: 50, Curious: 88, Playful: 70, Cultural: 45 },
    with: { Solo: 60, Couple: 70, Family: 98, 'Friends / Group': 60 },
    preferences: {
      'Pet friendly': 0, 'Avoid alcohol': 98, 'More nature': 85, 'Food stops': 25,
      Coastal: 5, 'More urban': 50, 'Hiking involved': 5, 'Budget friendly': 98,
    },
  },
  description: [
    'On a freezing morning in St. Paul, you can stand in the snow with polar bears, and a few minutes later be looking for a sloth in a rainforest. It’s all at Como, where the zoo and the old glass conservatory are next door to each other, and both are free.',
    'This short family morning takes the cold part first. Then it goes indoors, through the rainforest and the 1915 palm dome, to the Sunken Garden, which is planted full of flowers all winter. It ends with trees small enough to put on a table.',
  ],
  whyCool: {
    discovery: 'A garden in full flower, with snow on the other side of the glass.',
    significance: 'St. Paul has come here to get out of the winter since 1915, and it’s still free.',
    feeling: 'Cold first, then warm. It’s short enough for little legs, and slow enough for everyone else.',
  },
  route: [polarBears, tropicalEncounters, palmDome, sunkenGarden, bonsaiPavilion],
  wrapUp: {
    heading: 'You made it.',
    message: 'That was the Arctic to the tropics, without leaving St. Paul.',
    summary: 'You stood in the cold with polar bears, looked for Chloe in the rainforest, walked under palms in a dome from 1915, found a whole garden in flower, and chose a tiny tree.',
  },
}
