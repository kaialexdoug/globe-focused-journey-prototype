// Every journey in the Studio: all of the app's, and the ones being made here.
//
// The app's come straight from its own files, as data (main-app/src/
// journeyFormat.js). Changing one here starts a draft of it, and the app's
// stays as it is until the draft's put in the app (publish.js). A draft is
// only kept when it's saved, and each save is also kept as a version to go
// back to.
//
// They're all in this browser for now (db.js). This file and pictures.js are
// what would change to keep them in a database instead.

import { useSyncExternalStore } from 'react'
import { toData } from '../../../main-app/src/journeyFormat.js'
import { ALL_JOURNEYS } from '../../../main-app/src/journeyStops.js'
import { LISTS } from '../../../main-app/src/whileHere.js'
import { fingerprint, shortId, without } from '../model/data.js'
import { refOfUrl } from './appPhotos.js'
import { change, getAll, getAllOf, getOne } from './db.js'
import { fromOld, markMoved, oldJourneys } from './oldDrafts.js'
import { addPicture, loadPictures } from './pictures.js'

// The most versions kept of a journey. The oldest go first, except the ones
// someone gave a name.
const MOST_VERSIONS = 40

// --- The app's ---

const appData = new Map()

function appJourney(id) {
  if (!appData.has(id)) {
    const journey = ALL_JOURNEYS.find((each) => each.id === id)
    const suggestions = journey?.suggestions ?? LISTS.find((list) => list[0].journeyId === id)
    appData.set(id, journey ? toData(journey, { suggestions, refOf: refOfUrl }) : null)
  }
  return appData.get(id)
}

// --- Drafts ---

let state = { ready: false, problem: null, drafts: new Map(), list: [] }
const listeners = new Set()

function update(changes) {
  state = { ...state, ...changes }
  state.list = listAll(state.drafts)
  listeners.forEach((listener) => listener())
}

const subscribe = (listener) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

// { ready, problem, list }: the list is every journey, those being worked on
// first, the last saved at the top.
export const useStudio = () => useSyncExternalStore(subscribe, () => state)

function listAll(drafts) {
  const making = [...drafts.values()].sort((a, b) => b.savedAt.localeCompare(a.savedAt))
  return [...making.map((draft) => draft.id), ...ALL_JOURNEYS.map(({ id }) => id).filter((id) => !drafts.has(id))].map(
    (id) => entryOf(id, drafts),
  )
}

// A journey: its data (the draft's if there is one, or the app's), the
// `draft` it's from, and how it stands:
// - 'app': as it is in the app, with nothing changed here;
// - 'changed': in the app, but the draft here is different;
// - 'new': not in the app.
function entryOf(id, drafts) {
  const draft = drafts.get(id) ?? null
  const app = appJourney(id)
  const inStep = app && draft?.putIn && draft.putIn.saved === draft.savedAt && draft.putIn.text === fingerprint(app)
  return {
    id,
    // What says it came from here (`studio`) is the app's, not the draft's.
    data: draft?.data ?? without(app, 'studio'),
    app,
    draft,
    standing: !app ? 'new' : !draft || inStep ? 'app' : 'changed',
  }
}

export function getEntry(id) {
  return state.drafts.has(id) || appJourney(id) ? entryOf(id, state.drafts) : null
}

export async function loadStudio() {
  if (state.ready) {
    return
  }
  try {
    await loadPictures()
    await bringOldOver()
    const drafts = await getAll('drafts')
    update({ ready: true, drafts: new Map(drafts.map((draft) => [draft.id, draft])) })
  } catch (error) {
    console.error(error)
    // The app's journeys can still be looked at.
    update({ ready: true, problem: error.message || 'This browser wouldn’t open the Studio’s storage.' })
  }
}

async function bringOldOver() {
  const old = oldJourneys()
  for (const journey of old) {
    const heroId = journey.info?.heroImage?.id
    const file = heroId ? await getOne('heroImages', heroId) : null
    const picture = file ? await addPicture(file).catch(() => null) : null
    const data = fromOld(journey, picture?.id)
    await change([['drafts', 'put', draftOf(data, 'studio', journey.savedAt)]])
  }
  if (old.length > 0) {
    markMoved(old.map((journey) => journey.id))
  }
}

function draftOf(data, from, savedAt = new Date().toISOString()) {
  return { id: data.id, data, from, status: 'draft', createdAt: savedAt, savedAt }
}

async function keep(draft, more = []) {
  await change([['drafts', 'put', draft], ...more])
  update({ drafts: new Map(state.drafts).set(draft.id, draft) })
  // Asks the browser not to clear it out when it's short of room.
  navigator.storage?.persist?.().catch(() => {})
  return draft
}

const versionOf = (draft, name) => ({
  id: `${draft.id}/${shortId()}`,
  journeyId: draft.id,
  savedAt: draft.savedAt,
  name,
  data: draft.data,
})

// A new journey. `from` is how it was made: 'studio', 'copy', 'file' or 'ai'.
export function createDraft(data, from) {
  const draft = draftOf(data, from)
  return keep(draft, [['versions', 'put', versionOf(draft, 'As it started')]])
}

// Save, in the editor.
export async function saveDraft(data, name = '') {
  const before = state.drafts.get(data.id)
  const savedAt = new Date().toISOString()
  const draft = before
    ? { ...before, data, savedAt, status: before.status === 'approved' ? 'review' : before.status }
    : draftOf(data, 'app', savedAt)
  const versions = await versionsOf(data.id)
  const extra = versions.filter((version) => !version.name).slice(MOST_VERSIONS - 1)
  return keep(draft, [
    ['versions', 'put', versionOf(draft, name)],
    ...extra.map((version) => ['versions', 'delete', version.id]),
  ])
}

export function setStatus(id, status) {
  return keep({ ...state.drafts.get(id), status })
}

// Remembers what went in the app, to tell whether it's the same as what's
// there now, and which save it was. `data` is what went in, with its photos
// made for the app.
export function markPutIn(id, data) {
  const draft = state.drafts.get(id)
  return keep({ ...draft, putIn: { at: new Date().toISOString(), saved: draft.savedAt, text: fingerprint(data) } })
}

// The newest first.
export async function versionsOf(id) {
  const versions = await getAllOf('versions', 'journeyId', id)
  return versions.sort((a, b) => b.savedAt.localeCompare(a.savedAt))
}

// Deletes a journey made here, or lets go of the changes to one of the app's.
// Its pictures stay, as another journey may use them too.
export async function deleteDraft(id) {
  const versions = await versionsOf(id)
  await change([['drafts', 'delete', id], ...versions.map((version) => ['versions', 'delete', version.id])])
  const drafts = new Map(state.drafts)
  drafts.delete(id)
  update({ drafts })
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
