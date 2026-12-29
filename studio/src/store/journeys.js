// Every journey in the Studio: all of the app's, and the ones being made here.
//
// Changing one of the app's starts a draft of it, and the app's stays as it is
// until the draft's published (publish.js). A draft is only kept when it's
// saved, and each save is also kept as a version to go back to.
//
// Where they're kept depends on whether there's a database (login.js):
// - with one, drafts are shared by the whole team, and the app's journeys are
//   the ones published there (keptOnline.js);
// - without, drafts are only in this browser, and the app's come straight
//   from its own files (keptHere.js).

import { useSyncExternalStore } from 'react'
import { toData } from '../../../main-app/src/journeyFormat.js'
import { ALL_JOURNEYS } from '../../../main-app/src/journeyStops.js'
import { LISTS } from '../../../main-app/src/whileHere.js'
import { fingerprint, without } from '../model/data.js'
import { refOfUrl } from './appPhotos.js'
import * as keptHere from './keptHere.js'
import * as keptOnline from './keptOnline.js'
import { getDatabase, HAS_DATABASE } from './login.js'
import { loadPictures } from './pictures.js'

const kept = HAS_DATABASE ? keptOnline : keptHere

// --- The app's own ---

const ownData = new Map()

// One of the journeys in the app's files, as data (main-app/src/
// journeyFormat.js), or null.
export function ownJourney(id) {
  if (!ownData.has(id)) {
    const journey = ALL_JOURNEYS.find((each) => each.id === id)
    const suggestions = journey?.suggestions ?? LISTS.find((list) => list[0].journeyId === id)
    ownData.set(id, journey ? toData(journey, { suggestions, refOf: refOfUrl }) : null)
  }
  return ownData.get(id)
}

// --- Drafts, and what's published ---

const EMPTY = { ready: false, problem: null, drafts: new Map(), published: null, list: [], missing: [], usesDatabase: false }
let state = EMPTY
// Goes up with each change made here, so an answer about how things were
// before it isn't taken for how they are.
let changes = 0
const listeners = new Set()

function update(next) {
  state = { ...state, ...next }
  // The app shows its own until something's published (main-app/src/
  // publishedList.js), and so does this.
  state.usesDatabase = [...(state.published?.values() ?? [])].some(({ isLive }) => isLive)
  state.missing = state.published ? ALL_JOURNEYS.map(({ id }) => id).filter((id) => !state.published.has(id)) : []
  state.list = listAll(state)
  listeners.forEach((listener) => listener())
}

const subscribe = (listener) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

// - `list`: every journey, those being worked on first, the last saved at the
//   top;
// - `usesDatabase`: whether the app has its journeys from the database yet;
// - `missing`: the ids of the app's own that aren't in the database;
// - `ready`, and `problem` if they couldn't be opened.
export const useStudio = () => useSyncExternalStore(subscribe, () => state)

function listAll({ drafts, published }) {
  const making = [...drafts.values()].sort((a, b) => b.savedAt.localeCompare(a.savedAt)).map(({ id }) => id)
  const inApp = [...(published?.keys() ?? [])]
  const own = ALL_JOURNEYS.map(({ id }) => id)
  return [...new Set([...making, ...inApp, ...own])].map(entryOf)
}

// What the app has of a journey now, or null.
function inTheApp(id) {
  if (state.usesDatabase) {
    const row = state.published.get(id)
    return row?.isLive ? row.data : null
  }
  return ownJourney(id)
}

// Whether what's in the app is the draft as it was last saved.
function isInStep(draft, app) {
  if (state.usesDatabase) {
    return draft.revision === draft.publishedRevision && draft.publishedVersion === state.published.get(draft.id).version
  }
  return draft.putIn && draft.putIn.saved === draft.savedAt && draft.putIn.text === fingerprint(app)
}

// A journey: its data (the draft's if there is one, or the app's), the
// `draft` it's from, and how it stands:
// - 'app': as it is in the app, with nothing changed here;
// - 'changed': in the app, but the draft here is different;
// - 'new': not in the app;
// - 'missing': one of the app's own that isn't in the database, so the app
//   doesn't show it.
function entryOf(id) {
  const draft = state.drafts.get(id) ?? null
  const app = inTheApp(id)
  const own = app ?? state.published?.get(id)?.data ?? ownJourney(id)
  return {
    id,
    // What says it came from here (`studio`) is the app's, not the draft's.
    data: draft?.data ?? without(own, 'studio'),
    app,
    draft,
    standing: !app ? (draft ? 'new' : 'missing') : !draft || isInStep(draft, app) ? 'app' : 'changed',
  }
}

