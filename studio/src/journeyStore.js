// Where the studio gets its journeys from, and where new ones are kept.
// Everything in the studio that reads or makes journeys goes through this
// file, so when the database is set up, this is the one file that changes.
//
// For now there are two kinds:
//
// - Three from the app, read straight from its journey files in main-app/src,
//   to keep things manageable while the studio takes shape: the two
//   walked-and-checked journeys and one made with AI. They can't be changed
//   or deleted here, since they're the app's own files.
// - New ones made with Create new journey, and their stops. Until there's a
//   database these are only kept in this browser (localStorage), so they don't
//   show up on another computer, and clearing the browser's data loses them.
//
// On screen the studio calls a journey's stops its "steps" (the Journey Steps
// tab, its Steps List, the Step Editor, Step type). The code still calls them
// stops, the same as the app's journey files do.
//
// A journey made here also has its general information (`info`, the Journey
// Information tab): see emptyInfo() for what's in it.

import { EXPERIENCES } from '../../main-app/src/experienceIcons.js'
import { EXPERIENCE_LEVELS } from '../../main-app/src/experienceLevels.js'
import { fullPlaceName, kawagoeJourney, odawaraJourney } from '../../main-app/src/journeyStops.js'
import { journeyHours } from '../../main-app/src/journeyTimes.js'
import kamakuraJourney from '../../main-app/src/aiJourneys/kamakura.js'

const APP_JOURNEYS = [odawaraJourney, kawagoeJourney, kamakuraJourney]

export const DEFAULT_NAME = 'Untitled journey'

// What a stop can be: the app's five parts of a journey, in the order they
// come (since 4 Dec 2026; Hook, Memory and Other were dropped, as the app has
// no such stops). Detours, which branch off the Build stop, come later.
export const STOP_TYPES = [
  { value: 'departure', label: 'Departure' },
  { value: 'discovery', label: 'Discovery' },
  { value: 'build', label: 'Build' },
  { value: 'peak', label: 'Peak' },
  { value: 'afterglow', label: 'Afterglow' },
]

// The types dropped on 4 Dec 2026, which a stop saved before then may still
// have, so the Step Editor can say what it was and ask for one of the five.
export const RETIRED_TYPES = { hook: 'Hook', memory: 'Memory', other: 'Other' }

// How you get to a step from the one before (for the first step, how you get
// to the start), in the app's words (`travelMode`). Transit is by train in
// the app ("12 min by train").
export const STOP_TRAVEL_MODES = [
  { value: 'walking', label: 'Walking' },
  { value: 'transit', label: 'Transit (train)' },
  { value: 'driving', label: 'Driving' },
  { value: 'bicycling', label: 'Cycling' },
]

// How hard it is to get to a step (`effort.level`), as in the app's route
// preview.
export const EFFORT_LEVELS = [
  { value: 'easy', label: 'Easy' },
  { value: 'moderate', label: 'Moderate' },
  { value: 'hard', label: 'Hard' },
]

const STORAGE_KEY = 'unfold-studio.newJourneys'

function makeId(kind) {
  return `${kind}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`
}

function loadNewJourneys() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    // Ones made before stops could be added have none, and ones made before
    // there was a Save button were last saved when they were made.
    // Ones made before the Journey Information tab have no information yet.
    return Array.isArray(saved)
      ? saved.map((journey) => ({
          stops: [],
          savedAt: journey.createdAt,
          ...journey,
          info: { ...emptyInfo(), ...journey.info, beforeYouGo: { ...emptyInfo().beforeYouGo, ...journey.info?.beforeYouGo } },
        }))
      : []
  } catch {
    return []
  }
}

// The journeys made here: loaded at the end of this file (see there), once
// everything they're filled out with is set up.
let newJourneys = []

function saveNewJourneys() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newJourneys))
  } catch {
    // Not saved in the browser, so the change is gone when the page is closed.
  }
}

// The newest first, then the app's.
export function listJourneys() {
  return [...newJourneys, ...APP_JOURNEYS]
}

export function getJourney(id) {
  return listJourneys().find((journey) => journey.id === id) ?? null
}

