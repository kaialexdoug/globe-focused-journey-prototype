// Where the Mississippi Begins (Itasca State Park, Minnesota), built the
// same way as the Waseda journey (testJourney.js). Every stop has its exact
// spot (`mapPoint`, from Wikipedia and OpenStreetMap), so it gets the live
// map, and the way to it from the stop before: how far (`distanceMeters`),
// how long (`travelMinutes`) and how hard (`effort`), from Google's walking
// and driving routes and the heights along them (Open-Meteo), worked out
// once, in November 2026.
//
// The narration tells one story from stop to stop: who found the river's
// source, who named it, and who fought to save the pines around it, a
// surveyor who won by one vote and a young woman who faced down a lumber
// boss, before you cross the river yourself. The history was checked
// against published sources (Wikipedia) in November 2026.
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

import douglasLodgePhoto from '../assets/journey/itasca/douglas-lodge.jpg'
import preachersGrovePhoto from '../assets/journey/itasca/preachers-grove.jpg'
import headwatersCenterPhoto from '../assets/journey/itasca/headwaters-center.jpg'
import fireTowerPhoto from '../assets/journey/itasca/fire-tower.jpg'
import headwatersPhoto from '../assets/journey/itasca/headwaters.jpg'
import lakeItascaPhoto from '../assets/journey/itasca/lake-itasca.jpg'

// The spots near the stops.
import forestInnPhoto from '../assets/journey/itasca/forest-inn.jpg'
import oldTimersCabinPhoto from '../assets/journey/itasca/old-timers-cabin.jpg'

import {
  DEPARTURE, DISCOVERY, BUILD, DETOUR, PEAK, AFTERGLOW,
  ONE_DETOUR_NOTE, PEAK_CLOSE, BACK_TO_ROUTE, DINNER,
} from './parts.js'

const douglasLodge = {
  id: 'douglasLodge',
  name: 'Douglas Lodge',
  summary: 'A log lodge in Minnesota’s oldest state park.',
  photo: douglasLodgePhoto,
  photoAlt: 'Douglas Lodge, a long log building among tall pines, with a wooden sign on the lawn in front',
  memory: 'Where the day began.',
  mapPlace: 'Douglas Lodge, Itasca State Park, MN',
  mapPoint: { lat: 47.1916395, lng: -95.1707565 },
  travelMode: 'driving',
  travelMinutes: 0,
  stayMinutes: [15, 30],
  whileHere: {
    do: 'Step into the lodge and look at the old photos of the park’s early days.',
    memory: 'Take a photo on the lodge’s porch, at the start of the day.',
    food: 'In summer, Douglas Lodge’s dining room serves meals.',
  },
  nearby: [
    {
      name: 'Forest Inn',
      note: 'Built of split stone and logs by a crew of 200 from the Civilian Conservation Corps, one of the biggest buildings they made in Minnesota’s state parks',
      meters: 130,
      photo: forestInnPhoto,
      photoAlt: 'The Forest Inn, a long log and stone building with a carved sign over its door, among tall pines',
      mapPlace: 'Forest Inn, Itasca State Park, MN',
      mapPoint: { lat: 47.1916279, lng: -95.1690885 },
    },
  ],
  ...DEPARTURE,
  narration: [
    { kind: 'heading', text: 'Saved by one vote' },
    { text: 'This is Minnesota’s oldest state park, and the second oldest in the country. In the 1880s, loggers were cutting their way through these pine forests, and a surveyor named Jacob Brower set out to save what was left around the lake. In 1891 the legislature made it a park, by a margin of one vote.' },
    { kind: 'heading', text: 'The first lodge' },
    { text: 'Douglas Lodge, from 1905, is the oldest building in the park. It’s named for Wallace Douglas, the state’s attorney general, who fought to save the park’s timber in those early years.' },
    { kind: 'find', text: 'Find the peeled logs in the lodge’s walls. Every one of them grew in this forest.' },
    { kind: 'heading', text: 'Into the pines', thread: true },
    { text: 'The pines the loggers were after still stand just up the shore, and the river this park was made to protect starts at the north end of the lake.', thread: true },
    { className: 'narrationClose', text: 'The first stop is a walk north along the lake, through the pines.', thread: true },
  ],
}

