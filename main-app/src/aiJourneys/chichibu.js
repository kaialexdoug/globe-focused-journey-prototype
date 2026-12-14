// Into the Chichibu Hills (Chichibu and Nagatoro, Saitama), built the same
// way as the Waseda journey (testJourney.js). Every stop has its exact spot
// (`mapPoint`, from Wikipedia and OpenStreetMap), so it gets the live map,
// and the way to it from the stop before: how far (`distanceMeters`), how
// long (`travelMinutes`) and how hard (`effort`), worked out once, in
// November 2026. The walks are from Google's walking routes and the heights
// along them (Open-Meteo). Google has no train routes in Japan, so the ride
// down the valley is its length on the Chichibu Railway (Wikipedia), and its
// time is an estimate.
//
// The narration tells one story from stop to stop: a valley town in the
// mountains, two of its three great shrines, the winter night festival
// that's been held for over 300 years, and the river that carved the rocks
// at Nagatoro. The history was checked against published sources
// (Wikipedia, in English and Japanese) in November 2026.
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

import stationPhoto from '../assets/journey/chichibu/station.jpg'
import hitsujiyamaPhoto from '../assets/journey/chichibu/hitsujiyama.jpg'
import chichibuShrinePhoto from '../assets/journey/chichibu/chichibu-shrine.jpg'
import festivalHallPhoto from '../assets/journey/chichibu/festival-hall.jpg'
import iwadatamiPhoto from '../assets/journey/chichibu/iwadatami.jpg'
import hodosanPhoto from '../assets/journey/chichibu/hodosan.jpg'

// The spots near the stops.
import ropewayPhoto from '../assets/journey/chichibu/hodosan-ropeway.jpg'

import {
  DEPARTURE, DISCOVERY, BUILD, DETOUR, PEAK, AFTERGLOW,
  ONE_DETOUR_NOTE, PEAK_CLOSE, BACK_TO_ROUTE, DINNER,
} from './parts.js'

const station = {
  id: 'seibuChichibu',
  name: 'Seibu-Chichibu Station',
  summary: 'A valley town where Tokyo’s suburbs give way to hills.',
  photo: stationPhoto,
  photoAlt: 'Seibu-Chichibu Station, a low modern station building with a tall glass front, under a blue sky',
  memory: 'Where the day began.',
  mapPlace: 'Seibu-Chichibu Station',
  mapPoint: { lat: 35.990068, lng: 139.083111 },
  travelMode: 'transit',
  travelMinutes: 0,
  stayMinutes: [5, 10],
  whileHere: {
    food: 'Matsuri no Yu, right by the station, has a food court and a hot-spring bath, for the end of the day.',
    restroom: 'In the station.',
  },
  ...DEPARTURE,
  narration: [
    { kind: 'heading', text: 'The valley town' },
    { text: 'This valley town sits in the mountains of western Saitama, where the suburbs of Tokyo finally give way to hills and rivers.' },
    { kind: 'find', text: 'Look south from the station for the hill above the town.' },
    { kind: 'heading', text: 'Two great shrines', thread: true },
    { text: 'The day starts up on that hill, and ends further down the valley, by the water. Chichibu is known for its three great shrines, and you’ll visit two of them on the way: the town’s own, home of a winter festival held for more than 300 years, and one at the foot of a mountain, with a legend about a dog and a fire.', thread: true },
    { className: 'narrationClose', text: 'The first stop is up on the hill above the station. Follow the map, and enjoy the climb.', thread: true },
  ],
}

const hitsujiyama = {
  id: 'hitsujiyama',
  name: 'Hitsujiyama Park',
  summary: 'A hillside park, carpeted in moss phlox each spring.',
  photo: hitsujiyamaPhoto,
  photoAlt: 'A hillside at Hitsujiyama Park covered in bands of pink, white and red flowers, with people walking between them',
  memory: 'Looking out over the valley from Hitsujiyama.',
  mapPlace: 'Hitsujiyama Park',
  mapPoint: { lat: 35.98555556, lng: 139.08875 },
  travelMode: 'walking',
  distanceMeters: 1477,
  travelMinutes: 23,
  effort: { level: 'moderate', note: 'Uphill most of the way, onto the hill above town' },
  stayMinutes: [30, 45],
  whileHere: {
    do: 'Out of the flower season, it’s quiet up here: find a bench and look out over the town.',
    restroom: 'In the park.',
  },
  ...DISCOVERY,
  narration: [
    { kind: 'heading', text: 'The hill of flowers' },
    { text: 'Hitsujiyama Park sits on a hill above the town. From early April to early May, its hillside turns pink, white and purple with moss phlox, planted in bands across the slope, and people come from all over to see it.' },
    { kind: 'heading', text: 'The view' },
    { text: 'At other times of year it’s quieter, and the view is just as good: across the whole valley to the mountains on the other side.' },
    { kind: 'find', text: 'Find Mount Buko across the valley, the big mountain with part of its face cut away by quarrying.' },
    { kind: 'heading', text: 'The town’s shrine', thread: true },
    { text: 'Down in the town below is the first of the day’s two shrines: the town’s own.', thread: true },
    { className: 'narrationClose', text: 'When you’re ready, head back down into town. The shrine is next.', thread: true },
  ],
}