// Whether a journey was made here, so it can be changed and deleted here. The
// app's are its own files, so for now they can only be changed there.
export function madeInStudio(journey) {
  return newJourneys.some((made) => made.id === journey.id)
}

// The name a journey would get: the one asked for, or with " (1)" after it if
// a journey's already called that, " (2)" if that's taken too, and so on.
// Capitals don't count, so "untitled journey" is taken by "Untitled journey".
// Left blank, it's "Untitled journey". When renaming one, `renamingId` is its
// id, so its own name doesn't count as taken.
export function uniqueName(name, renamingId = null) {
  const wanted = name.trim() || DEFAULT_NAME
  const others = listJourneys().filter((journey) => journey.id !== renamingId)
  const taken = new Set(others.map((journey) => journey.name.trim().toLowerCase()))
  if (!taken.has(wanted.toLowerCase())) {
    return wanted
  }
  let number = 1
  while (taken.has(`${wanted} (${number})`.toLowerCase())) {
    number += 1
  }
  return `${wanted} (${number})`
}

// A new, empty journey with just a name, which is saved straight away.
export function createJourney(name) {
  const now = new Date().toISOString()
  const journey = {
    id: makeId('new'),
    name: uniqueName(name),
    // Not in the app yet. The Library labels it DRAFT.
    draft: true,
    createdAt: now,
    savedAt: now,
    stops: [],
    info: emptyInfo(),
  }
  newJourneys = [journey, ...newJourneys]
  saveNewJourneys()
  return journey
}

// Save in the editor: a journey made here, with its name, its stops and its
// information as they are now. Its name is kept apart from the others' names
// the same way as a new journey's. Each stop is tidied on the way: spaces
// trimmed off its title, directions address and effort note, its spot
// rounded like the journey's, and its time there put in order (see tidyStay)
// (and the type name an Other used to have, dropped). So is its
// information: spaces trimmed off what was typed, and the walking difficulty
// kept only on a walking journey. Gives back the name, stops and information
// as they were saved, and when.
export function saveJourney(id, { name, stops, info }) {
  const savedName = uniqueName(name, id)
  const savedStops = stops.map((stop) => {
    const tidy = {
      ...stop,
      title: stop.title.trim(),
      mapPlace: (stop.mapPlace ?? '').trim(),
      mapPoint: stop.mapPoint ? { lat: round6(stop.mapPoint.lat), lng: round6(stop.mapPoint.lng) } : null,
      effort: { level: stop.effort?.level ?? '', note: (stop.effort?.note ?? '').trim() },
      stayMinutes: tidyStay(stop.stayMinutes),
    }
    delete tidy.otherType
    return tidy
  })
  const savedInfo = tidyInfo(info)
  const savedAt = new Date().toISOString()
  // A hero image that's just been replaced or removed isn't needed any more.
  const oldHeroId = newJourneys.find((journey) => journey.id === id)?.info?.heroImage?.id
  if (oldHeroId && oldHeroId !== savedInfo.heroImage?.id) {
    deleteHeroImage(oldHeroId)
  }
  newJourneys = newJourneys.map((journey) =>
    journey.id === id ? { ...journey, name: savedName, stops: savedStops, info: savedInfo, savedAt } : journey,
  )
  saveNewJourneys()
  return { name: savedName, stops: savedStops, info: savedInfo, savedAt }
}

// --- A journey's information (the Journey Information tab) ---

// How it can get around, in the order they're offered. Transit is any public
// transport, and Mixed any mix of ways, for journeys that use several.
export const TRANSPORT_MODES = [
  { value: 'walking', label: 'Walking' },
  { value: 'cycling', label: 'Cycling' },
  { value: 'car', label: 'Car' },
  { value: 'train', label: 'Train' },
  { value: 'bus', label: 'Bus' },
  { value: 'transit', label: 'Transit (public transport)', note: 'Any public transport: trains, buses, trams or ferries.' },
  { value: 'ferry', label: 'Ferry' },
  { value: 'mixed', label: 'Mixed', note: 'More than one way of getting around, such as walking and a train.' },
]

