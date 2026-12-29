// Drafts and their versions in the database, shared by the whole team, and
// what's published there (29 Dec 2026). keptHere.js does the same in the
// browser when there's no database, and journeys.js uses whichever it is.

import { DATABASE } from '../../../main-app/src/journeySource.js'
import { change, getAll } from './db.js'
import { getDatabase } from './login.js'

let names = new Map()
const nameOf = (id) => names.get(id) ?? null
// All written the same way, so they sort.
const time = (when) => (when ? new Date(when).toISOString() : null)

const draftFrom = (row, data) => ({
  id: row.id,
  data,
  from: row.source,
  status: row.status,
  revision: row.revision,
  createdAt: time(row.created_at),
  savedAt: time(row.saved_at),
  savedBy: nameOf(row.saved_by),
  publishedRevision: row.published_revision,
  publishedVersion: row.published_version,
})

// { drafts, published }, both by id. `had` is the same from last time: only
// what's new or changed since is fetched.
export async function load(had) {
  const database = getDatabase()
  const [team, draftRows, publishedRows] = await Promise.all([database.team(), database.drafts(), database.published()])
  names = new Map(team.map((person) => [person.user_id, person.name]))
  const [drafts, published] = await Promise.all([
    loadDrafts(database, draftRows, had?.drafts ?? new Map()),
    loadPublished(database, publishedRows, had?.published ?? (await readKept())),
  ])
  return { drafts, published }
}

async function loadDrafts(database, rows, had) {
  const isSame = (row) => {
    const draft = had.get(row.id)
    return draft?.revision === row.revision && draft.savedAt === time(row.saved_at)
  }
  // Given again with their data, in case one was saved in between.
  const fresh = await database.wholeDrafts(rows.filter((row) => !isSame(row)).map(({ id }) => id))
  return new Map([
    ...rows.filter(isSame).map((row) => [row.id, draftFrom(row, had.get(row.id).data)]),
    ...fresh.map((row) => [row.id, draftFrom(row, row.data)]),
  ])
}

// By id, in the app's order: { version, isLive, position, data }.
async function loadPublished(database, rows, had) {
  const fresh = await database.wholePublished(rows.filter(({ id, version }) => had.get(id)?.version !== version).map(({ id }) => id))
  const freshById = new Map(fresh.map((row) => [row.id, row]))
  keepPublished(fresh)
  return new Map(
    rows.map((row) => {
      const { version, is_live: isLive, position, data = had.get(row.id)?.data } = freshById.get(row.id) ?? row
      return [row.id, { version, isLive, position, data }]
    }),
  )
}

// What's published is also kept in the browser, so it isn't all fetched again
// each time the Studio's opened. If that doesn't work, it just is.
async function readKept() {
  const kept = await getAll('published').catch(() => [])
  return new Map(kept.filter(({ from }) => from === DATABASE).map((each) => [each.id, each]))
}

function keepPublished(rows) {
  if (rows.length > 0) {
    change(rows.map(({ id, version, data }) => ['published', 'put', { id, from: DATABASE, version, data }])).catch(console.warn)
  }
}

export async function create(data, from) {
  const row = await getDatabase().save({ data, source: from, name: 'As it started', revision: 0 })
  return draftFrom(row, data)
}

// `revision` is the save it was changed from, or null to save over whatever's
// there. Throws a SavedSince (database.js) if someone else has saved it.
export async function save(before, data, name, revision = before?.revision ?? 0) {
  const row = await getDatabase().save({ data, source: before?.from ?? 'app', name, revision })
  return draftFrom(row, data)
}

export async function setStatus(draft, status) {
  return draftFrom(await getDatabase().setStatus(draft.id, status, draft.revision), draft.data)
}

// The newest first, without the journeys themselves (versionData).
export async function versionsOf(id) {
  const rows = await getDatabase().versions(id)
  return rows.map((row) => ({ id: row.id, journeyId: id, name: row.name, savedAt: time(row.saved_at), savedBy: nameOf(row.saved_by) }))
}

export const versionData = (version) => getDatabase().versionData(version.id)

export const remove = (id) => getDatabase().remove(id)