const festivalHall = {
  id: 'chichibuMatsuriKaikan',
  name: 'Chichibu Matsuri Kaikan',
  mapName: 'Festival museum',
  photo: festivalHallPhoto,
  photoAlt: 'The Chichibu Matsuri Kaikan, a festival museum with a tall blue-grey glass wing, among green trees',
  memory: 'Up close with the festival floats.',
  teaser: 'A museum of the town’s great winter festival, with its floats up close. Right next to the shrine.',
  mapPlace: 'Chichibu Matsuri Kaikan',
  mapPoint: { lat: 35.99730556, lng: 139.08516667 },
  travelMode: 'walking',
  // From the shrine. It's on the way to Chichibu Station for the train, so
  // it adds no walking.
  distanceMeters: 220,
  travelMinutes: 3,
  extraMeters: 0,
  effort: { level: 'easy', note: 'Just across the road from the shrine' },
  stayMinutes: [30, 45],
  whileHere: {
    restroom: 'In the museum.',
  },
  ...DETOUR,
  narration: [
    { kind: 'heading', text: 'The floats up close' },
    { text: 'This museum is all about the night festival. Here you can see the great floats up close, and get a feel for the night, whatever the season.' },
    { kind: 'heading', text: 'One of the great three' },
    { text: 'It’s counted among Japan’s three great float festivals, along with Kyoto’s Gion Festival and the festivals of Takayama.' },
    { kind: 'find', text: 'Stand by a float and look up at how tall it is. Then imagine hauling it uphill on a winter night.' },
    { kind: 'heading', text: 'Before the train', thread: true },
    { text: 'These are the floats that are hauled to the shrine next door every December. From here, the day goes on down the valley by train.', thread: true },
    BACK_TO_ROUTE,
  ],
}

const chichibuShrine = {
  id: 'chichibuShrine',
  name: 'Chichibu Shrine',
  summary: 'The heart of the town, and of its famous winter festival.',
  photo: chichibuShrinePhoto,
  photoAlt: 'The main hall of Chichibu Shrine, red with a sweeping roof, beside a weeping cherry tree in blossom',
  memory: 'Looking for the carvings at Chichibu Shrine.',
  mapPlace: 'Chichibu Shrine',
  mapPoint: { lat: 35.9975, lng: 139.08416667 },
  travelMode: 'walking',
  distanceMeters: 1767,
  travelMinutes: 25,
  effort: { level: 'easy', note: 'Downhill off the hill and through town' },
  stayMinutes: [20, 30],
  whileHere: {
    memory: 'Ask at the shrine office for a goshuin, its stamp and calligraphy written by hand: a keepsake many people collect.',
  },
  ...BUILD,
  detours: [festivalHall],
  detoursNote: ONE_DETOUR_NOTE,
  narration: [
    { kind: 'heading', text: 'The town’s shrine' },
    { text: 'Chichibu Shrine is the heart of the town. Its story is said to begin more than two thousand years ago, with the first governor of the Chichibu lands, and its main hall was rebuilt on the orders of Tokugawa Ieyasu.' },
    { kind: 'heading', text: 'The night festival' },
    { text: 'Every year on the 2nd and 3rd of December, the shrine holds the Chichibu Night Festival, when huge wooden floats hung with lanterns are hauled through the streets. It’s been going for more than 300 years, and it’s on UNESCO’s list of the world’s living heritage.' },
    { kind: 'find', text: 'Walk around the main hall and look closely at the carvings. See if you can find the dragon held in chains, and the owl.' },
    { kind: 'heading', text: 'Down the valley', thread: true },
    { text: 'From the town’s shrine, the day heads down the valley by train, to the river.', thread: true },
    { className: 'narrationClose', text: 'Next door, there’s a museum of the festival, if you’d like a detour. Otherwise, it’s time to take the train down the valley.', thread: true },
  ],
}

