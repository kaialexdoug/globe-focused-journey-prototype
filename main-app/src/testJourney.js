// The Edge of Old Edo: a test journey around Takadanobaba and Waseda (Tokyo),
// for trying out the live map near home. Every stop has its exact spot (`mapPoint`, taken from
// Wikipedia's coordinates), so the directions screens use the live map that
// follows you, the same as the Odawara journey. The AI journeys don't have
// exact spots, so they get the simpler embedded map instead.
//
// It's also where the route preview on See Your Journey is being tried out
// first (RoutePreview in App.jsx), so each stop has the walk to it from the
// stop before: how far (`distanceMeters`), how long (`travelMinutes`), and how
// hard (`effort`). The distances and times are Google's walking routes, and
// the climbs come from the heights along them (from GSI, Japan's mapping
// agency), worked out once, in November 2026. The route preview ends with
// the route on a map (RouteMap.jsx), where a long name can be shortened
// (`mapName`).
//
// It's also where the longer narration is being tried out: short sections
// under little subheadings, and something to look for at each stop (see
// Narration.jsx). The history in it was checked against published sources
// (the wards' own pages, Waseda's, and others) in November 2026.
//
// Each stop's narration stands on its own, so it still reads right if the
// stops are walked in another order. What ties a stop to the ones around it
// (looking back, looking ahead, the way on and the ending) is in the Thread,
// the last section of its narration, marked `thread: true`: it's only
// shown when the journey is walked in its standard order (see
// storyThread.js). Split this way on 10 Dec 2026.
//
// The photos are borrowed from other journeys for now, as stand-ins. The
// times at each stop are estimates, like an AI journey's. To take it out,
// remove it from ALL_JOURNEYS in journeyStops.js.

import stationPhoto from './assets/journey/yanaka/nippori.jpg'
import gardenPhoto from './assets/journey/yanaka/shinobazu.jpg'
import shrinePhoto from './assets/journey/yanaka/nezu-shrine.jpg'
import libraryPhoto from './assets/journey/yanaka/scai.jpg'
import auditoriumPhoto from './assets/journey/yanaka/yanaka-ginza.jpg'
import hosokawaPhoto from './assets/journey/yanaka/cemetery.jpg'

// The spots near the stops, which have their own photos (from Wikimedia
// Commons, credited in the README).
import mizuInariPhoto from './assets/journey/waseda/mizu-inari.jpg'
import sosekiPhoto from './assets/journey/waseda/soseki-birthplace.jpg'
import okumaGardenPhoto from './assets/journey/waseda/okuma-garden.jpg'
import bashoAnPhoto from './assets/journey/waseda/basho-an.jpg'
import eiseiBunkoPhoto from './assets/journey/waseda/eisei-bunko.jpg'
import todenWasedaPhoto from './assets/journey/waseda/toden-waseda.jpg'

import {
  DEPARTURE, DISCOVERY, BUILD, DETOUR, PEAK, AFTERGLOW,
  ONE_DETOUR_NOTE, PEAK_CLOSE, BACK_TO_ROUTE,
} from './aiJourneys/parts.js'