const preachersGrove = {
  id: 'preachersGrove',
  name: 'Preacher’s Grove',
  summary: 'A grove of red pines older than the state itself.',
  photo: preachersGrovePhoto,
  photoAlt: 'Tall, straight red pine trunks rising from a grassy slope in Preacher’s Grove',
  memory: 'Among the old pines.',
  mapPlace: 'Preacher’s Grove, Itasca State Park, MN',
  mapPoint: { lat: 47.200588, lng: -95.174326 },
  travelMode: 'walking',
  distanceMeters: 1394,
  travelMinutes: 19,
  effort: { level: 'easy', note: 'A gentle trail along the lake, a little up and down' },
  stayMinutes: [20, 30],
  whileHere: {
    do: 'Walk the short trail through the grove, and put a hand on the bark of a pine that’s older than Minnesota.',
    memory: 'Lie down on the soft needles and take a photo straight up the trunks.',
  },
  nearby: [
    {
      name: 'Old Timer’s Cabin',
      note: 'A little cabin of enormous logs, built by the Civilian Conservation Corps, who called it the Honeymooner’s Cabin',
      meters: 710,
      photo: oldTimersCabinPhoto,
      photoAlt: 'The Old Timer’s Cabin, a small cabin built of huge logs on a stone base, among pines and birches',
      mapPlace: 'Old Timer’s Cabin, Itasca State Park, MN',
      mapPoint: { lat: 47.1941793, lng: -95.1735887 },
    },
  ],
  ...DISCOVERY,
  narration: [
    { kind: 'heading', text: 'What Brower saved' },
    { text: 'These are the kind of trees Jacob Brower fought to save, when loggers were cutting through these forests in the 1880s. Red pine is Minnesota’s state tree, and some of the red pines in Itasca are more than 200 years old, older than the state itself.' },
    { kind: 'heading', text: 'The Honeymooner’s Cabin' },
    { text: 'Along the trail is the Old Timer’s Cabin, built of enormous logs by the Civilian Conservation Corps in the 1930s. They nicknamed it the Honeymooner’s Cabin, for being so small and so far out of the way.' },
    { kind: 'find', text: 'Find the tallest pine you can, stand at its foot, and look straight up.' },
    { kind: 'heading', text: 'To the river', thread: true },
    { text: 'From the pines Brower saved, the day heads for what Schoolcraft came looking for: the very start of the river.', thread: true },
    { className: 'narrationClose', text: 'Walk back to the lodge, then drive to the north end of the lake. That’s where the river starts.', thread: true },
  ],
}

const fireTower = {
  id: 'aitonHeights',
  name: 'Aiton Heights Fire Tower',
  mapName: 'Fire tower',
  photo: fireTowerPhoto,
  photoAlt: 'Aiton Heights Fire Tower, a tall steel lookout tower with zigzag stairs, rising above green treetops',
  memory: 'Up above the forest.',
  teaser: 'An old fire lookout tower on a ridge, with the forest spread out below. A drive and a short walk from the lake.',
  mapPlace: 'Aiton Heights Fire Tower, Itasca State Park, MN',
  mapPoint: { lat: 47.1859, lng: -95.18865 },
  travelMode: 'driving',
  // From the Headwaters Center. Wilderness Drive is one way, so the drive
  // there (15.2 km, 31 minutes) is longer than the drive back (9.7 km, 17
  // minutes): these are the two averaged, so there and back adds up right.
  distanceMeters: 12447,
  travelMinutes: 24,
  effort: { level: 'moderate', note: 'A drive around Wilderness Drive and a short walk, then 100 feet of stairs to the top' },
  stayMinutes: [20, 30],
  whileHere: {
    do: 'Climb the tower only if you’re happy with heights: it’s about 100 feet up, and open to the wind.',
  },
  ...DETOUR,
  narration: [
    { kind: 'heading', text: 'Watching for smoke' },
    { text: 'From this tower, lookouts once watched for smoke over the forest. It’s a climb of about 100 feet to the top, and anyone can go up.' },
    { kind: 'heading', text: 'What they fought for' },
    { text: 'From up there, you can see what Jacob Brower and the park’s other early defenders were fighting for: the pine forest and its lakes, stretching out in every direction. If heights aren’t for you, the ridge at the bottom is lovely too.' },
    { kind: 'find', text: 'From the top, try to find Lake Itasca among the trees.' },
    { kind: 'heading', text: 'Above the headwaters', thread: true },
    { text: 'Somewhere among those trees is the end of the lake where you’ll see the river begin.', thread: true },
    BACK_TO_ROUTE,
  ],
}