const iwadatami = {
  id: 'iwadatami',
  name: 'Nagatoro Iwadatami',
  summary: 'Flat shelves of rock along the river, like stone tatami mats.',
  mapName: 'Iwadatami',
  photo: iwadatamiPhoto,
  photoAlt: 'Wide, flat shelves of grey rock along the still Arakawa River at Nagatoro, with hills beyond',
  memory: 'On the rocks by the river at Nagatoro.',
  mapPlace: 'Iwadatami, Nagatoro',
  mapPoint: { lat: 36.0946797, lng: 139.1157823 },
  travelMode: 'transit',
  // The Chichibu Railway from Chichibu to Nagatoro is 12.5 km. With the walk
  // to Chichibu Station (404 m) and from Nagatoro Station (397 m), which
  // aren't counted in the walking, it's about 45 minutes.
  distanceMeters: 12500,
  travelMinutes: 45,
  effort: { level: 'easy', note: 'A short walk to Chichibu Station, the train down the valley, then a short walk to the river' },
  stayMinutes: [45, 60],
  whileHere: {
    do: 'Ride one of the long wooden boats down the river, when they’re running.',
    food: 'In summer, Nagatoro is known for kakigōri, shaved ice made from natural ice.',
  },
  ...PEAK,
  narration: [
    { kind: 'heading', text: 'Stone tatami' },
    { text: 'This is Nagatoro, down the valley from Chichibu. Here the Arakawa River runs past wide, flat shelves of rock, layered like stone tatami mats. That’s what Iwadatami means.' },
    { kind: 'heading', text: 'A protected valley' },
    { text: 'The Nagatoro gorge has been protected for its beauty, and as a natural monument, since 1924. Walk out across the rocks and find a spot near the water, and let the day slow right down.' },
    { kind: 'find', text: 'Watch for a boat coming down the river, and see it slip through between the rocks.' },
    { kind: 'heading', text: 'The bottom of the valley', thread: true },
    { text: 'You made it. This is what the day was building toward: the river at the bottom of the valley, running past its stone tatami. One stop is left, the second of the day’s shrines, a short walk away.', thread: true },
    PEAK_CLOSE,
  ],
}

const hodosan = {
  id: 'hodosanShrine',
  name: 'Hodosan Shrine',
  summary: 'A brightly carved shrine at the foot of Mount Hodo.',
  photo: hodosanPhoto,
  photoAlt: 'The main hall of Hodosan Shrine, with brightly painted carvings under its dark roof, among tall trees',
  memory: 'The painted shrine at the foot of the mountain.',
  mapPlace: 'Hodosan Shrine',
  mapPoint: { lat: 36.09322222, lng: 139.10309722 },
  travelMode: 'walking',
  distanceMeters: 1213,
  travelMinutes: 19,
  effort: { level: 'easy', note: 'A gentle climb up the road from the river' },
  stayMinutes: [20, 30],
  whileHere: {
    do: 'Take the ropeway up Mount Hodo for the view, and in winter the yellow wintersweet near the top.',
    memory: 'Ask at the shrine office for a goshuin, its stamp and calligraphy written by hand: a keepsake many people collect.',
  },
  nearby: [
    {
      name: 'Hodosan Ropeway',
      note: 'Up to the top of Mount Hodo, with gardens of plum and wintersweet near the summit',
      meters: 560,
      photo: ropewayPhoto,
      photoAlt: 'The station at the foot of the Hodosan Ropeway, a low building under the wooded hillside',
      mapPlace: '宝登山ロープウェイ 山麓駅',
      mapPoint: { lat: 36.091045, lng: 139.097462 },
    },
  ],
  ...AFTERGLOW,
  narration: [
    { kind: 'heading', text: 'The dog and the fire' },
    { text: 'Hodosan Shrine stands at the foot of Mount Hodo. Legend says that Prince Yamato Takeru was climbing the mountain to pray when a giant dog appeared to guide him. A wildfire came at them, and the dog leapt into it and put it out. The mountain was named for the fire that stopped.' },
    { kind: 'heading', text: 'Painted carvings' },
    { text: 'Look closely at the main hall. It’s covered in carvings painted in bright colours, and they reward a slow look in the late light.' },
    { kind: 'find', text: 'Find the most colorful carving on the main hall, and see what story it tells.' },
    { kind: 'heading', text: 'The second shrine', thread: true },
    { text: 'That’s the last stop, and the second of the day’s two great shrines: from the town’s own, up on the hill, down the valley to this one at the foot of the mountain.', thread: true },
    { ...DINNER, thread: true },
  ],
}