const takadanobaba = {
  id: 'takadanobabaStation',
  name: 'Takadanobaba Station',
  summary: 'A busy station named after a shogun’s old riding ground.',
  photo: stationPhoto,
  photoAlt: 'A stand-in photo of a Tokyo station, borrowed from another journey',
  memory: 'Where the day began.',
  mapPlace: 'Takadanobaba Station',
  mapPoint: { lat: 35.71222222, lng: 139.70375 },
  travelMode: 'transit',
  travelMinutes: 0,
  stayMinutes: [5, 10],
  whileHere: {
    memory: 'Record a few seconds of the Astro Boy departure tune on your phone. You won’t hear it at any other station.',
    food: 'Takadanobaba is a student town famous for its ramen shops, if you want a bowl before you set off.',
    restroom: 'In the station.',
  },
  ...DEPARTURE,
  narration: [
    { kind: 'heading', text: 'The shogun’s riding ground' },
    { text: 'The name means “the riding ground at Takada”. In 1636 the shogun Tokugawa Iemitsu had one laid out here so his samurai could train on horseback, out where Edo gave way to fields. The station only borrowed the name, though. The real riding ground was about a kilometre east.' },
    { kind: 'heading', text: 'Astro Boy’s hometown' },
    { text: 'In Osamu Tezuka’s manga, Astro Boy was built right here, at the Ministry of Science in Takadanobaba, in April 2003. Tezuka’s studio is here too, so when 2003 came round for real, the station gave him a birthday present: his theme tune now sends off every Yamanote Line train.' },
    { kind: 'find', text: 'Under the railway bridge by the station, find Astro Boy in the long mural of Tezuka’s characters. Then listen for his tune as the next Yamanote Line train pulls out.' },
    { kind: 'heading', text: 'To the edge of Edo', thread: true },
    { text: 'Today’s walk follows the old edge of Edo, where the shogun’s city gave way to fields: a swordsman’s duel, a poet’s river and a clock tower. The real riding ground is on your way to the first stop, and it turns up more than once along the way.', thread: true },
    { className: 'narrationClose', text: 'The first stop is a quiet garden, about twenty minutes east on foot. Follow the map, and tap “I’m Here” when you reach Kansen-en.', thread: true },
  ],
}

const kansenen = {
  id: 'kansenen',
  name: 'Kansen-en Garden',
  summary: 'A quiet garden that was once a Tokugawa family’s retreat.',
  mapName: 'Kansen-en',
  photo: gardenPhoto,
  photoAlt: 'A stand-in photo of a garden pond, borrowed from another journey',
  memory: 'A quiet pond just off the main road.',
  mapPlace: 'Kansen-en Park, Shinjuku',
  mapPoint: { lat: 35.7117, lng: 139.7161 },
  travelMode: 'walking',
  distanceMeters: 1494,
  travelMinutes: 21,
  // How hard the walk here is: 'easy', 'moderate' or 'hard', and what it's like.
  effort: { level: 'easy', note: 'Gently downhill most of the way' },
  stayMinutes: [20, 30],
  whileHere: {
    do: 'Find a bench by the pond and sit a while: this was a lord’s private retreat, and it’s still one of the quietest corners of Shinjuku.',
    memory: 'Write down one sound you can hear in the garden, and one you can’t. The city is just outside the wall.',
    restroom: 'In the garden, with an accessible one.',
  },
  nearby: [
    {
      name: 'Mizu Inari Shrine',
      note: 'Next door, with Takada Fuji, a little Mount Fuji built in 1780 and said to be the oldest in Edo. It’s only open to climb two days a year, in July',
      meters: 173,
      photo: mizuInariPhoto,
      photoAlt: 'A stone path under the trees at Mizu Inari Shrine, lined with old stone monuments',
      mapPlace: 'Mizu Inari Shrine, Nishi-Waseda, Shinjuku, Tokyo',
      mapPoint: { lat: 35.7113566, lng: 139.7155545 },
    },
  ],
  ...DISCOVERY,
  narration: [
    { kind: 'heading', text: 'The sweet spring' },
    { text: 'Kansen-en means “the garden of the sweet spring”. It began as the country retreat of the Shimizu family, a branch of the Tokugawa shoguns, and the spring water here was said to be just right for making tea. Later it belonged to Waseda University, and since 1969 it’s been a park anyone can wander into.' },
    { kind: 'heading', text: 'A run to a duel' },
    { text: 'In 1694, on the shogun’s riding ground at Takadanobaba, close by, a young swordsman named Nakayama Yasubei came running across the city to stand beside his sworn uncle in a duel. Legend says he gulped a cup of sake on the way and cut down eighteen men. The real count was far smaller, but the story made him a hero, and as Horibe Yasubei he went on to be one of the Forty-Seven Ronin, the samurai of Japan’s most famous tale of revenge.' },
    { kind: 'find', text: 'Next door at Mizu Inari Shrine, find the stone monument to Yasubei. Its inscription starts with 堀部, Horibe, the name he took after the duel.' },
    { kind: 'heading', text: 'Yasubei’s riding ground', thread: true },
    { text: 'That’s the riding ground Takadanobaba Station is named for, and you crossed where it stood on the way here. Keep Yasubei and his cup of sake in mind: his story turns up again further along. So does the Shimizu family, whose retreat this was.', thread: true },
    { className: 'narrationClose', text: 'Take your time around the pond. Next, a shrine on a hill, about ten minutes south.', thread: true },
  ],
}

