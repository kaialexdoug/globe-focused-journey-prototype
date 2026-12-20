// What to do at each stop of the Odawara journey (aiJourneys/odawara.js), for
// While You're Here (whileHere.js says how these are written, and how they're
// picked). Looked up in December 2026, at the `sources` on each one. Nobody
// from Unfold has checked them on the spot.

// The same on all of them.
const HERE = { journeyId: 'odawara', checked: '2026-12-20', status: 'published' }

const odawaraStation = { ...HERE, stopId: 'odawaraStation', stage: 'departure' }
const kamabokoDori = { ...HERE, stopId: 'kamabokoDori', stage: 'discovery' }
const cultureMuseum = { ...HERE, stopId: 'cultureMuseum', stage: 'build' }
const ninjaMuseum = { ...HERE, stopId: 'ninjaMuseum', stage: 'detour' }
const odawaraCastle = { ...HERE, stopId: 'odawaraCastle', stage: 'peak' }
const miyukinohama = { ...HERE, stopId: 'miyukinohama', stage: 'afterglow' }

// Where things were looked up.
const MAP = 'https://www.openstreetmap.org'
const CASTLE = 'https://ja.wikipedia.org/wiki/小田原城'
const CASTLE_GUIDE = 'https://www.gltjp.com/en/directory/item/15947/'
const NINJA = 'https://trip.pref.kanagawa.jp/destination/ninja-museum-odawara-castle-museum-of-historical-observations/1788'
const MINAKA = 'https://ja.wikipedia.org/wiki/ミナカ小田原'
const NARIWAI = 'https://www.city.odawara.kanagawa.jp/global-image/Press/20250226-1.pdf'
const NARIWAI_HOURS = 'https://www.city.odawara.kanagawa.jp/global-image/units/690515/1-20250728182730_b688742828352f.pdf'
const BEACH = 'https://www.kanagawa-kankou.or.jp/spot/7162'
const PARK_GUIDE = 'https://japan-guide.com/e/e5222.html'

