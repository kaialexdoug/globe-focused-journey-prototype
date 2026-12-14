// Up the Mountain, Down to the Lake (Hakone, Kanagawa), built the same way
// as the Waseda journey (testJourney.js). Every stop has its exact spot
// (`mapPoint`, from Wikipedia and OpenStreetMap), so it gets the live map,
// and the way to it from the stop before: how far (`distanceMeters`), how
// long (`travelMinutes`) and how hard (`effort`), worked out once, in
// November 2026. The walks are from Google's walking routes and the heights
// along them (Open-Meteo). Google has no train routes in Japan, so a ride
// is its length on the lines (Wikipedia): the mountain railway, the cable
// car and the ropeway, and for the boat, the distance between its piers.
// The ride times are estimates, and the short walks to and from the
// stations aren't counted in the walking.
//
// The narration tells one story from stop to stop: a country built by a
// volcano, from the railway that zigzags up into it, to the valley where it
// still steams, the lake in its crater, the samurai's shrine on the shore,
// and the old Tokaido road that travelers once walked over these mountains.
// The history was checked against published sources (Wikipedia, in English
// and Japanese) in November 2026.
//
// Each stop's narration stands on its own, so it still reads right if the
// stops are walked in another order. What ties a stop to the ones around it
// (looking back, looking ahead, the way on and the ending) is in the Thread,
// the last section of its narration, marked `thread: true`: it's only
// shown when the journey is walked in its standard order (see
// storyThread.js). Split this way on 10 Dec 2026.
//
// The photos are from Wikimedia Commons, and need crediting (see Photo
// credits in the README). Nobody from Unfold has walked it yet, and the
// times at each stop are estimates.

import yumotoPhoto from '../assets/journey/hakone/yumoto.jpg'
import openAirMuseumPhoto from '../assets/journey/hakone/open-air-museum.jpg'
import owakudaniPhoto from '../assets/journey/hakone/owakudani.jpg'
import checkpointPhoto from '../assets/journey/hakone/checkpoint.jpg'
import hakoneShrinePhoto from '../assets/journey/hakone/hakone-shrine.jpg'
import cedarAvenuePhoto from '../assets/journey/hakone/cedar-avenue.jpg'

// The spots near the stops.
import goraParkPhoto from '../assets/journey/hakone/gora-park.jpg'
import onshiParkPhoto from '../assets/journey/hakone/onshi-hakone-park.jpg'

import {
  DEPARTURE, DISCOVERY, BUILD, DETOUR, PEAK, AFTERGLOW,
  ONE_DETOUR_NOTE, PEAK_CLOSE, BACK_TO_ROUTE, DINNER,
} from './parts.js'

const yumoto = {
  id: 'hakoneYumoto',
  name: 'Hakone-Yumoto Station',
  summary: 'Where a little zigzagging mountain railway climbs into the hills.',
  photo: yumotoPhoto,
  photoAlt: 'Hakone-Yumoto Station in the evening, with a small red mountain train at the platform below the wooded hillside',
  memory: 'Where the day began.',
  mapPlace: 'Hakone-Yumoto Station',
  mapPoint: { lat: 35.23352778, lng: 139.10390833 },
  travelMode: 'transit',
  travelMinutes: 0,
  stayMinutes: [5, 10],
  whileHere: {
    do: 'Check that the ropeway and the boats are running today before you head up. The station has the notices.',
    memory: 'Many stations on the way have a stamp to press in a notebook. Start your collection here.',
    food: 'The shopping street across from the station is full of manjū and fish-cake shops, good for snacks on the way up.',
    restroom: 'In the station.',
  },
  ...DEPARTURE,
  narration: [
    { kind: 'heading', text: 'Into the mountains' },
    { text: 'Hakone-Yumoto is where the mountains begin. From here, a little railway, opened in 1919, climbs into the hills. The slope is so steep that the train has to zigzag up it, stopping at switchbacks and setting off the other way.' },
    { kind: 'heading', text: 'A volcano’s country' },
    { text: 'All of Hakone sits in an old volcano. There’s a lake in its crater, and in places the ground still steams.' },
    { kind: 'find', text: 'When you ride the railway up, watch for the switchbacks, where the driver walks to the other end of the train and it heads off the other way.' },
    { kind: 'heading', text: 'Up, then down', thread: true },
    { text: 'Today you’ll ride up to where the volcano still steams, down to the lake in its crater, and finish on the old Tokaido road, where travelers once walked over these mountains between Edo and Kyoto.', thread: true },
    { className: 'narrationClose', text: 'Take the mountain railway up toward Gora, and get off at Chokoku-no-Mori. The first stop is just by the station.', thread: true },
  ],
}

