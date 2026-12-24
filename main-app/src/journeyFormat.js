// The journey format: what a journey is made of, as plain data (24 Dec 2026,
// for Unfold Studio, after its Architecture Handoff).
//
// The app's journeys are written as code, with their photos imported and a
// few things worked out as the app opens. Written down as plain data instead,
// a journey can be opened, changed, checked, kept and sent in Unfold Studio,
// and come back to the app exactly the same. This file turns one into the
// other, and both the app and the Studio use it, so there's only ever one
// format. Its tests (studio/tests/) turn every journey into data and back,
// and check that nothing's lost.
//
// As data, a journey has the same fields as on its card in the app, but:
// - a photo is a reference to it, not the picture: 'assets/journey/…' for one
//   of the app's, or 'picture:…' for one added in the Studio;
// - what can be worked out is left out: `route`, `time`, `match.hours`, and
//   the headings each part's screens always have (LABELS, below);
// - its While You're Here suggestions come with it (`suggestions`), rather
//   than in a file of their own;
// - and it says which version of the format it's in (`format`).
//
// A photo changed in the Studio also has how it was changed (`photoEdit`:
// its crop, light and colour) and where it came from (`photoInfo`). The first
// is only for the Studio: a journey going into the app has its photos made
// for it, with the changes already in them.

import { AFTERGLOW, BUILD, DEPARTURE, DETOUR, DISCOVERY, PEAK } from './aiJourneys/parts.js'

export const FORMAT = 1

// The five parts of a journey, in order.
export const PARTS = ['departure', 'discovery', 'build', 'peak', 'afterglow']

// The heading and label on each part's two screens.
const LABELS = {
  departure: DEPARTURE,
  discovery: DISCOVERY,
  build: BUILD,
  detour: DETOUR,
  peak: PEAK,
  afterglow: AFTERGLOW,
}

// The fields of a journey that are worked out rather than written.
const WORKED_OUT = ['route', 'time', 'suggestions', ...PARTS]

// A copy of a value, all the way down, without anything that's undefined.
function copy(value) {
  if (Array.isArray(value)) {
    return value.map(copy)
  }
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value)
        .filter(([, each]) => each !== undefined)
        .map(([key, each]) => [key, copy(each)]),
    )
  }
  return value
}

// Something with a photo, with the photo itself turned into a reference or
// back by `change(photo, edit)`. Nothing else in it is touched.
function withPhoto(item, change) {
  if (!item.photo) {
    return item
  }
  const { photoEdit, ...rest } = item
  return { ...rest, photo: change(item.photo, photoEdit) }
}

function stopToData(stop, part, refOf) {
  const data = withPhoto(copy(stop), refOf)
  for (const [key, usual] of Object.entries(LABELS[part])) {
    if (data[key] === usual) {
      delete data[key]
    }
  }
  if (data.nearby) {
    data.nearby = data.nearby.map((spot) => withPhoto(spot, refOf))
  }
  if (data.detours) {
    data.detours = data.detours.map((detour) => stopToData(detour, 'detour', refOf))
  }
  return data
}

function stopFromData(data, part, urlOf) {
  const stop = { ...withPhoto(copy(data), urlOf), ...unusualLabels(data, part) }
  if (stop.nearby) {
    stop.nearby = stop.nearby.map((spot) => withPhoto(spot, urlOf))
  }
  if (stop.detours) {
    stop.detours = stop.detours.map((detour) => stopFromData(detour, 'detour', urlOf))
  }
  return stop
}

// A part's headings and labels, with any this stop has of its own instead.
function unusualLabels(data, part) {
  const usual = LABELS[part]
  return Object.fromEntries(Object.keys(usual).map((key) => [key, data[key] ?? usual[key]]))
}

// A Photo Op Spot's photo is an object, with who took it and its licence, and
// the picture is its `src`.
function suggestionPhoto(suggestion, change) {
  if (!suggestion.photo) {
    return suggestion
  }
  const { edit, ...photo } = suggestion.photo
  return { ...suggestion, photo: { ...photo, src: change(photo.src, edit) } }
}

// One of the app's journeys as data. `suggestions` is its list, if it has one
// in suggestions/, and `refOf` turns a photo's address into its reference.
export function toData(journey, { suggestions = journey.suggestions ?? null, refOf = (photo) => photo } = {}) {
  const data = withPhoto(copy(journey), refOf)
  for (const key of WORKED_OUT) {
    delete data[key]
  }
  if (data.match) {
    delete data.match.hours
  }
  for (const part of PARTS) {
    data[part] = stopToData(journey[part], part, refOf)
  }
  if (suggestions) {
    data.suggestions = copy(suggestions).map((each) => suggestionPhoto(each, refOf))
  }
  return { format: FORMAT, ...data }
}

// A journey as the app has it, from its data. `urlOf` turns a photo's
// reference into its address, given how it was changed, if it was. Its time
// is worked out with all the others' (the end of journeyStops.js).
export function fromData(data, urlOf = (ref) => ref) {
  const journey = withPhoto(copy(data), urlOf)
  delete journey.format
  for (const part of PARTS) {
    journey[part] = stopFromData(data[part], part, urlOf)
  }
  journey.route = PARTS.map((part) => journey[part])
  if (journey.suggestions) {
    journey.suggestions = journey.suggestions.map((each) => suggestionPhoto(each, urlOf))
  }
  return journey
}

// Every stop of a journey's data, in order, each with which part it is
// ('detour' for a detour) and where in the data it is.
export function stopsOf(data) {
  const stops = []
  for (const part of PARTS) {
    const stop = data[part]
    if (!stop) {
      continue
    }
    stops.push({ stop, part, path: [part] })
    for (const [index, detour] of (stop.detours ?? []).entries()) {
      stops.push({ stop: detour, part: 'detour', path: [part, 'detours', index] })
    }
  }
  return stops
}

// Every photo in a journey's data: its reference, how it was changed, where
// it came from, and where in the data it is (`path`, to whatever has the
// photo). `kind` is 'cover', 'stop', 'nearby' or 'spot' (a Photo Op Spot's).
export function photosOf(data) {
  const photos = []
  const add = (kind, item, path, name) => {
    if (item?.photo) {
      photos.push({ kind, ref: item.photo, edit: item.photoEdit, info: item.photoInfo, alt: item.photoAlt, path, name })
    }
  }
  add('cover', data, [], 'Cover')
  for (const { stop, path } of stopsOf(data)) {
    add('stop', stop, path, stop.name)
    for (const [index, spot] of (stop.nearby ?? []).entries()) {
      add('nearby', spot, [...path, 'nearby', index], spot.name)
    }
  }
  for (const [index, { photo, title }] of (data.suggestions ?? []).entries()) {
    if (photo?.src) {
      const { src: ref, edit, info, alt } = photo
      photos.push({ kind: 'spot', ref, edit, info, alt, path: ['suggestions', index, 'photo'], name: title })
    }
  }
  return photos
}
