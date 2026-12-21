// A Forest Filled with Light (Chaska, Minnesota): an evening at Northern
// Lights, the Minnesota Landscape Arboretum's winter light show, for a family
// with small children. It's Dad's: brought in on 22 Dec 2026 from his file
// (unfold_a_forest_filled_with_light.json), with its ids, its order, its times
// and most of its words kept.
//
// It's the first journey made around an event (`event`, events.js). Northern
// Lights is on from November 20, 2026 to January 3, 2027, and closed on
// Thanksgiving, Christmas Eve and Christmas Day. From January 4 the journey
// leaves Home, Search and the Atlas by itself. If there's another show next
// winter, it needs checking and new dates first.
//
// It's also the first inside a place with a marked route of its own (`venue`,
// VenueWay.jsx). The route only goes one way, and Google Maps doesn't know it,
// so the stops inside have no spots of their own (Dad left them out on
// purpose) and no directions from us: `followSigns` says which way to go, and
// the Arboretum's own map is linked. For the same reason it isn't `editable`:
// the stops can't go in another order.
//
// The stops are named as they are on the signs and the Arboretum's map, with
// Dad's titles for them ("The dancing trees") heading their stories.
//
// The times are Dad's suggestions: 15, 15, 15, 20 and 35 minutes at the
// stops, and 5 between them. The Arboretum doesn't say how long it takes.
//
// Primary mood: Playful, then Curious. Audience: a family with children from
// about 3. Nobody from Unfold has walked it yet.
//
// Looked up on 22 Dec 2026: the Arboretum's Northern Lights, guide, FAQ, hours
// and Rootstock pages (through a search, as its site turns scripts away), its
// blog of 16 Nov 2026, Family Fun Twin Cities, MIX 108, and Diana Pierce's
// visit in the first week. The visitor lots and the gatehouse are from
// OpenStreetMap.
//
// The photos are stand-ins, and the description says so: there's no photo of
// this year's show with a licence we can use yet.
//
// Each stop's narration stands on its own. What ties it to the others is in
// the Thread, its last section, marked `thread: true` (see storyThread.js).
// The thread is who makes the light show: first the trees, then the
// sculptures, and at the peak, you.

import heroPhoto from '../assets/journey/forest-filled-with-light/hero.jpg'
import snyderPhoto from '../assets/journey/forest-filled-with-light/snyder-building.jpg'
import vibrantVitaePhoto from '../assets/journey/forest-filled-with-light/vibrant-vitae.jpg'
import geometricGardensPhoto from '../assets/journey/forest-filled-with-light/geometric-gardens.jpg'
import shadowPlayPhoto from '../assets/journey/forest-filled-with-light/shadow-play.jpg'
import rootstockPhoto from '../assets/journey/forest-filled-with-light/rootstock.jpg'

import { DEPARTURE, DISCOVERY, BUILD, PEAK, AFTERGLOW, PEAK_CLOSE } from './parts.js'

const snyderBuilding = {
  id: 'departure-snyder',
  name: 'Snyder Building',
  summary: 'Where the path of lights begins, a short walk from the parking lots.',
  photo: snyderPhoto,
  photoAlt: 'Glowing pink, green and blue towers in the snow at the Arboretum, at its 2016 holiday lights',
  memory: 'Choosing a color for the night.',
  mapPlace: 'Minnesota Landscape Arboretum, 3675 Arboretum Drive, Chaska, MN',
  // The visitor lots, past the gatehouse, rather than the building: that's as
  // far as you drive.
  mapPoint: { lat: 44.86289, lng: -93.61542 },
  mapName: 'The Arboretum',
  travelMode: 'driving',
  travelMinutes: 0,
  stayMinutes: [15, 15],
  ...DEPARTURE,
  narration: [
    { kind: 'heading', text: 'Enter the winter garden' },
    { text: 'In summer, people come here for the roses and the lilies. Tonight the flowers are asleep, and it’s the trees’ turn. This is the very first winter of Northern Lights, and all 18 of its installations are new.' },
    { kind: 'heading', text: 'You can’t take a wrong turn' },
    { text: 'The path starts at this building and only goes one way, so all you have to do is follow the signs. We’ll stop at three of the installations. You’ll pass plenty of others, and you can stay at any of them as long as you like.' },
    { kind: 'find', text: 'Count to 20 together in the darkest spot you can find. What can you see now that you couldn’t before?' },
    { kind: 'heading', text: 'The wall that’s waiting', thread: true },
    { text: 'Most of tonight’s lights put on their show whether anybody’s there or not. One of them can’t. It’s a long, bright wall, and it’s waiting for somebody to come and stand in front of it. See if you can guess who.', thread: true },
    { className: 'narrationClose', text: 'Follow the event signs along the path and down the hill. Tap “I’m Here” when you get to the bonfires by the pond.', thread: true },
  ],
}

