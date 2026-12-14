// The Blue Town at Dusk (Chefchaouen, Morocco): a peaceful afternoon into
// evening for a couple, made to the Journey Engine V2 handoff (flagship
// destinations: anywhere in Morocco).
//
// Why Chefchaouen, not Marrakech or the capital: the handoff asks for the
// strongest experience, and for a peaceful one there's nowhere like this
// small mountain town, its lanes washed in every shade of blue. Its peak,
// chosen first: sunset from the hill of the Spanish Mosque, with the whole
// blue town below. The thread is water and blue: the spring the town was
// built by, and the colour no one can quite explain.
//
// Primary mood: Peaceful. Audience: a couple. On foot, about 2.9 km, with a
// steady climb to the mosque.
//
// Exact spots from OpenStreetMap; walks from Google's Routes API (November
// 2026). Checked in November 2026 against published histories of the town
// (its founding in 1471, the kasbah, the theories about the blue) and guides
// to the walk to the Spanish Mosque. See JOURNEY_ENGINE_LOG.md.
//
// Each stop's narration stands on its own, so it still reads right if the
// stops are walked in another order. What ties a stop to the ones around it
// (looking back, looking ahead, the way on and the ending) is in the Thread,
// the last section of its narration, marked `thread: true`: it's only
// shown when the journey is walked in its standard order (see
// storyThread.js). Split this way on 11 Dec 2026.

import heroPhoto from '../assets/journey/chefchaouen/hero.jpg'
import kasbahPhoto from '../assets/journey/chefchaouen/kasbah.jpg'
import lanesPhoto from '../assets/journey/chefchaouen/lanes.jpg'
import rasElMaaPhoto from '../assets/journey/chefchaouen/ras-el-maa.jpg'
import mosquePhoto from '../assets/journey/chefchaouen/mosque.jpg'
import plazaPhoto from '../assets/journey/chefchaouen/plaza.jpg'

import { DEPARTURE, DISCOVERY, BUILD, PEAK, AFTERGLOW, PEAK_CLOSE, DINNER } from './parts.js'

const kasbah = {
  id: 'kasbah',
  name: 'The Kasbah',
  summary: 'The red-walled fortress the blue town grew up around.',
  photo: kasbahPhoto,
  photoAlt: 'The red-walled kasbah of Chefchaouen with the Rif mountains behind',
  memory: 'A fortress in the mountains.',
  mapPlace: 'Kasbah, Place Outa el-Hammam, Chefchaouen',
  mapPoint: { lat: 35.16862, lng: -5.2618 },
  travelMode: 'walking',
  travelMinutes: 0,
  stayMinutes: [20, 30],
  whileHere: {
    do: 'Go inside the walls to the kasbah’s garden and little museum, and climb the tower for the view.',
  },
  ...DEPARTURE,
  narration: [
    { className: 'narrationLead', text: 'Slow down. In Chefchaouen there’s nothing to rush for.' },
    { kind: 'heading', text: 'A fortress first' },
    { text: 'Chefchaouen was founded in 1471 by Moulay Ali ben Rachid, and it began as just this: a small fortress, the kasbah, built to defend against Portuguese and Spanish attacks. The town grew up around it, in the folds of the Rif mountains.' },
    { kind: 'find', text: 'From the square, find the two peaks behind the town. Its name is often said to come from them: “look at the horns”.' },
    { kind: 'heading', text: 'Up into the blue', thread: true },
    { text: 'From the fortress the town began with, today climbs up through its blue lanes to the hill above, for sunset.', thread: true },
    { className: 'narrationClose', thread: true, text: 'Now wander up into the blue lanes of the medina, about 5 minutes. Tap “I’m Here” when everything around you is blue.' },
  ],
}

const blueLanes = {
  id: 'blueLanes',
  name: 'The Blue Lanes',
  summary: 'Narrow lanes of walls washed in every shade of blue.',
  photo: lanesPhoto,
  photoAlt: 'A narrow lane of blue-washed walls and steps in Chefchaouen’s medina',
  memory: 'Every shade of blue.',
  mapPlace: 'Medina, Chefchaouen',
  mapPoint: { lat: 35.17, lng: -5.26 },
  travelMode: 'walking',
  distanceMeters: 350,
  travelMinutes: 6,
  effort: { level: 'easy', note: 'Uphill through narrow lanes and steps' },
  stayMinutes: [30, 45],
  whileHere: {
    do: 'Ask before you photograph people or their doorways. Some ask for a small tip, and some would rather you didn’t.',
    memory: 'Buy a little bag of the blue pigment the walls are painted with, from a shop in the medina.',
  },
  ...DISCOVERY,
  narration: [
    { kind: 'heading', text: 'Why blue?' },
    { text: 'Nobody can say for sure. Some say Jewish families who settled here, particularly in the 1930s, brought the custom of painting walls blue; others say the blue is much older, or that it stands for the sky or the sea. What everyone agrees on is that people repaint it, again and again, and every wall is a slightly different shade.' },
    { kind: 'find', text: 'Find the bluest doorway you can, and the palest one. Then decide together which you like better.' },
    { kind: 'heading', text: 'To the top of the town', thread: true },
    { text: 'The lanes climb to where the water comes down from the mountain.', thread: true },
    { className: 'narrationClose', thread: true, text: 'Follow the lanes up to the spring at the top of the town, a few minutes more. Tap “I’m Here” by the water.' },
  ],
}

