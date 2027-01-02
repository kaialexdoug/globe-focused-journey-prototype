// A journey from outside the Studio: a file someone sent, or an answer from
// an AI chat (aiPrompt.js). Whatever's in it that's part of the format is
// kept, each in the shape its screen in the app needs, and anything else is
// left out and mentioned (`notes`), so a mistake in it can't break anything.
// What a chat says about its photos comes back beside it (`pictures`), as the
// photos themselves are files added after (library/PhotoFolder.jsx).

import { FORMAT, PARTS } from '../../../main-app/src/journeyFormat.js'
import { blankJourney, blankStop, newJourneyId, today } from './blank.js'
import { CATEGORIES, GUIDE, MOODS, PART_NAMES, PREFERENCES, WITH } from './choices.js'
import { shortId } from './data.js'

const isObject = (value) => Boolean(value) && typeof value === 'object' && !Array.isArray(value)
const text = (value) => (typeof value === 'string' ? value : typeof value === 'number' ? String(value) : '')
const number = (value) => {
  const found = typeof value === 'string' && value.trim() ? Number(value) : value
  return Number.isFinite(found) ? found : null
}
const texts = (value) => (Array.isArray(value) ? value.map(text).filter(Boolean) : text(value) ? [text(value)] : [])

function point(value) {
  const lat = number(value?.lat)
  const lng = number(value?.lng)
  return lat !== null && lng !== null && Math.abs(lat) <= 90 && Math.abs(lng) <= 180 ? { lat, lng } : null
}

// A Before You Go point: a sentence, or { lead, text }.
function points(value) {
  return (Array.isArray(value) ? value : [])
    .map((each) => (isObject(each) && text(each.lead) ? { lead: text(each.lead), text: text(each.text) } : text(each)))
    .filter(Boolean)
}

const scores = (names, value) =>
  Object.fromEntries(names.map((name) => [name, Math.min(100, Math.max(0, number(value?.[name]) ?? 50))]))

// The fields a journey, a step and a suggestion can have, to say which others
// were left out.
const JOURNEY_FIELDS = new Set(
  'format id name location city startArea timeZone photo picture photoAlt photoPosition photoStop photoEdit photoInfo blurb walking stops difficulty experiences experienceLevel description whyCool bestTime beforeYouGo openingHours transport match event venue wrapUp story aiMade verified editable experimental guideNotes suggestions studio'
    .split(' ')
    .concat(PARTS),
)

// One of the app's own, one added in the Studio, or one made for a published
// journey (store/pictures.js). Never one from somewhere on the web.
const isPhoto = (ref) => /^(assets\/|picture:|photos\/)/.test(ref)

function photoFields(from) {
  return {
    photo: isPhoto(text(from.photo)) ? from.photo : '',
    photoAlt: text(from.photoAlt),
    ...(text(from.photoPosition) ? { photoPosition: from.photoPosition } : {}),
    ...(isObject(from.photoEdit) ? { photoEdit: from.photoEdit } : {}),
    ...(isObject(from.photoInfo) ? { photoInfo: from.photoInfo } : {}),
  }
}

// Somewhere in the journey for a photo: `key` is what its file's name starts
// with, and `path` where it goes in the journey's data. The rest is what the
// answer said about it ("picture", aiPrompt.js), if it did.
function pictureFor(key, what, name, path, from) {
  const picture = isObject(from?.picture) ? from.picture : { file: from?.picture }
  const info = Object.fromEntries(
    ['creator', 'license', 'licenseUrl', 'source', 'place']
      .filter((field) => text(picture[field]).trim())
      .map((field) => [field, text(picture[field]).trim()]),
  )
  return {
    key,
    what,
    name,
    path,
    isSpot: key.startsWith('photo-spot'),
    file: text(picture.file),
    alt: text(picture.alt),
    source: info.source ?? '',
    info,
  }
}

function story(value) {
  const blocks = (Array.isArray(value) ? value : [value]).map((each) => {
    if (typeof each === 'string') {
      return { text: each }
    }
    if (!isObject(each)) {
      return null
    }
    return {
      ...(['heading', 'find'].includes(each.kind) ? { kind: each.kind } : {}),
      ...(['narrationLead', 'narrationClose'].includes(each.className) ? { className: each.className } : {}),
      text: text(each.text),
      ...(each.thread === true ? { thread: true } : {}),
    }
  })
  const kept = blocks.filter((each) => each && each.text.trim())
  return kept.length > 0 ? kept : [{ text: '' }]
}

