// Up on Summit Avenue (St. Paul, Minnesota), built the same way as the
// Waseda journey (testJourney.js). Every stop has its exact spot (`mapPoint`,
// from Wikipedia and OpenStreetMap), so it gets the live map, and the walk to
// it from the stop before: how far (`distanceMeters`), how long
// (`travelMinutes`) and how hard (`effort`), from Google's walking routes and
// the heights along them (Open-Meteo), worked out once, in November 2026.
//
// The narration tells one story from stop to stop: a river town called Pig's
// Eye that took the name of a log chapel instead, the young novelist and the
// railroad baron who lived on its grandest street, and the great cathedral
// that carries the chapel's name. The history was checked against published
// sources (Wikipedia) in November 2026. Stories that are only legends say so.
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

import grandAvenuePhoto from '../assets/journey/st-paul/grand-avenue.jpg'
import summitAvenuePhoto from '../assets/journey/st-paul/summit-avenue.jpg'
import hillHousePhoto from '../assets/journey/st-paul/hill-house.jpg'
import capitolPhoto from '../assets/journey/st-paul/capitol.jpg'
import cathedralPhoto from '../assets/journey/st-paul/cathedral.jpg'
import riceParkPhoto from '../assets/journey/st-paul/rice-park.jpg'

// The spots near the stops.
import landmarkCenterPhoto from '../assets/journey/st-paul/landmark-center.jpg'
import mickeysDinerPhoto from '../assets/journey/st-paul/mickeys-diner.jpg'

import {
  DEPARTURE, DISCOVERY, BUILD, DETOUR, PEAK, AFTERGLOW,
  ONE_DETOUR_NOTE, PEAK_CLOSE, BACK_TO_ROUTE, DINNER,
} from './parts.js'

const grandAvenue = {
  id: 'grandAvenue',
  name: 'Grand Avenue',
  summary: 'A lively street of local shops, cafés and bakeries.',
  photo: grandAvenuePhoto,
  photoAlt: 'A bakery on Grand Avenue with a dark blue awning, and someone stopping to read the sign outside',
  memory: 'Where the day began.',
  mapPlace: 'Grand Avenue and Victoria Street, St. Paul, MN',
  mapPoint: { lat: 44.93997, lng: -93.13647 },
  travelMode: 'transit',
  travelMinutes: 0,
  stayMinutes: [30, 45],
  whileHere: {
    do: 'Wander a few blocks of shops before you head up to Summit Avenue.',
    memory: 'Pick up something small from a local shop on Grand to remember St. Paul by.',
    food: 'Grand Avenue is full of cafés and bakeries: start with a coffee on a porch.',
  },
  ...DEPARTURE,
  narration: [
    { kind: 'heading', text: 'Pig’s Eye' },
    { text: 'In the early 1840s, the little settlement down on the river went by the name of Pig’s Eye, after the tavern of Pierre “Pig’s Eye” Parrant, a fur trader turned bootlegger.' },
    { kind: 'heading', text: 'A chapel’s name' },
    { text: 'Then, in 1841, a Catholic missionary, Father Lucien Galtier, built a small log chapel nearby and named it for St. Paul. The name caught on, first for the chapel and then for the whole town.' },
    { kind: 'find', text: 'Grand Avenue is mostly shops in old houses. Find one with a front porch that’s now somewhere to sit with a coffee.' },
    { kind: 'heading', text: 'The chapel’s successor', thread: true },
    { text: 'At the end of this walk, you’ll meet that little chapel’s grandest successor, up on its hill. First, the street where the city’s richest built their houses.', thread: true },
    { className: 'narrationClose', text: 'Get that coffee, then head one block north to Summit Avenue. The first stop is a row house near the corner of Dale Street, about fifteen minutes on foot.', thread: true },
  ],
}

