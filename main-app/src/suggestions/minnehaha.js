// What to do at each stop of the Minnehaha Falls journey
// (aiJourneys/minnehaha.js), for While You're Here (whileHere.js says how
// these are written, and how they're picked). Looked up in December 2026, at
// the `sources` on each one. Nobody from Unfold has checked them on the spot.

import minnehahaFallsSpot from '../assets/journey/minnehaha/photo-spot-minnehaha-falls.jpg'

// The same on all of them.
const HERE = { journeyId: 'minnehaha', checked: '2026-12-20', status: 'published' }

const minnehahaPark = { ...HERE, stopId: 'minnehahaPark', stage: 'departure' }
const minnehahaDepot = { ...HERE, stopId: 'minnehahaDepot', stage: 'discovery' }
const longfellowHouse = { ...HERE, stopId: 'longfellowHouse', stage: 'build' }
const hiawathaStatue = { ...HERE, stopId: 'hiawathaStatue', stage: 'detour' }
const minnehahaFalls = { ...HERE, stopId: 'minnehahaFalls', stage: 'peak' }
const minnehahaGlen = { ...HERE, stopId: 'minnehahaGlen', stage: 'afterglow' }

// Where things were looked up.
const MAP = 'https://www.openstreetmap.org'
const PARK = 'https://en.wikipedia.org/wiki/Minnehaha_Park_(Minneapolis)'
const CITY_PARKS = 'https://www.minneapolisparks.org/parks-destinations/parks-lakes/minnehaha_regional_park/'
const STEVENS = 'https://en.wikipedia.org/wiki/John_H._Stevens_House'
const JONES = 'https://en.wikipedia.org/wiki/Robert_%22Fish%22_Jones'