const openAirMuseum = {
  id: 'hakoneOpenAirMuseum',
  name: 'Hakone Open-Air Museum',
  summary: 'Sculptures out on the lawns, with the mountains behind them.',
  mapName: 'Open-Air Museum',
  photo: openAirMuseumPhoto,
  photoAlt: 'A rounded pavilion built from stacked wooden beams, on a grassy slope at the Hakone Open-Air Museum',
  memory: 'Art out on the hillside.',
  mapPlace: 'The Hakone Open-Air Museum',
  mapPoint: { lat: 35.24472222, lng: 139.05138889 },
  travelMode: 'transit',
  // The mountain railway from Hakone-Yumoto to Chokoku-no-Mori is 8.2 km,
  // then it's a short walk (222 m) to the museum.
  distanceMeters: 8200,
  travelMinutes: 40,
  effort: { level: 'easy', note: 'The mountain railway up the switchbacks, then a short walk from Chokoku-no-Mori Station' },
  stayMinutes: [60, 90],
  whileHere: {
    do: 'Rest your legs in the museum’s foot bath, fed by a hot spring. It’s free with your ticket.',
    memory: 'Pick a favourite sculpture each, and take a photo copying its pose.',
    food: 'The museum has a café and a restaurant, with views over the grounds.',
    restroom: 'In the museum.',
  },
  nearby: [
    {
      name: 'Gora Park',
      note: 'A hillside garden opened in 1914, with a fountain at its heart',
      meters: 710,
      photo: goraParkPhoto,
      photoAlt: 'A tall fountain in the middle of a pool in Gora Park, with gardens and a mountain behind',
      mapPlace: '強羅公園, 箱根',
      mapPoint: { lat: 35.2486387, lng: 139.045249 },
    },
  ],
  ...DISCOVERY,
  narration: [
    { kind: 'heading', text: 'Art in the open' },
    { text: 'This was Japan’s first open-air museum, opened in 1969, and most of its art isn’t indoors at all. About 120 sculptures stand out on the lawns and hillsides, with the mountains behind them.' },
    { kind: 'heading', text: 'A hall of Picasso' },
    { text: 'There’s a whole pavilion of around 300 works by Picasso, too. Wander at your own pace. Some pieces are huge, some are easy to walk straight past, and a few you can step right inside.' },
    { kind: 'find', text: 'Find a sculpture you can step inside, and look out at the mountains from it.' },
    { kind: 'heading', text: 'Partway up', thread: true },
    { text: 'You’re partway up the volcano now, with the railway’s zigzags below you. Higher up, the art gives way to bare, steaming ground.', thread: true },
    { className: 'narrationClose', text: 'When you’re ready, head higher. The next stop is where the mountain is still smoking.', thread: true },
  ],
}

