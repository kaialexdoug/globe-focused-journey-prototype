// Up the Hill to Vespers (Florence, Italy): a cultural late afternoon for a
// couple, made to the Journey Engine V2 handoff (flagship destinations:
// anywhere in Italy).
//
// Why Florence: of all Italy's cities, it's the one where a single walk can
// take you from the Renaissance's greatest dome, across its oldest bridge,
// up through a rose garden to a thousand-year-old church where monks still
// sing at dusk. Its peak, chosen first: Gregorian chant at vespers in San
// Miniato al Monte, above the city. The thread is the city seen from ever
// higher, and the oldest things in it still being used.
//
// Primary mood: Cultural. Audience: a couple. On foot, about 3.4 km, the
// last part uphill.
//
// Exact spots from OpenStreetMap; walks from Google's Routes API (November
// 2026). Checked in November 2026 against visitor guides to San Miniato al
// Monte (free entry, the monks, the chant's varying times) and well-
// documented history of the cathedral, the Ponte Vecchio and the Piazzale.
// See JOURNEY_ENGINE_LOG.md.
//
// Each stop's narration stands on its own, so it still reads right if the
// stops are walked in another order. What ties a stop to the ones around it
// (looking back, looking ahead, the way on and the ending) is in the Thread,
// the last section of its narration, marked `thread: true`: it's only
// shown when the journey is walked in its standard order (see
// storyThread.js). Split this way on 11 Dec 2026.

import heroPhoto from '../assets/journey/florence/hero.jpg'
import duomoPhoto from '../assets/journey/florence/duomo.jpg'
import pontePhoto from '../assets/journey/florence/ponte-vecchio.jpg'
import rosesPhoto from '../assets/journey/florence/roses.jpg'
import sanMiniatoPhoto from '../assets/journey/florence/san-miniato.jpg'
import piazzalePhoto from '../assets/journey/florence/piazzale.jpg'

import { DEPARTURE, DISCOVERY, BUILD, PEAK, AFTERGLOW, PEAK_CLOSE, DINNER } from './parts.js'

const duomo = {
  id: 'duomo',
  name: 'The Duomo',
  summary: 'The cathedral under Brunelleschi’s great red dome.',
  photo: duomoPhoto,
  photoAlt: 'Brunelleschi’s red-tiled dome rising over the rooftops of Florence',
  memory: 'The dome that began a new age.',
  mapPlace: 'Cattedrale di Santa Maria del Fiore, Piazza del Duomo, Florence',
  mapPoint: { lat: 43.7731, lng: 11.25657 },
  travelMode: 'walking',
  travelMinutes: 0,
  stayMinutes: [20, 30],
  whileHere: {
    do: 'Step inside the cathedral: entry is free, though the queue can be long.',
  },
  ...DEPARTURE,
  narration: [
    { className: 'narrationLead', text: 'Start by looking up. Then, this afternoon, you’ll keep climbing until you’re looking down on it.' },
    { kind: 'heading', text: 'A dome nobody knew how to build' },
    { text: 'For decades the cathedral stood with a hole where its dome should be, because no one knew how to span it. Filippo Brunelleschi found a way, building it without the usual wooden scaffolding, and it was finished in the 1430s. It became a symbol of the Renaissance itself.' },
    { kind: 'find', text: 'Walk round to see the dome from a few sides, and find the small lantern at its very top.' },
    { kind: 'heading', text: 'Up the hill', thread: true },
    { text: 'From here the afternoon crosses the river and climbs the hill, until you’re looking down on the dome.', thread: true },
    { className: 'narrationClose', thread: true, text: 'Now south through the old centre, past Piazza della Signoria, to the river, about 10 minutes. Tap “I’m Here” on the Ponte Vecchio.' },
  ],
}