// How hard the walking is, for a walking journey: the same three words as the
// app's journeys (`difficulty`).
export const WALKING_EFFORTS = [
  { value: 'easy', label: 'Easy' },
  { value: 'moderate', label: 'Moderate' },
  { value: 'active', label: 'Active' },
]

// The kinds of experience a journey can be (the V2 handoff's eight), with
// their symbols and what each means, straight from the app so they match.
// A journey can be several.
export const JOURNEY_TYPES = Object.entries(EXPERIENCES).map(([name, { Icon, about }]) => ({ name, Icon, about }))

// What kind of experience it is (Expectations on the app's journey page),
// straight from the app: Simple Escape, Local Discovery, Rich Experience or
// Standout Journey, each with its sentence.
export const EXPECTATIONS = Object.entries(EXPERIENCE_LEVELS).map(([value, { label, text }]) => ({ value, label, text }))

// --- The Details part of a journey's information (Recommended Season, Time of
// Day and Before You Go, as in the app's Details tab) ---

// The seasons, in the order they're offered (any number can be picked; all
// four is "All year").
export const SEASONS = [
  { value: 'spring', label: 'Spring' },
  { value: 'summer', label: 'Summer' },
  { value: 'fall', label: 'Fall' },
  { value: 'winter', label: 'Winter' },
]

// How the picked seasons read in the app: "Spring", "Spring or fall",
// "Spring, summer or fall", or "All year" for all four.
export function seasonsText(seasons) {
  const picked = SEASONS.filter((season) => seasons.includes(season.value)).map((season) => season.label.toLowerCase())
  if (picked.length === SEASONS.length) {
    return 'All year'
  }
  if (picked.length === 0) {
    return ''
  }
  const text = picked.length === 1 ? picked[0] : `${picked.slice(0, -1).join(', ')} or ${picked.at(-1)}`
  return text[0].toUpperCase() + text.slice(1)
}

// The best times of day to go, as the app's journeys most often put them.
// Anything else is typed in (Other).
export const TIMES_OF_DAY = [
  'Early morning',
  'Starting in the morning',
  'From mid-morning',
  'From late morning',
  'Early afternoon',
  'Late afternoon',
  'In the afternoon and evening',
  'Late afternoon into evening',
  'From early afternoon until after sunset',
  'During daylight hours',
]

// Before You Go's six lists, the same as the app's (beforeYouGoSections.js), in the
// same order. Each can have up to MAX_POINTS points.
export const BEFORE_YOU_GO = [
  { key: 'bring', title: 'What to bring' },
  { key: 'costs', title: 'Tickets & costs' },
  { key: 'getting', title: 'Transportation & parking' },
  { key: 'tips', title: 'Local insider tips' },
  { key: 'restrictions', title: 'Hours & closures' },
  { key: 'rules', title: 'Important restrictions' },
  { key: 'access', title: 'Accessibility' },
]

export const MAX_POINTS = 15

// "December 2026", as the app says when Before You Go was last checked.
export function checkedText(isoDate) {
  if (!isoDate) {
    return ''
  }
  const [year, month] = isoDate.split('-').map(Number)
  return new Date(year, month - 1, 1).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
}

// Today, as "2026-12-04", in this computer's own time zone.
export function today() {
  const now = new Date()
  const pad = (number) => String(number).padStart(2, '0')
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
}

// How long it takes, as a value like "hours:1.5" or "days:2": from half an
// hour to 23½ hours in half hours, then from a day to 30 days in half days.
export const DURATIONS = [
  ...halves(0.5, 23.5).map((amount) => ({ value: `hours:${amount}`, label: amountText(amount, 'hour') })),
  ...halves(1, 30).map((amount) => ({ value: `days:${amount}`, label: amountText(amount, 'day') })),
]

function halves(from, to) {
  const list = []
  for (let amount = from; amount <= to; amount += 0.5) {
    list.push(amount)
  }
  return list
}