const murakamiLibrary = {
  id: 'murakamiLibrary',
  name: 'Haruki Murakami Library',
  mapName: 'Murakami Library',
  photo: libraryPhoto,
  photoAlt: 'A stand-in photo of an old building, borrowed from another journey',
  memory: 'Through the wooden tunnel of books.',
  teaser: 'Waseda’s library of Haruki Murakami’s books and records, through an arch of wood. A short walk across campus.',
  mapPlace: 'Waseda International House of Literature',
  mapPoint: { lat: 35.70986566, lng: 139.71992742 },
  travelMode: 'walking',
  // From Anahachiman. On to the Okuma Auditorium after, it's 251 m, so taking
  // it adds 275 m of walking to going straight there (`extraMeters`).
  distanceMeters: 663,
  travelMinutes: 9,
  extraMeters: 275,
  effort: { level: 'easy', note: 'Downhill from the shrine, then flat across campus' },
  stayMinutes: [30, 45],
  whileHere: {
    do: 'Take a book off the shelves and read a few pages. The library is free, and open to everyone.',
    memory: 'Write down the first line of whichever book you open, and keep it.',
    food: 'Orange Cat, the café in the basement, is open to everyone.',
    restroom: 'In the library.',
  },
  ...DETOUR,
  narration: [
    { kind: 'heading', text: 'A tunnel into the stories' },
    { text: 'This is Waseda’s library for Haruki Murakami, who started studying here in 1968. The architect, Kengo Kuma, made the way in a tunnel of wood, because that’s how he pictures Murakami’s stories: ordinary people slipping out of everyday life into somewhere stranger. Downstairs, an arch of wooden shelves curves over the stairs.' },
    { kind: 'heading', text: 'The long way through' },
    { text: 'Murakami took seven years to graduate. His first home in Tokyo was a student dorm up the hill by the Higo Hosokawa Garden, said to be the model for the one in Norwegian Wood. And before he finished, he had married and opened a jazz bar of his own.' },
    { kind: 'find', text: 'Find one of his books in a language you can’t read. The library has his work in around fifty languages.' },
    { kind: 'heading', text: 'Murakami’s old hill', thread: true },
    { text: 'That hill is where this walk ends, so you’ll be close to Murakami’s old dorm again before the day is out.', thread: true },
    BACK_TO_ROUTE,
  ],
}

