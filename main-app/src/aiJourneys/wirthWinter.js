// Halfway to the North Pole (Theodore Wirth Park, west of Minneapolis): a snow
// day for a family with children. One of the three winter family journeys made
// on 20 and 21 Dec 2026 to Dad's Journey Generator handoff (v1.0, kept in
// JOURNEY_GENERATOR.md), for Dad to try out.
//
// Its peak, chosen first: the tubing hill behind the Trailhead, with a rope
// that pulls you back up. The free sledding hill is the build to it, on the
// slope where ski jumpers flew in the 1920s. The thread is Theodore Wirth,
// who ran the city's parks: in 1917 he was sent to find the line halfway
// between the Equator and the North Pole, so the day starts on it and slides
// down through the park that's named after him.
//
// Primary mood: Adventurous, then Playful. Audience: a family with children,
// about 5 and up (there's a small hill with stairs for younger ones). A short
// drive, then everything's on foot.
//
// Both hills need snow and cold, and this winter's tubing dates weren't posted
// when this was checked, so nothing here promises they're open.
//
// Looked up on 20 Dec 2026: the Minneapolis park board (the park's history,
// the sledding hill), the Loppet Foundation (tubing, sledding, the Trailhead),
// MinnPost and CCX Media (the 45th parallel marker), and Wikipedia (Theodore
// Wirth, the 2024 World Cup). Spots from OpenStreetMap, and the drive and
// walks from its free routing. All of it is in Golden Valley, though the park
// belongs to Minneapolis.
//
// Each stop's narration stands on its own. What ties it to the others is in
// the Thread, its last section, marked `thread: true` (see storyThread.js).

import heroPhoto from '../assets/journey/wirth-winter/hero.jpg'
import markerPhoto from '../assets/journey/wirth-winter/45th-parallel.jpg'
import chaletPhoto from '../assets/journey/wirth-winter/chalet.jpg'
import skiSlidePhoto from '../assets/journey/wirth-winter/ski-slide-1926.jpg'
import slopePhoto from '../assets/journey/wirth-winter/slope.jpg'
import loppetCupPhoto from '../assets/journey/wirth-winter/loppet-cup.jpg'

import { DEPARTURE, DISCOVERY, BUILD, PEAK, AFTERGLOW, PEAK_CLOSE } from './parts.js'

const parallelMarker = {
  id: 'parallelMarker',
  name: 'The 45th Parallel',
  summary: 'A boulder on the line halfway to the North Pole.',
  mapName: '45th Parallel',
  photo: markerPhoto,
  photoAlt: 'The plaque on the 45th parallel boulder, which says it’s midway between the Equator and the North Pole',
  memory: 'Standing halfway to the North Pole.',
  mapPlace: '45th Parallel marker, Theodore Wirth Parkway and Golden Valley Road, Golden Valley, MN',
  mapPoint: { lat: 45.00001, lng: -93.32169 },
  travelMode: 'driving',
  travelMinutes: 0,
  stayMinutes: [10, 15],
  ...DEPARTURE,
  narration: [
    { kind: 'heading', text: 'A rock on a very long line' },
    { text: 'The Equator is at 0 degrees, and the North Pole is at 90. This boulder is at 45, right in the middle. The line it sits on keeps going all the way around the world, through France, Croatia and the north of Japan.' },
    { kind: 'heading', text: 'Somebody had to go and find it' },
    { text: 'In 1917, the Minneapolis park board sent the man in charge of its parks, Theodore Wirth, to work out where the line ran, and to put up a wooden marker. The boulder and its plaque took over later.' },
    { kind: 'find', text: 'Stand by the boulder and open the compass on a phone. How close to 45° 00′ can you get it to say?' },
    { kind: 'heading', text: 'North, by sled', thread: true },
    { text: 'The North Pole is about 3,100 miles from here, which is a lot for one day. But the man who came looking for this line has a whole park named after him, and it’s full of hills.', thread: true },
    { className: 'narrationClose', text: 'Let’s go and meet him. It’s about 3 minutes’ drive south on Theodore Wirth Parkway. Tap “I’m Here” when you see a bronze man with children all around him.', thread: true },
  ],
}