const vibrantVitae = {
  id: 'discovery-vibrant-vitae',
  name: 'Vibrant Vitae',
  summary: 'Trees that dance across a pond, and bonfires to watch them by.',
  photo: vibrantVitaePhoto,
  photoAlt: 'Bare trees and snow lit purple in the Arboretum’s woods, at its 2016 holiday lights',
  memory: 'Trees dancing across the pond.',
  travelMode: 'walking',
  followSigns: 'Stay on the one-way path from the Snyder Building. You’ll pass other lights first, so stop whenever you like. Vibrant Vitae is down the hill, by a pond, with bonfires.',
  travelMinutes: 5,
  effort: { level: 'easy', note: 'Dark, and downhill to the pond' },
  stayMinutes: [15, 15],
  ...DISCOVERY,
  narration: [
    { kind: 'heading', text: 'The dancing trees' },
    { text: 'Those are arborvitae on the other side of the water. You might have them in your yard, because people plant them as hedges. Tonight, light and sound make them look as if they’re dancing. The name is Latin for “tree of life,” and it’s never suited them better.' },
    { kind: 'heading', text: 'Don’t leave too soon' },
    { text: 'The pictures on the trees go around in a loop. One of them is the northern lights, in green and red, and a few seconds later there are fireworks. In the first week, a visitor who’d seen the real northern lights almost walked off before these ones came on, and was very glad they didn’t.' },
    { kind: 'find', text: 'Warm your hands by a bonfire, and count how many colors go by before they’re toasty.' },
    { kind: 'heading', text: 'First, just watch', thread: true },
    { text: 'Here, the light does the dancing, and all you have to do is stand still. Enjoy it. It’s not going to stay that way.', thread: true },
    { className: 'narrationClose', text: 'Stay on the marked trail toward the Perennial Garden. Tap “I’m Here” when you see big shapes glowing in the dark.', thread: true },
  ],
}

const geometricGardens = {
  id: 'build-geometric-gardens',
  name: 'Geometric Gardens',
  summary: 'Five big glowing shapes that throw their patterns across a garden.',
  photo: geometricGardensPhoto,
  photoAlt: 'Three sculptures by the same artists, HYBYCOZO, lit turquoise, red and green at night in Scottsdale, Arizona',
  memory: 'Five shapes glowing in the garden.',
  travelMode: 'walking',
  followSigns: 'Stay on the marked trail toward the Perennial Garden. You’re looking for five big shapes, glowing in the dark.',
  travelMinutes: 5,
  effort: { level: 'easy', note: 'On the marked trail' },
  stayMinutes: [15, 15],
  ...BUILD,
  narration: [
    { kind: 'heading', text: 'Patterns in the dark' },
    { text: 'There are five of these in the Perennial Garden, and they’re all full of holes. That’s the clever part. Look at the metal first. Then look at the ground and the bushes around it, because the pattern has gotten out and landed on them too.' },
    { kind: 'heading', text: 'Two people and a lot of geometry' },
    { text: 'They were made by HYBYCOZO, which is two artists in Los Angeles, Serge Beaulieu and Yelena Filipchuk. One trained in designing and building things. The other studied the environment and art. Put those together, and you get shapes borrowed from nature, cut into metal, with a light left on.' },
    { kind: 'find', text: 'Find a place on the path where a shadow lands on you. What are you wearing now?' },
    { kind: 'heading', text: 'Somebody else’s shadows', thread: true },
    { text: 'By the pond, it was the light that did the dancing. Here, it’s the shadows that matter, and every one of them belongs to a sculpture. So whose turn is it next?', thread: true },
    { className: 'narrationClose', text: 'Follow the event signs back up the hill. Tap “I’m Here” at the long wall of colored light.', thread: true },
  ],
}

