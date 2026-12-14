// Down by the St. Croix (Stillwater, Minnesota), built the same way as the
// Waseda journey (testJourney.js). Every stop has its exact spot (`mapPoint`,
// from Wikipedia and OpenStreetMap), so it gets the live map, and the walk to
// it from the stop before: how far (`distanceMeters`), how long
// (`travelMinutes`) and how hard (`effort`), from Google's walking routes and
// the heights along them (Open-Meteo), worked out once, in November 2026.
//
// The narration tells one story from stop to stop: a lumber town on the
// river, the meeting on Main Street that started Minnesota, the boom-town
// courthouse, the prison where Jesse James's partners were held, and the old
// bridge over to Wisconsin. The history was checked against published
// sources (Wikipedia) in November 2026.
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

import lowellParkPhoto from '../assets/journey/stillwater/lowell-park.jpg'
import mainStreetPhoto from '../assets/journey/stillwater/main-street.jpg'
import courthousePhoto from '../assets/journey/stillwater/courthouse.jpg'
import wardensHousePhoto from '../assets/journey/stillwater/wardens-house.jpg'
import liftBridgePhoto from '../assets/journey/stillwater/lift-bridge.jpg'
import liftBridgeNightPhoto from '../assets/journey/stillwater/lift-bridge-night.jpg'

// The spots near the stops.
import staplesSawmillPhoto from '../assets/journey/stillwater/staples-sawmill.jpg'
import nelsonsPhoto from '../assets/journey/stillwater/nelsons-ice-cream.jpg'

import {
  DEPARTURE, DISCOVERY, BUILD, DETOUR, PEAK, AFTERGLOW,
  ONE_DETOUR_NOTE, PEAK_CLOSE, BACK_TO_ROUTE, DINNER,
} from './parts.js'

const lowellPark = {
  id: 'lowellPark',
  name: 'Lowell Park',
  summary: 'A riverfront park where the old lumber town began.',
  photo: lowellParkPhoto,
  photoAlt: 'A white pavilion on the riverfront in Lowell Park, with the St. Croix River and the Lift Bridge behind',
  memory: 'Where the day began.',
  mapPlace: 'Lowell Park, Stillwater, MN',
  mapPoint: { lat: 45.0577798, lng: -92.8049645 },
  travelMode: 'driving',
  travelMinutes: 0,
  stayMinutes: [10, 20],
  whileHere: {
    do: 'Walk down to the water’s edge and watch the boats on the St. Croix.',
    memory: 'Take a photo of the Lift Bridge from the park: you’ll be back here at dusk to see it lit up.',
  },
  ...DEPARTURE,
  narration: [
    { kind: 'heading', text: 'A town named for calm water' },
    { text: 'In 1843, John McKusick built the first sawmill here and suggested the name Stillwater. The town was founded that October, and it grew on lumber: logs cut in the forests to the north came floating down the St. Croix to its mills.' },
    { kind: 'heading', text: 'The log boom' },
    { text: 'Upriver, from 1856 to 1914, the St. Croix Boom caught the logs on their way down, sorted them by their owners’ marks, and sent them on to the right mills.' },
    { kind: 'find', text: 'Find the Lift Bridge downriver, with its two tall towers.' },
    { kind: 'heading', text: 'Built on logs', thread: true },
    { text: 'Keep those logs in mind as you go: much of what you’ll pass today was built on what they earned. And that bridge downriver is yours to walk across later.', thread: true },
    { className: 'narrationClose', text: 'Main Street is right behind you.', thread: true },
  ],
}

