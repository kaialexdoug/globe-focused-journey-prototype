// Big Trains, Little Trains (St. Paul): a winter Saturday for a family with
// children who like trains. One of the three winter family journeys made on 20
// and 21 Dec 2026 to Dad's Journey Generator handoff (v1.0, kept in
// JOURNEY_GENERATOR.md), for Dad to try out.
//
// Its peak, chosen first: Night Trains at the Twin City Model Railroad Museum,
// when the lights go down and the little snowy towns light up. The club that
// built them once had a room inside Union Depot, running models of the real
// trains on the tracks outside. That's the thread, so the day goes from the
// big trains to the little ones: the depot, then a working roundhouse with a
// caboose to ride in, then the models. It ends in a diner made to look like a
// dining car, which came to town by train.
//
// It only works on Saturdays, from November to the end of February: that's
// when the roundhouse has its caboose rides and the models have their Night
// Trains. So it isn't offered as anything else.
//
// Primary mood: Playful, then Curious. Audience: a family with children, from
// toddlers up. By car between the stops, and nearly all of it indoors.
//
// Looked up on 20 Dec 2026: the Twin City Model Railroad Museum, Union Depot
// (its history, public art, audio tour and parking pages), the Minnesota
// Transportation Museum (trainride.org), MNopedia and Wikipedia. Spots from
// OpenStreetMap, and the drives from its free routing.
//
// The model railroad museum's photo is of its front door: no photo of the
// layouts with a licence we can use has turned up yet.
//
// Each stop's narration stands on its own. What ties it to the others is in
// the Thread, its last section, marked `thread: true` (see storyThread.js).

import heroPhoto from '../assets/journey/big-little-trains/hero.jpg'
import depotPhoto from '../assets/journey/big-little-trains/union-depot.jpg'
import waitingRoomPhoto from '../assets/journey/big-little-trains/waiting-room.jpg'
import roundhousePhoto from '../assets/journey/big-little-trains/roundhouse.jpg'
import modelMuseumPhoto from '../assets/journey/big-little-trains/model-museum.jpg'
import dinerPhoto from '../assets/journey/big-little-trains/mickeys.jpg'

import { DEPARTURE, DISCOVERY, BUILD, PEAK, AFTERGLOW, PEAK_CLOSE } from './parts.js'

const unionDepot = {
  id: 'unionDepot',
  name: 'Union Depot',
  summary: 'St. Paul’s big old station, 100 years old and working again.',
  photo: depotPhoto,
  photoAlt: 'The columns of Union Depot at dusk, with a tall lit Christmas tree on the lawn in front',
  memory: 'Where the day left the station.',
  mapPlace: 'Union Depot, 214 4th Street East, St. Paul, MN',
  mapPoint: { lat: 44.94821, lng: -93.08674 },
  travelMode: 'driving',
  travelMinutes: 0,
  stayMinutes: [10, 15],
  ...DEPARTURE,
  narration: [
    { kind: 'heading', text: 'Nine railroads, one front door' },
    { text: 'Union means shared. Nine different railroads built this station together, and it opened in 1926. Before long, more than 250 trains were going through it every day.' },
    { kind: 'heading', text: 'The quiet years' },
    { text: 'Then people started to drive and fly instead. The last passenger train left in 1971, and the post office moved in. It took until 2012 to open the doors to everyone again, and the trains came back in 2014.' },
    { kind: 'find', text: 'Find the big clock inside, and work out how long it is until noon.' },
    { kind: 'heading', text: 'A secret about this station', thread: true },
    { text: 'Today starts with the biggest trains and ends up with the smallest. There’s a secret that joins them together, and it happened in this building. You’ll get it at the fourth stop.', thread: true },
    { className: 'narrationClose', text: 'Go in through the front doors and keep walking, along the concourse, until the ceiling gets very high. Tap “I’m Here” in the Waiting Room.', thread: true },
  ],
}