const shadowPlay = {
  id: 'peak-shadow-play',
  name: 'Shadow Play',
  summary: 'An interactive installation where your family becomes part of the artwork.',
  photo: shadowPlayPhoto,
  photoAlt: 'Someone in front of a wall covered in people’s shadows, in pink, green, blue and purple, at another exhibition',
  memory: 'Our shadows, in color.',
  travelMode: 'walking',
  followSigns: 'Keep following the event signs along the one-way route, back up the hill. You’re looking for a long wall of colored light.',
  travelMinutes: 5,
  effort: { level: 'easy', note: 'Back up the hill' },
  stayMinutes: [20, 20],
  ...PEAK,
  narration: [
    { kind: 'heading', text: 'Become part of the light show' },
    { text: 'It’s 60 feet of wall, and you’re supposed to dance in front of it. Jump. Stretch. Wave your arms around. Your shadow does everything you do, only it’s come out in colors.' },
    { kind: 'heading', text: 'Where do the colors come from?' },
    { text: 'A shadow’s usually dark because there’s one light, and you’re in its way. But when there are lights of different colors, you only block one of them at a time. The others still reach the wall, so your shadow turns their color. Step closer, then step back, and watch your shadows slide apart.' },
    { kind: 'find', text: 'Find out who can make the tallest shadow. It isn’t always the tallest person.' },
    { kind: 'heading', text: 'It was you', thread: true },
    { text: 'You made it. This is what the evening was building toward. By the pond, the trees danced. In the garden, the sculptures threw the shadows. And this is the wall that was waiting for somebody to come and stand in front of it.', thread: true },
    PEAK_CLOSE,
  ],
}

const rootstock = {
  id: 'afterglow-rootstock',
  name: 'Rootstock Cafe',
  mapName: 'Rootstock',
  summary: 'Something warm indoors, under lanterns that throw shadows of their own.',
  photo: rootstockPhoto,
  photoAlt: 'A lit Christmas tree inside the Oswald Visitor Center, during the Arboretum’s 2016 holiday lights',
  memory: 'Something warm, under the lanterns.',
  travelMode: 'walking',
  followSigns: 'Keep to the marked route toward the Oswald Visitor Center. The last lights outside are Prince’s Paisley Path, so listen for the music. Rootstock is on the second floor.',
  travelMinutes: 5,
  effort: { level: 'easy', note: 'There are elevators inside' },
  stayMinutes: [35, 35],
  ...AFTERGLOW,
  narration: [
    { kind: 'heading', text: 'Something warm' },
    { text: 'Gloves off. Rootstock is on the second floor of the visitor center, with hot cocoa, soup, and food that children will actually eat. If it’s full, find another warm corner, or call it a night. You don’t have to buy anything to finish.' },
    { kind: 'heading', text: 'Look up' },
    { text: 'The lanterns are by HYBYCOZO, the two artists with five sculptures out in the garden. They do the same thing in here: the light comes out through the holes, and the shadows land all over the room.' },
    { kind: 'find', text: 'Find a shadow on the table or on somebody’s sleeve, and trace it with your finger.' },
    { kind: 'heading', text: 'Three light shows', thread: true },
    { text: 'Tonight you watched the trees dance, walked through the sculptures’ shadows, and then made some of your own. Only one of those needed you there. It’s the one the children will be talking about in the car.', thread: true },
    { className: 'narrationClose', text: 'That’s the evening. Drink up while it’s hot.', thread: true },
  ],
}