const anahachiman = {
  id: 'anahachiman',
  name: 'Anahachiman Shrine',
  summary: 'A hillside shrine named for a Buddha found in a cave.',
  mapName: 'Anahachiman',
  photo: shrinePhoto,
  photoAlt: 'A stand-in photo of a red shrine, borrowed from another journey',
  memory: 'Up the steps to Anahachiman.',
  mapPlace: 'Anahachiman Shrine, Shinjuku',
  mapPoint: { lat: 35.70733333, lng: 139.71722222 },
  travelMode: 'walking',
  distanceMeters: 670,
  travelMinutes: 10,
  effort: { level: 'moderate', note: 'Uphill: a climb of about 20 metres, ending at the shrine on its hill' },
  stayMinutes: [15, 20],
  whileHere: {
    do: 'Pray the way people do at a shrine: ring the bell, bow twice, clap twice and bow once more. Then look out from the top of the steps.',
    memory: 'Ask at the shrine office for a goshuin, the shrine’s stamp and calligraphy written by hand: a keepsake many people collect.',
    food: 'Down at the crossroads, the streets toward the university are full of cheap student restaurants.',
  },
  nearby: [
    {
      name: 'Natsume Sōseki’s birthplace',
      note: 'A stone marks where the great novelist was born, at the foot of the slope his father named after the family: Natsume-zaka. The old sake shop beside it says it’s where the swordsman Horibe Yasubei stopped for a cup of sake on his way to a famous duel, in 1694',
      meters: 468,
      photo: sosekiPhoto,
      photoAlt: 'The tall stone pillar marking Natsume Sōseki’s birthplace, carved with Japanese characters',
      photoPosition: 'center 30%',
      mapPlace: '夏目漱石誕生之地, 喜久井町, 新宿区, 東京都',
      // Nearly: by exit 2 of Waseda Station on the Tozai Line, where the
      // marker stands (no map has its exact spot).
      mapPoint: { lat: 35.70535, lng: 139.72115 },
    },
  ],
  ...BUILD,
  detours: [murakamiLibrary],
  detoursNote: ONE_DETOUR_NOTE,
  narration: [
    { kind: 'heading', text: 'The cave in the name' },
    { text: 'Anahachiman means “the Hachiman of the cave”. The shrine is said to go back to 1062, but it got its name in 1641, when workers clearing this hillside found a cave with a small gilt Buddha inside.' },
    { kind: 'heading', text: 'A charm with strict rules' },
    { text: 'Every winter, from the solstice to early February, people queue here for Ichiyō Raifuku, a paper charm for money luck. It has to go up high on a wall at exactly midnight, on one of only three nights, facing that year’s lucky direction.' },
    { kind: 'find', text: 'At the crossroads below the shrine, find the sign that says 馬場下町, Babashita-chō. It means “the town below the riding ground”, after the shogun’s riding ground at Takadanobaba. It’s long gone, but the name stuck.' },
    { kind: 'heading', text: 'Still on Yasubei’s trail', thread: true },
    { text: 'That’s the riding ground from the station, where Yasubei ran to his duel, turning up again in the sign at the crossroads. Down the slope, by Natsume Sōseki’s birthplace, an old sake shop even says it’s where he stopped for his famous cup on the way.', thread: true },
    { className: 'narrationClose', text: 'The university is just across the road. There’s a library on the way, if you’d like a detour. Otherwise, head for the clock tower.', thread: true },
  ],
}

const okumaAuditorium = {
  id: 'okumaAuditorium',
  name: 'Okuma Auditorium',
  summary: 'Waseda’s symbol, with a clock tower that stands for a 125-year life.',
  photo: auditoriumPhoto,
  photoAlt: 'A stand-in photo of a Tokyo street, borrowed from another journey',
  memory: 'Under the clock tower at Waseda.',
  mapPlace: 'Okuma Auditorium, Waseda University',
  mapPoint: { lat: 35.70888889, lng: 139.72166667 },
  travelMode: 'walking',
  distanceMeters: 639,
  travelMinutes: 9,
  effort: { level: 'easy', note: 'Downhill from the shrine, then flat into the campus' },
  stayMinutes: [20, 30],
  whileHere: {
    do: 'Walk round to Okuma Garden, behind the auditorium, and look back at the clock tower from the lawn.',
    memory: 'Take your photo from the front with the clock tower behind you: the classic Waseda picture.',
    food: 'The streets around the main gate are full of cheap student restaurants and cafés.',
  },
  nearby: [
    {
      name: 'Okuma Garden',
      note: 'A lawn and garden right behind the auditorium',
      meters: 97,
      photo: okumaGardenPhoto,
      photoAlt: 'The lawn and trees of Okuma Garden, with the Okuma Auditorium’s clock tower behind',
      mapPlace: 'Okuma Garden, Waseda University, Shinjuku, Tokyo',
      mapPoint: { lat: 35.7095718, lng: 139.7220692 },
    },
  ],
  ...PEAK,
  narration: [
    { kind: 'heading', text: '125, for a reason' },
    { text: 'This is the Okuma Auditorium, the symbol of Waseda. Its founder, Okuma Shigenobu, believed anyone who looked after themselves could live to 125. So when the hall was finished in 1927, five years after his death, its clock tower was built 125 shaku tall, about 38 metres: one shaku for every year.' },
    { kind: 'heading', text: 'The man who kept going' },
    { text: 'Okuma founded the school in 1882. Seven years later, while he was foreign minister, a man threw a bomb at his carriage, and he lost a leg. He carried on anyway, and went on to be prime minister twice, the second time at 76.' },
    { kind: 'find', text: 'Find Okuma himself: a statue of him in his university robe, on the main campus just across the road.' },
    { kind: 'heading', text: 'People who kept going', thread: true },
    { text: 'You made it. This is what the day was building toward. Yasubei ran across the city to stand beside his sworn uncle, and nearly two hundred years later, Okuma lost a leg and carried on. One stop is left: a lord’s garden, by a poet’s river.', thread: true },
    PEAK_CLOSE,
  ],
}

