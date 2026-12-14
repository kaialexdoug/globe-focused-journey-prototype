// In the Barefoot Mailman's Footsteps (Pompano Beach): a beach walk for a
// couple, made to the Journey Engine V2 handoff (Broward County, Florida).
//
// Its peak, chosen first: Hillsboro Inlet and its lighthouse of 1907, seen
// across the inlet from Hillsboro Inlet Park at the end of a long barefoot
// walk up the beach, where in 1887 one of the barefoot mailmen disappeared.
// The thread is the mail route itself: before roads, letters were carried
// along this beach on foot, and you walk a piece of it.
//
// Primary mood: Adventurous. Audience: a couple. On foot along the beach,
// about 3.5 km each way (the sand makes it feel longer).
//
// Exact spots from OpenStreetMap and geotagged Commons photos; walks from
// Google's Routes API (November 2026). Checked in November 2026 against
// Florida State Parks (the barefoot mail route), Florida's historical marker
// for James Hamilton, Broward County's page on the Hillsboro Inlet Light
// Station, and Pompano Beach's pages for its pier.
//
// Each stop's narration stands on its own, so it still reads right if the
// stops are walked in another order. What ties a stop to the ones around it
// (looking back, looking ahead, the way on and the ending) is in the Thread,
// the last section of its narration, marked `thread: true`: it's only
// shown when the journey is walked in its standard order (see
// storyThread.js). Split this way on 11 Dec 2026.

import heroPhoto from '../assets/journey/barefoot-mailman/hero.jpg'
import pierPhoto from '../assets/journey/barefoot-mailman/pier.jpg'
import beachPhoto from '../assets/journey/barefoot-mailman/beach.jpg'
import lighthousePhoto from '../assets/journey/barefoot-mailman/lighthouse.jpg'
import inletPhoto from '../assets/journey/barefoot-mailman/inlet.jpg'

import { DEPARTURE, DISCOVERY, BUILD, PEAK, AFTERGLOW, PEAK_CLOSE } from './parts.js'

const pier = {
  id: 'pompanoPier',
  name: 'Pompano Beach Pier',
  summary: 'A long fishing pier, with the day’s lighthouse up the coast.',
  photo: pierPhoto,
  photoAlt: 'The long fishing pier at Pompano Beach stretching out over the sea',
  memory: 'Shoes off.',
  mapPlace: 'Fisher Family Pier, Pompano Beach, FL',
  mapPoint: { lat: 26.23518, lng: -80.08726 },
  travelMode: 'walking',
  travelMinutes: 0,
  stayMinutes: [15, 20],
  whileHere: {
    food: 'There are restaurants right by the pier.',
  },
  ...DEPARTURE,
  narration: [
    { className: 'narrationLead', text: 'Take your shoes off. Today you’re carrying the mail.' },
    { kind: 'heading', text: 'The pier' },
    { text: 'Pompano Beach’s pier runs about 900 feet out to sea, and its far end is shaped like the fish the town is named for.' },
    { kind: 'find', text: 'From the end of the pier, look north along the shore and find the lighthouse.' },
    { kind: 'heading', text: 'The mail route', thread: true },
    { text: 'The lighthouse up the coast is where today’s walk ends: north along the water’s edge, the way the barefoot mailmen came.', thread: true },
    { className: 'narrationClose', thread: true, text: 'Now down to the sand, and walk north along the water’s edge, about 20 minutes. Tap “I’m Here” when the hotels give way to houses.' },
  ],
}

const mailmansBeach = {
  id: 'mailmansBeach',
  name: 'The Mail Route',
  summary: 'The beach where the mail was once carried barefoot.',
  photo: beachPhoto,
  photoAlt: 'The long beach at Pompano Beach from the air, with the pier and the ocean',
  memory: 'Sixty-eight miles on foot.',
  mapPlace: 'Pompano Beach, FL',
  mapPoint: { lat: 26.245, lng: -80.085 },
  travelMode: 'walking',
  distanceMeters: 1599,
  travelMinutes: 22,
  effort: { level: 'moderate', note: 'North along the beach, on sand' },
  stayMinutes: [5, 10],
  whileHere: {
    do: 'Take your shoes off for the walk, the way the mailmen did.',
    memory: 'Take a photo of your bare footprints side by side in the wet sand.',
  },
  ...DISCOVERY,
  narration: [
    { kind: 'heading', text: 'The barefoot mailmen' },
    { text: 'In the late 1800s there was no road down this coast. The mail between Palm Beach and Miami was carried on foot, 68 miles along the beach, by men who walked barefoot on the hard, wet sand at the water’s edge, because it was easier going. Where inlets cut the beach, they rowed across in small boats kept there for them.' },
    { kind: 'find', text: 'Find the hard, wet sand right at the edge of the water and walk on that, the way they did. Feel the difference?' },
    { kind: 'heading', text: 'To the inlet', thread: true },
    { text: 'Where the beach ends at an inlet, the mailmen rowed across. One of them never made it.', thread: true },
    { className: 'narrationClose', text: 'Keep going north to the inlet, about 25 minutes more. Tap “I’m Here” at Hillsboro Inlet Park.', thread: true },
  ],
}