const rasElMaa = {
  id: 'rasElMaa',
  name: 'Ras el-Maa',
  summary: 'The mountain spring tumbling out at the top of the town.',
  photo: rasElMaaPhoto,
  photoAlt: 'Water spilling over rocks at Ras el-Maa, the spring at the top of Chefchaouen',
  memory: 'The spring the town was built by.',
  mapPlace: 'Ras el-Maa spring, Chefchaouen',
  mapPoint: { lat: 35.17149, lng: -5.25609 },
  travelMode: 'walking',
  distanceMeters: 355,
  travelMinutes: 6,
  effort: { level: 'easy', note: 'Up through the lanes to the edge of town' },
  stayMinutes: [15, 25],
  whileHere: {
    do: 'Watch the women washing clothes in the stone basins, the old way. Ask before taking photos.',
  },
  ...BUILD,
  narration: [
    { kind: 'heading', text: 'Head of the water' },
    { text: 'Ras el-Maa means “head of the water”: the spring where the stream comes tumbling out of the mountain at the top of the town. People still come here to wash, to cool their feet and to sit and listen to it.' },
    { kind: 'find', text: 'Dip your fingers in. It comes straight from the mountain, and it’s cold.' },
    { kind: 'heading', text: 'Up the hill', thread: true },
    { text: 'Across the stream, the path climbs to the best view of the town, just in time for sunset.', thread: true },
    { className: 'narrationClose', thread: true, text: 'Now cross the stream and take the path up the hill opposite to the Spanish Mosque, about 15 minutes of steady climbing. Tap “I’m Here” at the mosque.' },
  ],
}

const mosque = {
  id: 'spanishMosque',
  name: 'The Spanish Mosque',
  summary: 'A white hilltop mosque, with the whole town below.',
  photo: mosquePhoto,
  photoAlt: 'The white Spanish Mosque on its hill above Chefchaouen',
  memory: 'Sunset over the blue town.',
  mapPlace: 'Spanish Mosque (Jemaa Bouzafar), Chefchaouen',
  mapPoint: { lat: 35.16553, lng: -5.25563 },
  travelMode: 'walking',
  distanceMeters: 812,
  travelMinutes: 15,
  effort: { level: 'moderate', note: 'A steady climb on a dirt path' },
  stayMinutes: [45, 60],
  whileHere: {
    memory: 'Stay for sunset, as the town turns from blue to gold below you.',
  },
  ...PEAK,
  narration: [
    { kind: 'heading', text: 'A mosque without worshippers' },
    { text: 'The Spanish built this white mosque on the hill in the 1920s, during their rule over the region. It never drew the town’s people to pray, and it was left empty. Now it’s where everyone comes for the view.' },
    { kind: 'heading', text: 'Blue at dusk' },
    { text: 'From here the whole of Chefchaouen spreads below you, blue and white against the mountains. As the sun goes down, the walls deepen, and the call to prayer rises from the town.' },
    { kind: 'find', text: 'Find the kasbah and the square beside it, down in the blue.' },
    { kind: 'heading', text: 'Looking down on it all', thread: true },
    { text: 'You made it. This is what the day was building toward: the whole blue town below you, from the kasbah where you started to the spring at the top. One stop is left, back down in the square.', thread: true },
    PEAK_CLOSE,
  ],
}

const plazaEvening = {
  id: 'plazaEvening',
  name: 'Outa el-Hammam at Night',
  summary: 'The square by the kasbah, for mint tea under the lamps.',
  photo: plazaPhoto,
  photoAlt: 'The square of Outa el-Hammam and the kasbah in Chefchaouen',
  memory: 'Mint tea in the square.',
  mapPlace: 'Place Outa el-Hammam, Chefchaouen',
  mapPoint: { lat: 35.1688, lng: -5.2625 },
  travelMode: 'walking',
  distanceMeters: 1348,
  travelMinutes: 20,
  effort: { level: 'easy', note: 'Back down the hill and through the medina' },
  stayMinutes: [60, 90],
  whileHere: {
    food: 'Try bissara, a warm fava-bean soup that’s a northern Moroccan favourite.',
  },
  ...AFTERGLOW,
  narration: [
    { kind: 'heading', text: 'Back to the square' },
    { text: 'Down in the square by the kasbah, the cafés fill up in the evening. Order a glass of sweet mint tea and watch the town go by under the lamps.' },
    { kind: 'find', text: 'Find a table looking up at the kasbah’s tower.' },
    { kind: 'heading', text: 'Where you began', thread: true },
    { text: 'That’s the kasbah you started from, more than five centuries old, with the whole blue town grown up around it.', thread: true },
    { ...DINNER, thread: true },
  ],
}