// "½ hour", "1 hour", "1½ hours", "2 days".
function amountText(amount, unit) {
  const whole = Math.floor(amount)
  const number = `${whole || ''}${amount % 1 ? '½' : ''}`
  return `${number} ${unit}${amount > 1 ? 's' : ''}`
}

// A new journey's information, with nothing filled in yet:
// - location: where it is, as a label ("Miami, Florida, USA"): filled in from
//   the map (LocationField.jsx), and changed by hand if it's too specific or
//   not specific enough;
// - point: the exact spot picked on the map, { lat, lng }, for the weather
//   and how far away the journey is;
// - heroImage: its main photo, { id, name }, the picture kept with
//   saveHeroImage (or for one of the app's journeys, { url } of its photo);
// - duration: how long it takes, one of DURATIONS' values;
// - transport: how it gets around, one of TRANSPORT_MODES' values;
// - walkingEffort: how hard the walking is, for walking only (WALKING_EFFORTS);
// - types: the kinds of experience it is, JOURNEY_TYPES' names, as many as fit;
// - whyCool: what it's about, for Why It's Cool (paragraphs, split by a blank
//   line), and discovery, significance and feeling: a sentence each for The
//   Discovery, The Significance and The Feeling under it;
// - expectation: what kind of experience it is, one of EXPECTATIONS' values;
// - and for Details: seasons (SEASONS' values) with why (seasonWhy), the time
//   of day (one of TIMES_OF_DAY, or 'other' with its words in timeOfDayOther)
//   with why (timeWhy), Before You Go's six lists of points (beforeYouGo, by
//   BEFORE_YOU_GO's keys; a point can have **bold** words), and when Before
//   You Go was last checked (checked: { mode: 'now' or 'date', date }: Now
//   until a date's been saved, then that date).
export function emptyInfo() {
  return {
    location: '',
    point: null,
    heroImage: null,
    duration: '',
    transport: '',
    walkingEffort: '',
    types: [],
    whyCool: '',
    discovery: '',
    significance: '',
    feeling: '',
    expectation: '',
    seasons: [],
    seasonWhy: '',
    timeOfDay: '',
    timeOfDayOther: '',
    timeWhy: '',
    beforeYouGo: Object.fromEntries(BEFORE_YOU_GO.map((section) => [section.key, []])),
    checked: { mode: 'now', date: '' },
  }
}

function round6(number) {
  return Math.round(number * 1e6) / 1e6
}

function tidyInfo(info) {
  const trimmed = (text) => (text ?? '').trim()
  return {
    ...info,
    location: trimmed(info.location),
    // To six decimal places, about 10 cm: as exact as a click can be.
    point: info.point ? { lat: round6(info.point.lat), lng: round6(info.point.lng) } : null,
    walkingEffort: info.transport === 'walking' ? info.walkingEffort : '',
    // In the order they're offered, whatever order they were picked in.
    types: JOURNEY_TYPES.map((type) => type.name).filter((name) => info.types.includes(name)),
    whyCool: trimmed(info.whyCool),
    discovery: trimmed(info.discovery),
    significance: trimmed(info.significance),
    feeling: trimmed(info.feeling),
    seasons: SEASONS.map((season) => season.value).filter((value) => info.seasons.includes(value)),
    seasonWhy: trimmed(info.seasonWhy),
    timeOfDayOther: info.timeOfDay === 'other' ? trimmed(info.timeOfDayOther) : '',
    timeWhy: trimmed(info.timeWhy),
    // Blank points dropped.
    beforeYouGo: Object.fromEntries(
      BEFORE_YOU_GO.map(({ key }) => [
        key,
        (info.beforeYouGo[key] ?? []).map(trimmed).filter(Boolean).slice(0, MAX_POINTS),
      ]),
    ),
    // Now, or a date left blank, is the day it's saved. From then on it's that
    // date (shown as a date, not Now), until someone changes it.
    checked: {
      mode: 'date',
      date: info.checked.mode === 'date' && info.checked.date ? info.checked.date : today(),
    },
  }
}

