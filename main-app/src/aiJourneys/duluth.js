// At the Edge of the Big Lake (Duluth, Minnesota), built the same way as the
// Waseda journey (testJourney.js). Every stop has its exact spot (`mapPoint`,
// from Wikipedia and OpenStreetMap), so it gets the live map, and the way to
// it from the stop before: how far (`distanceMeters`), how long
// (`travelMinutes`) and how hard (`effort`), from Google's routes and the
// heights along them (Open-Meteo), worked out once, in November 2026. The
// first two legs are on foot, and the rest by car.
//
// The narration tells one story from stop to stop: the canal Duluth dug
// through the sandbar in 1871, the bridge over it, the shore path, a Viking
// ship and a Norwegian immigrant's hill, and the sandbar itself to end on. The
// history was checked against published sources (Wikipedia) in November
// 2026. Stories that are only legends say so.
//
// Each stop's narration stands on its own, so it still reads right if the
// stops are walked in another order. What ties a stop to the ones around it
// (looking back, looking ahead, the way on and the ending) is in the Thread,
// the last section of its narration, marked `thread: true`: it's only
// shown when the journey is walked in its standard order (see
// storyThread.js). Split this way on 11 Dec 2026.
//
// The photos are from Wikimedia Commons, and need crediting (see Photo
// credits in the README). Nobody from Unfold has walked it yet, and the
// times at each stop are estimates.

import canalParkPhoto from '../assets/journey/duluth/canal-park.jpg'
import liftBridgePhoto from '../assets/journey/duluth/lift-bridge.jpg'
import lakewalkPhoto from '../assets/journey/duluth/lakewalk.jpg'
import glensheenPhoto from '../assets/journey/duluth/glensheen.jpg'
import engerTowerPhoto from '../assets/journey/duluth/enger-tower.jpg'
import parkPointPhoto from '../assets/journey/duluth/park-point.jpg'

// The spots near the stops.
import maritimeCenterPhoto from '../assets/journey/duluth/maritime-center.jpg'
import northPierLightPhoto from '../assets/journey/duluth/north-pier-light.jpg'
import fitgersPhoto from '../assets/journey/duluth/fitgers.jpg'

import {
  DEPARTURE, DISCOVERY, BUILD, DETOUR, PEAK, AFTERGLOW,
  ONE_DETOUR_NOTE, PEAK_CLOSE, BACK_TO_ROUTE, DINNER,
} from './parts.js'

const canalPark = {
  id: 'canalPark',
  name: 'Canal Park',
  summary: 'The harbor’s edge, where the big lake freighters come in.',
  photo: canalParkPhoto,
  photoAlt: 'A big red lake freighter moored in the harbor at Canal Park, in the evening light',
  memory: 'Where the day began.',
  mapPlace: 'Canal Park, Duluth, MN',
  mapPoint: { lat: 46.78027778, lng: -92.09305556 },
  travelMode: 'driving',
  travelMinutes: 0,
  stayMinutes: [10, 20],
  whileHere: {
    do: 'Walk out along the pier toward the lighthouse, and feel how much colder the air is out over the lake.',
    food: 'Canal Park is full of restaurants, from Grandma’s Saloon to the brewery by the lake.',
    restroom: 'In the Lake Superior Maritime Visitor Center, by the canal.',
  },
  ...DEPARTURE,
  narration: [
    { kind: 'heading', text: 'The Zenith City' },
    { text: 'Duluth is named after Daniel Greysolon, Sieur du Lhut, a French explorer who came this way in 1679. Its nickname came later, from the founder of its first newspaper, in a Fourth of July speech: the Zenith City of the Unsalted Seas.' },
    { kind: 'heading', text: 'A door dug with shovels' },
    { text: 'The long sandbar in front of you, Minnesota Point, used to stand between the town and the lake, so ships for Duluth had to sail out past its rival, Superior, in Wisconsin. In 1870 Duluth began cutting a canal straight through it. Wisconsin went to court to stop it, but local lore says that on 30 April 1871, residents called out by a brewer named Sidney Luce came with shovels and picks and dug the first channel themselves. The court order came that July, too late.' },
    { kind: 'find', text: 'Find the canal those shovels started: the straight cut out to the lake between two long piers, each with a lighthouse near its end.' },
    { kind: 'heading', text: 'Across the cut', thread: true },
    { text: 'Those shovels made Duluth a harbor town, and it’s been finding ways across its own canal ever since. The way across is the first stop.', thread: true },
    { className: 'narrationClose', text: 'The first stop is the big steel bridge over the canal, just a few minutes away. Tap “I’m Here” when you reach it.', thread: true },
  ],
}