const checkpoint = {
  id: 'hakoneCheckpoint',
  name: 'Hakone Checkpoint',
  mapName: 'Checkpoint',
  photo: checkpointPhoto,
  photoAlt: 'The wooden buildings of the Hakone Checkpoint seen from the hillside above, with Lake Ashi and the mountains behind',
  memory: 'Through the old checkpoint.',
  teaser: 'An old checkpoint on the road to Edo, rebuilt beside the lake. Get off the boat one stop early, and walk to the shrine along the shore.',
  mapPlace: 'Hakone Sekisho',
  mapPoint: { lat: 35.192361, lng: 139.026139 },
  travelMode: 'transit',
  // From Owakudani: the ropeway to Togendai (2.5 km), then the boat to
  // Hakone-machi (about 5.9 km between the piers) and a short walk (566 m).
  // The boat stops at Hakone-machi before Moto-Hakone anyway, so what the
  // detour adds is the walk on to the shrine along the shore (2,006 m)
  // instead of from Moto-Hakone's pier (996 m).
  distanceMeters: 8500,
  travelMinutes: 55,
  extraMeters: 1010,
  effort: { level: 'easy', note: 'The ropeway and the boat, then a short walk along the shore' },
  stayMinutes: [30, 45],
  whileHere: {
    do: 'Walk through the gates and look into the rebuilt guardhouses, where life-size figures show how travellers were checked.',
    memory: 'Take a photo through the gate toward the lake, where the travellers were heading.',
    food: 'Cafés and soba shops line the lake road toward Moto-Hakone.',
  },
  nearby: [
    {
      name: 'Onshi-Hakone Park',
      note: 'Gardens on a point in the lake, where an imperial villa stood from 1886, with views of the mountains',
      meters: 450,
      photo: onshiParkPhoto,
      photoAlt: 'A path curving through the gardens of Onshi-Hakone Park, with a green mountain beyond',
      mapPlace: '恩賜箱根公園',
      mapPoint: { lat: 35.19638889, lng: 139.02591667 },
    },
  ],
  ...DETOUR,
  narration: [
    { kind: 'heading', text: 'The gate on the road to Edo' },
    { text: 'From 1619 to 1869, every traveler on the Tokaido had to pass a checkpoint here. The guards watched above all for guns heading toward Edo, and for women leaving it. What you see has been rebuilt the way it once was.' },
    { kind: 'heading', text: 'Papers, please' },
    { text: 'Walk through the gates and imagine arriving on foot after days on the road, hoping your papers were in order.' },
    { kind: 'find', text: 'Climb up to the lookout above the checkpoint, and look down over the gates and the lake.' },
    { kind: 'heading', text: 'On toward the shrine', thread: true },
    { text: 'Travelers who made it through the gates walked on along the shore, and so can you: follow it toward the shrine, under the cedars of the old road.', thread: true },
    BACK_TO_ROUTE,
  ],
}

const owakudani = {
  id: 'owakudani',
  name: 'Owakudani',
  summary: 'A bare volcanic valley where the ground still steams.',
  photo: owakudaniPhoto,
  photoAlt: 'The bare, snow-streaked slopes of Owakudani, with steam rising from the volcanic ground below a rocky peak',
  memory: 'Steam, sulphur and black eggs.',
  mapPlace: 'Owakudani',
  mapPoint: { lat: 35.241916, lng: 139.020667 },
  travelMode: 'transit',
  // One stop on the railway to Gora (0.7 km), the cable car to Sounzan
  // (1.2 km), then the ropeway to Owakudani (1.5 km).
  distanceMeters: 3400,
  travelMinutes: 40,
  effort: { level: 'easy', note: 'The railway to Gora, the cable car up the hill, then the ropeway over the ridge' },
  stayMinutes: [30, 45],
  whileHere: {
    do: 'Stand on the terrace by the ropeway station and look across the steaming valley. On a clear day, Fuji is right behind it.',
    memory: 'Take a photo with the steam rising behind you, and Fuji over your shoulder if it’s out.',
    food: 'Black eggs are sold by the bag at the shop by the ropeway station, and there’s a restaurant in the station.',
    restroom: 'In the ropeway station.',
  },
  ...BUILD,
  detours: [checkpoint],
  detoursNote: ONE_DETOUR_NOTE,
  narration: [
    { kind: 'heading', text: 'Where the mountain steams' },
    { text: 'This is Owakudani, a valley blasted out by an eruption about 3,000 years ago. The ground is bare and grey, the earth here still steams, and you’ll smell the sulfur in the air.' },
    { kind: 'heading', text: 'Black eggs' },
    { text: 'Eggs boiled in the hot springs here come out with black shells, from the minerals in the water, and eating one is said to add seven years to your life. The valley is still active, and it was closed for a while in 2015. If access is limited, the view from the ropeway is still worth it.' },
    { kind: 'find', text: 'Find someone eating a black egg, or better still, eat one yourself, and count your seven extra years.' },
    { kind: 'heading', text: 'The top of the day', thread: true },
    { text: 'From Gora, a cable car and then a ropeway carried you up over the ridge, and the ground below turned bare and grey. This is as high as the day goes. From here, it’s down to the lake in the volcano’s crater.', thread: true },
    { className: 'narrationClose', text: 'The ropeway carries on down to Lake Ashi, and a boat takes you across. There’s an old checkpoint by the water, if you’d like a detour. Otherwise, the shrine is waiting.', thread: true },
  ],
}