const summitAvenue = {
  id: 'summitAvenue',
  name: 'Summit Avenue',
  summary: 'A grand avenue of mansions, where Fitzgerald wrote his first novel.',
  photo: summitAvenuePhoto,
  photoAlt: 'A grand limestone mansion on Summit Avenue, with a long path leading up to its arched front door',
  memory: 'Walking past the mansions on Summit Avenue.',
  // Where the walk along it starts: F. Scott Fitzgerald's house.
  mapPlace: '599 Summit Avenue, St. Paul, MN',
  mapPoint: { lat: 44.9414288, lng: -93.1253322 },
  travelMode: 'walking',
  distanceMeters: 1029,
  travelMinutes: 14,
  effort: { level: 'easy', note: 'Flat, along Grand Avenue and up a side street' },
  stayMinutes: [30, 45],
  whileHere: {
    do: 'Walk slowly and read the house plaques: many of the mansions have their history by the door.',
    memory: 'Take a photo of the front steps of 599, where Fitzgerald ran out to stop cars and tell people his first novel had been accepted.',
  },
  ...DISCOVERY,
  narration: [
    { kind: 'heading', text: 'The young novelist' },
    { text: 'F. Scott Fitzgerald was born in St. Paul in 1896. His parents moved into this row house, 599 Summit Avenue, in 1918, and in July and August 1919 he rewrote the manuscript that became his first novel here: This Side of Paradise. Its success made his name, and won him Zelda.' },
    { kind: 'heading', text: 'The grandest street' },
    { text: 'Summit Avenue is where St. Paul’s richest families built their houses, along the top of the bluff, and it’s lined with them for miles.' },
    { kind: 'find', text: 'Count the front doors: this is a whole row of houses joined together, and 599 is just one of them.' },
    { kind: 'heading', text: 'The biggest of all', thread: true },
    { text: 'Keep an eye on the houses as you walk east: the biggest of them all is waiting at the end of the avenue, right beside the dome.', thread: true },
    { className: 'narrationClose', text: 'Walk east along Summit, about twenty minutes, toward the dome in the distance.', thread: true },
  ],
}

const capitol = {
  id: 'stateCapitol',
  name: 'Minnesota State Capitol',
  mapName: 'State Capitol',
  photo: capitolPhoto,
  photoAlt: 'The Minnesota State Capitol, a white marble building with a great dome and golden horses over the entrance, under a deep blue sky',
  memory: 'Under the Capitol dome.',
  teaser: 'The white marble Capitol, with golden horses over its door. A walk from the Hill House.',
  mapPlace: 'Minnesota State Capitol',
  mapPoint: { lat: 44.95527778, lng: -93.10222222 },
  travelMode: 'walking',
  // From the Hill House. On to the cathedral after, it's 1,604 m, so taking
  // it adds 3,090 m of walking to going straight there.
  distanceMeters: 1748,
  travelMinutes: 24,
  extraMeters: 3090,
  effort: { level: 'easy', note: 'Downhill off the bluff, then flat to the Capitol' },
  stayMinutes: [30, 45],
  whileHere: {
    do: 'Go inside and look up into the dome, and find the golden horses of the Quadriga high above the front steps.',
    restroom: 'Inside the Capitol, when it’s open.',
  },
  ...DETOUR,
  narration: [
    { kind: 'heading', text: 'Forty-one other designs' },
    { text: 'The architect Cass Gilbert won the job over 41 other designs. Work began in 1896, the cornerstone was laid in 1898, and the Capitol was finished in 1905.' },
    { kind: 'heading', text: 'Progress of the State' },
    { text: 'The golden horses over the entrance pull a chariot called Progress of the State. Gilbert had seen one like it at the 1893 World’s Fair in Chicago, by the sculptors Daniel Chester French and Edward Clark Potter, and had them make one for Minnesota.' },
    { kind: 'find', text: 'Climb the steps and turn around. The view runs straight back toward downtown and the cathedral on its hill.' },
    { kind: 'heading', text: 'Two domes', thread: true },
    { text: 'St. Paul’s two great domes went up within ten years of each other: this one, finished in 1905, and the cathedral’s, which opened in 1915. From the top of these steps, they face each other.', thread: true },
    BACK_TO_ROUTE,
  ],
}