function stopFrom(from, part, notes) {
  const blank = blankStop(part)
  if (!isObject(from)) {
    notes.push(`There was no ${part} step, so it’s blank.`)
    return blank
  }
  const stay = Array.isArray(from.stayMinutes) ? from.stayMinutes.map(number).filter((each) => each !== null) : []
  const stop = {
    ...blank,
    ...photoFields(from),
    id: text(from.id) || blank.id,
    name: text(from.name),
    summary: text(from.summary),
    memory: text(from.memory),
    mapPlace: text(from.mapPlace),
    mapPoint: point(from.mapPoint),
    travelMode: ['walking', 'transit', 'driving', 'bicycling'].includes(from.travelMode) ? from.travelMode : 'walking',
    travelMinutes: number(from.travelMinutes),
    stayMinutes: stay.length > 0 ? [Math.min(...stay), Math.max(...stay)] : null,
    narration: story(from.narration),
  }
  if (part !== 'departure' || number(from.distanceMeters) !== null) {
    stop.distanceMeters = number(from.distanceMeters)
  }
  if (part !== 'departure' || isObject(from.effort)) {
    stop.effort = {
      level: ['easy', 'moderate', 'hard'].includes(from.effort?.level) ? from.effort.level : 'easy',
      note: text(from.effort?.note),
    }
  }
  for (const key of ['mapName', 'teaser', 'followSigns', 'detoursNote', 'directionsHeading', 'directionsLabel', 'arrivedHeading', 'arrivedLabel']) {
    if (text(from[key])) {
      stop[key] = from[key]
    }
  }
  // The step on its own line on the old pages, which not every step has.
  if (!stop.summary && from.summary === undefined) {
    delete stop.summary
  }
  // One that's found by its place's own signs has no spot or distance of ours.
  if (stop.followSigns) {
    for (const key of ['mapPlace', 'mapPoint', 'distanceMeters']) {
      if (from[key] === undefined) {
        delete stop[key]
      }
    }
  }
  if (from.vehicle === 'bus') {
    stop.vehicle = 'bus'
  }
  if (number(from.extraMeters) !== null) {
    stop.extraMeters = number(from.extraMeters)
  }
  if (isObject(from.whileHere)) {
    stop.whileHere = from.whileHere
  }
  const nearby = (Array.isArray(from.nearby) ? from.nearby : []).filter((spot) => isObject(spot) && text(spot.name))
  if (nearby.length > 0) {
    stop.nearby = nearby.map((spot) => {
      const { photo, photoAlt, ...framing } = photoFields(spot)
      const at = point(spot.mapPoint)
      return {
        name: spot.name,
        note: text(spot.note),
        ...(photo ? { photo, photoAlt, ...framing } : {}),
        meters: number(spot.meters),
        ...(text(spot.mapPlace) ? { mapPlace: spot.mapPlace } : {}),
        ...(at ? { mapPoint: at } : {}),
        ...(['food', 'photo', 'culture'].includes(spot.kind) ? { kind: spot.kind } : {}),
      }
    })
  }
  if (part === 'build' && Array.isArray(from.detours) && from.detours.length > 0) {
    stop.detours = from.detours.map((detour) => stopFrom(detour, 'detour', notes))
  }
  return stop
}