const ponteVecchio = {
  id: 'ponteVecchio',
  name: 'Ponte Vecchio',
  summary: 'The old bridge, lined with jewellers’ shops.',
  photo: pontePhoto,
  photoAlt: 'The Ponte Vecchio lit up at dusk, its shops reflected in the Arno',
  memory: 'The bridge that was spared.',
  mapPlace: 'Ponte Vecchio, Florence',
  mapPoint: { lat: 43.76803, lng: 11.25316 },
  travelMode: 'walking',
  distanceMeters: 728,
  travelMinutes: 10,
  effort: { level: 'easy', note: 'Flat, through the old centre' },
  stayMinutes: [15, 25],
  whileHere: {
    memory: 'Come back after dark, when the jewellers’ shutters are closed and the bridge goes quiet.',
    food: 'Gelato shops cluster at both ends of the bridge.',
  },
  ...DISCOVERY,
  narration: [
    { kind: 'heading', text: 'Gold instead of meat' },
    { text: 'The “old bridge” has carried shops for centuries. They were once butchers’; in 1593 Grand Duke Ferdinando I moved them out and let goldsmiths in, and jewellers line it still. Above the shops runs the Vasari Corridor, built so the Medici could cross the river without mixing with the crowd.' },
    { kind: 'heading', text: 'The one they didn’t blow up' },
    { text: 'In 1944 retreating German forces destroyed Florence’s other bridges over the Arno. The Ponte Vecchio was the one they spared.' },
    { kind: 'find', text: 'Find the gap in the middle of the bridge where the shops open onto the river, and look both ways along the Arno.' },
    { kind: 'heading', text: 'Across the river', thread: true },
    { text: 'Across the Arno, the hill starts to climb.', thread: true },
    { className: 'narrationClose', thread: true, text: 'Cross to the Oltrarno and climb to the Rose Garden, about 20 minutes, uphill at the end. Tap “I’m Here” at its gate.' },
  ],
}

const roses = {
  id: 'roseGarden',
  name: 'The Rose Garden',
  summary: 'Terraces of roses, with a view across the rooftops.',
  photo: rosesPhoto,
  photoAlt: 'A view over Florence’s rooftops and the dome from the terraces of the Rose Garden',
  memory: 'The city at your feet.',
  mapPlace: 'Giardino delle Rose, Viale Giuseppe Poggi, Florence',
  mapPoint: { lat: 43.76299, lng: 11.26295 },
  travelMode: 'walking',
  distanceMeters: 1299,
  travelMinutes: 19,
  effort: { level: 'moderate', note: 'Across the river, then uphill' },
  stayMinutes: [20, 30],
  whileHere: {
    do: 'Look for the bronze figures by the artist Jean-Michel Folon among the roses.',
    memory: 'Take a photo of the two of you on the terraces, with the dome behind you.',
  },
  ...BUILD,
  narration: [
    { kind: 'heading', text: 'A quiet garden on the hill' },
    { text: 'The Rose Garden climbs the slope below Piazzale Michelangelo in terraces, with hundreds of kinds of roses and a view straight across the rooftops to the Duomo’s dome. It’s free, and much quieter than the square above it.' },
    { kind: 'find', text: 'Find a bench that looks straight at the dome, and sit for a while.' },
    { kind: 'heading', text: 'The last climb', thread: true },
    { text: 'The dome is below you now. One more climb, to a church that’s older still.', thread: true },
    { className: 'narrationClose', thread: true, text: 'Now the last climb, up the steps past the Piazzale to San Miniato, about 15 minutes. Tap “I’m Here” at the top of the church steps.' },
  ],
}