const hillHouse = {
  id: 'jamesJHillHouse',
  name: 'James J. Hill House',
  summary: 'The railroad baron’s huge red sandstone mansion.',
  mapName: 'Hill House',
  photo: hillHousePhoto,
  photoAlt: 'The James J. Hill House, a huge red sandstone mansion with steep slate roofs, on a green lawn',
  memory: 'The railroad builder’s mansion.',
  mapPlace: 'James J. Hill House',
  mapPoint: { lat: 44.945, lng: -93.10888889 },
  travelMode: 'walking',
  distanceMeters: 1461,
  travelMinutes: 20,
  effort: { level: 'easy', note: 'Flat, all the way along Summit Avenue' },
  stayMinutes: [45, 60],
  whileHere: {
    do: 'Take the guided tour, if there’s space, to see the art gallery with its pipe organ.',
    memory: 'Take a photo from the back terrace, looking out over the river valley.',
    restroom: 'In the house, for visitors.',
  },
  ...BUILD,
  detours: [capitol],
  detoursNote: ONE_DETOUR_NOTE,
  narration: [
    { kind: 'heading', text: 'The Empire Builder' },
    { text: 'James J. Hill was born in 1838 in what’s now Ontario, in Canada. He built the Great Northern Railway all the way from here to the Pacific, and people called him the Empire Builder. When he died in 1916, he was worth about $63 million.' },
    { kind: 'heading', text: 'A house to match' },
    { text: 'The house was finished in 1891, with 36,000 square feet of living space and rooms for the Hills’ five daughters. It even has a pipe organ, put in after someone pointed out to Hill that other rich men had them in their homes.' },
    { kind: 'find', text: 'Walk around to the back, where the land drops away, and look out over the river valley his railroads ran through.' },
    { kind: 'heading', text: 'The end of the avenue', thread: true },
    { text: 'From Fitzgerald’s row house to Hill’s mansion, you’ve walked the grand end of Summit Avenue. Right next door is the dome you’ve been walking toward.', thread: true },
    { className: 'narrationClose', text: 'The State Capitol is a walk away, if you’d like a detour. Otherwise, the cathedral is right next door.', thread: true },
  ],
}

const cathedral = {
  id: 'cathedralOfSaintPaul',
  name: 'Cathedral of Saint Paul',
  summary: 'A vast granite cathedral under a great copper dome.',
  mapName: 'Cathedral',
  photo: cathedralPhoto,
  photoAlt: 'The Cathedral of Saint Paul, a huge pale granite church with a great copper dome, against a clear blue sky',
  memory: 'Under the great dome.',
  mapPlace: 'Cathedral of Saint Paul',
  mapPoint: { lat: 44.94694444, lng: -93.10888889 },
  travelMode: 'walking',
  distanceMeters: 262,
  travelMinutes: 4,
  effort: { level: 'easy', note: 'Next door, across the end of Summit Avenue' },
  stayMinutes: [30, 45],
  whileHere: {
    do: 'Sit for a few minutes in one of the pews and take in the light from the rose windows.',
    memory: 'Take a photo from the cathedral steps, looking down the hill toward downtown.',
  },
  ...PEAK,
  narration: [
    { kind: 'heading', text: 'The chapel, grown up' },
    { text: 'This is the fourth cathedral to carry the name of the little log chapel Father Lucien Galtier built in 1841, which gave St. Paul its name. It opened in 1915, with its first Mass on Palm Sunday, and it’s the third-largest Catholic cathedral in the United States.' },
    { kind: 'heading', text: 'A World’s Fair architect' },
    { text: 'Archbishop John Ireland chose Emmanuel Masqueray, a French architect who had been chief architect of the 1904 World’s Fair in St. Louis. The copper dome is his.' },
    { kind: 'find', text: 'Step inside, if the doors are open, stand under the dome and look straight up. It’s much bigger in here than it looks from the street.' },
    { kind: 'heading', text: 'From Pig’s Eye to the dome', thread: true },
    { text: 'You made it. This is what the day was building toward: the little chapel that saved the town from being called Pig’s Eye, grown into the dome you’ve been walking toward since Summit Avenue. One stop is left, down the hill in downtown.', thread: true },
    PEAK_CLOSE,
  ],
}