const liftBridge = {
  id: 'liftBridge',
  name: 'Aerial Lift Bridge',
  summary: 'The steel bridge that lifts to let the ships through.',
  mapName: 'Lift Bridge',
  photo: liftBridgePhoto,
  photoAlt: 'Duluth’s Aerial Lift Bridge, a tall steel frame over the ship canal, against a blue sky',
  // The photo is wide and the screen is tall: keep the left tower in view,
  // rather than just the middle of the span.
  photoPosition: '5% center',
  memory: 'Watching the bridge, waiting for a ship.',
  mapPlace: 'Aerial Lift Bridge, Duluth, MN',
  mapPoint: { lat: 46.779, lng: -92.0929 },
  travelMode: 'walking',
  distanceMeters: 241,
  travelMinutes: 3,
  effort: { level: 'easy', note: 'Flat, a few minutes across Canal Park' },
  stayMinutes: [20, 30],
  whileHere: {
    do: 'Check the day’s ship schedule (the Duluth Shipping News) and time your visit for a ship coming in.',
    memory: 'Film a ship gliding under the raised bridge, horns and all. It’s the sound of Duluth.',
    restroom: 'In the Lake Superior Maritime Visitor Center, right by the canal.',
  },
  nearby: [
    {
      name: 'Lake Superior Maritime Visitor Center',
      note: 'Right by the canal: the story of the great ships of the lakes, from the Army Corps of Engineers, who look after the canal',
      meters: 104,
      photo: maritimeCenterPhoto,
      photoAlt: 'The Lake Superior Maritime Visitor Center, beside the ship canal',
      mapPlace: 'Lake Superior Maritime Visitor Center, Duluth, MN',
      mapPoint: { lat: 46.77986111, lng: -92.09236111 },
    },
    {
      name: 'North Pier Light',
      note: 'Walk out to the end of the north pier for the little lighthouse, with the whole lake in front of you',
      meters: 413,
      photo: northPierLightPhoto,
      photoAlt: 'The white lighthouse at the end of Duluth’s north pier',
      mapPlace: 'Duluth Harbor North Pier Light, Duluth, MN',
      mapPoint: { lat: 46.78094444, lng: -92.08827778 },
    },
  ],
  ...DISCOVERY,
  narration: [
    { kind: 'heading', text: 'A ferry in the air' },
    { text: 'The bridge began in 1905 as a transporter bridge. A gondola hung from the steel frame and carried up to 350 people at a time, with wagons, streetcars and cars, across the canal in about a minute. At busy times it went over every five minutes. In 1929 and 1930 it was rebuilt into the lift bridge you see now.' },
    { kind: 'heading', text: 'Saying hello' },
    { text: 'Its middle span rises 135 feet in about a minute, around five thousand times a year. As a ship comes through, it sounds its horn, and the bridge answers back with the same blasts. The most common is the Captain’s Salute: one long, then two short.' },
    { kind: 'find', text: 'Wait for a ship, and listen for the Captain’s Salute, long, short, short, and the bridge copying it back.' },
    { kind: 'heading', text: 'Over it later', thread: true },
    { text: 'Keep the bridge in mind: at the end of the day, you’ll cross it to the sandbar the canal cut through.', thread: true },
    { className: 'narrationClose', text: 'Next, we follow the shore on the Lakewalk, about half an hour on foot.', thread: true },
  ],
}

