// Where the Harbor Lights Come On (Yokohama, Kanagawa), built the same way
// as the Waseda journey (testJourney.js). Every stop has its exact spot
// (`mapPoint`, from Wikipedia and OpenStreetMap), so it gets the live map,
// and the walk to it from the stop before: how far (`distanceMeters`), how
// long (`travelMinutes`) and how hard (`effort`), from Google's walking
// routes and the heights along them (Open-Meteo), worked out once, in
// November 2026.
//
// The narration tells one story from stop to stop: a fishing village that
// became one of Japan's first ports open to the world in 1859, the villagers
// who moved out, the foreigners and Chinese traders who moved in, the city
// rebuilt after the 1923 earthquake, and the harbor lit up at night. The
// history was checked against published sources (Wikipedia, in English and
// Japanese) in November 2026.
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

import motomachiPhoto from '../assets/journey/yokohama/motomachi.jpg'
import chinatownPhoto from '../assets/journey/yokohama/chinatown.jpg'
import harborViewParkPhoto from '../assets/journey/yokohama/harbor-view-park.jpg'
import hikawaMaruPhoto from '../assets/journey/yokohama/hikawa-maru.jpg'
import osanbashiPhoto from '../assets/journey/yokohama/osanbashi.jpg'
import redBrickPhoto from '../assets/journey/yokohama/red-brick.jpg'

// The spots near the stops.
import cemeteryPhoto from '../assets/journey/yokohama/foreign-cemetery.jpg'
import kanteibyoPhoto from '../assets/journey/yokohama/kanteibyo.jpg'
import britishHousePhoto from '../assets/journey/yokohama/british-house.jpg'
import hotelNewGrandPhoto from '../assets/journey/yokohama/hotel-new-grand.jpg'
import zoNoHanaPhoto from '../assets/journey/yokohama/zo-no-hana.jpg'
import cupNoodlesPhoto from '../assets/journey/yokohama/cup-noodles-museum.jpg'

import {
  DEPARTURE, DISCOVERY, BUILD, DETOUR, PEAK, AFTERGLOW,
  ONE_DETOUR_NOTE, PEAK_CLOSE, BACK_TO_ROUTE, DINNER,
} from './parts.js'

const motomachi = {
  id: 'motomachi',
  name: 'Motomachi',
  summary: 'The original town’s shopping street, settled when the port opened.',
  photo: motomachiPhoto,
  photoAlt: 'The arch over the entrance to Motomachi shopping street, topped with a sculpted bird, between tall buildings',
  memory: 'Where the day began.',
  mapPlace: 'Motomachi Shopping Street, Yokohama',
  mapPoint: { lat: 35.4402292, lng: 139.6479342 },
  travelMode: 'transit',
  travelMinutes: 0,
  stayMinutes: [20, 30],
  whileHere: {
    do: 'Look in at the old family shops, some going since the port opened.',
  },
  nearby: [
    {
      name: 'Foreign General Cemetery',
      note: 'Where some 4,400 foreigners from over 40 countries are buried, up on the Bluff',
      meters: 410,
      photo: cemeteryPhoto,
      photoAlt: 'The stone gateposts and wall at the entrance to the Foreign General Cemetery, under a big tree',
      mapPlace: '横浜外国人墓地',
      mapPoint: { lat: 35.43952778, lng: 139.65236111 },
    },
  ],
  ...DEPARTURE,
  narration: [
    { kind: 'heading', text: 'The town that moved' },
    { text: 'Yokohama was a small fishing village until 1859, when Japan opened its ports to the world and a port was built here. The villagers were moved out to make room, and they settled right here: Motomachi means “the original town.” Once the foreign traders came, it became their shopping street.' },
    { kind: 'heading', text: 'A grave by the sea' },
    { text: 'Up on the Bluff above the street, the foreign traders made their homes. The cemetery up there began in 1854, before the port had even opened, when a young American sailor from Commodore Perry’s fleet fell from a mast, and Perry asked for a grave where he could see the sea.' },
    { kind: 'find', text: 'Find the arch over the street, with a phoenix on top.' },
    { kind: 'heading', text: 'The port opens', thread: true },
    { text: 'Everything today goes back to that opening in 1859: the traders who came, the hill above the harbor, and the pier where the ships still tie up.', thread: true },
    { className: 'narrationClose', text: 'Take the train to Motomachi-Chukagai Station, then wander the street for a while. The first stop is just around the corner.', thread: true },
  ],
}