const mainStreet = {
  id: 'stillwaterMainStreet',
  name: 'Main Street',
  summary: 'Old brick blocks in the birthplace of Minnesota.',
  photo: mainStreetPhoto,
  photoAlt: 'The old brick rooftops of downtown Stillwater, with wooded bluffs behind them, under a blue sky',
  memory: 'Browsing along Main Street.',
  mapPlace: 'Main Street and Myrtle Street, Stillwater, MN',
  mapPoint: { lat: 45.05597, lng: -92.80612 },
  travelMode: 'walking',
  distanceMeters: 257,
  travelMinutes: 4,
  effort: { level: 'easy', note: 'Flat, a block in from the river' },
  stayMinutes: [45, 60],
  whileHere: {
    do: 'Browse the antique and book shops: Stillwater was America’s first “booktown”.',
    memory: 'Pick up an old postcard of Stillwater in an antique shop, and send it to someone.',
    food: 'Main Street has cafés, bakeries and restaurants, some with river views.',
  },
  nearby: [
    {
      name: 'Isaac Staples’ Sawmill',
      note: 'Stillwater’s second sawmill, from 1850, with its 80-foot smokestack. Now it’s shops, with apartments upstairs',
      meters: 431,
      photo: staplesSawmillPhoto,
      photoAlt: 'The old stone sawmill powerhouse and its tall smokestack, at the north end of Main Street',
      mapPlace: 'Isaac Staples Sawmill, Stillwater, MN',
      mapPoint: { lat: 45.059722, lng: -92.8075 },
    },
  ],
  ...DISCOVERY,
  narration: [
    { kind: 'heading', text: 'The birthplace of Minnesota' },
    { text: 'In 1848, a convention met right here, on the corner of Main and Myrtle, and began the process that made Minnesota a territory, and in the end a state. That’s why Stillwater calls itself the birthplace of Minnesota.' },
    { kind: 'heading', text: 'Built on lumber' },
    { text: 'The brick buildings along Main Street went up on lumber money. Today they’re full of antique shops, bookshops and places to eat.' },
    { kind: 'find', text: 'At the north end of Main Street, find the old Staples sawmill, its tall stone smokestack still standing after more than 170 years.' },
    { kind: 'heading', text: 'Up the hill', thread: true },
    { text: 'The lumber money that built Main Street built a courthouse up the hill too, when the county was booming.', thread: true },
    { className: 'narrationClose', text: 'When you’re ready, head up the hill. There’s a view waiting.', thread: true },
  ],
}

const wardensHouse = {
  id: 'wardensHouse',
  name: 'Warden’s House Museum',
  mapName: 'Warden’s House',
  photo: wardensHousePhoto,
  photoAlt: 'The Warden’s House, a two-storey stone house with a wooden porch, framed by trees',
  memory: 'The warden’s old house.',
  teaser: 'The house where the wardens of the old territorial prison once lived, now a small museum. At the north end of town.',
  mapPlace: 'Warden’s House Museum, Stillwater, MN',
  mapPoint: { lat: 45.06166667, lng: -92.8075 },
  travelMode: 'walking',
  // From the courthouse. On to the Lift Bridge after, it's 966 m, so taking
  // it adds 1,364 m of walking to going straight there.
  distanceMeters: 1467,
  travelMinutes: 20,
  extraMeters: 1364,
  effort: { level: 'easy', note: 'Down off the hill and north along the edge of town' },
  stayMinutes: [30, 45],
  whileHere: {
    do: 'Walk round the rooms, set out as they were when the prison warden’s family lived here.',
  },
  ...DETOUR,
  narration: [
    { kind: 'heading', text: 'The warden’s house' },
    { text: 'From 1853 to 1914, this limestone house was home to the wardens of Minnesota’s territorial prison, which became the state prison when Minnesota became a state. The prison stood just to the north, down in the ravine.' },
    { kind: 'heading', text: 'The Younger brothers' },
    { text: 'Its most famous prisoners were Cole, Bob and Jim Younger, who rode with Jesse James. The prison closed in 1914, and most of it was torn down in 1936. This house is the only building left from Minnesota’s territory days.' },
    { kind: 'find', text: 'Look down into the ravine to the north, where the prison walls once stood.' },
    { kind: 'heading', text: 'Older than the courthouse', thread: true },
    { text: 'This house went up in 1853, five years after the convention on Main Street, while Minnesota was still a territory, and seventeen years before the courthouse on the hill.', thread: true },
    BACK_TO_ROUTE,
  ],
}