const glensheen = {
  id: 'glensheen',
  name: 'Glensheen',
  photo: glensheenPhoto,
  photoAlt: 'Glensheen, a large brick mansion, at the top of a sloping lawn among tall trees',
  memory: 'An old estate on the shore.',
  teaser: 'A grand family estate on the lake, with its gardens running down to its own boathouse. A short drive up the shore.',
  mapPlace: 'Glensheen, Duluth, MN',
  mapPoint: { lat: 46.81522, lng: -92.05179 },
  travelMode: 'driving',
  // From the Lakewalk stop. Driven, so the time it adds is there and back.
  distanceMeters: 3304,
  travelMinutes: 3,
  effort: { level: 'easy', note: 'A short drive up the shore on London Road' },
  stayMinutes: [60, 90],
  whileHere: {
    do: 'Take the self-guided tour of the house, then wander down through the gardens to the shore.',
    memory: 'Take a photo from the end of the pier by the boathouse, looking back up at the house.',
    restroom: 'On the estate.',
  },
  ...DETOUR,
  narration: [
    { kind: 'heading', text: 'The house on the lake' },
    { text: 'Glensheen was begun in 1905, the year the bridge opened, and finished in 1908, as the family home of Chester Congdon. It has 39 rooms on twelve acres of shore, and it cost $854,000 at the time, more than $22 million today.' },
    { kind: 'heading', text: 'Left as it was' },
    { text: 'In 1968 the estate was given to the University of Minnesota Duluth, which runs it as a museum. Chester Congdon’s art collection still hangs where it did when the family lived here.' },
    { kind: 'find', text: 'Find the boathouse, down at the bottom of the gardens on the water’s edge.' },
    { kind: 'heading', text: 'Iron under the bridge', thread: true },
    { text: 'Chester Congdon made his fortune in iron ore, the cargo that kept the big ships coming under the Lift Bridge.', thread: true },
    BACK_TO_ROUTE,
  ],
}

const lakewalk = {
  id: 'lakewalk',
  name: 'The Lakewalk',
  summary: 'A boardwalk along the rocky shore of Lake Superior.',
  mapName: 'Lakewalk',
  photo: lakewalkPhoto,
  photoAlt: 'The Lakewalk boardwalk along the rocky shore of Lake Superior, with the Lift Bridge in the distance',
  memory: 'Along the shore, with the lake beside you.',
  // Where the walk along the Lakewalk takes you.
  mapPlace: 'Leif Erikson Park, Duluth, MN',
  mapPoint: { lat: 46.7961735, lng: -92.0833062 },
  travelMode: 'walking',
  distanceMeters: 2451,
  travelMinutes: 34,
  effort: { level: 'easy', note: 'Mostly flat, along the shore on the Lakewalk' },
  stayMinutes: [45, 60],
  whileHere: {
    do: 'Go down onto the rocks by the water and dip a hand in Lake Superior. Even in August, it’s cold.',
    memory: 'Pick a smooth pebble from the shore to remember the lake by.',
    food: 'Fitger’s, the old brewery up the Lakewalk, has places to eat and a brewpub.',
  },
  nearby: [
    {
      name: 'Fitger’s',
      note: 'Duluth’s old brewery, which made beer here from 1881 to 1972. Now it’s shops, places to eat and a museum of the brewery’s history',
      meters: 687,
      photo: fitgersPhoto,
      photoAlt: 'The old brick Fitger’s Brewery building on Superior Street',
      mapPlace: 'Fitger’s, Duluth, MN',
      mapPoint: { lat: 46.7925, lng: -92.09055556 },
    },
  ],
  ...BUILD,
  detours: [glensheen],
  detoursNote: ONE_DETOUR_NOTE,
  narration: [
    { kind: 'heading', text: 'A path made from a freeway' },
    { text: 'When Interstate 35 was pushed through Duluth, the rock blasted out for it was used to build a new beach along the lake, and the Lakewalk was laid on top. Here the road went into tunnels instead, which is why the old Fitger’s brewery, the rose garden and this park are still standing. The brewery that became Fitger’s started out in 1859 on a stream owned by Sidney Luce, the brewer who, local lore says, called out the town to dig the canal in 1871.' },
    { kind: 'heading', text: 'A Viking ship on the lake' },
    { text: 'The park is named for a ship. The Leif Erikson, a Viking ship replica, was built in Norway in 1926, and Captain Gerhard Folgerø sailed it from Bergen by way of Iceland, Greenland and Labrador, then through the Great Lakes, landing in Duluth on 23 June 1927, after 6,700 miles. It stood in this park for decades, and since 2021 it’s been on show up the shore at Knife River.' },
    { kind: 'find', text: 'Find the statue of Leif Erikson himself, still standing in the park that took his ship’s name.' },
    { kind: 'heading', text: 'Up the hill', thread: true },
    { text: 'Remember the Viking ship: the best view in Duluth is up the hill, from a tower Norway’s crown prince came to open.', thread: true },
    { className: 'narrationClose', text: 'Up the shore, there’s an old estate that makes a good detour. Otherwise, the best view in Duluth is next, up the hill, and you’ll want the car for it.', thread: true },
  ],
}

