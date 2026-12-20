// What to do at each stop of the Florence journey (aiJourneys/florence.js),
// for While You're Here (whileHere.js says how these are written, and how
// they're picked). Looked up in December 2026, at the `sources` on each one.
// Nobody from Unfold has checked them on the spot.

import sanMiniatoSpot from '../assets/journey/florence/photo-spot-san-miniato.jpg'
import piazzaleSpot from '../assets/journey/florence/photo-spot-piazzale.jpg'

// The same on all of them.
const HERE = { journeyId: 'florence', checked: '2026-12-20', status: 'published' }

const duomo = { ...HERE, stopId: 'duomo', stage: 'departure' }
const ponteVecchio = { ...HERE, stopId: 'ponteVecchio', stage: 'discovery' }
const roseGarden = { ...HERE, stopId: 'roseGarden', stage: 'build' }
const sanMiniato = { ...HERE, stopId: 'sanMiniato', stage: 'peak' }
const piazzale = { ...HERE, stopId: 'piazzale', stage: 'afterglow' }

// Where things were looked up.
const MAP = 'https://www.openstreetmap.org'
const DUOMO = 'https://en.wikipedia.org/wiki/Florence_Cathedral'
const BRIDGE = 'https://en.wikipedia.org/wiki/Ponte_Vecchio'
const CHURCH = 'https://en.wikipedia.org/wiki/San_Miniato_al_Monte'
const SQUARE = 'https://en.wikipedia.org/wiki/Piazzale_Michelangelo'