const waitingRoom = {
  id: 'waitingRoom',
  name: 'The Waiting Room',
  summary: 'A hall as long as a football field, with a story around the top of its walls.',
  photo: waitingRoomPhoto,
  photoAlt: 'The Waiting Room at Union Depot, with people under its long, curved yellow ceiling and skylights',
  memory: 'Looking for the butterfly on the ceiling.',
  mapPlace: 'Union Depot Waiting Room, 240 Kellogg Boulevard East, St. Paul, MN',
  mapPoint: { lat: 44.9473, lng: -93.08575 },
  travelMode: 'walking',
  distanceMeters: 206,
  travelMinutes: 3,
  effort: { level: 'easy', note: 'Indoors, through the concourse' },
  stayMinutes: [25, 40],
  ...DISCOVERY,
  narration: [
    { kind: 'heading', text: 'Three hundred feet of waiting' },
    { text: 'That’s the length of a football field. There were 21 tracks outside, and everybody waited up here until it was time to go down to theirs. For years they had company: the William Crooks, the first locomotive ever to run in Minnesota, stood on show in here.' },
    { kind: 'heading', text: 'Read the walls' },
    { text: 'There’s a band of pictures running along the top of the walls. It tells the story of getting around, starting with an ox cart. Follow it, and the cart turns into a steam train. Keep going toward the river, and the train turns electric.' },
    { kind: 'find', text: 'There are nearly 800 rosettes on the ceilings in this station, and one of them is said to have a butterfly on it. Good luck.' },
    { kind: 'heading', text: 'The noon train', thread: true },
    { text: 'The Borealis usually leaves for Chicago a little before noon. If it’s here, its passengers will be lining up at Gate C, at the river end. The next stop is where engines went when they needed looking after.', thread: true },
    { className: 'narrationClose', text: 'It’s about 6 minutes’ drive north, to a building made for locomotives. Tap “I’m Here” at the door of the Jackson Street Roundhouse.', thread: true },
  ],
}

const roundhouse = {
  id: 'roundhouse',
  name: 'Jackson Street Roundhouse',
  summary: 'A 1907 engine house, with real locomotives and a caboose to ride in.',
  mapName: 'Roundhouse',
  photo: roundhousePhoto,
  photoAlt: 'A black steam locomotive, No. 328, on the floor of the Minnesota Transportation Museum',
  memory: 'Riding in the caboose.',
  mapPlace: 'Minnesota Transportation Museum, 193 Pennsylvania Avenue East, St. Paul, MN',
  mapPoint: { lat: 44.96255, lng: -93.09591 },
  travelMode: 'driving',
  distanceMeters: 2358,
  travelMinutes: 6,
  effort: { level: 'easy', note: 'A short drive north of downtown' },
  stayMinutes: [90, 120],
  ...BUILD,
  narration: [
    { kind: 'heading', text: 'How do you turn a train around?' },
    { text: 'You drive it onto a piece of track that spins. The turntable here is 115 feet long, and it still works. James J. Hill’s Great Northern Railway put up this building in 1907, so its engines had somewhere to be fixed.' },
    { kind: 'heading', text: 'The car at the end' },
    { text: 'A caboose was the crew’s car, hooked onto the back of a freight train, so they could keep an eye on everything in front. On Saturdays one goes out about every half hour. The ride lasts 15 minutes, it’s part of your ticket, and in winter it’s heated.' },
    { kind: 'find', text: 'Find the steam engine No. 328, from 1905, and stand next to one of its big wheels. Who’s taller?' },
    { kind: 'heading', text: 'As big as they get', thread: true },
    { text: 'You’ve seen where the trains came in, and where they were looked after. That’s the last of the big ones. From here on, you’re the giant.', thread: true },
    { className: 'narrationClose', text: 'Night Trains starts at 3 PM, about 13 minutes’ drive west, on Transfer Road. Tap “I’m Here” at the museum’s door.', thread: true },
  ],
}

const nightTrains = {
  id: 'nightTrains',
  name: 'Night Trains',
  summary: 'The lights go down, and a whole tiny city lights up.',
  photo: modelMuseumPhoto,
  photoAlt: 'The front of the Twin City Model Railroad Museum on Transfer Road, under its sign',
  memory: 'A tiny city, all lit up.',
  mapPlace: 'Twin City Model Railroad Museum, 668 Transfer Road, Suite 8, St. Paul, MN',
  mapPoint: { lat: 44.96083, lng: -93.18556 },
  travelMode: 'driving',
  distanceMeters: 9933,
  travelMinutes: 13,
  effort: { level: 'easy', note: 'West across the city, with free parking' },
  stayMinutes: [75, 120],
  ...PEAK,
  narration: [
    { kind: 'heading', text: 'Somebody turned out the lights' },
    { text: 'On winter Saturdays, the museum turns its own lights down, and lets the trains do the work. The streetlamps are on, the windows glow, and there’s snow on the little towns.' },
    { kind: 'heading', text: 'You’re 48 times too big' },
    { text: 'The large layout is the Twin Cities in the 1930s, 40s and 50s. A quarter of an inch here is a foot in real life, so a grown-up would be about an inch and a half tall. Look for the Empire Builder, the train that came through here on its way to Seattle.' },
    { kind: 'find', text: 'Find the Stone Arch Bridge, and wait there until a train goes over it.' },
    { kind: 'heading', text: 'The secret', thread: true },
    { text: 'You made it. This is what the day was building toward, so here’s the secret. The club that made these trains once had a room inside Union Depot, where it ran models of the real trains on the tracks right outside. When the last big passenger train left in 1971, the little ones stayed, until the station shut its doors in 1978.', thread: true },
    PEAK_CLOSE,
  ],
}