// A journey's information, to show in the Journey Information tab: a journey
// made here has its own. One of the app's is worked out from its file, as
// near as the studio's choices allow, to show (it can't be changed here).
export function infoOf(journey) {
  if (madeInStudio(journey)) {
    const info = { ...emptyInfo(), ...journey.info }
    // Now only while there's no date yet: once one's been saved, it shows
    // that date (this also covers journeys saved with Now before 4 Dec 2026).
    const date = info.checked?.date ?? ''
    return { ...info, checked: date ? { mode: 'date', date } : { mode: 'now', date: '' } }
  }
  const hours = Math.max(0.5, Math.round(journeyHours(journey) * 2) / 2)
  return {
    location: fullPlaceName(journey.location),
    point: journey.departure?.mapPoint ?? null,
    heroImage: journey.photo ? { url: journey.photo } : null,
    duration: hours < 24 ? `hours:${hours}` : `days:${Math.round((hours / 24) * 2) / 2}`,
    transport: transportOf(journey),
    walkingEffort: (journey.difficulty ?? '').toLowerCase(),
    types: journey.experiences ?? [],
    whyCool: (journey.description ?? []).join('\n\n'),
    discovery: journey.whyCool?.discovery ?? '',
    significance: journey.whyCool?.significance ?? '',
    feeling: journey.whyCool?.feeling ?? '',
    expectation: journey.experienceLevel ?? '',
    ...detailsOf(journey),
  }
}

// One of the app's journeys' Details, as near as the studio's choices allow:
// the seasons named in its best season ("Spring or fall"; "All year" is all
// four), its best time of day (Other, if it isn't one of the usual ones), its
// Before You Go points (a bold start, { lead, text }, as **lead:** text), and
// when that was last checked, as the app has it ("November 2026").
function detailsOf(journey) {
  const best = journey.bestTime ?? {}
  const seasonWords = (best.season ?? '').toLowerCase()
  const allYear = /all year|any time/.test(seasonWords)
  const seasons = SEASONS.map((season) => season.value).filter(
    (value) => allYear || seasonWords.includes(value) || (value === 'fall' && seasonWords.includes('autumn')),
  )
  const usual = TIMES_OF_DAY.includes(best.timeOfDay)
  const beforeYouGo = journey.beforeYouGo ?? {}
  return {
    seasons,
    seasonWhy: [best.season && !allYear && seasons.length === 0 ? `In the app: ${best.season}.` : '', best.seasonNote ?? '']
      .filter(Boolean)
      .join(' '),
    timeOfDay: best.timeOfDay ? (usual ? best.timeOfDay : 'other') : '',
    timeOfDayOther: best.timeOfDay && !usual ? best.timeOfDay : '',
    timeWhy: best.timeNote ?? '',
    beforeYouGo: Object.fromEntries(
      BEFORE_YOU_GO.map(({ key }) => [
        key,
        (beforeYouGo[key] ?? []).map((point) => (typeof point === 'string' ? point : `**${point.lead}:** ${point.text}`)),
      ]),
    ),
    checked: { mode: 'date', date: '', text: beforeYouGo.checked ?? '' },
  }
}

// How one of the app's journeys gets between its stops: walking, if that's
// all, the one other way if it's only that, or Mixed.
function transportOf(journey) {
  const modes = new Set(journey.route.slice(1).map((stop) => stop.travelMode ?? 'walking'))
  if (modes.size !== 1) {
    return modes.size ? 'mixed' : 'walking'
  }
  return { walking: 'walking', driving: 'car', bicycling: 'cycling', transit: 'transit' }[[...modes][0]] ?? 'mixed'
}

export function deleteJourney(id) {
  const heroId = newJourneys.find((journey) => journey.id === id)?.info?.heroImage?.id
  newJourneys = newJourneys.filter((journey) => journey.id !== id)
  saveNewJourneys()
  if (heroId) {
    deleteHeroImage(heroId)
  }
}

// A new stop, with nothing chosen or typed in yet. Its fields are named as
// in the app's stops: `mapPoint` is its exact spot and `mapPlace` its
// directions address; `travelMode`, `distanceMeters`, `travelMinutes` and
// `effort` are getting there from the stop before; `stayMinutes` is the
// time to spend there, shortest and longest.
export function newStop() {
  return {
    id: makeId('stop'),
    type: '',
    title: '',
    mapPoint: null,
    mapPlace: '',
    travelMode: '',
    distanceMeters: null,
    travelMinutes: null,
    effort: { level: '', note: '' },
    stayMinutes: null,
  }
}

