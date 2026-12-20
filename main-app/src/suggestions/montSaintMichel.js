// What to do at each stop of the Mont-Saint-Michel journey
// (aiJourneys/montSaintMichel.js), for While You're Here (whileHere.js says
// how these are written, and how they're picked). Looked up in December 2026,
// at the `sources` on each one. Nobody from Unfold has checked them on the
// spot.

import abbeyTerraceSpot from '../assets/journey/mont-saint-michel/photo-spot-abbey-terrace.jpg'

// The same on all of them.
const HERE = { journeyId: 'montSaintMichel', checked: '2026-12-20', status: 'published' }

const becDAndaine = { ...HERE, stopId: 'becDAndaine', stage: 'departure' }
const baySands = { ...HERE, stopId: 'baySands', stage: 'discovery' }
const tombelaine = { ...HERE, stopId: 'tombelaine', stage: 'build' }
const grandeRue = { ...HERE, stopId: 'grandeRue', stage: 'peak' }
const abbeyTerrace = { ...HERE, stopId: 'abbeyTerrace', stage: 'afterglow' }

// Where things were looked up.
const MAP = 'https://www.openstreetmap.org'
const SAND = 'https://en.wikipedia.org/wiki/Quicksand'
const MOUNT = 'https://en.wikipedia.org/wiki/Mont-Saint-Michel'
const ABBEY = 'https://en.wikipedia.org/wiki/Mont-Saint-Michel_Abbey'
const HOURS = 'https://www.abbaye-mont-saint-michel.fr/en/visit/practical-information'