const inletPark = {
  id: 'hillsboroInletPark',
  name: 'Hillsboro Inlet Park',
  summary: 'The inlet where a barefoot mailman was lost in 1887.',
  photo: inletPhoto,
  photoAlt: 'Hillsboro Inlet and its lighthouse from the air, with boats in the channel',
  memory: 'Where James Hamilton was lost.',
  mapPlace: 'Hillsboro Inlet Park, 2700 N Ocean Blvd, Pompano Beach, FL',
  mapPoint: { lat: 26.26067, lng: -80.08428 },
  travelMode: 'walking',
  distanceMeters: 1891,
  travelMinutes: 26,
  effort: { level: 'moderate', note: 'On along the sand to the inlet' },
  stayMinutes: [15, 20],
  ...BUILD,
  narration: [
    { kind: 'heading', text: 'The inlet' },
    { text: 'In October 1887 a barefoot mailman named James Edward Hamilton reached this inlet and found that someone had moved his boat to the far side. He is believed to have tried to swim across, and drowned. He was never found. A state historical marker tells his story, and a statue of a barefoot mailman stands by the lighthouse across the water.' },
    { kind: 'find', text: 'Watch how fast the water runs through the inlet, and think of a man standing here with the mail, looking across.' },
    { kind: 'heading', text: 'The light', thread: true },
    { text: 'Across the water is the light that went up twenty years after he was lost.', thread: true },
    { className: 'narrationClose', text: 'Now find the best spot in the park to see the lighthouse. Tap “I’m Here” when it’s in view.', thread: true },
  ],
}

const lighthouse = {
  id: 'hillsboroLighthouse',
  name: 'Hillsboro Inlet Lighthouse',
  summary: 'A black-and-white iron lighthouse over the inlet.',
  mapName: 'The lighthouse',
  photo: lighthousePhoto,
  photoAlt: 'The black-and-white iron Hillsboro Inlet Lighthouse among palms',
  memory: 'The light across the inlet.',
  mapPlace: 'Hillsboro Inlet Park, Pompano Beach, FL',
  mapPoint: { lat: 26.26, lng: -80.0832 },
  travelMode: 'walking',
  distanceMeters: 98,
  travelMinutes: 1,
  effort: { level: 'easy', note: 'A few steps to the water' },
  stayMinutes: [30, 45],
  whileHere: {
    do: 'The lighthouse opens for tours a few times a year, run by its preservation society: check ahead if you’d like to climb it.',
    memory: 'Take a photo of the two of you with the black-and-white tower behind you.',
  },
  ...PEAK,
  narration: [
    { kind: 'heading', text: 'The light' },
    { text: 'Across the water stands the Hillsboro Inlet Lighthouse, finished in 1907, twenty years after the barefoot mailman James Hamilton was lost at the inlet, its light 136 feet above the sea. It stands on private land, so this park is the place to see it clearly. Boats still run in and out beneath it, timing the tide and the waves.' },
    { kind: 'find', text: 'Stay until the light comes on, if you can, and count the boats that make it through the inlet.' },
    { kind: 'heading', text: 'The end of the route', thread: true },
    { text: 'You made it. This is what the day was building toward: the light over the inlet where the mail route’s best-known story ended. One stop is left: the walk back.', thread: true },
    PEAK_CLOSE,
  ],
}

const walkBack = {
  id: 'walkBack',
  name: 'Back to the Pier',
  summary: 'The walk back along the water’s edge, toward the pier lights.',
  photo: pierPhoto,
  photoAlt: 'The long fishing pier at Pompano Beach stretching out over the sea',
  memory: 'The mail delivered.',
  mapPlace: 'Fisher Family Pier, Pompano Beach, FL',
  mapPoint: { lat: 26.23518, lng: -80.08726 },
  travelMode: 'walking',
  distanceMeters: 3231,
  travelMinutes: 45,
  effort: { level: 'moderate', note: 'Back south along the beach' },
  stayMinutes: [15, 30],
  whileHere: {
    food: 'Reward yourselves at one of the restaurants by the pier.',
  },
  ...AFTERGLOW,
  narration: [
    { kind: 'heading', text: 'Every week' },
    { text: 'The barefoot mailmen made this walk every week, there and back, in all weather.' },
    { kind: 'find', text: 'Look back once, near the pier, and find the lighthouse’s beam.' },
    { kind: 'heading', text: 'Delivered', thread: true },
    { text: 'You’ve done a few miles of it. Walk back along the water’s edge as the light goes, with the pier lights ahead of you.', thread: true },
    { className: 'narrationClose', text: 'That’s the end. Find dinner near the pier: you’ve earned it.', thread: true },
  ],
}