const ricePark = {
  id: 'ricePark',
  name: 'Rice Park',
  summary: 'A fountain square ringed by the city’s grand old buildings.',
  photo: riceParkPhoto,
  photoAlt: 'Rice Park, a paved square with a fountain, in front of the Landmark Center’s turrets and clock tower',
  memory: 'The evening in Rice Park.',
  mapPlace: 'Rice Park, St. Paul, MN',
  mapPoint: { lat: 44.94472222, lng: -93.09722222 },
  travelMode: 'walking',
  distanceMeters: 1237,
  travelMinutes: 19,
  effort: { level: 'easy', note: 'Downhill off Cathedral Hill into downtown' },
  stayMinutes: [20, 30],
  whileHere: {
    do: 'Look into the Landmark Center’s courtyard, a tall, sky-lit hall in the old courthouse.',
    memory: 'Take a photo with Snoopy, Charlie Brown and the gang in the park.',
    food: 'Mickey’s Diner, a few blocks away, is a little 1937 dining-car diner.',
    restroom: 'In the Landmark Center, across the park, when it’s open.',
  },
  nearby: [
    {
      name: 'Landmark Center',
      note: 'The old federal courthouse on the park, saved from demolition in the 1970s, now open to the public',
      meters: 104,
      photo: landmarkCenterPhoto,
      photoAlt: 'The Landmark Center’s turrets and clock tower, with the cathedral’s dome on the hill behind',
      mapPlace: 'Landmark Center, St. Paul, MN',
      mapPoint: { lat: 44.9456587, lng: -93.0971312 },
    },
    {
      name: 'Mickey’s Diner',
      note: 'A little diner made to look like a railroad dining car, built in 1937 and shipped here by train',
      meters: 311,
      photo: mickeysDinerPhoto,
      photoAlt: 'Mickey’s Diner, a long, narrow red and yellow diner like a railroad dining car',
      mapPlace: 'Mickey’s Diner, St. Paul, MN',
      mapPoint: { lat: 44.94744444, lng: -93.09813889 },
    },
  ],
  ...AFTERGLOW,
  narration: [
    { kind: 'heading', text: 'A gift from 1849' },
    { text: 'The park is named after Henry Mower Rice, a territorial senator who gave the land to the town in 1849, when St. Paul was still young. Around it stand the Landmark Center from 1902, the Saint Paul Hotel from 1910, the library from 1917, and the Ordway theater.' },
    { kind: 'heading', text: 'Gangsters on trial' },
    { text: 'The Landmark Center, with the turrets and clock tower, was once the federal courthouse. Members of the Barker-Karpis gang were tried there, and so was John Dillinger’s girlfriend, Evelyn Frechette. In the 1970s, local people saved it from being torn down.' },
    { kind: 'find', text: 'Find Snoopy and Charlie Brown among the Peanuts statues in the park. Their creator, Charles Schulz, grew up in St. Paul.' },
    { kind: 'heading', text: 'Down from the hill', thread: true },
    { text: 'From a bootlegger’s landing to a capital, with mansions on the bluff and a cathedral on the hill: the town that was nearly called Pig’s Eye turned out all right.', thread: true },
    { ...DINNER, thread: true },
  ],
}