const wirthStatue = {
  id: 'wirthStatue',
  name: 'Theodore Wirth and the Chalet',
  summary: 'The man who shaped the parks, in bronze, outside a Swiss-style clubhouse.',
  mapName: 'The Chalet',
  photo: chaletPhoto,
  photoAlt: 'The stone and timber Chalet in Theodore Wirth Park, built to look Swiss, in the fall',
  memory: 'Copying the bronze children by the Chalet.',
  mapPlace: 'Theodore Wirth statue, 1301 Theodore Wirth Parkway, Golden Valley, MN',
  mapPoint: { lat: 44.99218, lng: -93.32297 },
  travelMode: 'driving',
  distanceMeters: 1255,
  travelMinutes: 3,
  effort: { level: 'easy', note: 'South along the parkway' },
  stayMinutes: [10, 15],
  ...DISCOVERY,
  narration: [
    { kind: 'heading', text: 'The man in the middle' },
    { text: 'Theodore Wirth ran the Minneapolis parks from 1906 until 1935. He thought there should be a playground within a quarter of a mile of every child in the city. His grandson, another Theodore Wirth, designed this garden in 2004, and filled it with children.' },
    { kind: 'heading', text: 'A little piece of Switzerland' },
    { text: 'Wirth grew up in Switzerland. When the golfers here needed a clubhouse in the 1920s, he suggested a Swiss chalet, and that’s what they got. Today it’s named after Eddie Manderville, who taught golf and was part of this place for more than 60 years.' },
    { kind: 'find', text: 'Pick a bronze child each, and copy their pose exactly. Hold it until somebody laughs.' },
    { kind: 'heading', text: 'From the line to the hill', thread: true },
    { text: 'So this is the man who went looking for the halfway line. He wanted a playground near every child, and in winter, the biggest one here is the hill beside his clubhouse.', thread: true },
    { className: 'narrationClose', text: 'Get the sleds out of the car. The hill’s right next to the Chalet. Tap “I’m Here” when you’re looking up at it.', thread: true },
  ],
}

const sleddingHill = {
  id: 'sleddingHill',
  name: 'The Sledding Hill',
  summary: 'A big free hill, where ski jumpers flew in the 1920s.',
  photo: skiSlidePhoto,
  photoAlt: 'An old photo of huge crowds lining both sides of the ski slide in this park, in 1926',
  memory: 'Our best run on the free hill.',
  mapPlace: 'Sledding hill by the Chalet, Theodore Wirth Park, 1301 Theodore Wirth Parkway, Golden Valley, MN',
  // The Chalet's own spot: the hill is right beside it, and isn't on the map.
  mapPoint: { lat: 44.99241, lng: -93.32333 },
  travelMode: 'walking',
  distanceMeters: 100,
  travelMinutes: 2,
  effort: { level: 'moderate', note: 'A short walk, then up the hill as often as you like' },
  stayMinutes: [40, 60],
  ...BUILD,
  narration: [
    { kind: 'heading', text: 'People used to fly here' },
    { text: 'In the 1920s there was a giant ski slide just north of the Chalet, and crowds in long winter coats stood along both sides to watch the jumpers go by. The National Ski Tournament came in 1922. In 1924, skiers tried out here for the first U.S. Winter Olympic team.' },
    { kind: 'heading', text: 'Your turn' },
    { text: 'In summer, this is the tenth hole of a golf course. In winter it’s a sledding hill, and it doesn’t cost anything. If you didn’t bring a sled, The Adventure Shop in the Trailhead building lends them out.' },
    { kind: 'find', text: 'Everybody chooses one run down the hill, gives it a name, and the others have to try it.' },
    { kind: 'heading', text: 'The next hill has a rope', thread: true },
    { text: 'You’ve slid where the ski jumpers flew, and climbed back up every time. On the next hill, something else does the climbing.', thread: true },
    { className: 'narrationClose', text: 'Put the sleds back in the car: they’re not allowed on the tubing hill. Then walk over to the Trailhead, about 7 minutes west, and buy your passes inside. Tap “I’m Here” when you’ve got a tube.', thread: true },
  ],
}

const tubingHill = {
  id: 'tubingHill',
  name: 'The Tubing Hill',
  summary: 'Big tubes, a tow rope, and 100 minutes of going down.',
  photo: slopePhoto,
  photoAlt: 'Looking up a wide, groomed snow slope in Theodore Wirth Park, with blue netting along the side',
  memory: 'Flying down the tubing hill.',
  mapPlace: 'Tubing hill, The Trailhead, 1221 Theodore Wirth Parkway, Golden Valley, MN',
  // The Trailhead's spot: the hill is just behind it.
  mapPoint: { lat: 44.99175, lng: -93.32632 },
  travelMode: 'walking',
  distanceMeters: 475,
  travelMinutes: 7,
  effort: { level: 'easy', note: 'West to the Trailhead, then around the back' },
  stayMinutes: [75, 90],
  ...PEAK,
  narration: [
    { kind: 'heading', text: 'One hundred minutes' },
    { text: 'That’s how long your pass lasts. You get a tube, the tow rope takes you up, and the hill does the rest. Anyone too small for the rope has a little hill of their own right beside it, with stairs.' },
    { kind: 'heading', text: 'Who’s driving?' },
    { text: 'Not you. A tube has no brakes and nothing to steer with, which is why it spins, and why you might do the whole hill backwards.' },
    { kind: 'find', text: 'Find out who’s loudest on the way down. Then see if anyone can do a whole run without making a sound.' },
    { kind: 'heading', text: 'This is the one', thread: true },
    { text: 'You made it. This is what the day was building toward: a rock on a line, a man who wanted somewhere for every child to play, and now a hill you don’t even have to climb. All that’s left after this is getting warm.', thread: true },
    PEAK_CLOSE,
  ],
}