const higoHosokawa = {
  id: 'higoHosokawa',
  name: 'Higo Hosokawa Garden',
  summary: 'A garden that became a lord’s family home in Tokyo.',
  mapName: 'Higo Hosokawa',
  photo: hosokawaPhoto,
  photoAlt: 'A stand-in photo of a green path, borrowed from another journey',
  memory: 'The day settling by the pond.',
  mapPlace: 'Higo Hosokawa Garden',
  mapPoint: { lat: 35.713043, lng: 139.722625 },
  travelMode: 'walking',
  distanceMeters: 735,
  travelMinutes: 11,
  effort: { level: 'easy', note: 'Mostly flat, with a short rise into the garden at the end' },
  stayMinutes: [30, 45],
  whileHere: {
    do: 'Walk the path round the pond, then up the wooded slope behind it for the view back over the garden.',
    memory: 'Go home on the Toden streetcar, from the end of the line a short walk away: Tokyo’s last old streetcar, rattling past the houses.',
    restroom: 'In the garden, with an accessible one and baby-changing.',
  },
  nearby: [
    {
      name: 'Eisei Bunko Museum',
      note: 'The Hosokawa family’s art collection, just up the hill',
      meters: 70,
      photo: eiseiBunkoPhoto,
      photoAlt: 'The pale walls of the Eisei Bunko Museum among autumn trees',
      mapPlace: 'Eisei Bunko Museum, Mejirodai, Bunkyo, Tokyo',
      mapPoint: { lat: 35.7131093, lng: 139.7233554 },
    },
    {
      name: 'Sekiguchi Bashō-an',
      note: 'Where Bashō is said to have lived by the river, now a small, quiet garden on the slope',
      meters: 190,
      photo: bashoAnPhoto,
      photoAlt: 'The old wooden gate of Sekiguchi Bashō-an, under a tiled roof',
      mapPlace: 'Sekiguchi Basho-an, Sekiguchi, Bunkyo, Tokyo',
      mapPoint: { lat: 35.7120836, lng: 139.7236631 },
    },
    {
      name: 'Toden Waseda stop',
      note: 'The end of the line for the Toden Arakawa Line, the last of Tokyo’s old streetcars',
      meters: 577,
      photo: todenWasedaPhoto,
      photoAlt: 'A green Toden streetcar pulling in at Waseda, the end of the line',
      photoPosition: 'center 40%',
      mapPlace: 'Waseda Station, Toden Arakawa Line, Shinjuku, Tokyo',
      mapPoint: { lat: 35.71183333, lng: 139.71888889 },
    },
  ],
  ...AFTERGLOW,
  narration: [
    { kind: 'heading', text: 'A lord’s garden' },
    { text: 'This started out as a retreat for the Shimizu branch of the Tokugawa family. Near the end of the Edo era it passed to the Hosokawa, the lords of Higo, far away in Kyushu, and it later became their main home in Tokyo. The family is still well known: one of them, Hosokawa Morihiro, became prime minister in 1993.' },
    { kind: 'heading', text: 'The poet by the river' },
    { text: 'Just outside the south gate is Bashō-an. The haiku poet Matsuo Bashō lived here from 1677 for about three years, helping with work on the Kanda aqueduct, which carried this river’s water into Edo. A few years later he wrote his most famous poem: an old pond, a frog jumping in, the sound of water.' },
    { kind: 'find', text: 'Find Shōseikaku, the old wooden house in the garden, built for the Hosokawa family about a hundred years ago. If it’s open, you can sit inside with a bowl of matcha.' },
    { kind: 'heading', text: 'The quiet edge of Edo', thread: true },
    { text: 'You’ve met the Shimizu family before: Kansen-en, the first stop, was their retreat too. A swordsman’s duel, a clock tower, and now a poet’s river. In Bashō’s day, all this was the quiet edge of Edo.', thread: true },
    { className: 'narrationClose', text: 'That’s the walk. Find a spot by the pond and let the day settle.', thread: true },
  ],
}