const hakoneShrine = {
  id: 'hakoneShrine',
  name: 'Hakone Shrine',
  summary: 'An old samurai shrine, with a red torii standing in the lake.',
  photo: hakoneShrinePhoto,
  photoAlt: 'The red torii of Hakone Shrine standing in the clear water of Lake Ashi, with wooded hills behind',
  memory: 'The red gate in the lake.',
  mapPlace: 'Hakone Shrine',
  mapPoint: { lat: 35.20388889, lng: 139.02555556 },
  travelMode: 'transit',
  // The ropeway down to Togendai (2.5 km), the boat across the lake to
  // Moto-Hakone by way of Hakone-machi (about 7.2 km between the piers),
  // then a walk up to the shrine (996 m, 15 minutes).
  distanceMeters: 9700,
  travelMinutes: 75,
  effort: { level: 'easy', note: 'The ropeway, the boat across the lake, then a walk up through the cedars with some steps' },
  stayMinutes: [30, 45],
  whileHere: {
    do: 'Climb the steps through the cedars to the main hall, rinsing your hands at the water basin on the way, as visitors do before they pray.',
    memory: 'Queue for a photo at the torii in the lake. The line gets long by midday, so earlier is better.',
    food: 'Bakery & Table, a few minutes along the lake at Moto-Hakone, has a foot bath on its terrace by the water.',
    restroom: 'At the shrine.',
  },
  ...PEAK,
  narration: [
    { kind: 'heading', text: 'The samurai’s shrine' },
    { text: 'Hakone Shrine is said to have been founded in 757. Minamoto no Yoritomo, the first shogun, took refuge with its god after losing a battle, and when he came to power he became its patron. For centuries, it was a favorite of the samurai.' },
    { kind: 'heading', text: 'A gate in the water' },
    { text: 'Legend says a nine-headed dragon once lived at the bottom of the lake, until a priest named Mangan calmed it. The shrine’s red torii stands right out in the water. Climb up through the tall cedars to the shrine, then come back down to the gate by the lake.' },
    { kind: 'find', text: 'Find the red torii standing in the lake. On a clear day, look for Fuji over the hills across the water.' },
    { kind: 'heading', text: 'Down to the lake', thread: true },
    { text: 'You made it. This is what the day was building toward: up the mountain to where it still steams, and down to the lake in its crater. One stop is left, on the old road travelers walked over these mountains.', thread: true },
    PEAK_CLOSE,
  ],
}