const mickeysDiner = {
  id: 'mickeysDiner',
  name: 'Mickey’s Diner',
  summary: 'Dinner in a diner that looks like a dining car.',
  photo: dinerPhoto,
  photoAlt: 'Mickey’s Dining Car, red and yellow, on a corner in downtown St. Paul in a blizzard',
  memory: 'Dinner at Mickey’s.',
  mapPlace: 'Mickey’s Diner, 36 7th Street West, St. Paul, MN',
  mapPoint: { lat: 44.94743, lng: -93.09813 },
  travelMode: 'driving',
  distanceMeters: 8883,
  travelMinutes: 11,
  effort: { level: 'easy', note: 'Back downtown' },
  stayMinutes: [45, 60],
  ...AFTERGLOW,
  narration: [
    { kind: 'heading', text: 'It came by train' },
    { text: 'This diner was built in New Jersey in 1937, in the shape of a railroad dining car, and then sent to St. Paul by rail. It opened in 1939, and it’s been a family business ever since.' },
    { kind: 'heading', text: 'A landmark with pancakes' },
    { text: 'It’s 50 feet long and 10 feet wide, with round stools along the counter and ten train-style windows. In 1983 it was put on the National Register of Historic Places, along with the mansions and the courthouses.' },
    { kind: 'find', text: 'Find three things in here that you’d also find on a train.' },
    { kind: 'heading', text: 'End of the line', thread: true },
    { text: 'Today you waited where 250 trains a day came through, rode at the back of one, and then stood over a city small enough to fit in a room. Now you’re having dinner in something that got here by train. Which one would you take home?', thread: true },
    { className: 'narrationClose', text: 'That’s the day. Somebody should order the pancakes.', thread: true },
  ],
}