function suggestionFrom(from, journey, notes) {
  const stage = [...PARTS, 'detour'].includes(from.stage) ? from.stage : null
  // An AI's answer says which part it's for, as it has no ids to go by.
  const stops = [...PARTS.map((part) => journey[part]), ...(journey.build.detours ?? [])]
  const stop =
    stops.find((each) => each.id === from.stopId) ??
    (stage === 'detour' ? journey.build.detours?.[0] : stage && journey[stage])
  if (!stop || !Object.hasOwn(CATEGORIES, from.category)) {
    notes.push(`A suggestion was left out: “${text(from.title) || text(from.body).slice(0, 40)}”.`)
    return null
  }
  const suggestion = {
    id: text(from.id) || `${journey.id}-${shortId()}`,
    journeyId: journey.id,
    stopId: stop.id,
    stage: PARTS.find((part) => journey[part] === stop) ?? 'detour',
    category: from.category,
    ...(from.lead === true ? { lead: true } : { title: text(from.title) }),
    body: text(from.body),
  }
  for (const key of ['groups', 'moods']) {
    if (texts(from[key]).length > 0) {
      suggestion[key] = texts(from[key])
    }
  }
  for (const key of ['time', 'cost', 'access']) {
    if (text(from[key])) {
      suggestion[key] = from[key]
    }
  }
  if (from.category === 'photoSpot' && from.lead !== true) {
    const { photo = {}, guide = {}, place } = from
    suggestion.photo = {
      src: isPhoto(text(photo?.src)) ? photo.src : '',
      ...Object.fromEntries(['alt', 'author', 'license', 'licenseUrl', 'source'].map((key) => [key, text(photo?.[key])])),
      ...(isObject(photo?.edit) ? { edit: photo.edit } : {}),
      ...(photo?.byAi === true ? { byAi: true } : {}),
    }
    suggestion.guide = Object.fromEntries(
      GUIDE.filter(({ key }) => text(guide?.[key])).map(({ key }) => [key, guide[key]]),
    )
    if (isObject(place) && point(place.point)) {
      suggestion.place = { ...place, point: point(place.point) }
    }
  }
  return {
    ...suggestion,
    sources: texts(from.sources),
    checked: /^\d{4}-\d{2}-\d{2}$/.test(text(from.checked)) ? from.checked : today(),
    status: text(from.status) || 'published',
  }
}