export default [
  // --- Odawara Station ---
  {
    ...odawaraStation,
    id: 'odawara-odawara-station-lead',
    lead: true,
    category: 'culturalMoment',
    body: 'Stand by the statue for a minute, and decide for yourself: do you believe the story of the thousand oxen?',
    sources: [],
  },
  {
    ...odawaraStation,
    id: 'odawara-odawara-station-lead-family',
    lead: true,
    category: 'familyMission',
    groups: ['Family'],
    body: 'Count the oxen around the statue, all of you, from different sides. Does everyone get the same number?',
    sources: [MAP],
  },
  {
    ...odawaraStation,
    id: 'odawara-odawara-station-take-a-break',
    category: 'takeABreak',
    title: 'A foot bath with a view',
    body: 'The Minaka Odawara tower, just south of the station, has a hot-spring foot bath on its 14th floor that anyone can use. You can see the castle you’re walking to, and the bay beyond it.',
    time: 'Listed as open 10 AM to 6 PM.',
    cost: 'Free.',
    sources: [MINAKA, 'https://www.gltjp.com/en/directory/item/16682/', MAP],
  },
  {
    ...odawaraStation,
    id: 'odawara-odawara-station-look-closer',
    category: 'lookCloser',
    title: 'Two lords’ graves',
    body: 'A few minutes from the east exit, between the shops, are the graves of Hōjō Ujimasa and his brother Ujiteru. They were made to take their own lives when the castle surrendered in 1590.',
    sources: [MAP, 'https://ja.wikipedia.org/wiki/北条氏政'],
  },

  // --- Kamaboko-dori ---
  {
    ...kamabokoDori,
    id: 'odawara-kamaboko-dori-lead',
    lead: true,
    category: 'tasteLocal',
    body: 'Share one fish cake hot from the fryer, then try another at the next shop, and pick a favourite.',
    sources: [],
  },
  {
    ...kamabokoDori,
    id: 'odawara-kamaboko-dori-lead-solo',
    lead: true,
    category: 'tasteLocal',
    groups: ['Solo'],
    body: 'Buy one fish cake, hot, and eat it by the shop. Then ask which one the shop is proudest of.',
    sources: [],
  },
  {
    ...kamabokoDori,
    id: 'odawara-kamaboko-dori-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'The net merchant’s house',
    body: 'Nariwai Kōryūkan was built in 1932 for a dealer in fishing nets. Look up at its deep eaves, held out on beams in the old style of Odawara’s merchant houses. Inside, it’s a rest stop for anyone out walking.',
    time: '10 AM to 5 PM. Closed December 29 to January 1.',
    cost: 'Free.',
    sources: [NARIWAI, NARIWAI_HOURS],
  },
  {
    ...kamabokoDori,
    id: 'odawara-kamaboko-dori-memory-keeping',
    category: 'memoryKeeping',
    title: 'A box for home',
    body: 'Kamaboko comes boxed, so it’s an easy thing to take back with you. Ask how long it keeps, and whether it needs to stay cold on the way.',
    sources: [],
  },
  {
    ...kamabokoDori,
    id: 'odawara-kamaboko-dori-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'The easiest are in Nariwai Kōryūkan, on the ground floor.',
    sources: [NARIWAI_HOURS],
  },

  // --- Odawara Local Culture Museum ---
  {
    ...cultureMuseum,
    id: 'odawara-culture-museum-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Walk slowly from here. You’re already inside the castle’s old defences, with its moat and earth walls around you.',
    sources: [MAP],
  },
  {
    ...cultureMuseum,
    id: 'odawara-culture-museum-look-closer',
    category: 'lookCloser',
    title: 'The wisteria by the moat',
    body: 'Near the museum, find the old wisteria called Gokan no Fuji. It’s on the prefecture’s list of 100 notable trees, and it flowers in spring.',
    sources: [MAP],
  },
  {
    ...cultureMuseum,
    id: 'odawara-culture-museum-cultural-moment',
    category: 'culturalMoment',
    title: 'The boy who read as he walked',
    body: 'At the shrine to Ninomiya Sontoku, look for the statue of him as a boy, with a book in his hands and firewood on his back. Then pay your respects the way visitors do: two bows, two claps, one bow.',
    sources: ['https://www.ninomiya.or.jp/', MAP],
  },
  {
    ...cultureMuseum,
    id: 'odawara-culture-museum-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'There are free public restrooms about 2 minutes’ walk away in the castle grounds. The ones to the northwest are accessible.',
    sources: [MAP],
  },

  // --- Odawara Castle NINJA Museum (the detour) ---
  {
    ...ninjaMuseum,
    id: 'odawara-ninja-museum-lead',
    lead: true,
    category: 'hiddenDiscovery',
    body: 'Slow down and move like the Fūma: see how much of the museum you can cross without making a sound.',
    sources: [PARK_GUIDE],
  },
  {
    ...ninjaMuseum,
    id: 'odawara-ninja-museum-lead-family',
    lead: true,
    category: 'familyMission',
    groups: ['Family'],
    body: 'Pick the sneakiest person in your group. Then let the obstacle course decide.',
    sources: [PARK_GUIDE],
  },
  {
    ...ninjaMuseum,
    id: 'odawara-ninja-museum-look-closer',
    category: 'lookCloser',
    title: 'Learn by doing',
    body: 'The museum is built around a course of ninja training, so you learn the Fūma’s tricks by trying them, not by reading about them.',
    cost: '310 yen. Children 100 yen.',
    sources: [NINJA, PARK_GUIDE],
  },
  {
    ...ninjaMuseum,
    id: 'odawara-ninja-museum-good-to-know',
    category: 'goodToKnow',
    title: 'Before you go in',
    body: 'It’s open 9 AM to 5 PM, and closed on December 31 and January 1. There are restrooms a minute’s walk north.',
    sources: [NINJA, MAP],
  },

  // --- Odawara Castle ---
  {
    ...odawaraCastle,
    id: 'odawara-odawara-castle-lead',
    lead: true,
    category: 'quietMoment',
    body: 'At the top, find the sea first. Then find the hill where the other castle stood, and picture waking up to it.',
    sources: [CASTLE],
  },
  {
    ...odawaraCastle,
    id: 'odawara-odawara-castle-lead-couple',
    lead: true,
    category: 'momentTogether',
    groups: ['Couple'],
    body: 'Climb to the top deck together, and each choose the spot you’d have wanted for your own castle.',
    sources: [CASTLE],
  },
  {
    ...odawaraCastle,
    id: 'odawara-odawara-castle-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'The castle that was a Ferris wheel',
    body: 'For a few years before the keep was rebuilt in 1960, something else stood on its stone base: a Ferris wheel. The grounds had an amusement park, and a zoo.',
    sources: [CASTLE, 'https://en.wikipedia.org/wiki/Odawara_Castle'],
  },
  {
    ...odawaraCastle,
    id: 'odawara-odawara-castle-look-closer',
    category: 'lookCloser',
    title: 'The giant pine',
    body: 'In the square below the keep stands the Kyomatsu, a huge old pine that’s on Kanagawa’s list of 100 notable trees.',
    sources: [MAP],
  },
  {
    ...odawaraCastle,
    id: 'odawara-odawara-castle-photo-memory',
    category: 'photoMemory',
    title: 'Dressed for the castle',
    body: 'You can dress up in samurai armour or a kimono in the park, and have your picture taken with the keep behind you. Ask at the Tokiwagi Gate for times and prices.',
    sources: [CASTLE_GUIDE],
  },
  {
    ...odawaraCastle,
    id: 'odawara-odawara-castle-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'There are free public restrooms just south of the keep, a minute away, with an accessible one.',
    sources: [MAP],
  },

  // --- Miyuki-no-Hama ---
  {
    ...miyukinohama,
    id: 'odawara-miyukinohama-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Sit on the pebbles and listen. Each wave drags them back down the beach as it goes.',
    sources: [BEACH],
  },
  {
    ...miyukinohama,
    id: 'odawara-miyukinohama-lead-couple',
    lead: true,
    category: 'momentTogether',
    groups: ['Couple'],
    body: 'Pick up a smooth pebble each, and swap them.',
    sources: [],
  },
  {
    ...miyukinohama,
    id: 'odawara-miyukinohama-cultural-moment',
    category: 'culturalMoment',
    title: 'The day the Emperor watched',
    body: 'In 1873, the Emperor and Empress stopped here to see fishermen pull in a net from the shore, all together on one long rope. Miyuki is the old word for an emperor’s visit.',
    sources: [BEACH, 'https://www.kanaloco.jp/news/life/entry-15436.html'],
  },
  {
    ...miyukinohama,
    id: 'odawara-miyukinohama-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms, and the sea',
    body: 'There are restrooms about a minute’s walk west, with an accessible one. Swimming is only watched over in the summer season, and a red flag means stay out.',
    sources: [BEACH, MAP],
  },
]