const headwatersCenter = {
  id: 'headwatersCenter',
  name: 'Mary Gibbs Headwaters Center',
  summary: 'Where the Mississippi’s source was found and named.',
  mapName: 'Headwaters Center',
  photo: headwatersCenterPhoto,
  photoAlt: 'The entrance to the Mary Gibbs Mississippi Headwaters Center, with a wooden sign and a timber gateway',
  memory: 'Getting close to the river’s start.',
  mapPlace: 'Mary Gibbs Mississippi Headwaters Center, Itasca State Park, MN',
  mapPoint: { lat: 47.2403142, lng: -95.210867 },
  travelMode: 'driving',
  // Back along the trail to the lodge (about 19 minutes, not counted in the
  // walking), then the drive from the lodge (8.1 km, 13 minutes).
  distanceMeters: 8090,
  travelMinutes: 32,
  effort: { level: 'easy', note: 'A 19-minute walk back to the lodge, then a 13-minute drive up the lake' },
  stayMinutes: [30, 45],
  whileHere: {
    do: 'Look at the exhibits on the river’s whole journey, about 2,300 miles to the Gulf of Mexico.',
    restroom: 'In the center.',
  },
  ...BUILD,
  detours: [fireTower],
  detoursNote: ONE_DETOUR_NOTE,
  narration: [
    { kind: 'heading', text: 'The guide and the name' },
    { text: 'The Ojibwe called this Elk Lake. In 1832, an Ojibwe guide, Ozaawindib, led the explorer Henry Schoolcraft here, and Schoolcraft declared it the source of the Mississippi. He made up a new name for it from the Latin for “true head”, veritas caput: Itasca.' },
    { kind: 'heading', text: 'The woman at the dam' },
    { text: 'This center is named for Mary Gibbs. In 1903, at 24, she was put in charge of the park, the first woman park commissioner in the country. When a logging company’s dam threatened the old pines, she went to open it herself. The lumber boss threatened to shoot anyone who touched the levers. She told him he wouldn’t shoot her hand off, and took hold of them anyway.' },
    { kind: 'find', text: 'Find Mary Gibbs’s name on the center, then follow the path toward the shore.' },
    { kind: 'heading', text: 'Saved twice', thread: true },
    { text: 'Brower saved these pines from the loggers’ saws, and Mary Gibbs saved them from the loggers’ water. The river she was guarding starts a few minutes’ walk away.', thread: true },
    { className: 'narrationClose', text: 'Out in the forest, there’s an old fire tower you can climb, if you’d like a detour. Otherwise, the river is a few minutes’ walk away.', thread: true },
  ],
}

const headwaters = {
  id: 'mississippiHeadwaters',
  name: 'Mississippi Headwaters',
  summary: 'Stepping stones across the Mississippi, right at its start.',
  photo: headwatersPhoto,
  photoAlt: 'A line of stepping stones across the shallow stream flowing out of Lake Itasca, with forest beyond',
  memory: 'Crossing the Mississippi on foot.',
  mapPlace: 'Mississippi Headwaters, Itasca State Park, MN',
  mapPoint: { lat: 47.239771, lng: -95.207987 },
  travelMode: 'walking',
  distanceMeters: 258,
  travelMinutes: 3,
  effort: { level: 'easy', note: 'A short, flat path to the shore' },
  stayMinutes: [30, 45],
  whileHere: {
    do: 'Dip a hand in the water. It takes about three months to reach the Gulf of Mexico.',
    memory: 'Take a photo of everyone on the stepping stones, with the whole Mississippi under your feet.',
    restroom: 'At the Headwaters Center, a short walk back.',
  },
  ...PEAK,
  narration: [
    { kind: 'heading', text: 'The river at its start' },
    { text: 'Here, a small stream slips out of Lake Itasca over a line of rocks. This is the Mississippi, right at its start, 1,475 feet above the sea. From here it runs 2,340 miles to the Gulf of Mexico.' },
    { kind: 'heading', text: 'Which stream counts?' },
    { text: 'People argued about it. In 1888, Jacob Brower spent five months here, checking whether a creek running into the south end of the lake should count as the source instead. He decided it shouldn’t, because it didn’t always flow, so the river officially starts right here.' },
    { kind: 'find', text: 'Cross the river on the stepping stones, or take off your shoes and wade. Then find the wooden marker by the water that tells you how far the river has to go.' },
    { kind: 'heading', text: 'The start of it all', thread: true },
    { text: 'You made it. This is what the day was building toward: the river Schoolcraft came looking for, in the park Brower and Mary Gibbs fought to keep. One stop is left, back on the shore by the lodge.', thread: true },
    PEAK_CLOSE,
  ],
}

