// What to do at each stop of the St. Paul journey (aiJourneys/stPaul.js), for
// While You're Here (whileHere.js says how these are written, and how they're
// picked). Looked up in December 2026, at the `sources` on each one. Nobody
// from Unfold has checked them on the spot.

// The same on all of them.
const HERE = { journeyId: 'stPaul', checked: '2026-12-20', status: 'published' }

const grandAvenue = { ...HERE, stopId: 'grandAvenue', stage: 'departure' }
const summitAvenue = { ...HERE, stopId: 'summitAvenue', stage: 'discovery' }
const jamesJHillHouse = { ...HERE, stopId: 'jamesJHillHouse', stage: 'build' }
const stateCapitol = { ...HERE, stopId: 'stateCapitol', stage: 'detour' }
const cathedralOfSaintPaul = { ...HERE, stopId: 'cathedralOfSaintPaul', stage: 'peak' }
const ricePark = { ...HERE, stopId: 'ricePark', stage: 'afterglow' }

// Where things were looked up.
const MAP = 'https://www.openstreetmap.org'
const SUMMIT = 'https://en.wikipedia.org/wiki/Summit_Avenue_(St._Paul)'
const FITZGERALD = 'https://en.wikipedia.org/wiki/F._Scott_Fitzgerald_House'
const HILL = 'https://www.mnhs.org/hillhouse'
const CAPITOL = 'https://en.wikipedia.org/wiki/Minnesota_State_Capitol'
const CAPITOL_TOURS = 'https://www.mnhs.org/capitol'
const CATHEDRAL = 'https://en.wikipedia.org/wiki/Cathedral_of_Saint_Paul_(Minnesota)'
const CATHEDRAL_VISIT = 'https://visitsaintpaul.com/directory/cathedral-of-saint-paul'
const RICE = 'https://en.wikipedia.org/wiki/Rice_Park'
const LANDMARK = 'https://www.landmarkcenter.org/visit/'
const LANDMARK_HISTORY = 'https://en.wikipedia.org/wiki/Landmark_Center_(St._Paul)'
const MICKEYS = 'https://en.wikipedia.org/wiki/Mickey\'s_Diner'