export default [
  // --- Minnehaha Park ---
  {
    ...minnehahaPark,
    id: 'minne-minnehaha-park-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Stop where you can just hear the water, and stand still for a bit before you follow it.',
    sources: [],
  },
  {
    ...minnehahaPark,
    id: 'minne-minnehaha-park-cultural-moment',
    category: 'culturalMoment',
    title: 'A sacred place',
    body: 'These falls were a sacred place to Native Americans long before there was a park, and they still are. If you see something left here with care, leave it where it is.',
    sources: [CITY_PARKS],
  },
  {
    ...minnehahaPark,
    id: 'minne-minnehaha-park-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'Nearly the first',
    body: 'This land was set aside in 1889 as one of the first state parks in the country. Only New York had made one before. The city ended up buying it for the state.',
    sources: [PARK, CITY_PARKS],
  },
  {
    ...minnehahaPark,
    id: 'minne-minnehaha-park-good-to-know',
    category: 'goodToKnow',
    title: 'Parking and restrooms',
    body: 'You pay to park in the lots. The accessible restrooms are by the falls, about 6 minutes’ walk north.',
    sources: [CITY_PARKS, MAP],
  },

  // --- Minnehaha Depot ---
  {
    ...minnehahaDepot,
    id: 'minne-minnehaha-depot-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Look at how small the waiting room is. Then think of everyone who came out here on a summer Sunday.',
    sources: [PARK],
  },
  {
    ...minnehahaDepot,
    id: 'minne-minnehaha-depot-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'Ten thousand children',
    body: 'Walk over to the Stevens House, two minutes away. It took about 10,000 schoolchildren, in teams, with ropes, to get that house here. Put a hand on the wall, and think how you’d start.',
    sources: [STEVENS, PARK, MAP],
  },
  {
    ...minnehahaDepot,
    id: 'minne-minnehaha-depot-good-to-know',
    category: 'goodToKnow',
    title: 'It’s often locked',
    body: 'The depot’s opened by volunteers, mostly on summer weekends. The rest of the time, look in at the windows.',
    sources: [PARK],
  },

  // --- Longfellow House ---
  {
    ...longfellowHouse,
    id: 'minne-longfellow-house-lead',
    lead: true,
    category: 'familyMission',
    body: 'Everyone choose one animal you’d have kept here, and say where it would sleep.',
    sources: [JONES],
  },
  {
    ...longfellowHouse,
    id: 'minne-longfellow-house-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'The bear at the fish market',
    body: 'Before he had a zoo, Fish Jones had a fish market downtown, with a live bear tied up in front of it. That’s how he got his customers, and his nickname.',
    sources: [JONES],
  },
  {
    ...longfellowHouse,
    id: 'minne-longfellow-house-explore-more',
    category: 'exploreMore',
    title: 'Through the gardens',
    body: 'Next to the house are the Longfellow Gardens, planted new each year. From there, you can cross over the highway on a bridge covered in grass, and come down near the falls.',
    sources: [CITY_PARKS, MAP],
  },
  {
    ...longfellowHouse,
    id: 'minne-longfellow-house-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'There are accessible ones about a minute west, and more on the way back to the falls.',
    sources: [MAP],
  },

  // --- Hiawatha and Minnehaha (the detour) ---
  {
    ...hiawathaStatue,
    id: 'minne-hiawatha-statue-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Look at their faces, not at the water.',
    sources: [],
  },
  {
    ...hiawathaStatue,
    id: 'minne-hiawatha-statue-cultural-moment',
    category: 'culturalMoment',
    title: 'Remember whose story it is',
    body: 'Longfellow mixed up stories from different nations, and he’d never been here. The Dakota people who named these falls have their own stories about this place, and they’re still telling them.',
    sources: [PARK, 'https://bdotememorymap.org/'],
  },
  {
    ...hiawathaStatue,
    id: 'minne-hiawatha-statue-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms and a drink',
    body: 'There are accessible restrooms and a drinking fountain about a minute north.',
    sources: [MAP],
  },

  // --- Minnehaha Falls ---
  {
    ...minnehahaFalls,
    id: 'minne-minnehaha-falls-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Stand close enough that you have to raise your voice. Then don’t.',
    sources: [],
  },
  {
    ...minnehahaFalls,
    id: 'minne-minnehaha-falls-lead-family',
    lead: true,
    category: 'familyMission',
    groups: ['Family'],
    body: 'Go all the way down, then each guess how many steps there are back up. Count them, and the closest chooses the ice cream.',
    sources: [],
  },
  {
    ...minnehahaFalls,
    id: 'minne-minnehaha-falls-photo-spot',
    category: 'photoSpot',
    title: 'The falls, framed in green',
    body: 'The whole drop, with the trees closing in around it.',
    photo: {
      src: minnehahaFallsSpot,
      alt: 'Minnehaha Falls pouring over a curved rock ledge into white spray, framed by thick green summer trees',
      author: 'Mattwj2002',
      license: 'CC BY-SA 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
      source: 'https://commons.wikimedia.org/wiki/File:Minnehaha_Falls_on_June_22,_2013_-_Picture_1_of_6.jpg',
    },
    guide: {
      stand: 'At the overlook at the top, by the stone wall.',
      face: 'Toward the falls.',
      frame: 'Keep the top edge and the pool both in, and let the leaves make the frame.',
      camera: 'Hold your phone upright, at 1×.',
      light: 'A cloudy day, or late morning. After a good rain, there’s a lot more water.',
      access: 'You don’t have to take the steps for this one. Stay on this side of the wall.',
    },
    place: {
      name: 'Falls overlook',
      point: { lat: 44.915485, lng: -93.210799 },
      from: 'OpenStreetMap, checked against photos taken there',
      checked: '2026-12-20',
      approach: 'From the pavilion, follow the sound to the wall at the top of the gorge. The falls are right in front of you.',
    },
    sources: [
      'https://commons.wikimedia.org/wiki/File:Minnehaha_Falls_on_June_22,_2013_-_Picture_1_of_6.jpg',
      'https://www.openstreetmap.org',
    ],
  },
  {
    ...minnehahaFalls,
    id: 'minne-minnehaha-falls-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'They turned on the falls',
    body: 'When President Johnson came on June 28, 1964, it was so dry that the creek had almost stopped. The city opened fire hydrants upstream, so that he’d have something to look at.',
    sources: [PARK],
  },
  {
    ...minnehahaFalls,
    id: 'minne-minnehaha-falls-taste-local',
    category: 'tasteLocal',
    title: 'Seafood by the falls',
    body: 'Sea Salt Eatery, in the old park building, opens in the warm months. The line can be long, so send one person to stand in it.',
    sources: [CITY_PARKS],
  },
  {
    ...minnehahaFalls,
    id: 'minne-minnehaha-falls-good-to-know',
    category: 'goodToKnow',
    title: 'Ice, steps and restrooms',
    body: 'It’s a long flight of steps down. In winter they’re roped off, and going behind the frozen falls is dangerous and against the law. The accessible restrooms are by the top of the falls, and close for the season too.',
    sources: ['https://content.govdelivery.com/accounts/MNPARKREC/bulletins/22cf594', CITY_PARKS, MAP],
  },

  // --- Minnehaha Glen ---
  {
    ...minnehahaGlen,
    id: 'minne-minnehaha-glen-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Follow the creek until it isn’t a creek any more.',
    sources: [PARK],
  },
  {
    ...minnehahaGlen,
    id: 'minne-minnehaha-glen-family-mission',
    category: 'familyMission',
    title: 'Boats made of leaves',
    body: 'Everybody make a boat out of whatever’s on the ground. Launch them where the creek meets the Mississippi, and wish them luck. They’ve got more than 1,800 miles to go.',
    sources: [],
  },
  {
    ...minnehahaGlen,
    id: 'minne-minnehaha-glen-look-closer',
    category: 'lookCloser',
    title: 'Steps from the 1930s',
    body: 'The stone stairs and walls down here were built between 1932 and 1942, by people who badly needed the work. Look for the marks of their tools.',
    sources: [CITY_PARKS, PARK],
  },
  {
    ...minnehahaGlen,
    id: 'minne-minnehaha-glen-good-to-know',
    category: 'goodToKnow',
    title: 'Mud, and no restrooms',
    body: 'The path floods and gets muddy in spring, and there aren’t any restrooms down here. Go before you come down.',
    sources: [MAP],
  },
]