const lakeItasca = {
  id: 'lakeItasca',
  name: 'Lake Itasca',
  summary: 'Docks on a calm lake, for loons and the evening.',
  photo: lakeItascaPhoto,
  photoAlt: 'Wooden docks reaching out into the calm water of Lake Itasca under a grey evening sky',
  memory: 'Evening on the lake.',
  // The shore below Douglas Lodge, where the day began.
  mapPlace: 'Lake Itasca, below Douglas Lodge, Itasca State Park, MN',
  mapPoint: { lat: 47.192741, lng: -95.171159 },
  travelMode: 'driving',
  // Back to the car (about 3 minutes), then the drive down the lake.
  distanceMeters: 8545,
  travelMinutes: 18,
  effort: { level: 'easy', note: 'Back to the car, then the drive back down to the lodge' },
  stayMinutes: [30, 60],
  whileHere: {
    do: 'In summer, rent a canoe or kayak, or take the boat tour from the dock below the lodge.',
    memory: 'Sit on the end of a dock with your feet over the water, and stay while the light goes.',
  },
  ...AFTERGLOW,
  narration: [
    { kind: 'heading', text: 'On the shore' },
    { text: 'Find a spot by the water below Douglas Lodge, and watch the evening come in. Itasca has more than 200 kinds of birds, and loons are among them.' },
    { kind: 'heading', text: 'Ninety days to the sea' },
    { text: 'The water that leaves this lake at its north end takes about 90 days to reach the Gulf of Mexico, past Minneapolis, St. Louis and New Orleans.' },
    { kind: 'find', text: 'Find a quiet spot on the shore, and listen for the call of a loon.' },
    { kind: 'heading', text: 'Only just set out', thread: true },
    { text: 'You’re back below Douglas Lodge, where the day began. Think about the water you stepped across this afternoon: tonight, it’s only just set out.', thread: true },
    { ...DINNER, thread: true },
  ],
}