const chinatown = {
  id: 'yokohamaChinatown',
  name: 'Yokohama Chinatown',
  summary: 'Japan’s biggest Chinatown: gates, lanterns and food stalls.',
  mapName: 'Chinatown',
  photo: chinatownPhoto,
  photoAlt: 'A narrow lane in Yokohama Chinatown hung with rows of red paper lanterns',
  memory: 'Lanterns and steamed buns in Chinatown.',
  mapPlace: 'Yokohama Chinatown',
  mapPoint: { lat: 35.442815, lng: 139.645929 },
  travelMode: 'walking',
  distanceMeters: 452,
  travelMinutes: 6,
  effort: { level: 'easy', note: 'Flat, just across the canal' },
  stayMinutes: [45, 60],
  whileHere: {
    memory: 'Take a photo under one of the big painted gates at dusk, when the lanterns glow.',
    food: 'Try a nikuman, a steamed pork bun, hot from one of the stalls.',
    restroom: 'There are public restrooms in Chinatown, and in Yamashita Park, next to it.',
  },
  nearby: [
    {
      name: 'Kanteibyo',
      note: 'A temple to Guan Yu, a hero of old China, bright with red and gold',
      meters: 80,
      photo: kanteibyoPhoto,
      photoAlt: 'The red and gold gate of Kanteibyo, crowned with dragons, at the top of a flight of stone steps',
      mapPlace: '横浜関帝廟',
      mapPoint: { lat: 35.442453, lng: 139.6452218 },
    },
  ],
  ...DISCOVERY,
  narration: [
    { kind: 'heading', text: 'The biggest in Japan' },
    { text: 'When the port opened in 1859, Chinese traders came too, and settled right here. Today this is Japan’s biggest Chinatown, with around 250 shops and restaurants: bright gates, red lanterns, and food stalls on every corner.' },
    { kind: 'heading', text: 'Eat as you go' },
    { text: 'Steamed buns are the classic, but follow your nose. The side lanes are often calmer than the main street, and just as good.' },
    { kind: 'find', text: 'Find Kanteibyo, the temple glowing red and gold among the shops, and look up at the dragons on its roof.' },
    { kind: 'heading', text: 'Up the hill', thread: true },
    { text: 'The Chinese traders settled down here by the water, and the Western traders took the hill above it. Next, a climb up there, for a view of the harbor.', thread: true },
    { className: 'narrationClose', text: 'When you’ve had your fill, we’ll climb the hill for a view of the water.', thread: true },
  ],
}

const hikawaMaru = {
  id: 'hikawaMaru',
  name: 'Yamashita Park & the Hikawa Maru',
  mapName: 'Hikawa Maru',
  photo: hikawaMaruPhoto,
  photoAlt: 'The bow of the Hikawa Maru, an old black-hulled ocean liner, moored beside the promenade in Yamashita Park',
  memory: 'An old liner, moored for good.',
  teaser: 'An old ocean liner that once crossed the Pacific, now moored for good beside the waterfront park. Just down the hill.',
  mapPlace: 'Hikawa Maru, Yokohama',
  mapPoint: { lat: 35.44666667, lng: 139.65138889 },
  travelMode: 'walking',
  // From Harbor View Park, then on to the pier along the waterfront.
  distanceMeters: 998,
  travelMinutes: 14,
  extraMeters: 158,
  effort: { level: 'easy', note: 'Downhill from the Bluff to the waterfront' },
  stayMinutes: [30, 45],
  whileHere: {
    do: 'Go on board and see the 1930s first-class lounges and the bridge.',
    restroom: 'In Yamashita Park.',
  },
  nearby: [
    {
      name: 'Hotel New Grand',
      note: 'A grand hotel opened in 1927, where General MacArthur spent his first night in Japan',
      meters: 270,
      photo: hotelNewGrandPhoto,
      photoAlt: 'The curved white front of the Hotel New Grand on a street corner, with its tower behind',
      mapPlace: 'Hotel New Grand, Yokohama',
      mapPoint: { lat: 35.444773, lng: 139.649593 },
    },
  ],
  ...DETOUR,
  narration: [
    { kind: 'heading', text: 'A park from the rubble' },
    { text: 'Much of Yokohama was destroyed in the great earthquake of 1923. The rubble of the city center was used to build out the waterfront, and Yamashita Park opened on top of it in 1930.' },
    { kind: 'heading', text: 'The liner that came home' },
    { text: 'That same year, the Hikawa Maru made her first voyage to Seattle, and Charlie Chaplin sailed on her in 1932. In the war she became a hospital ship. Both her sister ships were lost, but she came through, and now she’s moored here for good.' },
    { kind: 'find', text: 'Walk along the water to her bow, and find her name painted on it.' },
    { kind: 'heading', text: 'Below the Bluff', thread: true },
    { text: 'Look back up at the green hill above the harbor: Harbor View Park is up there, where the soldiers once camped.', thread: true },
    BACK_TO_ROUTE,
  ],
}