const cedarAvenue = {
  id: 'hakoneCedarAvenue',
  name: 'Old Tokaido Cedar Avenue',
  summary: 'Centuries-old cedars shading a stretch of the old Tokaido.',
  mapName: 'Cedar Avenue',
  photo: cedarAvenuePhoto,
  photoAlt: 'A quiet path running between rows of huge old cedar trees, with sunlight on the ground',
  memory: 'Under the old cedars.',
  mapPlace: 'Old Tokaido Road Cedar Avenue, Hakone',
  mapPoint: { lat: 35.196684, lng: 139.0289864 },
  travelMode: 'walking',
  distanceMeters: 1441,
  travelMinutes: 20,
  effort: { level: 'easy', note: 'Down from the shrine and along the lake' },
  stayMinutes: [20, 30],
  whileHere: {
    do: 'Walk a stretch of it, the way travellers on the Tokaido did, and listen to how quiet it gets under the trees.',
    memory: 'Take one last photo looking down the avenue, with the light coming through the trunks.',
  },
  ...AFTERGLOW,
  narration: [
    { kind: 'heading', text: 'Shade for the old road' },
    { text: 'The old Tokaido ran right along here, and in 1618, the shogunate had these cedars planted to shade the travelers walking it. The oldest are said to be around 350 years old.' },
    { kind: 'heading', text: 'What’s left' },
    { text: 'There were once many more. Most of the old road’s trees were cut down about a century ago, to pay for a new road, and only these by the lake were left. Walk a little way under them, and listen to how quiet it is.' },
    { kind: 'find', text: 'Find the biggest cedar you can, and put your arms around it. See how far they reach.' },
    { kind: 'heading', text: 'The end of the road', thread: true },
    { text: 'That’s the last stop, on the old road you heard about at the start: the Tokaido, where travelers once walked over these mountains between Edo and Kyoto. After the steaming valley and the shrine, it’s quieter here than anywhere else today.', thread: true },
    { ...DINNER, thread: true },
  ],
}