export function getEntry(id) {
  return state.drafts.has(id) || state.published?.has(id) || ownJourney(id) ? entryOf(id) : null
}

let opening = null

export function loadStudio() {
  if (!state.ready) {
    opening ??= openStudio().finally(() => {
      opening = null
    })
  }
  return opening
}

async function openStudio() {
  const before = changes
  try {
    update({ problem: null })
    await loadPictures()
    const found = await kept.load()
    // Unless you logged out in the meantime.
    if (changes === before) {
      update({ ready: true, ...found })
    }
  } catch (error) {
    console.error(error)
    // Without a database, the app's journeys can still be looked at.
    update({ ready: !HAS_DATABASE, problem: error.message || 'This browser wouldn’t open the Studio’s storage.' })
  }
}

// Has another look at what the rest of the team's done. If it can't, things
// stay as they were.
export async function refreshStudio() {
  if (!HAS_DATABASE || !state.ready) {
    return
  }
  const before = changes
  try {
    const [found] = await Promise.all([kept.load(state), loadPictures()])
    if (changes === before && state.ready) {
      update(found)
    }
  } catch (error) {
    console.warn('Couldn’t look for changes:', error)
  }
}

// When you log out, so the next person starts afresh.
export function closeStudio() {
  changes += 1
  update(EMPTY)
}

function keepDraft(draft) {
  changes += 1
  update({ drafts: new Map(state.drafts).set(draft.id, draft) })
  return draft
}

// A new journey. `from` is how it was made: 'studio', 'copy', 'file' or 'ai'.
export const createDraft = async (data, from) => keepDraft(await kept.create(data, from))

// Save, in the editor. With a database, `revision` is the save it was changed
// from, and it throws a SavedSince (database.js) if someone else has saved it
// since. Null saves over theirs, which is still in the history.
export const saveDraft = async (data, name = '', revision) =>
  keepDraft(await kept.save(state.drafts.get(data.id), data, name, revision))

export const setStatus = async (id, status) => keepDraft(await kept.setStatus(state.drafts.get(id), status))

export const markPutIn = async (id, data) => keepDraft(await keptHere.markPutIn(state.drafts.get(id), data))

// Every save of a journey, the newest first, and the journey as it was at one.
export const versionsOf = (id) => kept.versionsOf(id)
export const versionData = (version) => kept.versionData(version)

// Deletes a journey made here, or lets go of the changes to one of the app's.
// Its pictures stay, as another journey may use them too.
export async function deleteDraft(id) {
  await kept.remove(id)
  changes += 1
  const drafts = new Map(state.drafts)
  drafts.delete(id)
  const published = state.published && new Map(state.published)
  if (published?.get(id)?.isLive === false) {
    published.delete(id)
  }
  update({ drafts, published })
}

// --- What's published ---

export async function publishDraft(data, revision) {
  await getDatabase().publish(data, revision)
  changes += 1
  await refreshStudio()
}

export async function takeOut(id) {
  await getDatabase().takeOut(id)
  changes += 1
  await refreshStudio()
}

// Copies the app's own journeys that aren't in the database into it, so the
// app has them from there: all of them the first time, in the order they're
// in, and any that come with the app after that at the top. All at once, as
// the app would show only some of them in between.
export async function copyMissingIn() {
  const places = [...state.published.values()].map(({ position }) => position)
  const start = places.length > 0 ? Math.min(...places) - state.missing.length : 0
  const rows = state.missing.map((id, index) => ({
    id,
    data: without(ownJourney(id), 'studio'),
    position: start + index,
  }))
  await getDatabase().copyIn(rows)
  changes += 1
  await refreshStudio()
  return rows.length
}

// The name a journey would get: the one asked for, or with " (1)" after it if
// another's already called that, and so on.
export function uniqueName(name, id = null) {
  const wanted = name.trim() || 'Untitled journey'
  const taken = new Set(
    state.list.filter((entry) => entry.id !== id).map((entry) => entry.data.name.trim().toLowerCase()),
  )
  let unique = wanted
  for (let number = 1; taken.has(unique.toLowerCase()); number++) {
    unique = `${wanted} (${number})`
  }
  return unique
}

// Putting a journey in the app changes the app's files, which this reads. The
// page starts again when they change, rather than carrying on half and half.
if (import.meta.hot) {
  import.meta.hot.accept(() => window.location.reload())
}