export default [
  // --- Grand Avenue ---
  {
    ...grandAvenue,
    id: 'stPaul-grand-avenue-lead',
    lead: true,
    category: 'takeABreak',
    body: 'Start slowly. Get something warm to drink, sit by a window, and watch the avenue wake up.',
    sources: [],
  },
  {
    ...grandAvenue,
    id: 'stPaul-grand-avenue-lead-friends',
    lead: true,
    category: 'tasteLocal',
    groups: ['Friends / Group'],
    body: 'Everyone picks one thing from a different shop. Then share it all on a bench.',
    sources: [],
  },
  {
    ...grandAvenue,
    id: 'stPaul-grand-avenue-memory-keeping',
    category: 'memoryKeeping',
    title: 'Something small',
    body: 'Look in a shop you’d never find at home, and buy one small thing that will remind you of today.',
    sources: [],
  },

  // --- Summit Avenue ---
  {
    ...summitAvenue,
    id: 'stPaul-summit-avenue-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Choose the house you’d live in. You have to say which window would be yours.',
    sources: [SUMMIT],
  },
  {
    ...summitAvenue,
    id: 'stPaul-summit-avenue-lead-couple',
    lead: true,
    category: 'momentTogether',
    groups: ['Couple'],
    body: 'Read the first page of This Side of Paradise out loud to each other, outside the house where he finished it.',
    sources: ['https://www.gutenberg.org/ebooks/805'],
  },
  {
    ...summitAvenue,
    id: 'stPaul-summit-avenue-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'The longest of its kind',
    body: 'Summit Avenue runs four and a half miles, all the way to the Mississippi, and it’s known as the longest street of Victorian houses in the country. The governor lives on it, at number 1006.',
    sources: [SUMMIT],
  },
  {
    ...summitAvenue,
    id: 'stPaul-summit-avenue-good-to-know',
    category: 'goodToKnow',
    title: 'Somebody’s home',
    body: '599 isn’t a museum, and people live in this row. Look from the sidewalk, and leave the steps to them.',
    sources: [FITZGERALD],
  },

  // --- James J. Hill House ---
  {
    ...jamesJHillHouse,
    id: 'stPaul-james-j-hill-house-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Ask yourself at every door: was this room built to live in, or to be looked at?',
    sources: [HILL],
  },
  {
    ...jamesJHillHouse,
    id: 'stPaul-james-j-hill-house-lead-curious',
    lead: true,
    category: 'hiddenDiscovery',
    moods: ['Curious'],
    body: 'Look for the pipes and wires as well as the paintings. This house was as modern as a house could be in 1891.',
    sources: [HILL],
  },
  {
    ...jamesJHillHouse,
    id: 'stPaul-james-j-hill-house-cultural-moment',
    category: 'culturalMoment',
    title: 'The other Hill house',
    body: 'More people worked here than lived here. On the tour, look at the back stairs and the kitchens, and think about who used them.',
    sources: [HILL, 'https://en.wikipedia.org/wiki/James_J._Hill_House'],
  },
  {
    ...jamesJHillHouse,
    id: 'stPaul-james-j-hill-house-good-to-know',
    category: 'goodToKnow',
    title: 'Tickets',
    body: '15 dollars for adults, 12 for seniors, students and veterans, 8 for ages 5 to 17, and free for little ones. It isn’t open every day, so check the calendar. There are restrooms for visitors.',
    sources: [HILL],
  },

  // --- Minnesota State Capitol (the detour) ---
  {
    ...stateCapitol,
    id: 'stPaul-state-capitol-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Stand by the big star in the floor of the rotunda, for the North Star State, and look straight up.',
    sources: ['https://www.mnhs.org/capitol/activities/itinerary'],
  },
  {
    ...stateCapitol,
    id: 'stPaul-state-capitol-look-closer',
    category: 'lookCloser',
    title: 'A dome like Rome’s',
    body: 'It’s the second-largest marble dome in the world that holds itself up. The largest is at St. Peter’s in Rome, and that’s the one Cass Gilbert based it on.',
    sources: [CAPITOL],
  },
  {
    ...stateCapitol,
    id: 'stPaul-state-capitol-explore-more',
    category: 'exploreMore',
    title: 'Take the tour',
    body: 'Guides lead 45-minute tours from the information center, every hour on the hour. When the weather’s good, they go out on the roof, right up to the golden horses. There are none on Sundays.',
    sources: [CAPITOL_TOURS, 'https://www.mnhs.org/capitol/activities/tours'],
  },
  {
    ...stateCapitol,
    id: 'stPaul-state-capitol-good-to-know',
    category: 'goodToKnow',
    title: 'Going in',
    body: 'It’s a working government building, so some rooms may be closed while you’re there. There are restrooms inside.',
    cost: 'Free to look around.',
    sources: [CAPITOL_TOURS],
  },

  // --- Cathedral of Saint Paul ---
  {
    ...cathedralOfSaintPaul,
    id: 'stPaul-cathedral-of-saint-paul-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Choose a pew near the middle, and sit until your eyes are used to the light.',
    sources: [CATHEDRAL],
  },
  {
    ...cathedralOfSaintPaul,
    id: 'stPaul-cathedral-of-saint-paul-look-closer',
    category: 'lookCloser',
    title: 'Six small chapels',
    body: 'Behind the altar are six chapels for the saints of the people who settled here: the Irish, the Italians, the Germans, the French Canadians, the Slavs, and the missionaries. Walk all the way round.',
    sources: [CATHEDRAL],
  },
  {
    ...cathedralOfSaintPaul,
    id: 'stPaul-cathedral-of-saint-paul-cultural-moment',
    category: 'culturalMoment',
    title: 'A tour with a guide',
    body: 'Volunteers give a tour at 1 PM on weekdays, except on holy days and holidays. It takes about an hour.',
    sources: [CATHEDRAL_VISIT],
  },
  {
    ...cathedralOfSaintPaul,
    id: 'stPaul-cathedral-of-saint-paul-good-to-know',
    category: 'goodToKnow',
    title: 'Visiting quietly',
    body: 'It’s open every day from 7 AM to 7 PM, but services come first. If one’s going on, sit at the back or come back later.',
    sources: [CATHEDRAL_VISIT],
  },

  // --- Rice Park ---
  {
    ...ricePark,
    id: 'stPaul-rice-park-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Besides Snoopy and the gang, find F. Scott Fitzgerald. He’s standing in the park too.',
    sources: [MAP],
  },
  {
    ...ricePark,
    id: 'stPaul-rice-park-lead-family',
    lead: true,
    category: 'familyMission',
    groups: ['Family'],
    body: 'Find every Peanuts character you can, and copy what each one is doing.',
    sources: [RICE],
  },
  {
    ...ricePark,
    id: 'stPaul-rice-park-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'The courthouse nobody knocked down',
    body: 'Go into the Landmark Center and stand in the middle of its courtyard, five stories high, with daylight coming through the roof. There are little museums upstairs.',
    cost: 'Free to look around.',
    sources: [LANDMARK, LANDMARK_HISTORY],
  },
  {
    ...ricePark,
    id: 'stPaul-rice-park-taste-local',
    category: 'tasteLocal',
    title: 'Breakfast in a dining car',
    body: 'Mickey’s Diner came here by rail, and opened in 1939. It shut in 2020, and everyone thought that might be the end, but it opened again in 2024.',
    sources: [MICKEYS],
  },
  {
    ...ricePark,
    id: 'stPaul-rice-park-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms, and winter',
    body: 'There are restrooms in the Landmark Center, open 8 AM to 5 PM on weekdays, from 10 AM on Saturdays and noon on Sundays. In winter, the park gets an ice rink.',
    sources: [LANDMARK, RICE],
  },
]