export default {
  id: 'barefootMailman',
  aiMade: true,
  name: 'In the Barefoot Mailman’s Footsteps',
  location: 'POMPANO BEACH · FLORIDA, USA',
  city: 'Pompano Beach',
  photo: heroPhoto,
  photoAlt: 'The Hillsboro Inlet Lighthouse rising above palms',
  photoStop: 'hillsboroLighthouse',
  blurb: 'Walk a piece of the old barefoot mail route up the beach to the inlet where a mailman was lost, and its lighthouse.',
  walking: 'Moderate walking',
  stops: '~5 stops',
  difficulty: 'Moderate',
  experienceLevel: 'localDiscovery',
  // Split for the Thread (see storyThread.js), so its stops can be walked in
  // another order: CHOOSE NEXT STOP on each arrived screen, and EDIT JOURNEY
  // on Get Ready, which for now says it's coming soon.
  editable: true,
  // When its places are open, for today's hours on Get Ready (openingHours.js
  // says how to write them), in the journey's own time zone.
  timeZone: 'America/New_York',
  openingHours: {
    // Most listings say early morning to 10 PM.
    'Pompano Beach Pier': 'unknown',
    'Hillsboro Inlet Park': 'unknown',
    // On private land: you see it from the park. Tours a few days a year.
    'Hillsboro Inlet Lighthouse': '24/7',
  },
  // Transportation & parking, short, for Get Ready (GettingThere.jsx says how
  // to write it): 100 words at most. The Details tab keeps the full list.
  transport: {
    ways: ['Car'],
    parking: [
      { name: 'Pier Parking Garage', detail: 'City garage by the pier: public parking on levels 2 to 4.', price: 'Rates posted' },
    ],
  },
  experiences: ['Adventure', 'Historical', 'Scenic', 'Nature'],
  departure: pier,
  discovery: mailmansBeach,
  build: inletPark,
  peak: lighthouse,
  afterglow: walkBack,
  startArea: 'Pompano Beach, Florida, USA',
  bestTime: {
    season: 'October to May',
    seasonNote: 'Cooler for a long beach walk. Walk near low tide, when the hard sand is widest.',
    timeOfDay: 'Late afternoon',
    timeNote: 'So you reach the inlet as the light softens, with time to walk back before dark.',
  },
  // Parking checked again in December 2026 (Pompano Beach's parking pages).
  beforeYouGo: {
    checked: 'December 2026',
    bring: [
      'Bare feet, or sandals you don’t mind getting wet.',
      'Water and sun protection: there’s little shade on the beach.',
      'A tide table: the walk is easiest at low tide.',
    ],
    costs: [
      'The beach and Hillsboro Inlet Park are free.',
      { lead: 'The pier', text: 'There’s a fee to fish from it.' },
    ],
    getting: [
      'Start at the pier at the end of Atlantic Boulevard, in Pompano Beach. The Pier Parking Garage is next to it.',
      'It’s an out-and-back walk: you return along the beach to the pier.',
    ],
    access: [
      'About 7 km of walking on sand in all. Not suitable for strollers or wheelchairs.',
    ],
    restrictions: [
      { lead: 'The pier', text: 'Open from early morning until 10 PM, by most listings.' },
      { lead: 'The lighthouse', text: 'You can see it any time from Hillsboro Inlet Park. It stands on private land, and the Hillsboro Lighthouse Preservation Society runs tours on only a few days a year: check its website.' },
    ],
    rules: [
      { lead: 'The inlet', text: 'The current runs fast through it: don’t swim there.' },
    ],
    tips: [
      'The pier is open from early morning until 10 PM, by most listings.',
    ],
  },
  match: {
    moods: { Peaceful: 60, Adventurous: 85, Romantic: 70, Curious: 75, Playful: 40, Cultural: 45 },
    with: { Solo: 75, Couple: 90, Family: 45, 'Friends / Group': 75 },
    preferences: {
      'Pet friendly': 10, 'Avoid alcohol': 95, 'More nature': 75, 'Food stops': 10,
      Coastal: 98, 'More urban': 10, 'Hiking involved': 60, 'Budget friendly': 95,
    },
  },
  description: [
    'Before there were roads on this coast, the mail from Palm Beach to Miami went on foot: 68 miles along the beach, carried by men who walked barefoot on the hard sand at the water’s edge.',
    'This walk takes a piece of their route, from Pompano Beach’s pier north along the sand to Hillsboro Inlet, where in 1887 one of them was lost, and where a lighthouse has stood since 1907.',
  ],
  whyCool: {
    discovery: 'The barefoot mail route, still a beach you can walk.',
    significance: 'The inlet where mailman James Hamilton was lost in 1887, and its 1907 lighthouse.',
    feeling: 'Free and windswept: a long walk barefoot, with a story waiting at the end.',
  },
  route: [pier, mailmansBeach, inletPark, lighthouse, walkBack],
  wrapUp: {
    heading: 'You made it.',
    message: 'That was a piece of the barefoot mail route, and you delivered.',
    summary: 'You started on Pompano Beach’s pier, walked barefoot up the old mail route along the water’s edge, reached the inlet where James Hamilton was lost in 1887, watched the lighthouse across the water, and walked the mail back home.',
  },
}