export default {
  id: 'stPaul',
  aiMade: true,
  name: 'Up on Summit Avenue',
  location: 'ST. PAUL · MINNESOTA, USA',
  city: 'St. Paul',
  photo: cathedralPhoto,
  photoAlt: cathedral.photoAlt,
  blurb: 'Along an avenue of grand old mansions, to the great cathedral on the hill.',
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
    'Grand Avenue': '24/7',
    'Summit Avenue': '24/7',
    // Tours every half hour, the last at 3:30. From late November to early
    // January, the Holidays on the Hill tours instead, at their own times.
    'James J. Hill House': { hours: 'Jan-Nov Th-Su 10:00-17:00; Nov 28-Jan 03 unknown', lastEntry: 90 },
    'Minnesota State Capitol': 'Mo-Fr 08:00-16:30; Sa 10:00-15:00',
    // Listings don't agree, and services and weddings change it.
    'Cathedral of Saint Paul': 'unknown',
    // Like all the city's parks, from sunrise to 11 PM.
    'Rice Park': '06:00-23:00',
    'Landmark Center': 'Mo-Fr 08:00-17:00; Sa 10:00-17:00; Su 12:00-17:00',
    // 6 AM to 7 PM every day in late 2024, after it reopened; not confirmed since.
    'Mickey’s Diner': 'unknown',
  },
  // Transportation & parking, short, for Get Ready (GettingThere.jsx says how
  // to write it): 100 words at most. The Details tab keeps the full list.
  transport: {
    ways: ['Car', 'Bus', 'Light rail'],
    parking: [
      { name: 'Grand Avenue', detail: 'Street parking on Grand and the side streets. Check each block’s time limit.', price: 'Free' },
      { name: 'Downtown ramps', detail: 'Park near Rice Park, where the walk ends, and take bus 63 to the start.', price: 'Rates posted' },
    ],
    transit: [
      { name: 'Bus 63', detail: 'Along Grand Avenue to Victoria Street, from downtown.', price: '$2 a ride' },
      { name: 'Light rail', detail: 'Green Line from Central Station, by Rice Park, at the end.', price: '$2 a ride' },
    ],
  },
  experiences: ['Historical', 'Cultural'],
  departure: grandAvenue,
  discovery: summitAvenue,
  build: hillHouse,
  peak: cathedral,
  afterglow: ricePark,
  startArea: 'St. Paul, Minnesota, USA',
  // When to go (Weather & Best Time to Go, BestTime.jsx).
  bestTime: {
    season: 'Fall',
    seasonNote: 'For the fall colors under the old trees on Summit Avenue, in early to mid-October.',
    timeOfDay: 'During daylight hours',
  },
  // For Before You Go on See Your Journey (BeforeYouGo.jsx, which explains
  // the shape). Checked in November 2026 against the Minnesota Historical
  // Society's pages for the James J. Hill House and the State Capitol, and
  // Metro Transit's fares; hours, parking and transit again in December 2026
  // (the MNHS, the State of Minnesota, the Landmark Center, the City of Saint
  // Paul and Metro Transit).
  beforeYouGo: {
    checked: 'December 2026',
    bring: [
      'Comfortable shoes: Summit Avenue is long, and there’s a hill down into downtown.',
      'A warm layer, or a proper coat in winter.',
      'A Metro Transit ticket or the Transit app, for the bus or train back.',
    ],
    costs: [
      { lead: 'James J. Hill House', text: 'The guided house tour is $15, $12 for seniors, veterans, military and college students, and $8 for ages 5–17. The Christmas tours (late November to early January) cost more: $25 for adults.' },
      { lead: 'Minnesota State Capitol', text: 'Free guided tours, with a suggested $5 donation.' },
      'Summit Avenue, the Cathedral and Rice Park are free.',
    ],
    getting: [
      { lead: 'Parking at the start', text: 'Grand Avenue has free street parking, on Grand itself and the side streets around Victoria Street, with a time limit posted on each block. The walk takes a few hours and ends downtown, about 3 km away, so check the limit before you leave the car.' },
      { lead: 'Parking at the end', text: 'Or park in one of the downtown ramps near Rice Park, where the walk ends, and take bus 63 out to the start. Rates are posted at each ramp.' },
      { lead: 'By bus', text: 'Bus 63 runs along Grand Avenue between downtown and Victoria Street, about every 20 minutes ($2 a ride).' },
      { lead: 'Back from Rice Park', text: 'Central Station, on the Green Line light rail, is a few minutes’ walk away ($2 a ride), and bus 63 back to Grand Avenue leaves from downtown.' },
    ],
    access: [
      'Flat along Grand and Summit Avenues, then downhill off Cathedral Hill into downtown.',
      'The Hill House is a mansion on four floors, and some of its spaces aren’t wheelchair accessible.',
    ],
    restrictions: [
      { lead: 'Grand Avenue and Summit Avenue', text: 'Streets, so you can walk them any time. The shops and cafés on Grand keep their own hours.' },
      { lead: 'James J. Hill House', text: 'Guided tours Thursday to Sunday, January to November, every half hour from 10 AM to 3:30 PM. From late November to early January (Nov 28, 2026 to Jan 3, 2027), the Holidays on the Hill tours take over, at their own times. Some dates have no guided tours, so check before you go. You can see the outside any time.' },
      { lead: 'Minnesota State Capitol', text: 'Open Monday to Friday, 8 AM–4:30 PM, and Saturday, 10 AM–3 PM. Closed Sunday. Free 45-minute guided tours leave on the hour. Ceremonies and events can change the hours, so check before you go.' },
      { lead: 'Cathedral of Saint Paul', text: 'Usually open every day from early in the morning, but listings don’t agree on the hours, and Masses, weddings and funerals change them, so check before you go. Free. Guided tours are by reservation.' },
      { lead: 'Rice Park', text: 'Open from sunrise to 11 PM, like all the city’s parks.' },
      { lead: 'Landmark Center', text: 'Open Monday to Friday, 8 AM–5 PM, Saturday, 10 AM–5 PM, and Sunday, noon–5 PM.' },
      { lead: 'Mickey’s Diner', text: 'Reopened in October 2024 after four years closed, with shorter hours than its old round-the-clock ones: in late 2024, 6 AM to 7 PM every day. Check before you go.' },
    ],
    rules: [
      { lead: 'Cathedral of Saint Paul', text: 'A working church: visitors are welcome, but keep quiet during Mass. Outside guides can’t lead groups inside.' },
      { lead: 'State Capitol', text: 'Expect security screening at the entrance while the Legislature is in session.' },
      { lead: 'Rice Park', text: 'No alcohol, except at approved events.' },
    ],
    tips: [
      'Summit Avenue is lined with grand Victorian houses for miles. Look for 599, where F. Scott Fitzgerald finished his first novel.',
      'In late January and early February, the Winter Carnival fills Rice Park with ice sculptures.',
      'The Hill House tours fill up at weekends: go early, or on a weekday.',
    ],
  },
  match: {
    moods: { Peaceful: 55, Adventurous: 25, Romantic: 65, Curious: 80, Playful: 25, Cultural: 90 },
    with: { Solo: 85, Couple: 80, Family: 45, 'Friends / Group': 55 },
    preferences: {
      'Pet friendly': 35, 'Avoid alcohol': 75, 'More nature': 15, 'Food stops': 45,
      Coastal: 5, 'More urban': 85, 'Hiking involved': 5, 'Budget friendly': 80,
    },
  },
  description: [
    'St. Paul started out as a river landing nicknamed Pig’s Eye, after a bootlegger’s tavern, and took its name from a little log chapel instead. Up on the bluff above, the city’s richest built a street of mansions, and a young F. Scott Fitzgerald wrote his first novel in a row house along it.',
    'This journey walks the whole of Summit Avenue, from Fitzgerald’s door to the house of the railroad baron who built a line to the Pacific, and up to the great cathedral that carries the chapel’s name. Then it’s down the hill to a square where gangsters once stood trial.',
  ],
  // Why It's Cool on the journey's page (JourneyPage.jsx): what you'll
  // discover, why it matters, and what it feels like, a sentence each.
  whyCool: {
    discovery: 'How a river landing called Pig’s Eye became a capital, with a street of mansions on the bluff above.',
    significance: 'A young F. Scott Fitzgerald, the railroad baron James J. Hill, and the little log chapel that gave the city its name.',
    feeling: 'Stately and storied: a long stroll past grand old houses to a cathedral on the hill.',
  },
  route: [grandAvenue, summitAvenue, hillHouse, cathedral, ricePark],
  wrapUp: {
    heading: 'You made it.',
    message: 'That was St. Paul, from the shops on Grand to the dome on the hill. Whatever you took from the day, it’s yours now.',
    summary: 'You started on Grand Avenue, walked past the mansions of Summit Avenue, circled the James J. Hill House, stood under the dome of the Cathedral of Saint Paul, and finished in Rice Park.',
  },
}
