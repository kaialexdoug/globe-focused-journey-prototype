// What there is to choose from in a journey's blocks, in the app's own words.
// Whatever can come straight from the app does (its suggestion categories, for
// one), so the two can't drift apart.

import { CATEGORIES } from '../../../main-app/src/whileHere.js'

export { CATEGORIES }

export const PART_NAMES = {
  departure: 'Departure',
  discovery: 'Discovery',
  build: 'Build',
  detour: 'Detour',
  peak: 'Peak',
  afterglow: 'Afterglow',
}

// What each part is for, from the Journey Generator (ARC-01).
export const PART_ABOUT = {
  departure: 'Starts the experience: easy to find, and the first small thing to notice.',
  discovery: 'Introduces the place, and why it’s worth the walk.',
  build: 'Develops the story, and what you’re looking forward to.',
  detour: 'An optional side trip off the Build step.',
  peak: 'What the day has been building toward.',
  afterglow: 'Somewhere to slow down and let it settle.',
}

export const MOODS = ['Peaceful', 'Adventurous', 'Romantic', 'Curious', 'Playful', 'Cultural']
export const WITH = ['Solo', 'Couple', 'Family', 'Friends / Group']
export const PREFERENCES = [
  'Pet friendly',
  'Avoid alcohol',
  'More nature',
  'Food stops',
  'Coastal',
  'More urban',
  'Hiking involved',
  'Budget friendly',
]

export const DIFFICULTIES = ['Easy', 'Moderate', 'Active']
export const WALKING_WORDS = ['Easy walking', 'Flat walking', 'Moderate walking', 'Some climbing', 'Walk + drive', 'Walk']

export const EFFORTS = [
  { value: 'easy', label: 'Easy' },
  { value: 'moderate', label: 'Moderate' },
  { value: 'hard', label: 'Hard' },
]

// How you get to a step. A bus is transit as far as Google Maps is concerned,
// with `vehicle` so the app says "by bus" (journeyTimes.js).
export const WAYS = [
  { value: 'walking', label: 'Walk', fields: { travelMode: 'walking', vehicle: undefined } },
  { value: 'transit', label: 'Train', fields: { travelMode: 'transit', vehicle: undefined } },
  { value: 'bus', label: 'Bus', fields: { travelMode: 'transit', vehicle: 'bus' } },
  { value: 'driving', label: 'Drive', fields: { travelMode: 'driving', vehicle: undefined } },
  { value: 'bicycling', label: 'Bike', fields: { travelMode: 'bicycling', vehicle: undefined } },
]

export const BEFORE_YOU_GO = [
  { key: 'bring', title: 'What to bring' },
  { key: 'costs', title: 'Tickets & costs' },
  { key: 'getting', title: 'Transportation & parking' },
  { key: 'tips', title: 'Local insider tips' },
  { key: 'restrictions', title: 'Hours & closures' },
  { key: 'rules', title: 'Important restrictions' },
  { key: 'access', title: 'Accessibility' },
]

// What a step's story is made of (Narration.jsx), and where each usually goes.
export const STORY_KINDS = [
  { value: 'text', label: 'Paragraph', block: { text: '' } },
  { value: 'heading', label: 'Heading', block: { kind: 'heading', text: '' } },
  { value: 'find', label: 'Can you find it?', block: { kind: 'find', text: '' } },
  { value: 'lead', label: 'Opening line', block: { className: 'narrationLead', text: '' } },
  { value: 'close', label: 'Closing line', block: { className: 'narrationClose', text: '' } },
]

export function storyKind(block) {
  if (block.kind) {
    return block.kind
  }
  return { narrationLead: 'lead', narrationClose: 'close' }[block.className] ?? 'text'
}

// What a Photo Op Spot says about taking the photo.
export const GUIDE = [
  { key: 'stand', label: 'Stand here', hint: 'Where to stand, by a landmark' },
  { key: 'face', label: 'Face', hint: 'Which way to point the camera' },
  { key: 'frame', label: 'Frame', hint: 'What to put where in the picture' },
  { key: 'camera', label: 'Camera', hint: 'Zoom, height, phone upright or sideways' },
  { key: 'light', label: 'Best light', hint: 'When it looks its best' },
  { key: 'access', label: 'Access', hint: 'Steps, surfaces, and any rules' },
]

export const NEARBY_KINDS = [
  { value: 'photo', label: 'Photo spot' },
  { value: 'food', label: 'Food & drink' },
  { value: 'culture', label: 'Museums & culture' },
]

// What can be done to a photo's light and colour (drawPhoto.js), each from
// −100 to 100.
export const ADJUSTMENTS = [
  { key: 'brightness', label: 'Brightness' },
  { key: 'contrast', label: 'Contrast' },
  { key: 'saturation', label: 'Color' },
  { key: 'warmth', label: 'Warmth' },
]

// The most characters a journey's notes for Your Guide can have.
export const GUIDE_NOTES_MOST = 1500

// Where a journey is on its way to the app (the handoff's Draft, In review and
// Approved; whether it's in the app is worked out, in store/journeys.js).
export const STATUSES = [
  { value: 'draft', label: 'Draft' },
  { value: 'review', label: 'In review' },
  { value: 'approved', label: 'Approved' },
]