const engerTower = {
  id: 'engerTower',
  name: 'Enger Tower',
  summary: 'An eight-sided stone tower, looking out over the city and lake.',
  photo: engerTowerPhoto,
  photoAlt: 'Enger Tower, a tall eight-sided stone lookout tower, against a deep blue sky',
  memory: 'The city, the harbor and the lake, all at once.',
  mapPlace: 'Enger Tower, Duluth, MN',
  mapPoint: { lat: 46.77611111, lng: -92.125 },
  travelMode: 'driving',
  distanceMeters: 11835,
  travelMinutes: 12,
  effort: { level: 'easy', note: 'A drive up the hill: the tower stands about 150 metres above the lake' },
  stayMinutes: [20, 30],
  whileHere: {
    do: 'Find the peace bell in the park, a gift from Duluth’s sister city of Ohara, in Japan, with a small Zen garden beside it.',
    memory: 'Take a photo from the top of the tower in the late afternoon, when the light is best.',
  },
  ...PEAK,
  narration: [
    { kind: 'heading', text: 'A furniture seller’s hill' },
    { text: 'Bert Enger came to America from Norway, failed at his first business, then did well selling furniture in Duluth. When he died in 1931, he left much of what he had to the city, including this hill.' },
    { kind: 'heading', text: 'Norway’s crown prince' },
    { text: 'The tower was built in his honour: eighty feet of stone, five stories high. It was dedicated on 15 June 1939 by Crown Prince Olav and Crown Princess Märtha of Norway.' },
    { kind: 'find', text: 'From the top, find the Lift Bridge. Then follow the thin line of Park Point out across the water.' },
    { kind: 'heading', text: 'The whole day from the top', thread: true },
    { text: 'You made it. This is what the day was building toward: the bridge where you started and the sandbar where you’ll finish, all laid out below. Bert Enger came from Norway like the Viking ship’s crew, and twelve years after the ship came in below, Norway’s crown prince opened this tower in his honour.', thread: true },
    PEAK_CLOSE,
  ],
}

const parkPoint = {
  id: 'parkPoint',
  name: 'Park Point Beach',
  summary: 'A long sandy beach on the sandbar across the bridge.',
  photo: parkPointPhoto,
  photoAlt: 'A long sandy beach on Lake Superior at Park Point, with driftwood on the sand',
  memory: 'The end of the day, on the sand.',
  mapPlace: 'Park Point Beach House, Duluth, MN',
  mapPoint: { lat: 46.7313497, lng: -92.0510557 },
  travelMode: 'driving',
  distanceMeters: 11046,
  travelMinutes: 21,
  effort: { level: 'easy', note: 'Down the hill and over the Lift Bridge onto Park Point. If the bridge is up for a ship, it’s a short wait' },
  stayMinutes: [45, 60],
  whileHere: {
    do: 'Walk the beach barefoot and look for beach glass, worn smooth by the waves.',
    memory: 'Write your names in the sand with the Lift Bridge in the background, and take a photo before the lake rubs it out.',
    food: 'Bring a picnic and eat it on the sand.',
    restroom: 'At the Beach House, in summer.',
  },
  ...AFTERGLOW,
  narration: [
    { kind: 'heading', text: 'An island since 1871' },
    { text: 'You’re on Minnesota Point, the sandbar the canal cut through. Since the canal was dug in 1871, it’s been, strictly speaking, an island, and since 1905 the bridge has joined it to the city.' },
    { kind: 'heading', text: 'Miles of sand' },
    { text: 'The point runs about seven miles out between the lake and the harbor. With Wisconsin Point reaching out from the other side, that’s about ten miles of sand in all.' },
    { kind: 'find', text: 'Look back up the shore. On a clear day you can pick out the Lift Bridge, far off.' },
    { kind: 'heading', text: 'Over the bridge this time', thread: true },
    { text: 'Earlier, you watched the bridge. This time, you went over it, onto the island those shovels made. That bridge far off up the shore is where the day began.', thread: true },
    { ...DINNER, thread: true },
  ],
}