const harborViewPark = {
  id: 'harborViewPark',
  name: 'Harbor View Park',
  summary: 'A rose garden up on the Bluff, looking out over the harbor.',
  photo: harborViewParkPhoto,
  photoAlt: 'A curving stone path through a garden of yellow and pink roses at Harbor View Park',
  memory: 'Looking out over the harbor from the Bluff.',
  mapPlace: 'Harbor View Park, Yokohama',
  mapPoint: { lat: 35.43988889, lng: 139.655 },
  travelMode: 'walking',
  distanceMeters: 1165,
  travelMinutes: 17,
  effort: { level: 'moderate', note: 'Uphill at the end, onto the Bluff' },
  stayMinutes: [15, 30],
  whileHere: {
    memory: 'Take a photo of the Bay Bridge framed by roses, in May or the autumn.',
    restroom: 'In the park.',
  },
  nearby: [
    {
      name: 'British House Yokohama',
      note: 'Built in 1937 as the home of Britain’s consul general, with a rose garden',
      meters: 80,
      photo: britishHousePhoto,
      photoAlt: 'British House, a white two-storey house with a red tiled roof, behind a garden of purple flowers',
      mapPlace: '横浜市イギリス館',
      mapPoint: { lat: 35.43940278, lng: 139.65441667 },
    },
  ],
  ...BUILD,
  detours: [hikawaMaru],
  detoursNote: ONE_DETOUR_NOTE,
  narration: [
    { kind: 'heading', text: 'Soldiers on the hill' },
    { text: 'When the port opened, British and French troops were stationed up here on the Bluff. Long after they’d gone, it became a park, opened in 1962, and named after a popular song from just after the war: the hill where you can see the harbor.' },
    { kind: 'heading', text: 'The harbor below' },
    { text: 'The white house among the roses is British House, built in 1937 as the home of Britain’s consul. From the lookout, the whole harbor opens out below you, with the Bay Bridge stretching across the water.' },
    { kind: 'find', text: 'Find a spot at the railing and pick out the Bay Bridge. Then watch for a ship moving across the harbor below.' },
    { kind: 'heading', text: 'Where the day goes', thread: true },
    { text: 'From up here you can see where the day is going: down to the water, and out along the pier as the lights come on.', thread: true },
    { className: 'narrationClose', text: 'Down by the water, an old ocean liner makes a good detour. Otherwise, head for the pier. It’s best as the light starts to fade.', thread: true },
  ],
}

