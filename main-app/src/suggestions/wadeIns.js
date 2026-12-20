// What to do at each stop of the Dania Beach journey (aiJourneys/wadeIns.js),
// for While You're Here (whileHere.js says how these are written, and how
// they're picked). Looked up in December 2026, at the `sources` on each one.
// Nobody from Unfold has checked them on the spot.

// The same on all of them.
const HERE = { journeyId: 'wadeIns', checked: '2026-12-20', status: 'published' }

const lasOlasBeach = { ...HERE, stopId: 'lasOlasBeach', stage: 'departure' }
const parkEntrance = { ...HERE, stopId: 'parkEntrance', stage: 'discovery' }
const gilesBoatRamp = { ...HERE, stopId: 'gilesBoatRamp', stage: 'build' }
const parkBeach = { ...HERE, stopId: 'parkBeach', stage: 'peak' }
const beachSouth = { ...HERE, stopId: 'beachSouth', stage: 'afterglow' }

// Where things were looked up.
const MAP = 'https://www.openstreetmap.org'
const MARKER = 'https://markers.flheritage.com/home/details/725'
const EULA = 'https://en.wikipedia.org/wiki/Eula_Johnson'
const PARK = 'https://en.wikipedia.org/wiki/Dr._Von_D._Mizell-Eula_Johnson_State_Park'
const RAMBLER = 'https://www.floridarambler.com/beaches/von-d-mizell-eula-johnson-state-park/'

export default [
  // --- Las Olas Beach ---
  {
    ...lasOlasBeach,
    id: 'wadein-las-olas-beach-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Walk into the water together, all in a line. That’s all they did.',
    sources: [MARKER],
  },
  {
    ...lasOlasBeach,
    id: 'wadein-las-olas-beach-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'Find the marker',
    body: 'Where Las Olas Boulevard meets the beach road, look for the historical marker, put up in 2011. It tells you what happened on this sand all through July and August 1961.',
    sources: [MARKER],
  },
  {
    ...lasOlasBeach,
    id: 'wadein-las-olas-beach-explore-more',
    category: 'exploreMore',
    title: 'Eula Johnson’s house',
    body: 'Her home, at 1100 Sistrunk Boulevard, is now a museum and the local NAACP office, a short drive inland. Call ahead, because it isn’t always open.',
    sources: [EULA],
  },

  // --- Dr. Von D. Mizell-Eula Johnson State Park ---
  {
    ...parkEntrance,
    id: 'wadein-park-entrance-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Say both names on the sign out loud, the way you’d introduce a friend.',
    sources: [PARK],
  },
  {
    ...parkEntrance,
    id: 'wadein-park-entrance-good-to-know',
    category: 'goodToKnow',
    title: 'Entry and hours',
    body: 'The park’s open from 8 AM to sunset, every day. On holiday weekends it can fill up, so come early.',
    cost: '$6 per car, $4 if you’re alone.',
    sources: [PARK, RAMBLER],
  },

  // --- Alphonso Giles Boat Ramp ---
  {
    ...gilesBoatRamp,
    id: 'wadein-giles-boat-ramp-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Turn your back on the road, and look only at the water. Now think about how you’d get here.',
    sources: [],
  },
  {
    ...gilesBoatRamp,
    id: 'wadein-giles-boat-ramp-look-closer',
    category: 'lookCloser',
    title: 'Gentle neighbors',
    body: 'The creek that runs through the park, Whiskey Creek, is a sanctuary for manatees. In the cooler months, look for a smooth round patch on the surface, like a footprint. That’s one that’s just gone down.',
    sources: [PARK],
  },
  {
    ...gilesBoatRamp,
    id: 'wadein-giles-boat-ramp-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'The nearest are about 4 minutes northeast, toward the beach.',
    sources: [MAP],
  },

  // --- The Beach ---
  {
    ...parkBeach,
    id: 'wadein-park-beach-lead-friends-cultural',
    lead: true,
    category: 'momentTogether',
    groups: ['Friends / Group'],
    moods: ['Cultural'],
    body: 'Hold hands in the water, and each say why you’re glad you came.',
    sources: [],
  },
  {
    ...parkBeach,
    id: 'wadein-park-beach-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Turn your back on the sea, and find a direction where there’s nothing built at all.',
    sources: [RAMBLER],
  },
  {
    ...parkBeach,
    id: 'wadein-park-beach-cultural-moment',
    category: 'culturalMoment',
    title: 'Finish the story',
    body: 'The wade-ins started because the county had promised a road to this beach, and hadn’t built it. Today, you drove in on it.',
    sources: [MARKER],
  },
  {
    ...parkBeach,
    id: 'wadein-park-beach-good-to-know',
    category: 'goodToKnow',
    title: 'Parts may be closed',
    body: 'Storms wash the sand away here, and the north end has been closed for building work, so look at the notices at the gate. The nearest restrooms are about 5 minutes southwest.',
    sources: [
      'https://www.floridastateparks.org/parks-and-trails/dr-von-d-mizell-eula-johnson-state-park',
      MAP,
    ],
  },

  // --- Along the Shore ---
  {
    ...beachSouth,
    id: 'wadein-beach-south-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Walk without talking until somebody can’t help it.',
    sources: [],
  },
  {
    ...beachSouth,
    id: 'wadein-beach-south-lead-friends',
    lead: true,
    category: 'memoryKeeping',
    groups: ['Friends / Group'],
    body: 'Write the names of everyone here in the wet sand, and take a photo before the next wave.',
    sources: [],
  },
  {
    ...beachSouth,
    id: 'wadein-beach-south-good-to-know',
    category: 'goodToKnow',
    title: 'The walk back',
    body: 'You’ve got to come back the same way, on the same sand, so turn around while you’ve still got the energy. Take water: there’s no shade.',
    access: 'Soft sand.',
    sources: [MAP],
  },
]