const trailhead = {
  id: 'trailhead',
  name: 'The Trailhead',
  summary: 'Somewhere warm, with the snow still in view.',
  photo: loppetCupPhoto,
  photoAlt: 'Skier Jessie Diggins climbing a hill past a packed crowd at the World Cup in Theodore Wirth Park, in February 2024',
  memory: 'Thawing out at the Trailhead.',
  mapPlace: 'The Trailhead, 1221 Theodore Wirth Parkway, Golden Valley, MN',
  mapPoint: { lat: 44.99175, lng: -93.32632 },
  travelMode: 'walking',
  distanceMeters: 100,
  travelMinutes: 2,
  effort: { level: 'easy', note: 'Back around to the front door' },
  stayMinutes: [30, 45],
  ...AFTERGLOW,
  narration: [
    { kind: 'heading', text: 'The day the world came to ski' },
    { text: 'In February 2024, the cross-country skiing World Cup was held in this park, the first one in the United States since 2001. More than 150 skiers came, from 21 countries. Jessie Diggins, who’s from Afton, Minnesota, finished third in front of her home crowd.' },
    { kind: 'heading', text: 'Seven inches, just in time' },
    { text: 'It nearly didn’t happen. That winter was so warm and dry that the organizers had to make a whole ski trail out of machine-made snow. Then, two days before the races, about 7 inches of the real thing fell.' },
    { kind: 'find', text: 'Find a spot where you can see the tubing hill, and give the next three people a score out of ten.' },
    { kind: 'heading', text: 'Halfway, and back again', thread: true },
    { text: 'You started on the line halfway to the North Pole, met the man who went looking for it, and slid down two hills in the park with his name on it. If anyone asks, you got halfway to the North Pole today, and you were home for dinner.', thread: true },
    { className: 'narrationClose', text: 'That’s the day. Stay until everyone can feel their toes.', thread: true },
  ],
}