const courthouse = {
  id: 'stillwaterCourthouse',
  name: 'Historic Courthouse',
  summary: 'One of Minnesota’s oldest courthouses, on a hill above town.',
  photo: courthousePhoto,
  photoAlt: 'The old Washington County Courthouse, a brick building with a cupola on top, on a hill above a flowerbed',
  memory: 'Up the hill to the old courthouse.',
  mapPlace: 'Washington County Historic Courthouse, Stillwater, MN',
  mapPoint: { lat: 45.05166667, lng: -92.8075 },
  travelMode: 'walking',
  distanceMeters: 804,
  travelMinutes: 13,
  effort: { level: 'moderate', note: 'Uphill: a climb of about 40 metres to the courthouse on its hill' },
  stayMinutes: [15, 30],
  whileHere: {
    do: 'Look in, if it’s open, at the old courtroom.',
    food: 'Nelson’s Ice Cream is just up the hill. The smallest size is plenty.',
  },
  nearby: [
    {
      name: 'Nelson’s Ice Cream',
      note: 'Up the hill: an ice cream shop since 1923, famous for enormous cones. The Lumberjack is five scoops',
      meters: 917,
      photo: nelsonsPhoto,
      photoAlt: 'Nelson’s Ice Cream, a small shop on a street corner',
      mapPlace: 'Nelson’s Ice Cream, Stillwater, MN',
      mapPoint: { lat: 45.053472, lng: -92.818889 },
    },
  ],
  ...BUILD,
  detours: [wardensHouse],
  detoursNote: ONE_DETOUR_NOTE,
  narration: [
    { kind: 'heading', text: 'A boom-town courthouse' },
    { text: 'The Washington County Courthouse opened in 1870, while the county was booming on lumber. It’s one of the oldest courthouses still standing in Minnesota, and the county was run from here for more than a century, until 1975.' },
    { kind: 'heading', text: 'Limestone, brick and a dome' },
    { text: 'It stands on a limestone foundation, with brick walls and a dome and cupola on top. Since the county moved out, it’s been restored and used for community events.' },
    { kind: 'find', text: 'Find the cupola on top of the dome, then turn around and look down over the town and the river. You’ve climbed higher than you think.' },
    { kind: 'heading', text: 'Down to the bridge', thread: true },
    { text: 'From up here you can see where the rest of the day goes: back down to the river, and across it on the old Lift Bridge.', thread: true },
    { className: 'narrationClose', text: 'At the north end of town is the old prison warden’s house, if you’d like a detour. Otherwise, head back down to the river for the bridge.', thread: true },
  ],
}

const liftBridge = {
  id: 'stillwaterLiftBridge',
  name: 'Stillwater Lift Bridge',
  summary: 'A steel bridge whose middle lifts straight up for boats.',
  mapName: 'Lift Bridge',
  photo: liftBridgePhoto,
  photoAlt: 'The Stillwater Lift Bridge, a steel bridge with two tall lifting towers, over the St. Croix River on a clear day',
  memory: 'Halfway across the St. Croix.',
  mapPlace: 'Stillwater Lift Bridge',
  mapPoint: { lat: 45.0567434, lng: -92.8022374 },
  travelMode: 'walking',
  distanceMeters: 1069,
  travelMinutes: 14,
  effort: { level: 'easy', note: 'Downhill all the way back to the river' },
  stayMinutes: [20, 30],
  whileHere: {
    do: 'If the bridge goes up while you’re here, stop and watch the middle lift straight up for a boat.',
    memory: 'Stand with one foot in each state at the middle, and take a photo.',
  },
  ...PEAK,
  narration: [
    { kind: 'heading', text: 'The last of its kind' },
    { text: 'The bridge was built in 1931 to replace a swing bridge, and it was the last of its kind built in these parts. Its middle span, 140 feet long, lifts straight up between the towers to let boats through.' },
    { kind: 'heading', text: 'For walkers now' },
    { text: 'In 2017 a new highway bridge opened downriver, and this one was kept for people on foot and on bikes. The river below is the state line: Minnesota behind you, Wisconsin ahead.' },
    { kind: 'find', text: 'Stop where you think the middle of the river is. That’s where Minnesota ends and Wisconsin begins.' },
    { kind: 'heading', text: 'Across the log river', thread: true },
    { text: 'You made it. This is what the day was building toward: the bridge you spotted from the park at the start, over the river that carried Stillwater’s logs. One stop is left, back on the riverfront.', thread: true },
    PEAK_CLOSE,
  ],
}