// { data, notes, pictures }. With `fresh`, it gets an id of its own even if it came with
// one, so it's never taken for a journey that's already here.
export function readJourney(from, { fresh = false } = {}) {
  if (!isObject(from) || !PARTS.some((part) => isObject(from[part]))) {
    throw new Error('That isn’t a journey: it has none of the five steps (departure, discovery, build, peak, afterglow).')
  }
  const notes = []
  const name = text(from.name) || 'Untitled journey'
  const blank = blankJourney(name)
  const id = !fresh && /^[A-Za-z][\w-]{1,60}$/.test(text(from.id)) ? from.id : newJourneyId(name)
  const journey = {
    ...blank,
    ...photoFields(from),
    format: FORMAT,
    id,
    name,
    ...Object.fromEntries(
      ['location', 'city', 'startArea', 'blurb', 'walking', 'stops', 'difficulty', 'experienceLevel']
        .filter((key) => text(from[key]))
        .map((key) => [key, from[key]]),
    ),
    experiences: texts(from.experiences),
    description: texts(from.description).length > 0 ? texts(from.description) : [''],
    whyCool: {
      discovery: text(from.whyCool?.discovery),
      significance: text(from.whyCool?.significance),
      feeling: text(from.whyCool?.feeling),
    },
    bestTime: {
      season: text(from.bestTime?.season),
      seasonNote: text(from.bestTime?.seasonNote),
      timeOfDay: text(from.bestTime?.timeOfDay),
      ...(text(from.bestTime?.timeNote) ? { timeNote: from.bestTime.timeNote } : {}),
    },
    beforeYouGo: {
      checked: text(from.beforeYouGo?.checked),
      ...Object.fromEntries(
        Object.keys(blank.beforeYouGo)
          .filter((key) => key !== 'checked')
          .map((key) => [key, points(from.beforeYouGo?.[key])]),
      ),
    },
    match: {
      moods: scores(MOODS, from.match?.moods),
      with: scores(WITH, from.match?.with),
      preferences: scores(PREFERENCES, from.match?.preferences),
    },
    ...Object.fromEntries(PARTS.map((part) => [part, stopFrom(from[part], part, notes)])),
  }
  for (const flag of ['aiMade', 'verified', 'experimental']) {
    if (from[flag] === true) {
      journey[flag] = true
    }
  }
  // The app's own journeys only have Choose Next Stop if they say so. A new
  // one has it, as its stories are written for it.
  if (from.editable !== true && !fresh) {
    delete journey.editable
  }
  if (!fresh) {
    if (!from.beforeYouGo?.rules) {
      delete journey.beforeYouGo.rules
    }
    if (from.city === null) {
      journey.city = null
    }
  }
  for (const key of ['photoStop', 'timeZone', 'guideNotes']) {
    if (text(from[key])) {
      journey[key] = from[key]
    }
  }
  if (isObject(from.openingHours) && Object.keys(from.openingHours).length > 0) {
    journey.openingHours = Object.fromEntries(
      Object.entries(from.openingHours).map(([place, hours]) => [
        place,
        isObject(hours)
          ? { hours: text(hours.hours), ...(number(hours.lastEntry) ? { lastEntry: number(hours.lastEntry) } : {}) }
          : text(hours),
      ]),
    )
  }
  if (isObject(from.transport)) {
    const ways = (list) =>
      (Array.isArray(list) ? list : [])
        .filter(isObject)
        .map((each) => ({ name: text(each.name), detail: text(each.detail), price: text(each.price) }))
    journey.transport = { ways: texts(from.transport.ways) }
    for (const key of ['parking', 'transit']) {
      if (ways(from.transport[key]).length > 0) {
        journey.transport[key] = ways(from.transport[key])
      }
    }
  }
  if (isObject(from.event) && text(from.event.name)) {
    journey.event = Object.fromEntries(
      ['name', 'ends', 'tickets', 'note'].filter((key) => text(from.event[key])).map((key) => [key, from.event[key]]),
    )
  }
  if (isObject(from.venue) && text(from.venue.map)) {
    journey.venue = {
      ...Object.fromEntries(['map', 'mapName', 'way'].map((key) => [key, text(from.venue[key])])),
      walkMeters: number(from.venue.walkMeters) ?? 0,
    }
  }
  if (isObject(from.story)) {
    journey.story = {
      ...Object.fromEntries(['opening', 'build', 'peak', 'ending'].map((key) => [key, text(from.story[key])])),
      detours: isObject(from.story.detours) ? from.story.detours : { none: '' },
    }
    delete journey.wrapUp
  } else {
    journey.wrapUp = {
      heading: text(from.wrapUp?.heading) || blank.wrapUp.heading,
      message: text(from.wrapUp?.message),
      summary: text(from.wrapUp?.summary),
    }
  }
  const pictures = [
    pictureFor('cover', 'Cover', '', [], from),
    ...PARTS.map((part) => pictureFor(part, PART_NAMES[part], journey[part].name, [part], from[part])),
    ...(journey.build.detours ?? []).map((detour, index) =>
      pictureFor(`detour-${index + 1}`, 'Detour', detour.name, ['build', 'detours', index], from.build.detours[index]),
    ),
  ]
  if (Array.isArray(from.suggestions)) {
    const kept = from.suggestions
      .filter(isObject)
      .map((each) => ({ each, made: suggestionFrom(each, journey, notes) }))
      .filter(({ made }) => made)
    journey.suggestions = kept.map(({ made }) => made)
    const spots = kept.map(({ each, made }, index) => ({ each, made, index })).filter(({ made }) => made.photo)
    pictures.push(
      ...spots.map(({ each, made, index }, count) =>
        pictureFor(`photo-spot-${count + 1}`, 'Photo Op Spot', made.title, ['suggestions', index, 'photo'], each),
      ),
    )
  } else if (!fresh) {
    delete journey.suggestions
  }
  const unknown = Object.keys(from).filter((key) => !JOURNEY_FIELDS.has(key))
  if (unknown.length > 0) {
    notes.push(`Not part of a journey, so left out: ${unknown.join(', ')}.`)
  }
  return { data: journey, notes, pictures }
}

// What was pasted, as an object. A chat's answer often has words before and
// after it, or is fenced off as code, so it's from the first { to the last }.
export function readText(pasted) {
  const start = pasted.indexOf('{')
  const end = pasted.lastIndexOf('}')
  if (start < 0 || end < start) {
    throw new Error('There’s no journey in that. Paste the whole answer, from { to }.')
  }
  try {
    return JSON.parse(pasted.slice(start, end + 1))
  } catch (error) {
    throw new Error(`That journey isn’t written quite right, so it can’t be read (${error.message}). Ask for it again as plain JSON.`, { cause: error })
  }
}