export default {
  id: 'wirthWinter',
  aiMade: true,
  name: 'Halfway to the North Pole',
  location: 'THEODORE WIRTH PARK · MINNESOTA, USA',
  city: 'Golden Valley',
  photo: heroPhoto,
  photoAlt: 'A grown-up and children with sleds at the top of a snowy hill on Theodore Wirth Parkway, under a blue sky',
  // Keeps the family in view when it's cropped to a phone.
  photoPosition: '85% center',
  blurb: 'A rock halfway to the North Pole, a free sledding hill, and a tubing hill with a rope to pull you up.',
  walking: 'Some climbing',
  stops: '~5 stops',
  difficulty: 'Moderate',
  experienceLevel: 'localDiscovery',
  // Split for the Thread (see storyThread.js).
  editable: true,
  timeZone: 'America/Chicago',
  openingHours: {
    // The park's hours.
    'The 45th Parallel': '06:00-24:00',
    // The park board says 9 PM, and the Loppet Foundation 10 PM: the earlier one.
    'The Sledding Hill': '07:00-21:00',
    // This winter's days and hours weren't posted on 20 Dec 2026.
    'The Tubing Hill': 'unknown',
    'The Trailhead': 'Mo-Fr 07:30-21:00; Sa,Su 07:30-20:00; Dec 24 07:30-16:00; Dec 25 off; Jan 01 10:00-21:00',
  },
  // Transportation & parking, short, for Get Ready (GettingThere.jsx says how
  // to write it): 100 words at most. The Details tab keeps the full list.
  transport: {
    ways: ['Car'],
    parking: [
      { name: 'The Chalet', detail: 'The lot at 1301 Theodore Wirth Parkway, for the statue and the sledding hill.', price: 'Check signs' },
      { name: 'The Trailhead', detail: 'At 1221 Theodore Wirth Parkway, for tubing. It’s about 7 minutes’ walk from the Chalet.', price: 'Check signs' },
    ],
  },
  experiences: ['Adventure', 'Interactive', 'Nature', 'Historical'],
  departure: parallelMarker,
  discovery: wirthStatue,
  build: sleddingHill,
  peak: tubingHill,
  afterglow: trailhead,
  startArea: 'Golden Valley, Minnesota, USA',
  bestTime: {
    season: 'Late December to early March, after snow',
    seasonNote: 'Both hills need snow and cold. The tubing hill also closes when it’s too cold, windy or icy, so check the day before and again that morning.',
    timeOfDay: 'From mid-morning',
    timeNote: 'Tubing sessions start on the even hours (10 AM, noon, 2 PM and so on), so starting about two hours before the one you want leaves time for the rest.',
  },
  beforeYouGo: {
    checked: 'December 2026',
    bring: [
      'Snow pants, boots, waterproof mittens and a hat for everyone, with a spare pair of mittens each.',
      'Dry socks in the car, for afterwards.',
      'Sleds, if you have them.',
      'A phone with a compass, for the 45th parallel.',
    ],
    costs: [
      'The 45th parallel, the statue and the sledding hill are free.',
      { lead: 'Tubing', text: '$17 for 100 minutes with the tow rope. $10 for the small hill with stairs, for children too small for the rope and the grown-up with them. Passes can’t be refunded.' },
    ],
    getting: [
      { lead: 'The start', text: 'The boulder is on a small patch of grass where Theodore Wirth Parkway meets Golden Valley Road. We couldn’t confirm where’s best to park for it, so look for signs, and take care with children near the road.' },
      { lead: 'Parking', text: 'The park board lists a pay lot in the park, but we couldn’t confirm the price. Check the signs at the Chalet and the Trailhead.' },
      'Once you’ve parked at the Chalet, the rest of the day is on foot: it’s about 7 minutes to the Trailhead.',
    ],
    access: [
      'The Trailhead is step-free and wheelchair accessible, with accessible parking.',
      'The two hills are snow and ice. The tow rope saves the climb on the tubing hill, but you need to be able to get on and off it.',
      'A sled is easier than a stroller if it’s snowed.',
    ],
    restrictions: [
      { lead: 'The tubing hill', text: 'Open on scheduled days, when the weather allows. This winter’s opening date and hours weren’t posted when we checked on December 20, 2026. Look at loppet.org or call the Trailhead on 612-355-7757 before you promise it to anyone.' },
      { lead: 'The tow rope', text: 'Riders have to be at least 5 years old and 44 inches tall, one to a tube. Under-16s need an adult with them. Smaller children can use the little hill beside it.' },
      { lead: 'The sledding hill', text: 'Opens at 7 AM. The park board says it closes at 9 PM, and the Loppet Foundation says 10 PM.' },
      { lead: 'The Trailhead', text: 'In winter, 7:30 AM–9 PM on weekdays and to 8 PM at weekends. It closes at 4 PM on December 24, all day on December 25, and opens at 10 AM on January 1.' },
    ],
    rules: [
      { lead: 'On the tubing hill', text: 'Only the tubes they give you: no sleds, skis or snowboards.' },
      { lead: 'On the sledding hill', text: 'Keep off the groomed ski trail, and walk back up at the side.' },
    ],
    tips: [
      'Passes are only sold in person, first come, first served, and they go on sale before the day’s first session. On a busy weekend, send one grown-up to the Trailhead for them before you sled.',
      'If the tubing hill’s closed, spend longer on the free hill, and go to the Trailhead to warm up as planned.',
      'The City of Lakes Loppet Winter Festival is on February 5 and 6, 2027, so expect crowds in the park.',
    ],
  },
  match: {
    moods: { Peaceful: 20, Adventurous: 94, Romantic: 15, Curious: 55, Playful: 92, Cultural: 25 },
    with: { Solo: 15, Couple: 40, Family: 98, 'Friends / Group': 75 },
    preferences: {
      'Pet friendly': 10, 'Avoid alcohol': 90, 'More nature': 75, 'Food stops': 20,
      Coastal: 5, 'More urban': 30, 'Hiking involved': 15, 'Budget friendly': 80,
    },
  },
  description: [
    'There’s a boulder at a road junction west of Minneapolis that sits halfway between the Equator and the North Pole. In 1917, the city sent Theodore Wirth, who ran its parks, to find out where that line was. The park around it is named after him, and in winter it belongs to people with sleds.',
    'This snow day starts on the line, stops to meet Wirth in bronze, and then goes downhill: first on the free hill where ski jumpers flew in the 1920s, then on the tubing hill, where a rope pulls you back up. It ends indoors, with your mittens drying.',
  ],
  whyCool: {
    discovery: 'There’s a boulder halfway between the Equator and the North Pole, on the edge of Minneapolis.',
    significance: 'Skiers tried out here for the 1924 Winter Olympics, and the World Cup came to the same park a hundred years later.',
    feeling: 'Cold cheeks, a lot of noise, and somewhere warm at the end.',
  },
  route: [parallelMarker, wirthStatue, sleddingHill, tubingHill, trailhead],
  wrapUp: {
    heading: 'You made it.',
    message: 'That was halfway to the North Pole, and back in time for dinner.',
    summary: 'You stood on the 45th parallel, met Theodore Wirth outside his Swiss chalet, sledded where ski jumpers flew, rode the rope up the tubing hill, and thawed out at the Trailhead.',
  },
}