export default [
  // --- The Duomo ---
  {
    ...duomo,
    id: 'firenze-duomo-lead-couple',
    lead: true,
    category: 'momentTogether',
    groups: ['Couple'],
    body: 'Walk round it in opposite directions, and meet at the back. Tell each other what you found.',
    sources: [DUOMO],
  },
  {
    ...duomo,
    id: 'firenze-duomo-lead',
    lead: true,
    category: 'lookCloser',
    body: 'Put one hand on the marble, and look straight up. That’s the size of it.',
    sources: [DUOMO],
  },
  {
    ...duomo,
    id: 'firenze-duomo-look-closer',
    category: 'lookCloser',
    title: 'A clock that runs backwards',
    body: 'If you go in, turn round and look above the door. Paolo Uccello painted a clock there in 1443, with one hand and 24 hours, and it counts from sunset, not from midnight.',
    sources: [DUOMO],
  },
  {
    ...duomo,
    id: 'firenze-duomo-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'Struck by lightning',
    body: 'The gold ball at the top was knocked off in a storm, and crashed into the square behind the cathedral. Look for a round piece of white marble in the paving. That’s where it landed.',
    sources: [DUOMO],
  },
  {
    ...duomo,
    id: 'firenze-duomo-good-to-know',
    category: 'goodToKnow',
    title: 'Toilets and dress',
    body: 'Cover your shoulders and knees to go inside. There’s a paid toilet about 2 minutes northwest.',
    cost: 'The cathedral’s free. The dome and the bell tower need tickets.',
    sources: [MAP],
  },

  // --- Ponte Vecchio ---
  {
    ...ponteVecchio,
    id: 'firenze-ponte-vecchio-lead-couple',
    lead: true,
    category: 'momentTogether',
    groups: ['Couple'],
    body: 'Find the quietest place to stand on the noisiest bridge in Italy. It exists.',
    sources: [],
  },
  {
    ...ponteVecchio,
    id: 'firenze-ponte-vecchio-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Lean on the wall in the middle, and watch the river instead of the shops.',
    sources: [],
  },
  {
    ...ponteVecchio,
    id: 'firenze-ponte-vecchio-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'No padlocks, please',
    body: 'Couples used to fasten padlocks around the statue of Cellini, the goldsmith. The city took off 5,500 of them, because they were damaging the bridge. Just say it to each other.',
    sources: [BRIDGE],
  },
  {
    ...ponteVecchio,
    id: 'firenze-ponte-vecchio-taste-local',
    category: 'tasteLocal',
    title: 'Wine through a hole in the wall',
    body: 'In the old streets near the river, look for tiny arched openings, just big enough for a bottle. Noble families sold their wine through them, and it kept people apart in the plague. A few pour again.',
    sources: ['https://en.wikipedia.org/wiki/Wine_window'],
  },

  // --- The Rose Garden ---
  {
    ...roseGarden,
    id: 'firenze-rose-garden-lead-couple',
    lead: true,
    category: 'momentTogether',
    groups: ['Couple'],
    body: 'Each choose a rose for the other by its smell. Don’t say why.',
    sources: [],
  },
  {
    ...roseGarden,
    id: 'firenze-rose-garden-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Sit until you’ve stopped taking photos.',
    sources: [],
  },
  {
    ...roseGarden,
    id: 'firenze-rose-garden-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'A corner of Kyoto',
    body: 'Look for a small, quiet place with raked lines and stones. It’s a Japanese garden, a present from a Zen temple in Kyoto, which is Florence’s twin city.',
    sources: ['https://en.wikipedia.org/wiki/Giardino_delle_Rose'],
  },
  {
    ...roseGarden,
    id: 'firenze-rose-garden-good-to-know',
    category: 'goodToKnow',
    title: 'When it’s in flower',
    body: 'Most of the roses are out in May and June. It opens at 9 AM and closes around sunset, so it shuts much earlier in winter.',
    cost: 'Free.',
    sources: [
      'https://it.wikipedia.org/wiki/Giardino_delle_Rose',
      'https://www.feelflorence.it/en/node/12083',
    ],
  },

  // --- San Miniato al Monte ---
  {
    ...sanMiniato,
    id: 'firenze-san-miniato-lead-couple',
    lead: true,
    category: 'momentTogether',
    groups: ['Couple'],
    body: 'During the chant, don’t whisper to each other. Hold hands instead.',
    sources: [],
  },
  {
    ...sanMiniato,
    id: 'firenze-san-miniato-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Stay until after the last note. The silence is part of it.',
    sources: [],
  },
  {
    ...sanMiniato,
    id: 'firenze-san-miniato-photo-spot',
    category: 'photoSpot',
    title: 'The quieter view',
    body: 'Florence from higher up, over the cemetery wall and the cypresses, and without a hundred elbows.',
    photo: {
      src: sanMiniatoSpot,
      alt: 'Florence from the terrace of San Miniato al Monte, with the cathedral dome beyond dark trees, under a wide blue sky with thin clouds',
      author: 'Thomas Woodtli',
      license: 'CC BY-SA 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
      source: 'https://commons.wikimedia.org/wiki/File:Florence_(35143078455).jpg',
    },
    guide: {
      stand: 'On the terrace in front of the church, at the top of the steps.',
      face: 'Northwest, over the city.',
      frame: 'Keep the trees and the old gate along the bottom, and find the dome just above them.',
      camera: 'Take it wide first, for the sky. Then zoom to 3× for the dome.',
      light: 'Late afternoon. This one was taken at about 5:30 PM in June.',
      access: 'A long flight of steps up from the road. People come here to pray, so keep your voices down.',
    },
    place: {
      name: 'The terrace of San Miniato',
      point: { lat: 43.759694, lng: 11.264696 },
      from: 'OpenStreetMap, checked against photos taken there',
      checked: '2026-12-20',
      approach: 'Come up the last steps to the front of the church, then turn your back to it.',
    },
    sources: [
      'https://commons.wikimedia.org/wiki/File:Florence_(35143078455).jpg',
      'https://www.openstreetmap.org',
    ],
  },
  {
    ...sanMiniato,
    id: 'firenze-san-miniato-look-closer',
    category: 'lookCloser',
    title: 'Stars in the floor',
    body: 'Look down as you walk up the middle. The marble floor was laid in 1207, and one panel has the signs of the zodiac. Find yours.',
    sources: ['https://it.wikipedia.org/wiki/Basilica_di_San_Miniato_al_Monte'],
  },
  {
    ...sanMiniato,
    id: 'firenze-san-miniato-cultural-moment',
    category: 'culturalMoment',
    title: 'The saint who walked uphill',
    body: 'The story says that Minias was beheaded by the river, picked up his head, crossed the water, and walked up here to be buried. You’ve just done the same climb, with fewer problems.',
    sources: [CHURCH],
  },
  {
    ...sanMiniato,
    id: 'firenze-san-miniato-hidden-discovery',
    category: 'hiddenDiscovery',
    title: 'Pinocchio’s father',
    body: 'Carlo Collodi, who wrote Pinocchio, is buried in the graveyard beside the church. It’s full of small marble houses, and hardly anyone goes in.',
    sources: ['https://en.wikipedia.org/wiki/Cimitero_delle_Porte_Sante'],
  },

  // --- Piazzale Michelangelo ---
  {
    ...piazzale,
    id: 'firenze-piazzale-lead-couple-romantic',
    lead: true,
    category: 'momentTogether',
    groups: ['Couple'],
    moods: ['Romantic'],
    body: 'Find the two places you stood this morning. Then find where you’ll have dinner.',
    sources: [],
  },
  {
    ...piazzale,
    id: 'firenze-piazzale-lead',
    lead: true,
    category: 'quietMoment',
    body: 'Stay for ten minutes after everyone’s clapped for the sunset. That’s when the lights come on.',
    sources: [],
  },
  {
    ...piazzale,
    id: 'firenze-piazzale-photo-spot',
    category: 'photoSpot',
    title: 'The one you came for',
    body: 'The river, the bridge, the tower and the dome, all in a line, with the sky going pink behind them.',
    photo: {
      src: piazzaleSpot,
      alt: 'Florence at sunset from Piazzale Michelangelo, with the Ponte Vecchio, the tower of Palazzo Vecchio and the cathedral dome under a pink and violet sky',
      author: 'Benson Kua',
      license: 'CC BY-SA 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
      source: 'https://commons.wikimedia.org/wiki/File:Florence_from_the_Top_(5368497781).jpg',
    },
    guide: {
      stand: 'At the wall on the city side of the square, toward the left-hand end.',
      face: 'Northwest, down over the river.',
      frame: 'Put Ponte Vecchio on the left and the dome on the right, with two thirds of the picture for the city.',
      camera: 'The normal lens (1×), held sideways. Rest it on the wall when it gets dark.',
      light: 'From half an hour before sunset until half an hour after. The lights come on last.',
      access: 'Get here early for a place at the wall. Mind your bag while you’re looking at the view.',
    },
    place: {
      name: 'The wall of the square',
      point: { lat: 43.763119, lng: 11.26488 },
      from: 'OpenStreetMap, checked against photos taken there',
      checked: '2026-12-20',
      approach: 'From the bronze David, walk to the wall on the city side, and follow it to the left.',
    },
    sources: [
      'https://commons.wikimedia.org/wiki/File:Florence_from_the_Top_(5368497781).jpg',
      'https://www.openstreetmap.org',
    ],
  },
  {
    ...piazzale,
    id: 'firenze-piazzale-look-closer',
    category: 'lookCloser',
    title: 'That isn’t the real David',
    body: 'Nor are the four figures around him. They’re bronze copies. The real ones are down there somewhere, under the roofs you’re looking at.',
    sources: [SQUARE],
  },
  {
    ...piazzale,
    id: 'firenze-piazzale-good-to-know',
    category: 'goodToKnow',
    title: 'Going back down',
    body: 'The path through the rose garden closes in the evening, so use the steps or the road. Hold on to your bag in the crowd. There are paid toilets about a minute west.',
    cost: 'Free.',
    sources: [MAP],
  },
]
