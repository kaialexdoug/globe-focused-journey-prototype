// What to do at each stop of In the Shadow of Fuji, for While You're Here
// (whileHere.js says how these are written, and how they're picked). It's the
// first journey with suggestions like this: every one was looked up in
// December 2026, and its `sources` are where (19–20 Dec 2026). Nobody from
// Unfold has stood there yet.
//
// What we couldn't confirm says so in its own words, or is left out. The old
// tips these took over from are in git (aiJourneys/fujiyoshida.js, before
// 20 Dec 2026). One of them was wrong: it sent you to the station's restrooms,
// which the town asks people going to the pagoda not to use.

import deckPhoto from '../assets/journey/fujiyoshida/photo-spot-deck.jpg'
import streetPhoto from '../assets/journey/fujiyoshida/photo-spot-street.jpg'
import toriiPhoto from '../assets/journey/fujiyoshida/photo-spot-torii.jpg'

// The same on all of them.
const FUJI = { journeyId: 'fujiyoshida', checked: '2026-12-20', status: 'published' }

const station = { ...FUJI, stopId: 'shimoyoshida', stage: 'departure' }
const street = { ...FUJI, stopId: 'honchoDori', stage: 'discovery' }
const shrine = { ...FUJI, stopId: 'arakuraShrine', stage: 'build' }
const oldShrine = { ...FUJI, stopId: 'kitaguchiHongu', stage: 'detour' }
const pagoda = { ...FUJI, stopId: 'chureito', stage: 'peak' }
const lake = { ...FUJI, stopId: 'lakeKawaguchi', stage: 'afterglow' }

// Where things were looked up more than once.
const STATION_PAGE = 'https://fujiyoshida.net/spot/index.php?p=59'
const PARK_PAGE = 'https://fujiyoshida.net/spot/12'
const PARK_GUIDE = 'https://www.yamanashi-kankou.jp/kankou/spot/p1_4919.html'
const ARAKURA_STORY = 'https://www.gltjp.com/en/directory/item/15585/'
const INFO_CENTER = 'https://www.gltjp.com/en/directory/item/18017/'
const HONGU_PAGE = 'https://fujiyoshida.net/spot/index.php?p=23'
const MAP = 'https://www.openstreetmap.org'