export default {
  id: 'chichibu',
  aiMade: true,
  name: 'Into the Chichibu Hills',
  location: 'CHICHIBU · SAITAMA, JAPAN',
  city: 'Chichibu',
  photo: iwadatamiPhoto,
  photoAlt: iwadatami.photoAlt,
  blurb: 'From a hilltop park down the valley, to flat river rocks at Nagatoro.',
  walking: 'Easy walking',
  stops: '~5 stops',
  difficulty: 'Easy',
  experienceLevel: 'simpleEscape',
  // Split for the Thread (see storyThread.js), so its stops can be walked in
  // another order: CHOOSE NEXT STOP on each arrived screen, and EDIT JOURNEY
  // on Get Ready, which for now says it's coming soon.
  editable: true,
  // When its places are open, for today's hours on Get Ready (openingHours.js
  // says how to write them), in the journey's own time zone.
  timeZone: 'Asia/Tokyo',
  openingHours: {
    // The moss phlox hill, while it's in bloom; the rest of the park has no hours posted.
    'Hitsujiyama Park': 'unknown; Apr 15-May 06 08:00-17:00',
    'Chichibu Shrine': 'unknown',
    'Chichibu Matsuri Kaikan': { hours: '09:00-17:00; Dec-Mar 10:00-17:00; Mar-Nov Tu[4] off; Mar-Nov Tu[5] off; Dec-Feb Tu off; Dec 29-Jan 01 off', lastEntry: 30 },
    'Nagatoro Iwadatami': '24/7',
    'Hodosan Shrine': 'unknown',
    // Its hours change with the season, and it stops for inspections.
    'Hodosan Ropeway': '09:40-17:00',
  },
  // Transportation & parking, short, for Get Ready (GettingThere.jsx says how
  // to write it): 100 words at most. The Details tab keeps the full list.
  transport: {
    ways: ['Train', 'Walk'],
    transit: [
      { name: 'Laview express', detail: 'From Ikebukuro to Seibu-Chichibu in about 80 minutes, with a limited express ticket.', price: '¥1,700' },
      { name: 'Chichibu Railway', detail: 'From Chichibu or Ohanabatake down the valley to Nagatoro. Pay with an IC card.', price: 'Fare posted' },
    ],
  },
  experiences: ['Nature', 'Scenic', 'Cultural', 'Hidden Gems'],
  departure: station,
  discovery: hitsujiyama,
  build: chichibuShrine,
  peak: iwadatami,
  afterglow: hodosan,
  startArea: 'Chichibu, Saitama, Japan',
  // When to go (Weather & Best Time to Go, BestTime.jsx).
  bestTime: {
    season: 'Spring',
    seasonNote: 'For the moss phlox on Hitsujiyama, from early April to early May. The night festival, on December 2 and 3, is the other big day.',
    timeOfDay: 'Starting in the morning',
    timeNote: 'That leaves the afternoon for the train down the valley to Nagatoro.',
  },
  // For Before You Go on See Your Journey (BeforeYouGo.jsx, which explains
  // the shape). Checked in November 2026 against Chichibu's published
  // information for Hitsujiyama Park and the Chichibu Matsuri Kaikan.
  // Hours and fares checked again in December 2026 (Seibu Railway, Ekitan,
  // Walkerplus and rurubu).
  beforeYouGo: {
    checked: 'December 2026',
    bring: [
      'Comfortable shoes, for the climb up to Hitsujiyama Park and the uneven rocks at Nagatoro.',
      'A Suica or PASMO card (or one on your phone): it works on the Seibu and Chichibu Railway trains.',
      'A warm layer: Chichibu is in the hills, and cooler than Tokyo.',
      'Water and some cash for snacks along the way.',
    ],
    costs: [
      'Chichibu Shrine, Nagatoro’s rocks and Hodosan Shrine are free.',
      { lead: 'Hitsujiyama Park', text: 'Free, except the moss phlox hill while it’s in bloom (mid-April to early May): ¥500.' },
      { lead: 'Chichibu Matsuri Kaikan', text: '¥500.' },
      'The Chichibu Railway down the valley to Nagatoro is a short ride, paid by IC card.',
    ],
    getting: [
      { lead: 'By train', text: 'Start at Seibu-Chichibu Station: the Laview express from Ikebukuro takes about 80 minutes, for ¥1,700 (¥800 fare and ¥900 limited express ticket, or ¥200 more if you buy it on board).' },
      'Halfway, take the Chichibu Railway from Chichibu Station (or Ohanabatake, by Seibu-Chichibu) down the valley to Nagatoro.',
      'The walk ends at Hodosan Shrine, about 12 km from where it starts, but only about 15 minutes’ walk from Nagatoro Station. Trains run back up to Chichibu, or on toward Yorii and Kumagaya.',
      'Parking at Hitsujiyama costs ¥700 while the moss phlox is in bloom.',
    ],
    access: [
      'The walk up to Hitsujiyama Park is uphill most of the way.',
      'Nagatoro’s rocks are uneven and slippery near the water: not suitable for a wheelchair or stroller.',
      'The road up to Hodosan Shrine is a gentle climb.',
    ],
    restrictions: [
      { lead: 'Hitsujiyama Park', text: 'The moss phlox hill is open 8 AM–5 PM while it’s in bloom, from about mid-April to early May. We couldn’t find posted hours for the park the rest of the year: go by day.' },
      { lead: 'Chichibu Shrine and Hodosan Shrine', text: 'We couldn’t confirm their hours: go by day.' },
      { lead: 'Chichibu Matsuri Kaikan', text: '9 AM–5 PM from April to November, and 10 AM–5 PM from December to March. Last entry 4:30 PM. Closed on the fourth and fifth Tuesdays (March to November), every Tuesday (December to February) and December 29–January 1.' },
      { lead: 'Nagatoro Iwadatami', text: 'Open any time, but go by day.' },
      { lead: 'Hodosan Ropeway', text: 'From about 9:40 AM to 5 PM, changing with the season, and it stops for inspections.' },
    ],
    rules: [
      { lead: 'Nagatoro', text: 'Stay back from the water’s edge, especially when the river is high after rain.' },
    ],
    tips: [
      'On December 2 and 3, the Chichibu Night Festival fills the town with huge floats and fireworks, and with crowds.',
      'From mid-April to early May, Hitsujiyama’s moss phlox turns the hill pink, and the trains and roads are packed.',
      'In mid to late November, the autumn leaves along the river at Nagatoro are at their best.',
    ],
  },
  match: {
    moods: { Peaceful: 80, Adventurous: 65, Romantic: 50, Curious: 65, Playful: 45, Cultural: 70 },
    with: { Solo: 80, Couple: 75, Family: 75, 'Friends / Group': 75 },
    preferences: {
      'Pet friendly': 45, 'Avoid alcohol': 85, 'More nature': 90, 'Food stops': 40,
      Coastal: 5, 'More urban': 15, 'Hiking involved': 45, 'Budget friendly': 70,
    },
  },
  description: [
    'Chichibu is a valley town in the mountains of western Saitama, where Tokyo finally gives way to hills and rivers. Its great shrine holds a winter night festival that’s been going for more than 300 years, and further down the valley, the river has worn the rocks into flat shelves like tatami mats.',
    'This journey climbs to a hill of flowers above the town, visits the festival’s shrine, takes the little railway down the valley to the rocks at Nagatoro, and ends at a painted shrine with a legend about a dog and a fire.',
  ],
  // Why It's Cool on the journey's page (JourneyPage.jsx): what you'll
  // discover, why it matters, and what it feels like, a sentence each.
  whyCool: {
    discovery: 'A valley town where Tokyo finally gives way to hills, rivers and rocks worn flat like tatami mats.',
    significance: 'Two of Chichibu’s great shrines: one with a night festival held for more than 300 years, one with a legend of a dog and a fire.',
    feeling: 'Fresh and unhurried: a hilltop view, a slow train down the valley, and the river running over the rocks.',
  },
  route: [station, hitsujiyama, chichibuShrine, iwadatami, hodosan],
  wrapUp: {
    heading: 'You made it.',
    message: 'That was Chichibu, from the hilltop down to the river. Whatever you took from the day, it’s yours now.',
    summary: 'You started at Seibu-Chichibu Station, looked out over the valley from Hitsujiyama Park, found the carvings at Chichibu Shrine, sat by the river on the rocks at Nagatoro, and finished at the painted halls of Hodosan Shrine.',
  },
}