const osanbashi = {
  id: 'osanbashi',
  name: 'Osanbashi Pier',
  summary: 'A pier whose wooden roof rolls like waves, open to all.',
  photo: osanbashiPhoto,
  photoAlt: 'The rolling wooden deck on the roof of Osanbashi Pier, rising and falling like waves under a cloudy sky',
  memory: 'On the pier as the lights came on.',
  mapPlace: 'Osanbashi Pier',
  mapPoint: { lat: 35.45166667, lng: 139.64777778 },
  travelMode: 'walking',
  distanceMeters: 2006,
  travelMinutes: 29,
  effort: { level: 'easy', note: 'Down off the Bluff, then flat along the waterfront' },
  stayMinutes: [30, 45],
  whileHere: {
    do: 'Walk up onto the rooftop deck: it’s free, and open all hours.',
    memory: 'Take a photo of the skyline at blue hour, as the lights come on.',
    restroom: 'In the terminal building.',
  },
  nearby: [
    {
      name: 'Zō-no-hana Park',
      note: 'Where the port began in 1859, by the old breakwater curved like an elephant’s trunk',
      meters: 480,
      photo: zoNoHanaPhoto,
      photoAlt: 'The curved stone breakwater of Zō-no-hana reaching out into the calm harbor, with the pier terminal beyond',
      mapPlace: '象の鼻パーク',
      mapPoint: { lat: 35.44961111, lng: 139.64316667 },
    },
  ],
  ...PEAK,
  narration: [
    { kind: 'heading', text: 'The great pier' },
    { text: 'Ships have tied up here since 1894, when the first steel pier was built. The terminal under your feet was finished in 2002, chosen from more than 660 designs, and its whole roof is a great wooden deck that rolls up and down like waves. Anyone can walk up here.' },
    { kind: 'heading', text: 'The lights come on' },
    { text: 'Go out to the far end and turn around. Across the water, the towers of Minato Mirai and the big Ferris wheel light up as the evening comes in.' },
    { kind: 'find', text: 'Look along the waterfront for the Hikawa Maru, and the green Bluff behind it.' },
    { kind: 'heading', text: 'The harbor lights', thread: true },
    { text: 'You made it. This is what the day was building toward: the harbor the port was opened for, from the pier where ships have tied up since 1894, with the Bluff you stood on across the water. One stop is left, along the waterfront.', thread: true },
    PEAK_CLOSE,
  ],
}

const redBrick = {
  id: 'redBrickWarehouse',
  name: 'Red Brick Warehouse',
  summary: 'Old customs warehouses, now shops that glow at night.',
  photo: redBrickPhoto,
  photoAlt: 'One of the Red Brick Warehouses lit up at night, with people walking past the entrance',
  memory: 'The evening at the old warehouses.',
  mapPlace: 'Yokohama Red Brick Warehouse',
  mapPoint: { lat: 35.4524046, lng: 139.6429182 },
  travelMode: 'walking',
  distanceMeters: 1384,
  travelMinutes: 18,
  effort: { level: 'easy', note: 'Flat, around the water' },
  stayMinutes: [45, 60],
  whileHere: {
    memory: 'Make your own cup of instant noodles at the Cup Noodles Museum nearby: you design the cup and pick the flavours.',
    food: 'Both warehouses have food stalls and restaurants inside.',
    restroom: 'In the warehouses.',
  },
  nearby: [
    {
      name: 'Cup Noodles Museum',
      note: 'A museum of instant noodles and the man who invented them, where you can design your own cup',
      meters: 500,
      photo: cupNoodlesPhoto,
      photoAlt: 'The Cup Noodles Museum, a tall red-brown building with a band of glass along the top',
      mapPlace: 'カップヌードルミュージアム 横浜',
      mapPoint: { lat: 35.45547222, lng: 139.63886111 },
    },
  ],
  ...AFTERGLOW,
  narration: [
    { kind: 'heading', text: 'The customs warehouses' },
    { text: 'These two long brick warehouses were built for the port’s customs, in 1911 and 1913, and they held goods until 1989. In 2002 they opened again, full of shops and places to eat, and they glow at night.' },
    { kind: 'heading', text: 'From every angle' },
    { text: 'Wander through, or just sit outside and watch the harbor lights.' },
    { kind: 'find', text: 'Stand between the two warehouses and look up at the old brick. Then turn around and find the lights across the water.' },
    { kind: 'heading', text: 'Every angle', thread: true },
    { text: 'That’s the last stop. You’ve seen the harbor lights from the hill and from the pier, and now from the water’s edge, all in the port that opened here in 1859.', thread: true },
    { ...DINNER, thread: true },
  ],
}