export default [
  // --- Shimoyoshida Station ---
  {
    ...station,
    id: 'fuji-station-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Before you set off, find the waiting room’s benches. Their backs follow the ridgeline of Mount Fuji.',
    sources: [STATION_PAGE],
  },
  {
    ...station,
    id: 'fuji-station-lead-family',
    lead: true,
    category: 'familyMission',
    groups: ['Family'],
    body: 'There’s a Mount Fuji hiding inside the station. Who can spot it first? (Clue: you can sit on it.)',
    sources: [STATION_PAGE],
  },
  {
    ...station,
    id: 'fuji-station-building',
    category: 'lookCloser',
    title: 'A small station with a famous double',
    body: 'The station opened in 1929, and was made over in 1951 to look like Nagoya Station. The designer Eiji Mitooka gave it the look it has now in 2009. Step back outside to see the whole front, then look up at the ceiling inside.',
    sources: [STATION_PAGE],
  },
  {
    ...station,
    id: 'fuji-station-practical',
    category: 'goodToKnow',
    title: 'Restrooms and tickets',
    body: 'The restrooms here are meant for train passengers, and the town asks people heading for the pagoda to leave them free. The next public ones are a few minutes’ walk on, near Honcho-dori. The ticket window is open 8 AM–5:30 PM.',
    sources: [STATION_PAGE, PARK_PAGE, MAP],
  },

  // --- Honcho-dori ---
  {
    ...street,
    id: 'fuji-street-lead',
    lead: true,
    category: 'culturalMoment',
    body: 'Before you look for the photo, walk a block with the mountain ahead of you, the way the pilgrims did.',
    sources: ['https://tabi-mag.jp/yn0410/'],
  },
  {
    ...street,
    id: 'fuji-street-lead-family',
    lead: true,
    category: 'familyMission',
    groups: ['Family'],
    body: 'There’s a rubber stamp to collect at the tourist information center by the crossing. Find it, and press it in a notebook.',
    sources: [INFO_CENTER],
  },
  {
    ...street,
    id: 'fuji-street-lead-curious',
    lead: true,
    category: 'hiddenDiscovery',
    moods: ['Curious'],
    body: 'Turn down one of the side streets to the west. This was once one of the busiest nights out in the region.',
    sources: ['https://tabi-mag.jp/yn0410/'],
  },
  {
    ...street,
    id: 'fuji-street-photo-spot',
    category: 'photoSpot',
    title: 'Fuji at the end of the street',
    body: 'The old shopping street, with its lamps and wires, and the whole mountain filling the sky behind it.',
    photo: {
      src: streetPhoto,
      alt: 'Honcho-dori’s old street lamps and shop signs, with snow-covered Mount Fuji filling the sky at the end of the road',
      author: 'Vitor Nisida',
      license: 'Public domain',
      licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
      source: 'https://commons.wikimedia.org/wiki/File:-i---i-_(53075360917).jpg',
    },
    guide: {
      stand: 'On the pavement near the Honcho 2-chome crossing, by the tourist information center. Never in the road: photos from the roadway aren’t allowed, and there are guards at the crossing.',
      face: 'South-southwest, straight up the street toward Fuji.',
      frame: 'Hold your phone upright. Let the street lamps lead in along one side, with the mountain over the rooftops.',
      camera: 'Zoom in as far as your phone does cleanly, 3× or more. It’s the zoom that makes Fuji look so big. From a wide shot, it’s much smaller.',
      light: 'A clear morning. Later in the day, the mountain is often behind cloud.',
      access: 'Flat pavement, but it’s narrow, and people live and work here. Keep the shop doors and the way past clear.',
    },
    // No pin: the places this photo and ones like it were taken don't agree
    // with the shops you can see in them, so there's no spot we can vouch for.
    sources: [INFO_CENTER, 'https://tabi-mag.jp/yn0410/', 'https://commons.wikimedia.org/wiki/File:-i---i-_(53075360917).jpg'],
  },
  {
    ...street,
    id: 'fuji-street-road',
    category: 'lookCloser',
    title: 'The pilgrims’ road',
    body: 'This street has another name: Fujimichi, the road to Fuji, which pilgrims took to the mountain. Later, the town’s wholesalers lined the streets to the east of it, and bars and restaurants the ones to the west. About a hundred of those are still there.',
    sources: ['https://tabi-mag.jp/yn0410/'],
  },
  {
    ...street,
    id: 'fuji-street-udon',
    category: 'tasteLocal',
    title: 'Yoshida udon',
    body: 'The town’s own noodles, thick and very firm, in a miso and soy broth with cabbage. Stir in some suridane, a spicy paste of sesame and chilli that each shop makes its own way. It often comes with horse meat, so ask if you’d rather not.',
    time: 'Most shops only open for lunch, from about 10 AM to 2 PM.',
    sources: [
      'https://www.mlit.go.jp/tagengo-db/en/R1-00165.html',
      'https://www.maff.go.jp/j/keikaku/syokubunka/traditional-foods/menu/yosidano_udon.html',
    ],
  },
  {
    ...street,
    id: 'fuji-street-practical',
    category: 'goodToKnow',
    title: 'Tourist information and restrooms',
    body: 'The Shimoyoshida Tourist Information Center is right by the crossing, with free Wi-Fi and staff who speak English. It has no restroom: the nearest public ones are at the Miyagawa Bridge South car park, about 2 minutes’ walk away.',
    time: 'Open 9 AM–5 PM (June–August 9:30 AM–6 PM). Closed December 31–January 2.',
    sources: [INFO_CENTER],
  },

  // --- Arakura Fuji Sengen Shrine ---
  {
    ...shrine,
    id: 'fuji-shrine-lead',
    lead: true,
    category: 'culturalMoment',
    body: 'Pause here before the stairs. After Fuji erupted in 807, an imperial envoy came to this shrine to pray for the mountain to be calm.',
    sources: [ARAKURA_STORY],
  },
  {
    ...shrine,
    id: 'fuji-shrine-lead-family',
    lead: true,
    category: 'familyMission',
    groups: ['Family'],
    body: 'Count the steps together on the way up. The town says there are 398. Do you all get the same number?',
    sources: [PARK_PAGE],
  },
  {
    ...shrine,
    id: 'fuji-shrine-lead-adventurous',
    lead: true,
    category: 'exploreMore',
    moods: ['Adventurous'],
    body: 'There’s a gentler path up, but take the stairs: 398 of them, and the pagoda at the top.',
    sources: [PARK_PAGE, PARK_GUIDE],
  },
  {
    ...shrine,
    id: 'fuji-shrine-photo-spot',
    category: 'photoSpot',
    title: 'Fuji through the red torii',
    body: 'The shrine’s great red gate, with the mountain framed inside it. It’s behind you as you walk in, so it’s easy to miss.',
    photo: {
      src: toriiPhoto,
      alt: 'The great red torii of Arakura Fuji Sengen Shrine at dusk, with stone lanterns lit and snow-capped Mount Fuji framed inside the gate',
      author: 'Giuseppe Milo',
      license: 'CC BY 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
      source: 'https://commons.wikimedia.org/wiki/File:Giuseppe_Milo_-_Mount_Fuji_2018-01-07.jpg',
    },
    guide: {
      stand: 'Inside the shrine grounds, a few steps past the big red torii at the top of the first stone steps. Then turn around.',
      face: 'Back out through the gate, toward the town and Fuji.',
      frame: 'Keep both posts in the picture, and move left or right until the mountain sits between them.',
      camera: 'Use the wide lens, held level, so the gate fits without leaning.',
      light: 'Early in the morning, before the crowds. This one was taken just after 8 AM in January.',
      access: 'Stone steps up from the street. Stand to one side of the path, as people are on their way to pray.',
    },
    // No pin: the photo has no exact place with it, so it's by the gate.
    sources: [ARAKURA_STORY, 'https://commons.wikimedia.org/wiki/File:Giuseppe_Milo_-_Mount_Fuji_2018-01-07.jpg'],
  },
  {
    ...shrine,
    id: 'fuji-shrine-plaque',
    category: 'culturalMoment',
    title: 'The greatest mountain',
    body: 'Look for the characters 三國第一山: the greatest mountain in the three countries. The story goes that Emperor Heizei gave the shrine the title after the prayers of 807, written in his own hand, along with its red torii.',
    sources: [ARAKURA_STORY, 'https://commons.wikimedia.org/wiki/File:Sangokudaiitisan_Arakura_Fujisengenjinja_gaku.jpg'],
  },
  {
    ...shrine,
    id: 'fuji-shrine-goshuin',
    category: 'memoryKeeping',
    title: 'A page from the shrine',
    body: 'Ask at the shrine office for a goshuin: the shrine’s stamp, with its name written by hand. We couldn’t confirm the office’s hours, so stop by on your way up in case it’s closed when you’re back.',
    sources: ['https://www.yamanashi-kankou.jp/rekitabi/jisha/spot/303.html'],
  },
  {
    ...shrine,
    id: 'fuji-shrine-practical',
    category: 'goodToKnow',
    title: 'Two ways up, and restrooms',
    body: 'The stairs have a handrail all the way. If you’d rather not take them, a sloping path winds up to the pagoda instead. There are free restrooms by the shrine, one of them accessible.',
    time: 'About 15–20 minutes up by the sloping path.',
    access: 'The slope has no stairs, but it’s uphill all the way.',
    sources: [PARK_PAGE, PARK_GUIDE, MAP],
  },

  // --- Kitaguchi Hongu Fuji Sengen Shrine (the detour) ---
  {
    ...oldShrine,
    id: 'fuji-hongu-lead',
    lead: true,
    category: 'culturalMoment',
    body: 'Find the water basin with the dragon, and rinse your hands. The water is snowmelt from Mount Fuji.',
    sources: [HONGU_PAGE],
  },
  {
    ...oldShrine,
    id: 'fuji-hongu-couple',
    category: 'momentTogether',
    groups: ['Couple'],
    title: 'The married cypress',
    body: 'One of the two sacred trees beside the hall is the Meoto Hinoki, the “married cypress”. Find it, and stand under it together for a minute.',
    sources: [HONGU_PAGE],
  },
  {
    ...oldShrine,
    id: 'fuji-hongu-torii',
    category: 'lookCloser',
    title: 'A giant gate and a giant cedar',
    body: 'The wooden torii is almost 18 metres tall, one of the biggest in Japan. Then look for the Fuji Taro cedar beside the hall: it’s about 1,000 years old.',
    sources: [HONGU_PAGE, 'https://www.mlit.go.jp/tagengo-db/en/R2-00110.html'],
  },
  {
    ...oldShrine,
    id: 'fuji-hongu-trail',
    category: 'hiddenDiscovery',
    title: 'Where the climb begins',
    body: 'Near the halls, look for the signpost to the Yoshida Trail, the old way up Fuji. It starts just beyond, in the trees. Take the first few steps, then come back: the rest is a climb for another day, with the right gear.',
    sources: [HONGU_PAGE, MAP],
  },
  {
    ...oldShrine,
    id: 'fuji-hongu-practical',
    category: 'goodToKnow',
    title: 'Hours and restrooms',
    body: 'There are restrooms and a free car park. The paths under the cedars are gravel.',
    time: 'Open 8:30 AM–5 PM.',
    sources: [HONGU_PAGE],
  },

  // --- Chureito Pagoda ---
  {
    ...pagoda,
    id: 'fuji-pagoda-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Before taking out your camera, spend a minute taking in the view.',
    sources: [],
  },
  {
    ...pagoda,
    id: 'fuji-pagoda-lead-couple',
    lead: true,
    category: 'momentTogether',
    groups: ['Couple'],
    body: 'Leave the camera in your bag for a minute, and take in the view side by side first.',
    sources: [],
  },
  {
    ...pagoda,
    id: 'fuji-pagoda-lead-family',
    lead: true,
    category: 'familyMission',
    groups: ['Family'],
    body: 'Look at the view for one minute, then everyone close your eyes. Who remembers the most?',
    sources: [],
  },
  {
    ...pagoda,
    id: 'fuji-pagoda-photo-spot',
    category: 'photoSpot',
    title: 'The iconic Fuji composition',
    body: 'The red pagoda, the town and Mount Fuji, all in one picture.',
    photo: {
      src: deckPhoto,
      alt: 'The red Chureito Pagoda on the right, with the town below and Mount Fuji rising on the left, over autumn leaves',
      author: 'Supanut Arunoprayote',
      license: 'CC BY 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
      source: 'https://commons.wikimedia.org/wiki/File:Chureito_Pagoda_and_Mount_Fuji_20241022.jpg',
    },
    guide: {
      stand: 'On the viewing deck just above the pagoda, at the railing, where you can see all of the roofs.',
      face: 'South-southwest, over the pagoda toward Fuji.',
      frame: 'Put the pagoda on the right and Fuji on the left, with the town between them. Leave some sky above the spire.',
      camera: 'Your phone’s normal lens (1×) is about right, held sideways. Tap on Fuji so it isn’t washed out.',
      light: 'Morning, when the sun is on the mountain. Fuji is clearest early on autumn and winter mornings.',
      access: 'The deck gets busy, so take your photo, then let the next people in. Tripods have been banned there in the cherry blossom season.',
    },
    // Where you stand: on the deck itself, not the pagoda (whose pin is the
    // stop's own), from OpenStreetMap. About 30 photos on Wikimedia Commons
    // were taken within 30 metres of it. Google Maps' label, Arakurayama
    // Sengen Park Observatory, is another lookout, 70 metres further up.
    place: {
      name: 'Observation deck',
      point: { lat: 35.501351, lng: 138.801562 },
      from: 'OpenStreetMap, checked against photos taken there',
      checked: '2026-12-20',
      approach:
        'At the pagoda, go past the side of it and follow the path up by the restrooms. The viewing deck is just above the pagoda. If you reach the Fuji Panorama deck, you’ve gone too far up. Stay on the path and behind the railings: it’s a steep hillside.',
    },
    sources: [
      PARK_PAGE,
      PARK_GUIDE,
      'https://www.yamanashi-kankou.jp/special/arakurayama_sakura.html',
      'https://traveljapan47.net/archives/1865/',
      MAP,
      'https://commons.wikimedia.org/wiki/File:Chureito_Pagoda_and_Mount_Fuji_20241022.jpg',
    ],
  },
  {
    ...pagoda,
    id: 'fuji-pagoda-memorial',
    category: 'lookCloser',
    title: 'The memorial’s meaning',
    body: 'The pagoda isn’t part of a temple. It’s the Fujiyoshida Cenotaph, built in the early 1960s to remember the people of this town who died in war. Give them a quiet moment before you go on up.',
    sources: [PARK_PAGE, 'https://www.mlit.go.jp/tagengo-db/en/R1-00137.html'],
  },
  {
    ...pagoda,
    id: 'fuji-pagoda-photo-memory',
    category: 'photoMemory',
    title: 'Capture a moment for yourself',
    body: 'You’ll have the famous photo. Now take one that’s only yours: the face you made when you saw it, or your shoes after all those steps.',
    sources: [],
  },
  {
    ...pagoda,
    id: 'fuji-pagoda-photo-memory-couple',
    category: 'photoMemory',
    groups: ['Couple'],
    title: 'One of the two of you',
    body: 'Once you have the famous photo, ask someone to take one of you both looking at the mountain, not at the camera.',
    sources: [],
  },
  {
    ...pagoda,
    id: 'fuji-pagoda-practical',
    category: 'goodToKnow',
    title: 'Stairs and practical information',
    body: 'It’s free and open day and night, and the pagoda is usually lit from dusk until about 9:50 PM. There are restrooms and drinking water by the path up to the deck.',
    access: 'A sloping path avoids the 398 steps, but we couldn’t confirm a way onto the deck without any steps.',
    sources: [PARK_PAGE, PARK_GUIDE, MAP],
  },

  // --- Lake Kawaguchi ---
  {
    ...lake,
    id: 'fuji-lake-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Put your phone away, and give the lake ten quiet minutes.',
    sources: [],
  },
  {
    ...lake,
    id: 'fuji-lake-lead-couple',
    lead: true,
    category: 'momentTogether',
    groups: ['Couple'],
    body: 'Before you look back at any photos, each name the moment from today you’d keep.',
    sources: [],
  },
  {
    ...lake,
    id: 'fuji-lake-lead-together',
    lead: true,
    category: 'memoryKeeping',
    groups: ['Family', 'Friends / Group'],
    body: 'Go round the group: what was everyone’s favourite view of Fuji today?',
    sources: [],
  },
  {
    ...lake,
    id: 'fuji-lake-north-shore',
    category: 'exploreMore',
    title: 'Fuji across the water',
    body: 'For the view over the lake, and Fuji’s reflection on a still day, go to Oishi Park on the north shore. Take the Red Line bus from Kawaguchiko Station to Kawaguchiko Natural Living Center.',
    time: 'About 25 minutes each way by bus. Check the last bus back before you go.',
    sources: ['https://www.mlit.go.jp/tagengo-db/en/R1-00137.html', MAP],
  },
  {
    ...lake,
    id: 'fuji-lake-hoto',
    category: 'tasteLocal',
    title: 'Hōtō, for dinner',
    body: 'The dish of the Fuji lakes: thick, flat noodles simmered with kabocha squash and vegetables until the broth turns rich and sweet. It often has meat in it, so ask if you don’t eat any.',
    sources: ['https://www.mlit.go.jp/tagengo-db/en/R1-00166.html'],
  },
  {
    ...lake,
    id: 'fuji-lake-practical',
    category: 'goodToKnow',
    title: 'Restrooms, and getting back',
    body: 'There are free public restrooms, with accessible ones, a short walk along the shore in either direction. Check the time of your last train from Kawaguchiko before you settle in for dinner.',
    access: 'Tatami-iwa is uneven lava rock, so mind your step, above all in snow or ice.',
    sources: [MAP, 'https://townphoto.net/yamanashi/kawaguchiko2.html'],
  },
]