// A stop's time there as saved: [shortest, longest], the shorter first. With
// just one of them, it's both ([20, 20], "About 20 min"); with neither, null.
function tidyStay(stay) {
  const times = (stay ?? []).filter((minutes) => Number.isFinite(minutes))
  if (times.length === 0) return null
  return [Math.min(...times), Math.max(...times)]
}

// What a stop still needs filled in, in the order its fields come: its type
// (one of the five: a type dropped since is as good as none) and its title. A
// new stop can't be confirmed until there's nothing.
export function missingStopFields(stop) {
  const missing = []
  if (!STOP_TYPES.some((type) => type.value === stop.type)) {
    missing.push('type')
  }
  if (!stop.title.trim()) {
    missing.push('title')
  }
  return missing
}

// What a stop's type is called: "Peak", say.
export function typeLabel(stop) {
  return STOP_TYPES.find((type) => type.value === stop.type)?.label ?? 'No type'
}

// The parts of one of the app's journeys, in order, each with one stop.
const PARTS = ['departure', 'discovery', 'build', 'peak', 'afterglow']

// A journey's stops, for the Library: the main ones in order, each with the
// part of the journey it's for ('departure', 'peak' and so on), and the
// detours, which are side trips off one of them. A journey made here has its
// stops in a list of its own, with no detours yet.
export function stopsOf(journey) {
  if (Array.isArray(journey.stops)) {
    const main = journey.stops.map((stop) => ({
      stop: { id: stop.id, name: stop.title.trim() || 'Untitled step' },
      part: stop.type,
    }))
    return { main, detours: [] }
  }
  const main = journey.route.map((stop) => ({
    stop,
    part: PARTS.find((part) => journey[part] === stop),
  }))
  const detours = journey.route.flatMap((stop) => (stop.detours ?? []).map((detour) => ({ stop: detour, from: stop })))
  return { main, detours }
}

// --- Hero images ---
//
// A journey's hero image is a picture file, which is too big for where the
// journeys themselves are kept (localStorage holds only a few megabytes). So
// until there's a database, the pictures are kept in the browser's own
// database (IndexedDB), each under an id, and a journey keeps just that id and
// the file's name (`info.heroImage`). Like the journeys, they're only in this
// browser.

const IMAGE_DB = 'unfold-studio'
const IMAGE_STORE = 'heroImages'

function openImages() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(IMAGE_DB, 1)
    request.onupgradeneeded = () => request.result.createObjectStore(IMAGE_STORE)
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

// Runs `use` on the pictures, and gives back what it asked for.
async function withImages(mode, use) {
  const db = await openImages()
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(IMAGE_STORE, mode)
    const request = use(transaction.objectStore(IMAGE_STORE))
    transaction.oncomplete = () => resolve(request.result)
    transaction.onerror = () => reject(transaction.error)
  })
}

// Keeps a picture file, and gives back what a journey keeps of it: { id, name }.
export async function saveHeroImage(file) {
  const id = makeId('image')
  await withImages('readwrite', (images) => images.put(file, id))
  return { id, name: file.name }
}

// The picture kept under an id, or nothing if it's gone.
export function loadHeroImage(id) {
  return withImages('readonly', (images) => images.get(id)).catch(() => null)
}

export function deleteHeroImage(id) {
  withImages('readwrite', (images) => images.delete(id)).catch(() => {
    // Left behind, if it can't be deleted: harmless.
  })
}

// A journey's hero image, for the Library: its own, or one of the app's photo.
export function heroImageOf(journey) {
  return infoOf(journey).heroImage
}

// Kept here as well as in the browser, so a new journey still works until
// the page is closed even if the browser won't save it. Loaded last, as
// loading fills out older ones with emptyInfo(), which needs the lists above.
newJourneys = loadNewJourneys()