export default {
  id: 'bigLittleTrains',
  aiMade: true,
  name: 'Big Trains, Little Trains',
  location: 'ST. PAUL · MINNESOTA, USA',
  city: 'St. Paul',
  photo: heroPhoto,
  photoAlt: 'A green Burlington Northern locomotive at the Jackson Street Roundhouse, with snow along the rails',
  blurb: 'A grand old station, a ride in a caboose, and a tiny city of trains lit up in the dark. Saturdays only.',
  walking: 'Walk + drive',
  stops: '~5 stops',
  difficulty: 'Easy',
  experienceLevel: 'richExperience',
  // Split for the Thread (see storyThread.js).
  editable: true,
  timeZone: 'America/Chicago',
  openingHours: {
    // The building's hours aren't posted, only Amtrak's ticket office (6:45 AM to 10:30 PM).
    'Union Depot': 'unknown',
    // Wednesdays have no caboose rides. Santa's Train Shop has the December
    // Saturdays, and the next ordinary one listed is January 2, 2027.
    'Jackson Street Roundhouse': 'We,Sa 10:00-16:00; 2026 Dec 26 unknown',
    // Extra nights: December 11, 18, 21 and 28, and January 1. Their times
    // weren't on the page we could read, so they're left to check.
    'Night Trains':
      '2026 Nov 07-2027 Feb 27 Sa 15:00-19:00; 2026 Dec 21 unknown; 2026 Dec 28 unknown; 2027 Jan 01 unknown',
    // Listings disagree: 9 PM, 11 PM and 1 AM on a Saturday.
    'Mickey’s Diner': 'unknown',
  },
  // Transportation & parking, short, for Get Ready (GettingThere.jsx says how
  // to write it): 100 words at most. The Details tab keeps the full list.
  transport: {
    ways: ['Car', 'Light rail to the start'],
    parking: [
      { name: 'Union Depot, Lot B', detail: 'Off Kellogg Boulevard. Card or phone only, no cash.', price: '$4 at weekends' },
      { name: 'Night Trains', detail: 'Outside the model railroad museum, at 668 Transfer Road.', price: 'Free' },
    ],
    transit: [
      { name: 'Light rail', detail: 'The Green Line stops in front of Union Depot. You’ll want a car after that.', price: '$2 a ride' },
    ],
  },
  experiences: ['Interactive', 'Historical', 'Hidden Gems', 'Culinary'],
  departure: unionDepot,
  discovery: waitingRoom,
  build: roundhouse,
  peak: nightTrains,
  afterglow: mickeysDiner,
  startArea: 'Downtown St. Paul, Minnesota, USA',
  bestTime: {
    season: 'Saturdays from November to the end of February',
    seasonNote: 'Night Trains runs from November 7, 2026 to February 27, 2027. In December the roundhouse’s Saturdays go to a ticketed Santa event, so January and February are the simplest.',
    timeOfDay: 'From about 11 in the morning',
    timeNote: 'That gives you the depot before the noon train, the roundhouse by 12:30, and Night Trains soon after it opens at 3 PM.',
  },
  beforeYouGo: {
    checked: 'December 2026',
    bring: [
      'Sandwiches: you can bring your own food into the roundhouse, and there are tables.',
      'A card. Union Depot’s parking doesn’t take cash.',
      'Ear protection for anyone who doesn’t like loud engines.',
    ],
    costs: [
      { lead: 'The roundhouse, on a Saturday', text: '$16.05 for adults, $10.70 for ages 6–15 and $5.35 for ages 3–5, with tax and the caboose ride included. A family of four is $42.80.' },
      { lead: 'Night Trains', text: '$15 each, and free for ages 4 and under.' },
      'Union Depot is free to walk around.',
    ],
    getting: [
      { lead: 'Parking at Union Depot', text: 'Lots A and B are $4 at weekends, and more during big events. Card or phone only.' },
      { lead: 'The roundhouse', text: '193 Pennsylvania Avenue East. You’ll see old rail cars by the parking lot.' },
      { lead: 'Night Trains', text: '668 Transfer Road, Suite 8, just north of University Avenue. The entrance is on the right after the railroad tracks, and parking’s free.' },
      { lead: 'The drives', text: '6 minutes, then 13, then 11, without snow or traffic.' },
    ],
    access: [
      'The model railroad museum is accessible, with restrooms. For the easiest way into Union Depot, call 651-202-2700.',
      'At the roundhouse, the exhibits and restrooms are wheelchair accessible, and there’s a free wheelchair to borrow. The caboose ride and most of the old cars aren’t accessible.',
      'On the first Saturday of the month, the roundhouse turns down its lights and sounds from 1 to 4 PM, and the caboose runs on a set schedule.',
    ],
    restrictions: [
      { lead: 'The roundhouse', text: 'Open Wednesdays and Saturdays, 10 AM–4 PM, with caboose rides on Saturdays only. The next ordinary Saturday listed after Santa’s Train Shop is January 2, 2027.' },
      { lead: 'Night Trains', text: 'Saturdays, 3–7 PM, to February 27, 2027, in two-hour blocks. There are a few extra nights over the holidays: check tcmrm.org for those. The museum closes on Christmas Eve and Christmas Day.' },
      { lead: 'The Borealis', text: 'Leaves for Chicago at about 11:50 AM. Trains run late, especially in winter, so check Amtrak if you’re coming to see it.' },
      { lead: 'Mickey’s Diner', text: 'Listings disagree on how late it’s open on a Saturday. Call 651-222-5633 before you promise pancakes.' },
    ],
    rules: [
      { lead: 'In the caboose', text: 'Small children need a grown-up with them, especially on the high seats.' },
    ],
    tips: [
      'Night Trains tickets are for a two-hour block, online or at the door. On a busy weekend, book the 3 PM one.',
      'Choo Choo Bob’s, the train shop inside Union Depot, has train tables to play at, for about $10 a child. It’s open on Saturdays.',
      'January and February’s Night Trains have live music by Bill Cagley.',
    ],
  },
  match: {
    moods: { Peaceful: 25, Adventurous: 45, Romantic: 25, Curious: 88, Playful: 95, Cultural: 50 },
    with: { Solo: 45, Couple: 45, Family: 98, 'Friends / Group': 60 },
    preferences: {
      'Pet friendly': 0, 'Avoid alcohol': 95, 'More nature': 5, 'Food stops': 70,
      Coastal: 0, 'More urban': 90, 'Hiking involved': 0, 'Budget friendly': 50,
    },
  },
  description: [
    'More than 250 trains a day used to go through St. Paul’s Union Depot. In a room inside it, a club of model makers built small versions of the ones on the tracks outside. The station went quiet for 41 years, and the models moved out, but both are running again.',
    'This winter Saturday follows them from big to little: the grand old Waiting Room, a ride in a heated caboose at a 1907 roundhouse, and then Night Trains, when the museum’s lights go down and the tiny towns light up. Dinner is in a diner that came to St. Paul by train.',
  ],
  whyCool: {
    discovery: 'The model trains you see at the end once ran inside the station where you started.',
    significance: 'Union Depot turned 100 in 2026, and the roundhouse still turns locomotives on its turntable.',
    feeling: 'Huge, then tiny. It’s indoors nearly all day, with something to ride and something to spot.',
  },
  route: [unionDepot, waitingRoom, roundhouse, nightTrains, mickeysDiner],
  wrapUp: {
    heading: 'You made it.',
    message: 'That was St. Paul’s trains, from the biggest to the smallest.',
    summary: 'You found the clock at Union Depot, read the walls of the Waiting Room, rode a caboose at the roundhouse, stood over a tiny city lit up in the dark, and had dinner in a diner that came by rail.',
  },
}