export default {
  id: 'chefchaouen',
  aiMade: true,
  name: 'The Blue Town at Dusk',
  location: 'CHEFCHAOUEN · TANGER-TÉTOUAN-AL HOCEÏMA, MOROCCO',
  city: 'Chefchaouen',
  photo: heroPhoto,
  photoAlt: 'Blue-washed walls and steps in a lane of Chefchaouen',
  blurb: 'A mountain fortress, lanes washed in blue, a cold spring, and sunset from the hill of the Spanish Mosque.',
  walking: 'Some climbing',
  stops: '~5 stops',
  difficulty: 'Moderate',
  experienceLevel: 'standoutJourney',
  // Split for the Thread (see storyThread.js), so its stops can be walked in
  // another order: CHOOSE NEXT STOP on each arrived screen, and EDIT JOURNEY
  // on Get Ready, which for now says it's coming soon.
  editable: true,
  // When its places are open, for today's hours on Get Ready (openingHours.js
  // says how to write them), in the journey's own time zone.
  timeZone: 'Africa/Casablanca',
  openingHours: {
    // A museum, with a small cash fee: we couldn't confirm its hours.
    'The Kasbah': 'unknown',
    'Ras el-Maa': '24/7',
    'The Spanish Mosque': '24/7',
  },
  // Transportation & parking, short, for Get Ready (GettingThere.jsx says how
  // to write it): 100 words at most. The Details tab keeps the full list.
  transport: {
    ways: ['Bus', 'Walk'],
    transit: [
      { name: 'CTM bus from Tangier', detail: 'About 2.5–3 hours, a few times a day. Timetables and tickets on CTM’s site.', price: 'About 45–80 MAD' },
    ],
  },
  experiences: ['Scenic', 'Cultural', 'Historical', 'Hidden Gems'],
  departure: kasbah,
  discovery: blueLanes,
  build: rasElMaa,
  peak: mosque,
  afterglow: plazaEvening,
  startArea: 'Chefchaouen, Morocco',
  bestTime: {
    season: 'March to June, and September to November',
    seasonNote: 'Mild in the mountains. Summer is hot; winter can be cold and wet.',
    timeOfDay: 'From mid-afternoon until after sunset',
    timeNote: 'So you’re on the hill at the Spanish Mosque as the sun goes down.',
  },
  // Hours and fares checked again in December 2026 (travel guides and bus listings only).
  beforeYouGo: {
    checked: 'December 2026',
    bring: [
      'Shoes with grip for the steps and the dirt path up the hill.',
      'A torch or phone light for the walk back down after sunset.',
      'Modest clothing: shoulders and knees covered.',
    ],
    costs: [
      'The walk is free. The kasbah charges a small admission to go inside.',
    ],
    getting: [
      'Start at the square of Outa el-Hammam, in the heart of the medina, by the kasbah.',
      'Chefchaouen is a few hours by road from Tangier, and closer to Tétouan.',
    ],
    access: [
      'Steep lanes with many steps; the path to the mosque is a dirt track. Not suitable for wheelchairs or strollers.',
    ],
    restrictions: [
      { lead: 'The medina, the spring and the Spanish Mosque', text: 'Open any time.' },
      { lead: 'The kasbah', text: 'A museum, with a small fee (about 60 MAD for visitors, cash at the gate): we couldn’t confirm its hours.' },
    ],
    rules: [
      { lead: 'In the medina', text: 'People live behind these blue doors: ask before photographing anyone, and keep your voice low in the lanes.' },
      'The Spanish Mosque is no longer used for prayer: it’s a viewpoint.',
    ],
    tips: [
      'Walk up with plenty of time: guides give 30 to 45 minutes from the medina to the mosque.',
    ],
  },
  match: {
    moods: { Peaceful: 96, Adventurous: 40, Romantic: 85, Curious: 60, Playful: 25, Cultural: 75 },
    with: { Solo: 80, Couple: 95, Family: 45, 'Friends / Group': 60 },
    preferences: {
      'Pet friendly': 20, 'Avoid alcohol': 98, 'More nature': 60, 'Food stops': 40,
      Coastal: 0, 'More urban': 40, 'Hiking involved': 40, 'Budget friendly': 95,
    },
  },
  description: [
    'High in Morocco’s Rif mountains, Chefchaouen began as a fortress in 1471 and grew into a town of narrow lanes washed in every shade of blue, for reasons nobody can quite agree on.',
    'This slow afternoon for two wanders from the kasbah into the blue lanes, up to the cold spring of Ras el-Maa, and across to the hill of the Spanish Mosque for sunset over the whole town, then back for mint tea in the square.',
  ],
  whyCool: {
    discovery: 'A whole town of blue walls, and no one quite knows why.',
    significance: 'A mountain stronghold founded in 1471, and the spring it grew up beside.',
    feeling: 'Slow and calm: soft blue lanes, running water, and a sunset over it all.',
  },
  route: [kasbah, blueLanes, rasElMaa, mosque, plazaEvening],
  wrapUp: {
    heading: 'You made it.',
    message: 'That was Chefchaouen, blue from the kasbah to the hilltop.',
    summary: 'You started at the kasbah, wandered the blue lanes, sat by the spring of Ras el-Maa, watched the sun set from the Spanish Mosque, and ended with mint tea in the square.',
  },
}