const riverfront = {
  id: 'stillwaterRiverfront',
  name: 'The Riverfront at Dusk',
  summary: 'The river at dusk, when the bridge’s lights come on.',
  mapName: 'Riverfront',
  photo: liftBridgeNightPhoto,
  photoAlt: 'The Stillwater Lift Bridge lit up at night, its lights reflected in red and gold on the river',
  memory: 'The bridge lit up over the river.',
  mapPlace: 'Lowell Park, Stillwater, MN',
  mapPoint: { lat: 45.0552, lng: -92.8037 },
  travelMode: 'walking',
  distanceMeters: 307,
  travelMinutes: 4,
  effort: { level: 'easy', note: 'Back off the bridge into Lowell Park' },
  stayMinutes: [30, 60],
  whileHere: {
    do: 'Find a bench and stay until the bridge lights come on.',
    memory: 'Take a photo of the lit-up bridge with its reflection on the water.',
    food: 'The restaurants along Main Street, just behind the park, are open into the evening.',
  },
  ...AFTERGLOW,
  narration: [
    { kind: 'heading', text: 'Where the town began' },
    { text: 'This is where Stillwater began: the logs floated in here, the mills cut them, and much of the town was built on what they earned.' },
    { kind: 'heading', text: 'Lights on the river' },
    { text: 'Find a bench and wait for dusk. When the lights come on, the Lift Bridge glows over the river, and the whole town seems to slow down.' },
    { kind: 'find', text: 'Once the bridge lights up, find its reflection stretched out across the water.' },
    { kind: 'heading', text: 'Full circle', thread: true },
    { text: 'You’re back by the water where the day began. Main Street, the courthouse dome, the bridge glowing over the river: you walked past the whole lumber boom today.', thread: true },
    { ...DINNER, thread: true },
  ],
}