export default {
  id: 'yokohama',
  aiMade: true,
  name: 'Where the Harbor Lights Come On',
  location: 'YOKOHAMA · KANAGAWA, JAPAN',
  city: 'Yokohama',
  photo: chinatownPhoto,
  photoAlt: chinatown.photoAlt,
  blurb: 'Through Chinatown and out onto the pier, as the city lights up over the water.',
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
  timeZone: 'Asia/Tokyo',
  openingHours: {
    // Shops, each with its own hours.
    Motomachi: 'unknown',
    // Weekends and holidays, weather permitting; sources differ on the months.
    'Foreign General Cemetery': 'off; Mar-Dec Sa,Su 12:00-16:00',
    'Yokohama Chinatown': 'unknown',
    // Different hours over New Year and Lunar New Year.
    Kanteibyo: '09:00-19:00',
    'Harbor View Park': '24/7',
    'British House Yokohama': '09:30-17:00; Jul-Aug 09:30-18:00; We[4] off; Dec 29-Jan 03 off',
    // Also closed the day after a holiday Monday.
    'Hikawa Maru': { hours: '10:00-17:00; Mo off', lastEntry: 30 },
    // The rooftop deck; the terminal inside is open 9 AM to 9:30 PM.
    'Osanbashi Pier': '24/7',
    'Zō-no-hana Park': '24/7',
    // Building 1 is 10 AM to 7 PM, Building 2 11 AM to 8 PM.
    'Red Brick Warehouse': '10:00-20:00',
    // Also closed the day after a holiday Tuesday, and over New Year.
    'Cup Noodles Museum': { hours: '10:00-18:00; Tu off; Dec 29-Jan 03 unknown', lastEntry: 60 },
  },
  // Transportation & parking, short, for Get Ready (GettingThere.jsx says how
  // to write it): 100 words at most. The Details tab keeps the full list.
  transport: {
    ways: ['Train', 'Walk'],
    transit: [
      { name: 'Minatomirai Line', detail: 'Through trains from Shibuya on the Tokyu Toyoko Line. A one-day pass covers the line all day.', price: '¥460 a day' },
    ],
    parking: [
      { name: 'Around Chinatown', detail: 'Paid lots that fill up at weekends. The train is easier.', price: 'Rates posted' },
    ],
  },
  experiences: ['Scenic', 'Culinary', 'Historical'],
  departure: motomachi,
  discovery: chinatown,
  build: harborViewPark,
  peak: osanbashi,
  afterglow: redBrick,
  startArea: 'Yokohama, Kanagawa, Japan',
  // When to go (Weather & Best Time to Go, BestTime.jsx).
  bestTime: {
    season: 'Spring or fall',
    seasonNote: 'For the roses at Harbor View Park, from mid-May to mid-June and mid-October to mid-November, and mild evenings on the waterfront.',
    timeOfDay: 'In the afternoon and evening',
    timeNote: 'Time it to reach the pier as the harbor lights come on.',
  },
  // For Before You Go on See Your Journey (BeforeYouGo.jsx, which explains
  // the shape). Checked in November 2026 against the Hikawa Maru's, the Cup
  // Noodles Museum's and Yokohama City's published fees and hours.
  // Hours and fares checked again in December 2026 (the City of Yokohama, Kanagawa
  // Prefecture and the Minatomirai Line).
  beforeYouGo: {
    checked: 'December 2026',
    bring: [
      'Comfortable shoes, for the climb up the Bluff and the long walk along the waterfront.',
      'Cash: the Hikawa Maru only takes cash, and so do many of Chinatown’s food stalls.',
      'A Suica or PASMO card (or one on your phone) for the trains.',
      'A light jacket for the evening: it gets breezy by the water.',
      'A bag for your rubbish: Japan has very few public bins.',
    ],
    costs: [
      'Chinatown, Harbor View Park, the British House, Yamashita Park, Osanbashi Pier and the Red Brick Warehouse are all free to walk around.',
      { lead: 'Hikawa Maru', text: '¥300, ¥200 for over-65s and ¥100 for school students. Cash only.' },
      { lead: 'Cup Noodles Museum', text: '¥500, free up to high school age. Making your own cup of noodles costs ¥400 more.' },
      'Kanteibyo is free to look around: the incense to pray with costs extra.',
    ],
    getting: [
      'Start at Motomachi-Chukagai Station, at the end of the Minatomirai Line (through trains run from Shibuya on the Tokyu Toyoko Line).',
      { lead: 'Minatomirai Line pass', text: 'A one-day pass for the line is ¥460 (¥230 for children), from any of its stations’ ticket machines.' },
      'The walk ends at the Red Brick Warehouse, about 1.5 km from the start. Bashamichi and Nihon-odori Stations, on the same line, are each about 10 minutes away on foot.',
      'Parking around Chinatown and the waterfront is paid and fills up at weekends: the train is easier.',
    ],
    access: [
      'Flat along the waterfront and through Chinatown, with one climb up onto the Bluff to Harbor View Park.',
      'Chinatown’s lanes are crowded at weekends, which is slow going with a stroller or wheelchair.',
      'The Hikawa Maru is an old ocean liner, with steep stairs between its decks.',
    ],
    restrictions: [
      { lead: 'Motomachi and Chinatown', text: 'Streets, so you can walk them any time, but most shops and restaurants open from about 10 or 11 AM into the evening.' },
      { lead: 'Foreign General Cemetery', text: 'Open to visitors on weekends and holidays, 12–4 PM, from about March to December, weather permitting, for a small donation. Sources differ on the months, and the gate isn’t always open.' },
      { lead: 'Kanteibyo', text: '9 AM–7 PM, every day, with different hours over New Year and Lunar New Year.' },
      { lead: 'Harbor View Park and Yamashita Park', text: 'Open any time.' },
      { lead: 'British House', text: '9:30 AM–5 PM (to 6 PM in July and August). Closed on the fourth Wednesday of the month (or the next day, if that’s a holiday) and December 29–January 3.' },
      { lead: 'Hikawa Maru', text: '10 AM–5 PM, last entry 4:30 PM. Closed on Mondays (or the next weekday, after a holiday Monday).' },
      { lead: 'Osanbashi Pier', text: 'The rooftop deck is open around the clock, except during events. The terminal inside is open 9 AM–9:30 PM.' },
      { lead: 'Red Brick Warehouse', text: 'Building 1 is open 10 AM–7 PM, and Building 2 11 AM–8 PM. Its cafés and restaurants keep their own hours.' },
      { lead: 'Cup Noodles Museum', text: '10 AM–6 PM, last entry 5 PM. Closed on Tuesdays (or the next day, if that’s a holiday) and over New Year.' },
    ],
    rules: [
      { lead: 'Hikawa Maru', text: 'Cash only for tickets.' },
    ],
    tips: [
      'Time the end for dusk, when the lights come on around the harbor and the Minato Mirai skyline.',
      'Harbor View Park’s rose garden is at its best in May and again in the autumn.',
      'Osanbashi Pier’s rooftop, a rolling wooden deck, has one of the best views of the skyline, and it’s free.',
      'Chinatown is busiest at weekend lunchtimes: eat a little early or late.',
    ],
  },
  match: {
    moods: { Peaceful: 35, Adventurous: 40, Romantic: 90, Curious: 70, Playful: 80, Cultural: 55 },
    with: { Solo: 65, Couple: 95, Family: 75, 'Friends / Group': 90 },
    preferences: {
      'Pet friendly': 45, 'Avoid alcohol': 60, 'More nature': 25, 'Food stops': 90,
      Coastal: 85, 'More urban': 90, 'Hiking involved': 10, 'Budget friendly': 65,
    },
  },
  description: [
    'In 1859, a small fishing village became one of the first ports where Japan opened its doors to the world. Traders came from the West and from China, the villagers moved out to make room, and the city that grew up has been looking out to sea ever since.',
    'This journey walks from the old shopping street and Chinatown up onto the Bluff for the view, down to the waterfront the city built from its own rubble, and out onto the pier as the harbor lights come on.',
  ],
  // Why It's Cool on the journey's page (JourneyPage.jsx): what you'll
  // discover, why it matters, and what it feels like, a sentence each.
  whyCool: {
    discovery: 'How a small fishing village became one of the first ports where Japan opened its doors to the world.',
    significance: 'The traders from the West and from China who arrived in 1859, and the port city that grew up looking out to sea.',
    feeling: 'Lively and lit up: steamed buns in Chinatown, a view from the Bluff, and the harbor glowing as night falls.',
  },
  route: [motomachi, chinatown, harborViewPark, osanbashi, redBrick],
  wrapUp: {
    heading: 'You made it.',
    message: 'That was Yokohama, from the old streets to the harbor at night. Whatever you took from the day, it’s yours now.',
    summary: 'You started in Motomachi, ate your way through Chinatown, looked out over the bay from Harbor View Park, watched the lights come on from Osanbashi Pier, and finished at the Red Brick Warehouses.',
  },
}