export default [
  // --- The Bec d’Andaine ---
  {
    ...becDAndaine,
    id: 'msm-bec-d-andaine-lead',
    lead: true,
    category: 'familyMission',
    body: 'Shoes off. Everybody say one word for how the sand feels, and don’t use cold.',
    sources: [],
  },
  {
    ...becDAndaine,
    id: 'msm-bec-d-andaine-look-closer',
    category: 'lookCloser',
    title: 'Hold up your thumb',
    body: 'Close one eye, and cover the Mount with your thumb. Do it again at the halfway mark, and again at the end. It’s the best way to see how far you’ve walked.',
    sources: [],
  },
  {
    ...becDAndaine,
    id: 'msm-bec-d-andaine-good-to-know',
    category: 'goodToKnow',
    title: 'Book, and what to bring',
    body: 'You need to book a guide, and the time depends on the tide, so it’s different every day. Bring shorts, a jumper, water, and a bag for your shoes. The toilets are about a minute south.',
    sources: ['https://www.ot-montsaintmichel.com/en/', MAP],
  },

  // --- Out on the Sands ---
  {
    ...baySands,
    id: 'msm-bay-sands-lead',
    lead: true,
    category: 'familyMission',
    body: 'Walk one whole minute without talking. Listen to the water running under the sand.',
    sources: [],
  },
  {
    ...baySands,
    id: 'msm-bay-sands-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'You can’t be swallowed',
    body: 'Films get quicksand wrong. You’re lighter than it is, so you’d float, and you couldn’t sink much past your waist. The danger’s being stuck when the tide comes in. Wiggle your legs slowly, and lean back.',
    sources: [SAND],
  },
  {
    ...baySands,
    id: 'msm-bay-sands-moment-together',
    category: 'momentTogether',
    title: 'Where the pilgrims walked',
    body: 'People have crossed here for a thousand years, and some of them were children. Pick something you’d have asked for at the other end.',
    sources: [MOUNT],
  },

  // --- Tombelaine ---
  {
    ...tombelaine,
    id: 'msm-tombelaine-lead',
    lead: true,
    category: 'familyMission',
    body: 'Halfway. Everybody choose who’s been the bravest so far, and it can’t be you.',
    sources: [],
  },
  {
    ...tombelaine,
    id: 'msm-tombelaine-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'The enemy next door',
    body: 'In 1423, the English took this rock and camped on it, so that they could attack the Mount. They could see it every day, and they never captured it.',
    sources: ['https://en.wikipedia.org/wiki/Tombelaine', MOUNT],
  },
  {
    ...tombelaine,
    id: 'msm-tombelaine-look-closer',
    category: 'lookCloser',
    title: 'White specks',
    body: 'Those may be little egrets. Up to 200 pairs have nested here, with gulls and falcons. They’ve got it to themselves now, because nobody’s been allowed on the rock since 2024.',
    sources: ['https://fr.wikipedia.org/wiki/Tombelaine'],
  },

  // --- Mont-Saint-Michel ---
  {
    ...grandeRue,
    id: 'msm-grande-rue-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Look down at your feet. Whoever’s got the most mud on them has won the day.',
    sources: [],
  },
  {
    ...grandeRue,
    id: 'msm-grande-rue-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'Who lives here?',
    body: 'Millions of people visit every year. Only about 20 live here. Look for a letterbox, a pot of flowers, or washing.',
    sources: [MOUNT],
  },
  {
    ...grandeRue,
    id: 'msm-grande-rue-explore-more',
    category: 'exploreMore',
    title: 'Use the walls',
    body: 'If the street’s packed, take one of the stairways up to the ramparts. You can walk most of the way to the abbey along them, with the bay below you.',
    sources: [MAP],
  },
  {
    ...grandeRue,
    id: 'msm-grande-rue-good-to-know',
    category: 'goodToKnow',
    title: 'Toilets and tides',
    body: 'There are free toilets by the entrance. On a few days each year, the tide’s so high that the water comes right up to the gate.',
    sources: [MAP, MOUNT],
  },

  // --- The Abbey Terrace ---
  {
    ...abbeyTerrace,
    id: 'msm-abbey-terrace-lead',
    lead: true,
    category: 'familyMission',
    body: 'Find your own footprints. You can’t, but point to where they’d be.',
    sources: [],
  },
  {
    ...abbeyTerrace,
    id: 'msm-abbey-terrace-photo-spot',
    category: 'photoSpot',
    title: 'Tiny people on the sand',
    body: 'Look for a group crossing the bay. This morning, that was you.',
    photo: {
      src: abbeyTerraceSpot,
      alt: 'A group of walkers seen from far above, tiny on the pale, empty sands of the bay of Mont-Saint-Michel',
      author: 'Supercarwaar',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      source: 'https://commons.wikimedia.org/wiki/File:Mudflat_hiking_near_Mont_Saint-Michel.jpg',
    },
    guide: {
      stand: 'At the wall of the west terrace, in front of the church doors.',
      face: 'Out and down, over the sands.',
      frame: 'Leave out the horizon. Put the people a little off the middle, with nothing around them.',
      camera: 'Zoom in as far as it stays sharp.',
      light: 'A couple of hours either side of low tide, when there are walkers out. Grey skies work well.',
      access: 'Nobody sits or climbs on the wall. It’s inside the abbey, so you’ll need your ticket.',
    },
    place: {
      name: 'The west terrace',
      point: { lat: 48.635833, lng: -1.51217 },
      from: 'The photographer’s own position, checked against OpenStreetMap',
      checked: '2026-12-20',
      approach: 'Go up through the abbey to the big open terrace in front of the church, then across to the wall.',
    },
    sources: [
      'https://commons.wikimedia.org/wiki/File:Mudflat_hiking_near_Mont_Saint-Michel.jpg',
      'https://www.abbaye-mont-saint-michel.fr/en/visit/practical-information',
      'https://www.openstreetmap.org',
    ],
  },
  {
    ...abbeyTerrace,
    id: 'msm-abbey-terrace-look-closer',
    category: 'lookCloser',
    title: 'The man with gold wings',
    body: 'Look up at the very top of the spire. It’s the archangel Michael, and he’s also a lightning rod. In 2016, they had to fetch him down with a helicopter to mend him.',
    sources: [ABBEY],
  },
  {
    ...abbeyTerrace,
    id: 'msm-abbey-terrace-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'A hamster wheel for people',
    body: 'The abbey was a prison for years. Inside, look for a wooden wheel taller than a house door. Prisoners walked inside it to pull supplies up the rock.',
    sources: [ABBEY],
  },
  {
    ...abbeyTerrace,
    id: 'msm-abbey-terrace-good-to-know',
    category: 'goodToKnow',
    title: 'Tickets and hours',
    body: 'Last entry’s an hour before closing, so check the time if your crossing was in the afternoon.',
    time: '9 AM to 7 PM from May to August, 9:30 AM to 6 PM the rest of the year.',
    cost: '€13. Free for EU residents under 26.',
    sources: [HOURS, 'https://www.abbaye-mont-saint-michel.fr/en'],
  },
]