export default {
  id: 'stillwater',
  aiMade: true,
  name: 'Down by the St. Croix',
  location: 'STILLWATER · MINNESOTA, USA',
  city: 'Stillwater',
  photo: liftBridgePhoto,
  photoAlt: liftBridge.photoAlt,
  blurb: 'An old river town, a walk across the water, and a bridge that lights up at dusk.',
  walking: 'Easy walking',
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
    // A city park by the river, with no hours posted online.
    'Lowell Park': 'unknown',
    'Main Street': '24/7',
    // Shops now, each with its own hours.
    'Isaac Staples’ Sawmill': 'unknown',
    // The county's hours; some listings add weekend hours too.
    'Historic Courthouse': 'Mo-Fr 09:00-16:30; Sa,Su unknown',
    // April to October; listings don't agree on the hours.
    'Nelson’s Ice Cream': 'Apr-Oct unknown; Nov-Mar off',
    // Guided tours on the hour, the last at 4 PM.
    'Warden’s House Museum': { hours: 'May-Oct Th-Su 13:00-17:00', lastEntry: 60 },
    // For walking and cycling now. In season it lifts for boats, 8 AM to midnight.
    'Stillwater Lift Bridge': '24/7',
  },
  // Transportation & parking, short, for Get Ready (GettingThere.jsx says how
  // to write it): 100 words at most. The Details tab keeps the full list.
  transport: {
    ways: ['Car'],
    parking: [
      { name: 'Free lots', detail: 'Along Second and Third Streets, a block up from Main Street. 4 hours at most.', price: 'Free' },
      { name: '2nd Street ramp', detail: 'A block from Main Street, a short walk to Lowell Park. Pay with the Passport app or at a kiosk.', price: 'Rates posted' },
    ],
  },
  experiences: ['Historical', 'Scenic', 'Hidden Gems'],
  departure: lowellPark,
  discovery: mainStreet,
  build: courthouse,
  peak: liftBridge,
  afterglow: riverfront,
  startArea: 'Stillwater, Minnesota, USA',
  // When to go (Weather & Best Time to Go, BestTime.jsx).
  bestTime: {
    season: 'Fall',
    seasonNote: 'For the fall colors along the St. Croix, in early to mid-October.',
    timeOfDay: 'In the afternoon and evening',
    timeNote: 'It ends by the river at dusk, as the lights come on.',
  },
  // For Before You Go on See Your Journey (BeforeYouGo.jsx, which explains
  // the shape). Checked in November 2026 against the Washington County
  // Historical Society's page for the Warden's House Museum.
  // Hours and parking checked again in December 2026 (Washington County, the
  // Washington County Historical Society, the City of Stillwater and MnDOT).
  beforeYouGo: {
    checked: 'December 2026',
    bring: [
      'Comfortable shoes, for the climb up to the courthouse and back down.',
      'A light jacket for the evening by the river, and a warm one in winter.',
      'Water and sunscreen in summer.',
    ],
    costs: [
      'Main Street, the Lift Bridge and the riverfront are free.',
      { lead: 'Warden’s House Museum', text: '$10, or $3 for ages 6–17. Tickets at the door.' },
      'Budget for an ice cream at Nelson’s, and a meal on Main Street.',
    ],
    getting: [
      'You’ll want a car: Stillwater is about 40 minutes east of the Twin Cities, with no regular bus out.',
      { lead: 'Free parking', text: 'About 60% of downtown parking is free: on the streets west of Main Street, and in the lots along Second and Third Streets, a block up the hill, which have a 4-hour limit. On Main Street itself, between Mulberry and Nelson Streets, it’s free for just half an hour.' },
      { lead: 'Paid parking', text: 'The 2nd Street ramp and the lots marked for pay downtown, near Lowell Park, are paid with the Passport app or at a kiosk. Rates are posted, and some lots have been free in winter, from November to April. Tickets are handed out for unpaid parking.' },
      { lead: 'Summer weekends', text: 'Downtown fills up on summer weekends and in October, when the leaves turn. Come early.' },
      'The walk starts and ends in Lowell Park, by the river. The old Lift Bridge is for walking and cycling now: cars use the new St. Croix Crossing, south of town.',
    ],
    access: [
      'Flat along the river and Main Street.',
      'The climb up to the Historic Courthouse is about 40 metres, on steep streets.',
      'The Lift Bridge has a wide, flat path across.',
    ],
    restrictions: [
      { lead: 'Lowell Park, Main Street and the Lift Bridge', text: 'A riverside park, a street and a bridge for walkers and cyclists, so you can walk them any time. We couldn’t find posted hours for the park. The shops along Main Street keep their own hours.' },
      { lead: 'Stillwater Lift Bridge', text: 'In the boating season, from about May to late October, it’s staffed 8 AM to midnight and lifts for boats on a schedule, so you may have to wait a few minutes. In 2026 the lifts stopped on Oct. 20 for repairs, to start again in spring 2027.' },
      { lead: 'Historic Courthouse', text: 'Open year-round, Monday to Friday, 9 AM–4:30 PM, with the lobby, exhibits and the old jail open to visitors. Some listings add weekend hours and a free guided tour on Saturdays, so check before you go.' },
      { lead: 'Warden’s House Museum', text: 'Open May to October, Thursday to Sunday, with guided tours on the hour from 1 to 4 PM. Closed November to April, except by appointment.' },
      { lead: 'Nelson’s Ice Cream', text: 'Open from April to October. Listings don’t agree on the hours, but it’s usually open from late morning or mid-afternoon into the evening. Closed in winter.' },
      { lead: 'Isaac Staples’ Sawmill', text: 'Shops now, each with its own hours.' },
    ],
    rules: [
      { lead: 'Nelson’s Ice Cream', text: 'Reported to take cash only, so bring some.' },
    ],
    tips: [
      'Nelson’s portions are famously huge: the smallest size is plenty for most people.',
      'Stay in Lowell Park for dusk, when the lights come on along the bridge and the river.',
      'In early to mid October, the bluffs along the St. Croix turn red and gold, and the town gets busy.',
    ],
  },
  match: {
    moods: { Peaceful: 70, Adventurous: 30, Romantic: 90, Curious: 70, Playful: 45, Cultural: 55 },
    with: { Solo: 60, Couple: 95, Family: 60, 'Friends / Group': 75 },
    preferences: {
      'Pet friendly': 55, 'Avoid alcohol': 60, 'More nature': 40, 'Food stops': 65,
      Coastal: 10, 'More urban': 45, 'Hiking involved': 10, 'Budget friendly': 75,
    },
  },
  description: [
    'Stillwater grew up on lumber, when logs from the northern forests came floating down the St. Croix to its mills, and it calls itself the birthplace of Minnesota: the state got its start at a meeting on the corner of Main Street.',
    'This journey walks from the riverfront through the old lumber town, up to its courthouse on the hill, past the prison where Jesse James’s partners were locked away, and out over the river on the old lift bridge, then back to the water as the lights come on.',
  ],
  // Why It's Cool on the journey's page (JourneyPage.jsx): what you'll
  // discover, why it matters, and what it feels like, a sentence each.
  whyCool: {
    discovery: 'A river town built on lumber, where logs from the northern forests once floated down to its mills.',
    significance: 'Where Minnesota got its start, at a meeting on Main Street, and where Jesse James’s partners were locked away.',
    feeling: 'Small-town and relaxed: old brick streets, a walk out over the river, and the lights coming on at dusk.',
  },
  route: [lowellPark, mainStreet, courthouse, liftBridge, riverfront],
  wrapUp: {
    heading: 'You made it.',
    message: 'That was Stillwater, down by the river and back again. Whatever you took from the day, it’s yours now.',
    summary: 'You started by the river in Lowell Park, browsed along Main Street, climbed the hill to the old courthouse, walked out across the Lift Bridge, and finished on the riverfront as the lights came on.',
  },
}