export default {
  id: 'us-mn-chaska-northern-lights-2026-family',
  aiMade: true,
  name: 'A Forest Filled with Light',
  location: 'CHASKA · MINNESOTA, USA',
  city: 'Chaska',
  photo: heroPhoto,
  photoAlt: 'Dark pines over a snowy field of small lights at the Arboretum, at its 2016 holiday lights',
  // Lower down, where the lights are.
  photoPosition: 'center 85%',
  blurb: 'An evening of dancing trees, colorful shadows and winter discovery. On until January 3, but not Christmas Eve or Christmas Day.',
  walking: 'Walk',
  stops: '~5 stops',
  difficulty: 'Easy',
  experienceLevel: 'richExperience',
  timeZone: 'America/Chicago',
  event: {
    name: 'Northern Lights',
    ends: '2027-01-03',
    tickets: 'https://arb.umn.edu/northernlights',
    note: 'Everyone needs a ticket for a set time, children too. We can’t see how many are left, so check before you drive.',
  },
  venue: {
    map: 'https://arb.umn.edu/northernlights/guide',
    mapName: 'Arboretum Map',
    // About 0.75 miles, the Arboretum's figure for the whole route.
    walkMeters: 1210,
    way: 'It’s one marked route through the gardens, and it only goes one way. This journey stops at a few of its 18 installations, so you’ll pass others in between. Go by the signs and the Arboretum’s own map: there’s no route of ours inside.',
  },
  openingHours: {
    'Northern Lights': '2026 Nov 20-2027 Jan 03 16:30-21:30; 2026 Nov 26 off; 2026 Dec 24-25 off',
    'Rootstock Cafe': '2026 Nov 20-2027 Jan 03 16:30-20:30; 2026 Nov 26 off; 2026 Dec 24-25 off',
    'Skol Square and the Warming Hut': '2026 Nov 20-2027 Jan 03 16:30-21:00; 2026 Nov 26 off; 2026 Dec 24-25 off',
  },
  // Transportation & parking, short, for Get Ready (GettingThere.jsx says how
  // to write it): 100 words at most. The Details tab keeps the full list.
  transport: {
    ways: ['Car'],
    parking: [
      { name: 'Arboretum visitor lots', detail: 'Past the gatehouse on Arboretum Drive, off Highway 5. Have your ticket barcodes ready, and allow extra time for the roadwork on Highway 5.', price: 'Free' },
    ],
  },
  experiences: ['Interactive', 'Nature', 'Cultural'],
  departure: snyderBuilding,
  discovery: vibrantVitae,
  build: geometricGardens,
  peak: shadowPlay,
  afterglow: rootstock,
  startArea: 'Minnesota Landscape Arboretum, Chaska, Minnesota, USA',
  bestTime: {
    season: 'November 20, 2026 to January 3, 2027',
    seasonNote: 'It’s on every night except Thanksgiving, Christmas Eve and Christmas Day.',
    timeOfDay: 'The 4:30 PM entry, with small children',
    timeNote: 'It’s only just getting dark then, which helps if anybody’s not sure about it. With a ticket for 6:30 PM or earlier, you should get to Rootstock with time to sit down before it closes at 8:30.',
  },
  beforeYouGo: {
    checked: 'December 2026',
    bring: [
      'Warm layers, gloves and hats.',
      'Boots with traction. Some of the path is brick, stone or uneven.',
      'Your ticket barcodes, ready to show at the gatehouse.',
      'A payment card or mobile wallet, if you’d like food or a hot drink.',
      'A stroller, if it’s useful. The route takes them.',
    ],
    costs: [
      { lead: 'Adults', text: '$35 in advance, or $25 for Arboretum members.' },
      { lead: 'Children', text: 'Free through age 15 with a paying adult, but each one still needs a ticket.' },
      { lead: 'At the gate', text: '$10 more for each paid ticket, and only if there’s space.' },
      'Two adults and two children are $70, booked ahead. Parking is free, and food is extra.',
      { lead: 'Booking', text: 'Tickets are for a set time, at arb.umn.edu/northernlights. Book ahead, as we can’t see how many are left.' },
      { lead: 'If plans change', text: 'Tickets aren’t refunded unless the Arboretum closes the show. If there’s space, you can move yours to another night for $10 an order, until 5 PM the day before.' },
    ],
    getting: [
      { lead: 'By car', text: '3675 Arboretum Drive, Chaska, off Highway 5. Show your ticket barcodes at the gatehouse, then park in the main visitor lots. It’s free.' },
      { lead: 'Highway 5', text: 'There’s roadwork, so leave extra time. The Arboretum’s main entrance stays open.' },
      { lead: 'On foot', text: 'Follow the signs from the lots to the Snyder Building. The marked route starts there, goes one way, and is about 0.75 miles.' },
    ],
    access: [
      'The route takes wheelchairs, strollers and walkers. Some of it is brick, stone or uneven, and fresh snow can make it harder.',
      'The first row of the parking lot is for accessible parking. The Snyder Building and the Oswald Visitor Center have elevators and accessible restrooms.',
      { lead: 'Lights & sound', text: 'Some of the lights flash or move. There are no strobes, but there’s a haze effect near the end.' },
      { lead: 'Small children', text: 'It’s best from about age 3. It’s dark, there are hills, and it can get crowded, so take breaks indoors, and keep hold of them near the pond and the fires.' },
    ],
    restrictions: [
      { lead: 'Northern Lights', text: '4:30–9:30 PM, November 20, 2026 to January 3, 2027. Closed November 26, December 24 and December 25.' },
      { lead: 'Last entry', text: 'One local listing has the last tickets at 8 to 8:30 PM. Go by the time on yours.' },
      { lead: 'Rootstock Cafe', text: '4:30–8:30 PM on the same nights.' },
      { lead: 'Skol Square and the Warming Hut', text: '4:30–9 PM on the same nights.' },
      { lead: 'Bad weather', text: 'If the Arboretum cancels a night, it emails everyone with a ticket about a refund or another date. Check its website before you leave.' },
    ],
    rules: [
      'Stay on the marked path, and behind the barriers. The route only goes one way: you can walk past a stop, but there are no shortcuts.',
      'Don’t climb on or touch the artworks, unless a sign says you can.',
      'Only service animals are allowed.',
      'No drones, and no tripods in the gardens or in anybody’s way.',
    ],
    tips: [
      'Skol Square, inside the Snyder Building, has hot drinks and snacks to go. The Warming Hut, about halfway around, has hot cocoa and s’mores.',
      'If somebody’s had enough, it’s fine to stop early. Ask the staff for the way back to the visitor center.',
      'Before you leave, look for the poinsettia tree in the visitor center. It’s all white this year.',
    ],
  },
  match: {
    moods: { Peaceful: 45, Adventurous: 45, Romantic: 60, Curious: 90, Playful: 97, Cultural: 50 },
    with: { Solo: 45, Couple: 70, Family: 98, 'Friends / Group': 70 },
    preferences: {
      'Pet friendly': 0, 'Avoid alcohol': 60, 'More nature': 75, 'Food stops': 60,
      Coastal: 0, 'More urban': 5, 'Hiking involved': 5, 'Budget friendly': 35,
    },
  },
  description: [
    'Explore the Arboretum after dark, following an illuminated garden path past dancing trees and geometric sculptures. Make your own colorful shadows, then finish with something warm indoors.',
    'The winter landscape becomes an interactive outdoor art experience, with 18 new installations for the 2026 season. Children can participate instead of simply watching.',
    'The photos here are stand-ins. The ones of the Arboretum are from its holiday lights in 2016, and the sculptures and the colored shadows were photographed somewhere else. This year’s show is new, so it will look different.',
  ],
  whyCool: {
    discovery: 'One of the light shows doesn’t work without you: a 60-foot wall that turns your shadow into colors.',
    significance: 'It’s the first winter of Northern Lights. Most of its equipment never touches a tree, and its lights are chosen to be easier on wildlife.',
    feeling: 'Cold noses, warm bonfires, and the children running the show.',
  },
  route: [snyderBuilding, vibrantVitae, geometricGardens, shadowPlay, rootstock],
  // From Dad's memory token: its title, and its question.
  wrapUp: {
    heading: 'Our Colorful Shadows',
    message: 'What was your favorite color or shape tonight? Ask everybody, before somebody falls asleep in the car.',
    summary: 'You set out into the dark from the Snyder Building, watched trees dance across a pond, found the shapes hiding in five glowing sculptures, turned your own shadows into colors, and warmed up under the lanterns.',
  },
}