export default {
  id: 'duluth',
  aiMade: true,
  name: 'At the Edge of the Big Lake',
  location: 'DULUTH · MINNESOTA, USA',
  city: 'Duluth',
  // The Lakewalk rather than the bridge: it's tall, like the screens it
  // fills, and the bridge is in it anyway, in the distance.
  photo: lakewalkPhoto,
  photoAlt: lakewalk.photoAlt,
  blurb: 'Along Lake Superior, from the Lift Bridge up to the best view in town.',
  walking: 'Walk + drive',
  stops: '~5 stops',
  difficulty: 'Easy',
  experienceLevel: 'localDiscovery',
  // Split for the Thread (see storyThread.js), so its stops can be walked in
  // another order: CHOOSE NEXT STOP on each arrived screen, and EDIT JOURNEY
  // on Get Ready, which for now says it's coming soon.
  editable: true,
  // When its places are open, for today's hours on Get Ready (openingHours.js
  // says how to write them), in the journey's own time zone.
  timeZone: 'America/Chicago',
  openingHours: {
    'Canal Park': '24/7',
    'Aerial Lift Bridge': '24/7',
    // Its hours change with the season: Thursday to Monday in spring and fall.
    'Lake Superior Maritime Visitor Center': 'unknown',
    'North Pier Light': '24/7',
    'The Lakewalk': '24/7',
    // Shops and restaurants, each with its own hours.
    'Fitger’s': 'unknown',
    // Holiday tours keep their own evening hours.
    'Glensheen': '09:00-17:00',
    // City parks with no hours posted online.
    'Enger Tower': 'unknown',
    'Park Point Beach': 'unknown',
  },
  // Transportation & parking, short, for Get Ready (GettingThere.jsx says how
  // to write it): 100 words at most. The Details tab keeps the full list.
  transport: {
    ways: ['Car'],
    parking: [
      { name: 'Canal Park lots', detail: 'Paid from mid-May, and some are free in winter. Pay at the kiosk or with the Park Duluth app.', price: 'From about $1 an hour' },
    ],
  },
  experiences: ['Scenic', 'Nature', 'Historical'],
  departure: canalPark,
  discovery: liftBridge,
  build: lakewalk,
  peak: engerTower,
  afterglow: parkPoint,
  startArea: 'Duluth, Minnesota, USA',
  // When to go (Weather & Best Time to Go, BestTime.jsx).
  bestTime: {
    season: 'Summer to early fall',
    seasonNote: 'For warm days by the lake, and the ships coming in under the bridge. The fall colors come in from late September.',
    timeOfDay: 'In the afternoon and evening',
    timeNote: 'It ends on the beach at Park Point, lovely as the light goes.',
  },
  // For Before You Go on See Your Journey (BeforeYouGo.jsx, which explains
  // the shape). Checked in November 2026 against Glensheen's ticketing, the
  // Maritime Visitor Center's listing and the Duluth Fire Department's beach
  // warnings.
  // Hours and parking checked again in December 2026 (Glensheen, the Lake
  // Superior Marine Museum Association and the City of Duluth).
  beforeYouGo: {
    checked: 'December 2026',
    bring: [
      'A warm layer, even in summer: it’s often much cooler by the lake than inland.',
      'Comfortable shoes, for the Lakewalk and Enger Tower’s stairs.',
      'Water, sunscreen and a hat for the beach at the end.',
    ],
    costs: [
      'Canal Park, the Lift Bridge, the Lakewalk, Enger Tower and Park Point Beach are free.',
      { lead: 'Lake Superior Maritime Visitor Center', text: 'Free (donations welcome).' },
      { lead: 'Glensheen', text: 'The self-guided Classic Tour is $20, $18 for seniors (62+) and veterans, and $8 for ages 5–17.' },
      'Parking in Canal Park is mostly paid.',
    ],
    getting: [
      { lead: 'Parking in Canal Park', text: 'Canal Park’s lots are paid in the busy season (from May 15 in 2026), and some are free over the winter. Rates vary by lot, from about $1 an hour, with a daily maximum at some, and they’re posted at each lot. Pay at the kiosk or with the Park Duluth app. The lots fill on summer weekends, so come early.' },
      { lead: 'Street parking', text: 'Duluth’s street meters are $2 an hour, paid with the Park Duluth app.' },
      'You’ll want a car: the walk starts in Canal Park, then drives up to Enger Tower and out to Park Point.',
      'The walk ends at Park Point Beach, about 6 km from Canal Park, across the Lift Bridge. When the bridge rises for a ship, traffic to and from Park Point waits a few minutes.',
    ],
    access: [
      'Canal Park and the Lakewalk are flat and paved.',
      'Enger Tower is climbed by stairs.',
      'Park Point is a sand beach, hard going with a wheelchair or stroller beyond the paths.',
    ],
    restrictions: [
      { lead: 'Canal Park, the Lift Bridge, the North Pier Light and the Lakewalk', text: 'Outdoors, so you can walk them any time. The shops and restaurants in Canal Park keep their own hours.' },
      { lead: 'Lake Superior Maritime Visitor Center', text: 'Its hours change with the season: in spring and fall it’s been open Thursday to Monday, from 10 AM to 4:30 or 5 PM, with longer hours in summer and shorter ones in winter. Check before you go.' },
      { lead: 'Fitger’s', text: 'Shops and restaurants, each with its own hours.' },
      { lead: 'Glensheen', text: 'Usually open 9 AM–5 PM, all year. The self-guided Classic Tour starts whenever you check in at the Ticket House. Around the holidays, special tours keep their own evening hours.' },
      { lead: 'Enger Tower and Park Point Beach', text: 'City parks. We couldn’t find posted hours for them, so check the signs.' },
    ],
    rules: [
      { lead: 'Park Point Beach', text: 'There are no lifeguards, and rip currents can be dangerous. When the red flags are up, stay out of the water.' },
    ],
    tips: [
      'Check the ship schedule (the Duluth Shipping News) to see a big ship pass under the Lift Bridge.',
      'Lake Superior is cold all year: even in August, it’s more of a paddle than a swim.',
      'The view from Enger Tower is best in the late afternoon and at sunset.',
    ],
  },
  match: {
    moods: { Peaceful: 75, Adventurous: 65, Romantic: 65, Curious: 70, Playful: 55, Cultural: 50 },
    with: { Solo: 75, Couple: 85, Family: 85, 'Friends / Group': 80 },
    preferences: {
      'Pet friendly': 70, 'Avoid alcohol': 70, 'More nature': 80, 'Food stops': 60,
      Coastal: 85, 'More urban': 45, 'Hiking involved': 30, 'Budget friendly': 65,
    },
  },
  description: [
    'Duluth sits at the very tip of Lake Superior, and in 1871 its people dug themselves a door to it: a canal cut straight through the sandbar, by hand, the story goes, before the courts could stop them. Everything here grew up around that cut: the bridge that rises over it for the ships, the path along the shore, and the hill where it all lays itself out below you.',
    'This journey follows that story from the canal to the top of the hill, with a Viking ship and Norway’s crown prince along the way, and ends on the sandbar itself, on a beach that runs for miles.',
  ],
  // Why It's Cool on the journey's page (JourneyPage.jsx): what you'll
  // discover, why it matters, and what it feels like, a sentence each.
  whyCool: {
    discovery: 'How a town at the tip of Lake Superior dug its own door to the lake, and grew up around it.',
    significance: 'The canal cut through the sandbar in 1871, the bridge that lifts for the ships, and the Norwegian immigrant remembered by the tower on the hill.',
    feeling: 'Big-sky and breezy: waves on the shore, ships under the bridge, and miles of sand to finish.',
  },
  route: [canalPark, liftBridge, lakewalk, engerTower, parkPoint],
  wrapUp: {
    heading: 'You made it.',
    message: 'That was Duluth, from the waterfront to the top of the hill and back to the lake. Whatever you took from the day, it’s yours now.',
    summary: 'You started in Canal Park by the canal, watched the Lift Bridge, walked the Lakewalk along the shore, climbed Enger Tower for the view over everything, and finished on the beach at Park Point.',
  },
}
