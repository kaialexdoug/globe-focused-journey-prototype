// What to do at each stop of the Duluth journey
// (aiJourneys/duluthAdventurous.js), for While You're Here (whileHere.js says
// how these are written, and how they're picked). Looked up in December 2026,
// at the `sources` on each one. Nobody from Unfold has checked them on the
// spot.

import jayCookeSwingingBridgeSpot from '../assets/journey/duluth-adventurous/photo-spot-jay-cooke-swinging-bridge.jpg'

// The same on all of them.
const HERE = { journeyId: 'duluthAdventurous', checked: '2026-12-20', status: 'published' }

const elysPeakTrailhead = { ...HERE, stopId: 'elysPeakTrailhead', stage: 'departure' }
const dwpTunnel = { ...HERE, stopId: 'dwpTunnel', stage: 'discovery' }
const elysPeakSummit = { ...HERE, stopId: 'elysPeakSummit', stage: 'build' }
const jayCookeSwingingBridge = { ...HERE, stopId: 'jayCookeSwingingBridge', stage: 'peak' }
const oldenburgPoint = { ...HERE, stopId: 'oldenburgPoint', stage: 'afterglow' }

// Where things were looked up.
const MAP = 'https://www.openstreetmap.org'
const TUNNEL_TRAIL = 'https://www.traillink.com/trail/dwp-trail/'
const HIKE = 'https://www.thisbigwildworld.com/elys-peak-loop-trail/'
const JAY_COOKE = 'https://en.wikipedia.org/wiki/Jay_Cooke_State_Park'
const PERMIT = 'https://www.dnr.state.mn.us/state-parks/permit.html'