const sanMiniato = {
  id: 'sanMiniato',
  name: 'San Miniato al Monte',
  summary: 'A green and white marble church where monks still sing vespers.',
  photo: sanMiniatoPhoto,
  photoAlt: 'The green and white marble facade of San Miniato al Monte',
  memory: 'Monks singing at dusk.',
  mapPlace: 'Basilica di San Miniato al Monte, Florence',
  mapPoint: { lat: 43.75943, lng: 11.26514 },
  travelMode: 'walking',
  distanceMeters: 691,
  travelMinutes: 13,
  effort: { level: 'moderate', note: 'Uphill, with steps' },
  stayMinutes: [45, 60],
  whileHere: {
    do: 'Look for the monks’ shop, where they sell honey, liqueurs and herbal remedies they make.',
  },
  ...PEAK,
  narration: [
    { kind: 'heading', text: 'A thousand years on the hill' },
    { text: 'San Miniato al Monte, begun in the early 1000s, is one of the finest Romanesque churches in Italy, its facade striped in green and white marble. It was here four centuries before Brunelleschi’s dome.' },
    { kind: 'heading', text: 'Vespers' },
    { text: 'The monks who live here still sing the evening office of vespers in Gregorian chant, most evenings, around 5:30 or 6 PM. Entry is free. Sit at the back, and let it wash over you.' },
    { kind: 'find', text: 'Before the chant begins, step outside onto the church steps and find the Duomo’s dome, far below.' },
    { kind: 'heading', text: 'Looking down on it', thread: true },
    { text: 'You made it. This is what the day was building toward: vespers on the hill, with the dome you started under far below. One stop is left, just down the steps.', thread: true },
    PEAK_CLOSE,
  ],
}

const piazzale = {
  id: 'piazzale',
  name: 'Piazzale Michelangelo',
  summary: 'The great terrace over Florence, for the sunset.',
  photo: piazzalePhoto,
  photoAlt: 'Florence and the Ponte Vecchio at sunset from Piazzale Michelangelo',
  memory: 'The lights of Florence.',
  mapPlace: 'Piazzale Michelangelo, Florence',
  mapPoint: { lat: 43.76283, lng: 11.26499 },
  travelMode: 'walking',
  distanceMeters: 667,
  travelMinutes: 10,
  effort: { level: 'easy', note: 'Back down the steps' },
  stayMinutes: [30, 45],
  whileHere: {
    memory: 'Take a photo together at sunset, with the whole city behind you.',
    food: 'There’s a café on the terrace, a few steps below the square.',
  },
  ...AFTERGLOW,
  narration: [
    { kind: 'heading', text: 'The whole city' },
    { text: 'From the great terrace below San Miniato, all of Florence lies across the river: the dome, the bell towers, and the Ponte Vecchio.' },
    { kind: 'find', text: 'Find the Ponte Vecchio, then the dome, and trace your way between them.' },
    { kind: 'heading', text: 'The whole walk', thread: true },
    { text: 'As the lights come on, you can trace the whole walk: from the dome, over the bridge you crossed this afternoon, and up the hill to here.', thread: true },
    { ...DINNER, thread: true },
  ],
}