export default {
  id: 'hakone',
  aiMade: true,
  name: 'Up the Mountain, Down to the Lake',
  location: 'HAKONE · KANAGAWA, JAPAN',
  city: 'Hakone',
  photo: hakoneShrinePhoto,
  photoAlt: hakoneShrine.photoAlt,
  blurb: 'Up the mountains by ropeway, past a steaming valley, to a red gate in the lake.',
  walking: 'Easy walking',
  stops: '~5 stops',
  difficulty: 'Easy',
  experienceLevel: 'standoutJourney',
  // One of the four journeys being readied for changing its steps (see
  // storyThread.js): Get Ready shows EDIT JOURNEY, which for now says it's
  // coming soon.
  editable: true,
  // When its places are open, for today's hours on Get Ready (openingHours.js
  // says how to write them), in the journey's own time zone.
  timeZone: 'Asia/Tokyo',
  openingHours: {
    'Hakone Open-Air Museum': { hours: '09:00-17:00', lastEntry: 30 },
    'Gora Park': { hours: '09:00-17:00; Dec-Feb 09:30-16:30; Jan 01 off; Jan Mo[3] off; Sep Mo[1] off', lastEntry: 30 },
    // Stops in bad weather and when the volcanic gas is high. Its winter
    // maintenance closures run replacement buses in the same hours.
    'Hakone Ropeway': '09:00-16:45; Dec-Jan 09:00-16:15',
    // The black-egg shop closes around 4 PM.
    Owakudani: '09:00-17:00',
    'Lake Ashi boats': '09:30-17:00; Dec 01-Mar 19 09:30-16:00',
    'Hakone Checkpoint': { hours: '09:00-17:00; Dec-Feb 09:00-16:30', lastEntry: 30 },
    'Onshi-Hakone Park': '24/7',
    // The grounds. The shrine office is open 8:15 AM–5 PM.
    'Hakone Shrine': '24/7',
    'Old Tokaido Cedar Avenue': '24/7',
  },
  // Transportation & parking, short, for Get Ready (GettingThere.jsx says how
  // to write it): 100 words at most. The Details tab keeps the full list.
  transport: {
    ways: ['Train', 'Cable car', 'Ropeway', 'Boat', 'Bus'],
    transit: [
      {
        name: 'Hakone Freepass',
        detail: 'Two days of trains from Shinjuku, the cable car, ropeway, lake boats and the bus back.',
        price: '¥7,100',
      },
      {
        name: 'Romancecar',
        detail: 'Reserved seats, Shinjuku to Hakone-Yumoto in about 90 minutes, on top of the pass.',
        price: '+¥1,200',
      },
    ],
    parking: [
      {
        name: 'Lots by Hakone-Yumoto Station',
        detail: 'Park at the start, and take the bus back down at the end.',
        price: '¥900–1,800 a day',
      },
    ],
  },
  experiences: ['Scenic', 'Nature', 'Historical', 'Cultural', 'Adventure'],
  departure: yumoto,
  discovery: openAirMuseum,
  build: owakudani,
  peak: hakoneShrine,
  afterglow: cedarAvenue,
  startArea: 'Hakone, Kanagawa, Japan',
  // When to go (Weather & Best Time to Go, BestTime.jsx).
  bestTime: {
    season: 'Mid–late fall',
    seasonNote: 'For the autumn leaves in November, and clear views of Fuji over Lake Ashi.',
    timeOfDay: 'Starting early in the morning',
    timeNote: 'It’s a long day of riding, and the ropeway and the boats stop running in the late afternoon.',
  },
  // For Before You Go on See Your Journey (BeforeYouGo.jsx, which explains
  // the shape). Checked in November 2026 against the Open-Air Museum's and
  // the Hakone Checkpoint's published fees and hours, and Odakyu's Hakone
  // Navi for the Free Pass and the ropeway.
  beforeYouGo: {
    checked: 'December 2026',
    bring: [
      'A warm layer: Owakudani is about 1,000 metres up, and much cooler than the valley.',
      'Comfortable shoes, for the steps up to Hakone Shrine and the old cedar avenue.',
      'Some cash, for snacks like Owakudani’s black eggs.',
      'A rain jacket: Hakone’s weather turns quickly, and it rains a lot in June and July.',
    ],
    costs: [
      { lead: 'Hakone Free Pass', text: 'Covers the mountain railway, the cable car, the ropeway, the boat across the lake and the buses. From Shinjuku, ¥7,100 for two days (it also covers the Odakyu train there and back).' },
      { lead: 'Hakone Open-Air Museum', text: '¥2,000, or ¥1,800 if you buy online.' },
      { lead: 'Hakone Checkpoint', text: '¥500, or ¥250 for children.' },
      'Hakone Shrine and the cedar avenue are free.',
    ],
    getting: [
      'Start at Hakone-Yumoto Station, on the Odakyu Line from Shinjuku (the Romancecar goes straight through).',
      { lead: 'Up the mountain', text: 'The Hakone Tozan Train climbs from Hakone-Yumoto to Gora. From there, the cable car goes up to Sounzan, and the ropeway carries on over Owakudani to Togendai, by the lake.' },
      { lead: 'Across the lake', text: 'From Togendai, the sightseeing boats cross Lake Ashi to Moto-Hakone, and to Hakone-machi for the Hakone Checkpoint.' },
      'The walk ends by the lake at Moto-Hakone, about 8 km from where it starts. Hakone Tozan buses run from there back down to Hakone-Yumoto.',
      { lead: 'If you drive', text: 'The route only goes one way, by ropeway and boat, so a car doesn’t suit it, and Hakone’s roads jam at weekends. If you do drive, park in a paid lot near Hakone-Yumoto Station, and take the bus back to it at the end.' },
      { lead: 'Parking along the way', text: 'Owakudani’s lot (about 145 spaces) is open 9 AM–4:20 PM, or to 4 PM in December and January, and the road up to it is closed from 5 PM to 9 AM. The first 2 hours cost ¥500 on weekdays and ¥1,000 at weekends and on holidays, and it fills early. By the lake, the Moto-Hakone lot costs ¥320 an hour.' },
    ],
    access: [
      'Most of it is sitting on trains, cable cars and boats, with short walks between them.',
      'There are steps up to Hakone Shrine through the cedars, and the cedar avenue is an old, unpaved road.',
      'The Open-Air Museum’s grounds are outdoors and hilly in places.',
    ],
    restrictions: [
      { lead: 'Hakone Open-Air Museum', text: '9 AM–5 PM every day of the year, last entry 4:30 PM.' },
      { lead: 'Gora Park', text: '9 AM–5 PM, last entry 4:30 PM, or 9:30 AM–4:30 PM from December to February (last entry 4 PM). Closed for maintenance on January 1, the third Monday of January and the first Monday of September.' },
      { lead: 'Hakone Ropeway', text: '9 AM–4:45 PM, or to 4:15 PM in December and January. It stops for volcanic gas, strong wind, bad weather and inspections, sometimes with no warning, so check its status on the morning you go. Free Pass holders can take the replacement bus.' },
      { lead: 'Ropeway closures this winter', text: 'For maintenance, the Owakudani–Sounzan section is closed December 7–24, 2026, and the Togendai–Owakudani section January 12–February 26, 2027. Replacement buses run about every 15 minutes in the ropeway’s hours, and the Free Pass covers them, but they get very crowded.' },
      { lead: 'Owakudani', text: 'Closes in the evening: the black-egg shop shuts around 4 PM, and the road up is closed from 5 PM to 9 AM. The whole area can close at short notice when volcanic activity rises.' },
      { lead: 'Lake Ashi boats', text: 'Every 30–40 minutes from about 9:30 AM, until about 5 PM from late March to November, and about 4 PM from December to mid-March. Not every boat stops at both Moto-Hakone and Hakone-machi, so check the timetable for the last one.' },
      { lead: 'Hakone Checkpoint', text: '9 AM–5 PM (to 4:30 PM, December to February), last entry 30 minutes before closing. Open every day.' },
      { lead: 'Onshi-Hakone Park', text: 'Open day and night (its path lights go off at 9 PM). The lakeside lookout building is open 9 AM–4:30 PM, and closed over New Year.' },
      { lead: 'Hakone Shrine', text: 'The grounds are open day and night. The shrine office, for charms and seals, is open 8:15 AM–5 PM, and the treasure hall 9 AM–4:30 PM (last entry 4 PM), closing between exhibitions.' },
      { lead: 'Old Tokaido cedar avenue', text: 'An open path, so any time works, but it’s best walked in daylight.' },
    ],
    rules: [
      { lead: 'Owakudani', text: 'People with asthma or heart conditions, pregnant women and small children are advised not to stop there because of the volcanic gas.' },
    ],
    tips: [
      'Set off early: it’s a long day, and the ropeway and boats get busy by late morning.',
      'From the boat, look out for Hakone Shrine’s red torii gate, standing in the water.',
      'On a clear day, Mount Fuji appears from the ropeway and from the lake, usually best in the morning and in winter.',
    ],
  },
  match: {
    moods: { Peaceful: 70, Adventurous: 85, Romantic: 70, Curious: 65, Playful: 60, Cultural: 55 },
    with: { Solo: 70, Couple: 85, Family: 85, 'Friends / Group': 85 },
    preferences: {
      'Pet friendly': 25, 'Avoid alcohol': 90, 'More nature': 85, 'Food stops': 45,
      Coastal: 10, 'More urban': 10, 'Hiking involved': 35, 'Budget friendly': 35,
    },
  },
  description: [
    'Hakone sits inside an old volcano, in the mountains between Tokyo and Fuji. A little railway zigzags up into it, a cable car and a ropeway carry you over a valley that still steams, and a boat takes you across the lake in its crater to a samurai shrine on the shore.',
    'This journey rides all of them, with an open-air museum on the way up, and ends on foot on the old Tokaido road, under cedars planted four hundred years ago to shade the travelers walking it.',
  ],
  // Why It's Cool on the journey's page (JourneyPage.jsx): what you'll
  // discover, why it matters, and what it feels like, a sentence each.
  whyCool: {
    discovery: 'The inside of an old volcano, crossed by mountain railway, cable car, ropeway and boat.',
    significance: 'A valley that still steams, a samurai shrine said to date from 757, and cedars planted four hundred years ago to shade the Tokaido.',
    feeling: 'Adventurous and fresh: mountain air, a smoking valley and a lake crossing, then a calm walk under the cedars.',
  },
  route: [yumoto, openAirMuseum, owakudani, hakoneShrine, cedarAvenue],
  wrapUp: {
    heading: 'You made it.',
    message: 'That was Hakone, from the station at the bottom to the lake at the top. Whatever you took from the day, it’s yours now.',
    summary: 'You started at Hakone-Yumoto, wandered the Open-Air Museum, rode over the steam at Owakudani, found the red gate of Hakone Shrine in the lake, and finished under the cedars on the old road to Edo.',
  },
}