export default {
  id: 'wasedaTest',
  // Put together with AI, like the journeys in aiJourneys/, though its stops
  // have exact spots: shows the AI GENERATED tag on Home.
  aiMade: true,
  // Named for what it's about rather than as a test, so trying it out feels
  // like the real thing.
  name: 'The Edge of Old Edo',
  location: 'WASEDA · TOKYO, JAPAN',
  city: 'Shinjuku',
  photo: auditoriumPhoto,
  photoAlt: okumaAuditorium.photoAlt,
  blurb: 'A swordsman’s duel, a poet’s river and a clock tower, where Edo once ended.',
  walking: 'Easy walking',
  stops: '~5 stops',
  difficulty: 'Easy',
  experienceLevel: 'localDiscovery',
  // One of the four journeys being readied for changing its steps (see
  // storyThread.js): Get Ready shows EDIT JOURNEY, which for now says it's
  // coming soon.
  editable: true,
  // When its places are open, for today's hours on Get Ready (openingHours.js
  // says how to write them), in the journey's own time zone.
  timeZone: 'Asia/Tokyo',
  openingHours: {
    'Kansen-en Garden': '07:00-19:00; Nov-Feb 07:00-17:00',
    'Mizu Inari Shrine': 'unknown',
    'Anahachiman Shrine': 'unknown',
    // Also closes on some other days, and at short notice in bad weather.
    'Haruki Murakami Library': '10:00-17:00; We off',
    'Natsume Sōseki’s birthplace': '24/7',
    // Seen from outside. The campus is closed to visitors on entrance-exam days.
    'Okuma Auditorium': '24/7',
    // Only on days the university has classes, and not in bad weather.
    'Okuma Garden': 'Mo-Sa 09:00-16:30; Apr-Sep Mo-Sa 09:00-17:00',
    'Higo Hosokawa Garden': { hours: '09:00-17:00; Nov-Jan 09:00-16:30; Dec 28-Jan 04 off', lastEntry: 30 },
    // Also closed between exhibitions and over New Year.
    'Eisei Bunko Museum': { hours: 'Tu-Su 10:00-16:30', lastEntry: 30 },
    'Sekiguchi Bashō-an': 'We-Su 10:00-12:00,13:00-16:00',
    'Toden streetcar': '05:00-23:00',
  },
  // Transportation & parking, short, for Get Ready (GettingThere.jsx says how
  // to write it): 100 words at most. The Details tab keeps the full list.
  transport: {
    ways: ['Train', 'Subway', 'Streetcar', 'Car'],
    transit: [
      {
        name: 'JR Yamanote Line',
        detail: 'To Takadanobaba, where the walk starts. The Tozai and Seibu Shinjuku Lines stop there too.',
        price: 'From ¥160',
      },
      {
        name: 'Tozai Line back',
        detail: 'From Waseda Station, 15 minutes from the end, one stop to Takadanobaba.',
        price: '¥180',
      },
      { name: 'Toden streetcar', detail: 'Waseda stop, 7 minutes from the end.', price: '¥170' },
    ],
    parking: [
      {
        name: 'Coin parking near Waseda',
        detail: 'By the university, mid-walk. The gardens and the library have none.',
        price: '¥400–600 an hour',
      },
    ],
  },
  experiences: ['Hidden Gems', 'Cultural', 'Historical', 'Interactive'],
  departure: takadanobaba,
  discovery: kansenen,
  build: anahachiman,
  peak: okumaAuditorium,
  afterglow: higoHosokawa,
  startArea: 'Takadanobaba, Tokyo, Japan',
  // For Weather & Best Time to Go on See Your Journey (BestTime.jsx): the
  // best season and time of day to go, and why. Today's weather there is
  // looked up when it's shown.
  bestTime: {
    season: 'Mid–late fall',
    seasonNote: 'For the yellow ginkgo trees around Waseda, and good weather.',
    timeOfDay: 'During daylight hours',
  },
  // For Before You Go on See Your Journey (BeforeYouGo.jsx, which explains
  // the shape). Checked in November 2026 against the places' own pages:
  // Shinjuku City's for Kansen-en, Bunkyo City's and the garden's own for the
  // Higo Hosokawa Garden, Bashō-an and the Eisei Bunko Museum, Waseda's for
  // the Murakami Library and Okuma Garden, and Toei's for the streetcar fare.
  beforeYouGo: {
    checked: 'December 2026',
    bring: [
      'Comfortable shoes. It’s mostly pavement, but there are stone steps up to Anahachiman, and uneven paths in the gardens.',
      'A Suica or PASMO card (or one on your phone) for the train back, and some cash.',
      'Water, though there are vending machines all along the way.',
      'A bag for your rubbish: Tokyo has very few public bins.',
      'A hat and sunscreen in summer, an umbrella in the rainy season (June to mid-July), and a warm layer in winter.',
    ],
    costs: [
      'The walk itself is free: there’s no charge for Kansen-en, Anahachiman, the Murakami Library, Okuma Garden or the Higo Hosokawa Garden.',
      { lead: 'Café Tsubaki', text: 'Matcha and Japanese sweets, inside Shōseikaku in the Higo Hosokawa Garden, from 10 AM (last orders at 4 PM).' },
      { lead: 'Eisei Bunko Museum', text: '¥1,000, ¥800 for over-70s and ¥500 for high school and university students. Free up to junior high school age. Some exhibitions are priced differently.' },
      { lead: 'Toden streetcar', text: '¥170 a ride, or ¥168 with an IC card, if you take it from Waseda.' },
      'Bring some cash for offerings and charms at Anahachiman: shrines usually only take cash.',
    ],
    getting: [
      'Start at Takadanobaba Station, on the JR Yamanote Line, the Tokyo Metro Tozai Line and the Seibu Shinjuku Line.',
      'The walk ends at the Higo Hosokawa Garden, about 2 km from where it starts. To get back, walk about 15 minutes to Waseda Station and take the Tozai Line one stop to Takadanobaba.',
      'Also near the end: the Toden streetcar’s Waseda stop (about 7 minutes on foot) and Edogawabashi Station on the Yurakucho Line (about 15 minutes).',
      'There’s no parking at the gardens or the library, so come by train if you can. If you drive, use a paid coin parking lot.',
      'Kansen-en has one parking space for wheelchair users. Call the East Parks Office (03-5361-2451) to book it before you come.',
    ],
    access: [
      'It’s mostly city pavements and campus paths, with a climb of about 20 metres to Anahachiman Shrine. The way up from the crossroads is a flight of stone steps, with handrails.',
      { lead: 'Higo Hosokawa Garden', text: 'The wooded slope behind the pond is steep, with lots of steps, and hard going in a wheelchair. There’s an elevator, an accessible restroom and baby-changing facilities.' },
      'Strollers are fine on the streets and the campus, but the steps at Anahachiman and the wooded slope in the Higo Hosokawa Garden are hard going.',
      'Restrooms are at Takadanobaba Station, Kansen-en (with an accessible one) and the Higo Hosokawa Garden.',
    ],
    restrictions: [
      { lead: 'Kansen-en', text: '7 AM–7 PM, or to 5 PM from November to February.' },
      { lead: 'Mizu Inari Shrine', text: 'No set hours are published. Go in daylight, while Kansen-en next door is open.' },
      { lead: 'Anahachiman Shrine', text: 'Open every day. Go during the day, when the shrine office is open for charms and seals.' },
      { lead: 'Haruki Murakami Library', text: '10 AM–5 PM. Closed on Wednesdays and some other days, and it can close at short notice in bad weather, so check its calendar.' },
      { lead: 'Natsume Sōseki’s birthplace', text: 'A stone marker by the street, so any time works.' },
      { lead: 'Okuma Auditorium', text: 'You see it from the outside, any day the campus is open. Inside only opens for events and booked campus tours. The campus is closed to visitors on entrance-exam days in February.' },
      { lead: 'Okuma Garden', text: 'Only open on days the university has classes, and not in bad weather: 9 AM–4:30 PM, or to 5 PM from April to September.' },
      { lead: 'Higo Hosokawa Garden', text: '9 AM–5 PM, or to 4:30 PM from November to January, with last entry 30 minutes before closing. Closed December 28–January 4.' },
      { lead: 'Eisei Bunko Museum', text: '10 AM–4:30 PM, last entry 4 PM. Closed on Mondays (or the next weekday, after a holiday Monday), between exhibitions and over New Year.' },
      { lead: 'Sekiguchi Bashō-an', text: '10 AM–4 PM, closed noon–1 PM. Closed on Mondays and Tuesdays.' },
      { lead: 'Toden streetcar', text: 'Runs from about 5 AM to 11 PM.' },
    ],
    rules: [
      { lead: 'Haruki Murakami Library', text: 'Photos are fine, but not videos or close-ups of the books.' },
      { lead: 'Higo Hosokawa Garden', text: 'No pets.' },
    ],
    tips: [
      'For the best chance of finding everything open, go on a Thursday, Friday or Saturday while the university has classes, and set off by late morning, to reach the Higo Hosokawa Garden well before it closes.',
      'From 10 AM to 4 PM (but not on Mondays), a gate in the Higo Hosokawa Garden leads straight up to the Eisei Bunko Museum.',
      'Late in November, the Higo Hosokawa Garden opens in the evenings for Higo Akari, when the autumn leaves are lit up. It’s a separate, paid entry (¥500 in 2026), and the dates change every year.',
      'The Murakami Library’s basement café, Orange Cat, is open to everyone. If you’re only there for coffee, go in by the basement entrance.',
      'From the winter solstice to early February, expect queues at Anahachiman for the Ichiyō Raifuku charm, especially on the solstice itself.',
      'In early November, the Waseda Festival fills the campus with crowds for a weekend.',
    ],
  },
  match: {
    moods: { Peaceful: 70, Adventurous: 30, Romantic: 50, Curious: 70, Playful: 40, Cultural: 80 },
    with: { Solo: 90, Couple: 75, Family: 60, 'Friends / Group': 70 },
    preferences: {
      'Pet friendly': 40, 'Avoid alcohol': 85, 'More nature': 50, 'Food stops': 40,
      Coastal: 5, 'More urban': 80, 'Hiking involved': 5, 'Budget friendly': 95,
    },
  },
  description: [
    'Long before the students came, this corner of Tokyo was the edge of Edo. There was a riding ground here, and in 1694 a young swordsman ran across the city to stand beside his uncle in a duel on it, and walked away a legend. Down by the river, Bashō, the great haiku poet, is said to have spent a few years working on the city’s water supply.',
    'This walk strings those stories together: a garden fed by a spring, a shrine on a hill with a cave in its name, the clock tower of a university founded by a man who lost a leg to an assassin’s bomb and kept going, and a lord’s garden by the river to end the day. Once you know them, you’ll never walk these streets the same way again.',
  ],
  // Why It's Cool on the journey's page (JourneyPage.jsx), after the
  // description: in a sentence each, what you'll discover, why it matters,
  // and what it feels like. It's what gives the journey the new page.
  whyCool: {
    discovery: 'The far edge of old Edo, still hiding in plain sight among today’s student streets.',
    significance: 'Meet the swordsman, the poet and the statesman who left their mark on this corner of Tokyo.',
    feeling: 'A slow, peaceful wander through quiet gardens and old streets, with a story around every corner.',
  },
  route: [takadanobaba, kansenen, anahachiman, okumaAuditorium, higoHosokawa],
  wrapUp: {
    heading: 'You made it.',
    message: 'That was Takadanobaba and Waseda, on foot. Whatever you took from the walk, it’s yours now.',
    summary: 'You started at Takadanobaba Station, walked to the pond at Kansen-en, climbed up to Anahachiman, stood under the clock tower of the Okuma Auditorium, and finished in the Higo Hosokawa Garden.',
  },
}