export default {
  id: 'florence',
  aiMade: true,
  name: 'Up the Hill to Vespers',
  location: 'FLORENCE · TUSCANY, ITALY',
  city: 'Florence',
  photo: heroPhoto,
  photoAlt: 'Florence Cathedral and its dome seen across the city from Piazzale Michelangelo',
  blurb: 'Brunelleschi’s dome, the bridge that was spared, a rose garden, and monks singing at dusk above the city.',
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
  timeZone: 'Europe/Rome',
  openingHours: {
    // The cathedral keeps short hours, and closes to visitors during services.
    'The Duomo': 'unknown',
    'Ponte Vecchio': '24/7',
    // Its hours change with the season, and it closes in the evening.
    'The Rose Garden': 'unknown',
    // An April 2026 list (another source says to 7 PM). Sundays differ.
    'San Miniato al Monte': 'Mo-Sa 09:30-13:00,15:00-18:00; Su unknown',
    'Piazzale Michelangelo': '24/7',
  },
  // Transportation & parking, short, for Get Ready (GettingThere.jsx says how
  // to write it): 100 words at most. The Details tab keeps the full list.
  transport: {
    ways: ['Walk', 'Bus'],
    transit: [
      { name: 'Bus 12 or 13', detail: 'Back down from Piazzale Michelangelo, if you’d rather not walk the 20 minutes to the river. Buy a ticket before you board.', price: 'Fare posted' },
    ],
  },
  experiences: ['Cultural', 'Historical', 'Scenic'],
  departure: duomo,
  discovery: ponteVecchio,
  build: roses,
  peak: sanMiniato,
  afterglow: piazzale,
  startArea: 'Florence, Tuscany, Italy',
  bestTime: {
    season: 'April to October',
    seasonNote: 'The Rose Garden is at its best in May.',
    timeOfDay: 'Late afternoon',
    timeNote: 'Time it to reach San Miniato for vespers, then the Piazzale as the lights come on.',
  },
  // Hours checked again in December 2026 (Feel Florence and guides to San Miniato).
  beforeYouGo: {
    checked: 'December 2026',
    bring: [
      'Comfortable shoes for the climb.',
      'Shoulders and knees covered for the churches.',
      'Water: it’s a steep last stretch.',
    ],
    costs: [
      'The walk, the Rose Garden, San Miniato and the Piazzale are all free.',
      'Climbing the cathedral dome or going into its museums needs a ticket.',
    ],
    getting: [
      'Start in Piazza del Duomo. It ends at Piazzale Michelangelo, a walk of about 20 minutes back down to the river, or take the bus.',
    ],
    access: [
      'Flat in the centre, then a steep climb with steps from the river to San Miniato.',
    ],
    restrictions: [
      { lead: 'The Duomo', text: 'The cathedral is free, but keeps short hours and closes to visitors during services: check before you go.' },
      { lead: 'The Rose Garden', text: 'Its hours change with the season, and it closes in the evening: check before you go.' },
      { lead: 'San Miniato al Monte', text: 'About 9:30 AM–1 PM and 3–6 PM, Monday to Saturday (one source says to 7 PM). Free.' },
      { lead: 'Vespers', text: 'Most evenings: about 5:30 PM in winter and 6 PM in summer (sources give up to 6:30 PM). Check at the church.' },
    ],
    rules: [
      { lead: 'San Miniato', text: 'A working monastery church: keep quiet during services.' },
    ],
    tips: [
      'If you want to see the dome from inside, book a ticket for the climb well ahead.',
    ],
  },
  match: {
    moods: { Peaceful: 70, Adventurous: 30, Romantic: 90, Curious: 70, Playful: 20, Cultural: 98 },
    with: { Solo: 80, Couple: 95, Family: 45, 'Friends / Group': 60 },
    preferences: {
      'Pet friendly': 20, 'Avoid alcohol': 80, 'More nature': 40, 'Food stops': 40,
      Coastal: 0, 'More urban': 75, 'Hiking involved': 30, 'Budget friendly': 95,
    },
  },
  description: [
    'Florence is where the Renaissance began, and it’s small enough to see whole from the hill across the river. This walk climbs toward that view, through some of the oldest and most beautiful things in the city.',
    'It starts under Brunelleschi’s dome, crosses the Ponte Vecchio, climbs through the Rose Garden to San Miniato al Monte to hear the monks sing vespers, and ends on Piazzale Michelangelo as the city lights up.',
  ],
  whyCool: {
    discovery: 'Monks singing Gregorian chant at dusk in a thousand-year-old church, for free.',
    significance: 'The Renaissance’s greatest dome, and the only Florentine bridge spared in 1944.',
    feeling: 'Quiet and moving: the city slowly falling away below you as the bells and the chant begin.',
  },
  route: [duomo, ponteVecchio, roses, sanMiniato, piazzale],
  wrapUp: {
    heading: 'You made it.',
    message: 'That was Florence, from under the dome to above it.',
    summary: 'You started beneath Brunelleschi’s dome, crossed the Ponte Vecchio, climbed through the Rose Garden, heard the monks of San Miniato sing vespers, and watched the city light up from Piazzale Michelangelo.',
  },
}