export default {
  id: 'itasca',
  aiMade: true,
  name: 'Where the Mississippi Begins',
  location: 'ITASCA STATE PARK · MINNESOTA, USA',
  city: null,
  // The headwaters photo is wide, and the card crops the stones out.
  photo: preachersGrovePhoto,
  photoAlt: preachersGrove.photoAlt,
  blurb: 'Through old pine forest, to where the Mississippi is small enough to step across.',
  walking: 'Walk + drive',
  stops: '~5 stops',
  difficulty: 'Easy',
  experienceLevel: 'richExperience',
  // Split for the Thread (see storyThread.js), so its stops can be walked in
  // another order: CHOOSE NEXT STOP on each arrived screen, and EDIT JOURNEY
  // on Get Ready, which for now says it's coming soon.
  editable: true,
  // When its places are open, for today's hours on Get Ready (openingHours.js
  // says how to write them), in the journey's own time zone.
  timeZone: 'America/Chicago',
  openingHours: {
    // Mostly a summer lodge, with shorter hours or closed the rest of the year.
    'Douglas Lodge': 'unknown',
    'Forest Inn': 'unknown',
    // The park itself, like every Minnesota state park: 8 AM to 10 PM, all year.
    'Preacher’s Grove': '08:00-22:00',
    'Old Timer’s Cabin': '08:00-22:00',
    // Longer hours in summer; the path to the headwaters keeps the park's.
    'Mary Gibbs Headwaters Center': 'unknown',
    // Open to climb in spring, summer and fall.
    'Aiton Heights Fire Tower': 'unknown',
    'Mississippi Headwaters': '08:00-22:00',
    'Lake Itasca': '08:00-22:00',
  },
  // Transportation & parking, short, for Get Ready (GettingThere.jsx says how
  // to write it): 100 words at most. The Details tab keeps the full list.
  transport: {
    ways: ['Car'],
    parking: [
      { name: 'Park lots', detail: 'At Douglas Lodge and the Headwaters Center. Needs a state park permit, at the entrance or online.', price: '$7 a day' },
    ],
  },
  experiences: ['Nature', 'Adventure', 'Interactive'],
  departure: douglasLodge,
  discovery: preachersGrove,
  build: headwatersCenter,
  peak: headwaters,
  afterglow: lakeItasca,
  startArea: 'Itasca State Park, Minnesota, USA',
  // When to go (Weather & Best Time to Go, BestTime.jsx).
  bestTime: {
    season: 'Late summer to early fall',
    seasonNote: 'When it’s warm enough to wade across the headwaters. The fall colors start in late September.',
    timeOfDay: 'From late morning',
    timeNote: 'It ends on the shore of Lake Itasca as the evening comes in.',
  },
  // For Before You Go on See Your Journey (BeforeYouGo.jsx, which explains
  // the shape). Checked in November 2026 against the Minnesota DNR's state
  // park permit page.
  // Park hours and permits checked again in December 2026 (the Minnesota
  // DNR); the lodge's and the center's seasonal hours aren't posted online.
  beforeYouGo: {
    checked: 'December 2026',
    bring: [
      'Insect repellent, and long sleeves in summer: the mosquitoes and ticks are fierce. Check for ticks afterwards.',
      'Sandals or water shoes, if you want to wade across the Mississippi on the stepping stones.',
      'Layers: mornings and evenings in the north woods are cool, even in summer.',
      'Water and snacks: food in the park is limited, especially outside summer.',
    ],
    costs: [
      { lead: 'State park vehicle permit', text: '$7 for a day, or $35 for a year. You need one to drive into the park.' },
      'The trails, the headwaters and the fire tower are free once you’re in.',
      'Boat tours on Lake Itasca and bike rentals are paid, and only in summer.',
    ],
    getting: [
      { lead: 'Parking', text: 'You need a state park vehicle permit to drive in: $7 for a day or $35 for a year, at the park entrance or online. There are lots at Douglas Lodge and at the Mary Gibbs Headwaters Center, by the headwaters.' },
      'You’ll need a car: Itasca is about 3½ hours northwest of the Twin Cities, and about 30 minutes from Park Rapids. There’s no bus.',
      'The walk starts and ends at Douglas Lodge, driving between the stops inside the park.',
    ],
    access: [
      'The trails are mostly gentle, a little up and down, and some are unpaved.',
      'There’s a short, flat path to the headwaters, but the stepping stones across are uneven and slippery.',
      'Aiton Heights Fire Tower is about 100 feet of stairs to the top.',
    ],
    restrictions: [
      { lead: 'Itasca State Park', text: 'Open every day, 8 AM–10 PM, all year, like every Minnesota state park. Preacher’s Grove, the Old Timer’s Cabin, the headwaters and the lake are open whenever the park is.' },
      { lead: 'Douglas Lodge and the Forest Inn', text: 'Mostly open in summer, with shorter hours or closed the rest of the year: check before you go.' },
      { lead: 'Mary Gibbs Headwaters Center', text: 'Longer hours in summer, shorter or closed the rest of the year: check before you go. The path to the headwaters is open whenever the park is.' },
      { lead: 'Aiton Heights Fire Tower', text: 'Open to climb in spring, summer and fall, and likely closed in winter: check before you go.' },
      { lead: 'Boat tours on Lake Itasca', text: 'Only in summer.' },
    ],
    rules: [
      { lead: 'Pets', text: 'Welcome on a leash (6 feet or shorter), but not inside the park’s buildings.' },
      { lead: 'Aiton Heights Fire Tower', text: 'Don’t climb it in high wind or a storm, and no more than six people at the top at once.' },
    ],
    tips: [
      'Get to the headwaters early in the morning in summer, before the crowds, for a photo of the stepping stones on their own.',
      'Some of the red pines at Preacher’s Grove are more than 200 years old, older than the state itself.',
      'In late September, the maples turn and the park is at its most beautiful.',
    ],
  },
  match: {
    moods: { Peaceful: 90, Adventurous: 65, Romantic: 50, Curious: 70, Playful: 50, Cultural: 25 },
    with: { Solo: 80, Couple: 75, Family: 90, 'Friends / Group': 75 },
    preferences: {
      'Pet friendly': 65, 'Avoid alcohol': 95, 'More nature': 95, 'Food stops': 20,
      Coastal: 15, 'More urban': 5, 'Hiking involved': 70, 'Budget friendly': 80,
    },
  },
  description: [
    'Deep in the pine forests of northern Minnesota, a small stream slips out of a lake over a line of rocks, and that’s the Mississippi. The park around it was saved from the loggers by a single vote, and by a young woman who stood up to a lumber boss at his dam.',
    'This journey takes you from the old log lodge through the pines the fight was about, to the river’s source, where you can cross the Mississippi in a few steps, and back to the lake for the evening.',
  ],
  // Why It's Cool on the journey's page (JourneyPage.jsx): what you'll
  // discover, why it matters, and what it feels like, a sentence each.
  whyCool: {
    discovery: 'The very start of the Mississippi: a small stream you can cross in a few steps.',
    significance: 'A park saved from the loggers by a single vote, and by a young woman who stood up to a lumber boss at his dam.',
    feeling: 'Quiet and wild: tall pines, cool water underfoot, and an evening by the lake.',
  },
  route: [douglasLodge, preachersGrove, headwatersCenter, headwaters, lakeItasca],
  wrapUp: {
    heading: 'You made it.',
    message: 'That was Itasca, and the very start of the Mississippi. Whatever you took from the day, it’s yours now.',
    summary: 'You started at Douglas Lodge, walked among the old pines of Preacher’s Grove, got the river’s story at the Headwaters Center, crossed the Mississippi on stepping stones, and finished by Lake Itasca.',
  },
}
