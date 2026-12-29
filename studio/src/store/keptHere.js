// Drafts and their versions in this browser (db.js), for when there's no
// database. keptOnline.js does the same with one, and journeys.js uses
// whichever it is.

import { fingerprint, shortId } from '../model/data.js'
import { change, getAll, getAllOf, getOne } from './db.js'
import { fromOld, markMoved, oldJourneys } from './oldDrafts.js'
import { addPicture } from './pictures.js'

// The most versions kept of a journey. The oldest go first, except the ones
// someone gave a name.
const MOST_VERSIONS = 40

// { drafts, published }: every draft, by id. What's published is null, as the
// app only has its own.
export async function load() {
  await bringOldOver()
  const drafts = await getAll('drafts')
  return { drafts: new Map(drafts.map((draft) => [draft.id, draft])), published: null }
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

export function create(data, from) {
  const draft = draftOf(data, from)
  return keep(draft, [['versions', 'put', versionOf(draft, 'As it started')]])
}

export async function save(before, data, name) {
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

export const setStatus = (draft, status) => keep({ ...draft, status })

// Remembers what went in the app, to tell whether it's the same as what's
// there now, and which save it was. `data` is what went in, with its photos
// made for the app.
export const markPutIn = (draft, data) =>
  keep({ ...draft, putIn: { at: new Date().toISOString(), saved: draft.savedAt, text: fingerprint(data) } })

// The newest first.
export async function versionsOf(id) {
  const versions = await getAllOf('versions', 'journeyId', id)
  return versions.sort((a, b) => b.savedAt.localeCompare(a.savedAt))
}

export const versionData = (version) => Promise.resolve(version.data)

export async function remove(id) {
  const versions = await versionsOf(id)
  await change([['drafts', 'delete', id], ...versions.map((version) => ['versions', 'delete', version.id])])
}
