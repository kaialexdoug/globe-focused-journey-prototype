// What's different between two of a journey's data: a version and now, or
// what's in the app and the draft. Each difference has where it is in words
// ("Peak · Story, block 3"), and what it was and is. A photo's also has the
// photos themselves (`wasPhoto` and `isPhoto`: { ref, edit, position }).

import { PARTS, stopsOf } from '../../../main-app/src/journeyFormat.js'
import { ADJUSTMENTS, BEFORE_YOU_GO, PART_NAMES } from './choices.js'
import { inOrder, pointText, without } from './data.js'

const FIELD_NAMES = {
  name: 'Name',
  location: 'Place',
  city: 'City',
  startArea: 'Starts in',
  timeZone: 'Time zone',
  photoAlt: 'Photo description',
  photoInfo: 'Photo’s source',
  photoStop: 'Cover photo is of',
  blurb: 'Line under its name',
  description: 'About it',
  walking: 'Walking',
  difficulty: 'Difficulty',
  experiences: 'Kinds of experience',
  experienceLevel: 'What to expect',
  whyCool: 'Why It’s Cool',
  bestTime: 'Best time',
  openingHours: 'Opening hours',
  transport: 'Getting there summary',
  match: 'Matching',
  event: 'Event',
  venue: 'Venue',
  wrapUp: 'Ending',
  story: 'Ending',
  summary: 'Summary',
  memory: 'Memory line',
  teaser: 'Teaser',
  mapPlace: 'Directions address',
  mapPoint: 'Exact spot',
  mapName: 'Name on the map',
  travelMode: 'Way there',
  vehicle: 'Way there',
  travelMinutes: 'Travel time',
  distanceMeters: 'Distance',
  extraMeters: 'Extra walking',
  effort: 'Effort',
  followSigns: 'Follow the signs',
  stayMinutes: 'Time there',
  detoursNote: 'About the detours',
  nearby: 'Nearby',
  whileHere: 'Old tips',
  verified: 'Unfold Verified',
  aiMade: 'Made with AI',
  editable: 'Choose Next Stop',
  experimental: 'Experimental',
  guideNotes: 'Notes for Your Guide',
}

function inWords(value) {
  if (value === undefined || value === null || value === '') {
    return ''
  }
  if (Array.isArray(value)) {
    return value.map(inWords).filter(Boolean).join('\n')
  }
  if (typeof value === 'object') {
    if (value.text !== undefined) {
      return pointText(value.lead ? value : value.text)
    }
    return Object.entries(value)
      .map(([key, each]) => [key, inWords(each)])
      .filter(([, words]) => words)
      .map(([key, words]) => `${key}: ${words}`)
      .join('\n')
  }
  return value === true ? 'Yes' : value === false ? 'No' : String(value)
}

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b)

// A photo, and what's been done to it: "Cropped, warmth +20".
const PHOTO_FIELDS = ['photo', 'photoEdit', 'photoPosition']

function photoInWords({ ref, edit = {}, position }) {
  if (!ref) {
    return ''
  }
  const done = [
    edit.crop && 'cropped',
    ...ADJUSTMENTS.filter(({ key }) => edit[key]).map(
      ({ key, label }) => `${label.toLowerCase()} ${edit[key] > 0 ? '+' : '−'}${Math.abs(edit[key])}`,
    ),
    position && `centered on ${position}`,
  ].filter(Boolean)
  const words = done.length > 0 ? done.join(', ') : 'as it was taken'
  return words[0].toUpperCase() + words.slice(1)
}

function comparePhotos(wasPhoto, isPhoto, where, found, field = 'Photo') {
  if (!same(wasPhoto, isPhoto)) {
    found.push({ where, field, was: photoInWords(wasPhoto), is: photoInWords(isPhoto), wasPhoto, isPhoto })
  }
}

const photoIn = (item) => ({ ref: item?.photo || null, edit: item?.photoEdit, position: item?.photoPosition })
const spotPhoto = (suggestion) => ({ ref: suggestion?.photo?.src || null, edit: suggestion?.photo?.edit })

function fieldsOf(before, after, where, found, leftOut = []) {
  comparePhotos(photoIn(before), photoIn(after), where, found)
  const keys = new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])
  for (const key of keys) {
    if (leftOut.includes(key) || PHOTO_FIELDS.includes(key) || same(before?.[key], after?.[key])) {
      continue
    }
    const was = inWords(before?.[key])
    const is = inWords(after?.[key])
    if (was !== is) {
      found.push({ where, field: FIELD_NAMES[key] ?? key, was, is })
    }
  }
}

function listOf(before = [], after = [], where, field, found) {
  const length = Math.max(before.length, after.length)
  for (let index = 0; index < length; index++) {
    const was = inWords(before[index])
    const is = inWords(after[index])
    if (was !== is) {
      found.push({ where, field: `${field}, ${index + 1}`, was, is })
    }
  }
}

export function compare(one, other) {
  const before = inOrder(one)
  const after = inOrder(other)
  const found = []
  fieldsOf(before, after, 'Journey', found, ['format', 'id', 'studio', 'stops', 'beforeYouGo', 'suggestions', ...PARTS])
  for (const { key, title } of BEFORE_YOU_GO) {
    listOf(before.beforeYouGo?.[key], after.beforeYouGo?.[key], 'Before you go', title, found)
  }
  fieldsOf(
    { checked: before.beforeYouGo?.checked },
    { checked: after.beforeYouGo?.checked },
    'Before you go',
    found,
  )

  const olds = stopsOf(before)
  const news = stopsOf(after)
  const match = ({ stop, part }) => (each) => (part === 'detour' ? each.stop.id === stop.id : each.part === part)
  for (const at of news) {
    const where = at.part === 'detour' ? `Detour: ${at.stop.name || 'unnamed'}` : PART_NAMES[at.part]
    const old = olds.find(match(at))
    if (!old) {
      found.push({ where, field: 'The whole step', was: '', is: at.stop.name || 'A new step' })
      continue
    }
    fieldsOf(old.stop, at.stop, where, found, ['id', 'narration', 'detours'])
    listOf(old.stop.narration, at.stop.narration, where, 'Story', found)
  }
  for (const at of olds.filter((each) => !news.some(match(each)))) {
    found.push({ where: 'Detours', field: 'The whole step', was: at.stop.name || 'A step', is: '' })
  }

  const suggestions = (list) => new Map((list ?? []).map((each) => [each.id, each]))
  const was = suggestions(before.suggestions)
  const is = suggestions(after.suggestions)
  for (const id of new Set([...was.keys(), ...is.keys()])) {
    const [a, b] = [was.get(id), is.get(id)]
    const field = (b ?? a).title || 'Unfold Suggestion'
    comparePhotos(spotPhoto(a), spotPhoto(b), 'While you’re here', found, `Photo of ${field}`)
    const words = (each) =>
      each
        ? inWords({
            ...without(each, 'id', 'journeyId', 'stopId', 'stage', 'category', 'photo', 'status'),
            photo: each.photo && without(each.photo, 'src', 'edit'),
            hidden: each.status !== 'published' || undefined,
          })
        : ''
    if (words(a) !== words(b)) {
      found.push({ where: 'While you’re here', field, was: words(a), is: words(b) })
    }
  }
  return found
}