export default [
  // --- Ely’s Peak Trailhead ---
  {
    ...elysPeakTrailhead,
    id: 'duladv-elys-peak-trailhead-lead',
    lead: true,
    category: 'goodToKnow',
    body: 'Tell somebody at home which trail you’re on, before your phone loses its signal.',
    sources: [],
  },
  {
    ...elysPeakTrailhead,
    id: 'duladv-elys-peak-trailhead-good-to-know',
    category: 'goodToKnow',
    title: 'How far, and how hard',
    body: 'It’s about two miles there and back, depending on which way you go, with a steep, rocky scramble near the top. Wear shoes with grip. There aren’t any restrooms.',
    sources: [HIKE, MAP],
  },
  {
    ...elysPeakTrailhead,
    id: 'duladv-elys-peak-trailhead-explore-more',
    category: 'exploreMore',
    title: 'If you’ve got all day',
    body: 'The old railroad line is a 10-mile gravel trail now, with two high steel bridges on it. It joins up with another trail to make a loop, and it’s good on a bike.',
    sources: [TUNNEL_TRAIL],
  },

  // --- The Railway Tunnel ---
  {
    ...dwpTunnel,
    id: 'duladv-dwp-tunnel-lead-couple',
    lead: true,
    category: 'momentTogether',
    groups: ['Couple'],
    body: 'Halfway in, lights off, hold hands. Ten seconds.',
    sources: [],
  },
  {
    ...dwpTunnel,
    id: 'duladv-dwp-tunnel-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Halfway in, switch off your light and count to 10. Then look at how bright the end has become.',
    sources: [],
  },
  {
    ...dwpTunnel,
    id: 'duladv-dwp-tunnel-look-closer',
    category: 'lookCloser',
    title: 'Read the walls',
    body: 'Shine your light along the rock and look for straight grooves. They’re where the drills went in, before each blast in 1910.',
    sources: [TUNNEL_TRAIL],
  },
  {
    ...dwpTunnel,
    id: 'duladv-dwp-tunnel-good-to-know',
    category: 'goodToKnow',
    title: 'When it’s icy',
    body: 'In winter and early spring, big icicles hang from the roof, and the floor freezes. If the ice looks bad, go around by the trail instead of through.',
    sources: [HIKE],
  },

  // --- Ely’s Peak ---
  {
    ...elysPeakSummit,
    id: 'duladv-elys-peak-summit-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Don’t sit down yet. Turn all the way around once, slowly. Then sit down.',
    sources: [],
  },
  {
    ...elysPeakSummit,
    id: 'duladv-elys-peak-summit-family-mission',
    category: 'familyMission',
    title: 'Find where you’re going',
    body: 'Look southwest along the river. Somewhere in those hills is the Swinging Bridge, where you’ll be standing this afternoon. First one to point in the right direction gets the last snack.',
    sources: [MAP],
  },
  {
    ...elysPeakSummit,
    id: 'duladv-elys-peak-summit-good-to-know',
    category: 'goodToKnow',
    title: 'Going down',
    body: 'Most people slip on the way down, not up. Take the rock slowly, above all if it’s wet, and keep to the marked trail so you come out where you left the car.',
    sources: [HIKE],
  },

  // --- The Swinging Bridge ---
  {
    ...jayCookeSwingingBridge,
    id: 'duladv-jay-cooke-swinging-bridge-lead-couple',
    lead: true,
    category: 'momentTogether',
    groups: ['Couple'],
    body: 'Meet in the middle, coming from opposite ends.',
    sources: [],
  },
  {
    ...jayCookeSwingingBridge,
    id: 'duladv-jay-cooke-swinging-bridge-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Stand still in the middle while somebody else walks. You’ll feel every step.',
    sources: [JAY_COOKE],
  },
  {
    ...jayCookeSwingingBridge,
    id: 'duladv-jay-cooke-swinging-bridge-photo-spot',
    category: 'photoSpot',
    title: 'Straight down the middle',
    body: 'The planks run away from you, across the river and into the woods.',
    photo: {
      src: jayCookeSwingingBridgeSpot,
      alt: 'The wooden deck and wire sides of the swinging bridge at Jay Cooke State Park, running straight ahead into fall woods',
      author: 'Lorie Shaull',
      license: 'CC BY 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
      source: 'https://commons.wikimedia.org/wiki/File:Jay_Cooke_Swing_Bridge_in_Carlton,_Minnesota.jpg',
    },
    guide: {
      stand: 'Right at the start of the bridge, in the middle.',
      face: 'South, across to the other side.',
      frame: 'Line up the towers in the center, and let both railings run in from the corners.',
      camera: 'The wide lens, held at waist height.',
      light: 'Early, before anyone’s on it. The leaves here turned in mid-September when this one was taken.',
      access: 'Let people past, and wait until the bridge stops moving.',
    },
    place: {
      name: 'North end of the bridge',
      point: { lat: 46.653978, lng: -92.370439 },
      from: 'The photographer’s own position, checked against OpenStreetMap',
      checked: '2026-12-20',
      approach: 'From the visitor center, take the short path down to the river. Stop before the first plank.',
    },
    sources: [
      'https://commons.wikimedia.org/wiki/File:Jay_Cooke_Swing_Bridge_in_Carlton,_Minnesota.jpg',
      'https://www.openstreetmap.org',
    ],
  },
  {
    ...jayCookeSwingingBridge,
    id: 'duladv-jay-cooke-swinging-bridge-look-closer',
    category: 'lookCloser',
    title: 'The same rock, on its side',
    body: 'Look at the angle of the slabs. Those layers were once flat, one on top of another, on the bottom of a sea. Tilt your head until they’re level, and you’re looking at the sea floor.',
    sources: [JAY_COOKE],
  },
  {
    ...jayCookeSwingingBridge,
    id: 'duladv-jay-cooke-swinging-bridge-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'Who else is here',
    body: 'Black bears and wolves have been seen in this park, and so have 173 kinds of birds. You’re much likelier to hear a pileated woodpecker, hammering like a carpenter.',
    sources: [JAY_COOKE],
  },
  {
    ...jayCookeSwingingBridge,
    id: 'duladv-jay-cooke-swinging-bridge-good-to-know',
    category: 'goodToKnow',
    title: 'Permit, water and restrooms',
    body: 'You need a vehicle permit for the park. The river’s much stronger than it looks, so don’t swim, and keep off wet rock. There are restrooms at the visitor center, by the bridge.',
    cost: '$7 for a day, or $35 for a year.',
    sources: [PERMIT, JAY_COOKE],
  },

  // --- Oldenburg Point ---
  {
    ...oldenburgPoint,
    id: 'duladv-oldenburg-point-lead',
    lead: true,
    category: 'tasteLocal',
    body: 'Whatever’s left in your bag will taste better here than anything you paid for today.',
    sources: [],
  },
  {
    ...oldenburgPoint,
    id: 'duladv-oldenburg-point-lead-couple',
    lead: true,
    category: 'quietMoment',
    groups: ['Couple'],
    body: 'Agree on the best five minutes of the day. You’re only allowed one answer.',
    sources: [],
  },
  {
    ...oldenburgPoint,
    id: 'duladv-oldenburg-point-explore-more',
    category: 'exploreMore',
    title: 'Two lookouts',
    body: 'There’s one viewpoint a minute south of the picnic ground, and another a few minutes farther on. The second one’s usually quieter.',
    sources: [MAP],
  },
  {
    ...oldenburgPoint,
    id: 'duladv-oldenburg-point-good-to-know',
    category: 'goodToKnow',
    title: 'Restrooms',
    body: 'There’s one about a minute east, by the picnic ground.',
    sources: [MAP],
  },
]
