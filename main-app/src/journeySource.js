// Asks the database for the journeys that have been published (24 Dec 2026).
// It's the only file in the app that knows what the database is, or what's in
// it called, so if either changes, this is what changes with it.
//
// It's written for Supabase, which answers plain web requests (its Data API),
// and reads one thing there, `published_journeys`, with a row for each journey
// people should see:
//
//   id        its id, like 'fujiyoshida'
//   version   anything that's different each time it's published again
//   position  where it comes on Home, the lowest first
//   data      the journey itself, in the app's format (journeyFormat.js)
//
// The tables, and the rules about who can change them, are in
// database/setup.sql, and Unfold Studio is what fills them in. The address and
// key are in config.js. Without an address there's no database, and the app
// has just its own journeys. To try another while working on it, put
// VITE_JOURNEYS_URL (and VITE_JOURNEYS_KEY) in main-app/.env.local.

import { JOURNEYS_KEY, JOURNEYS_URL } from './config.js'

const url = import.meta.env.VITE_JOURNEYS_URL || JOURNEYS_URL
const key = import.meta.env.VITE_JOURNEYS_KEY || JOURNEYS_KEY

// How long to wait for an answer, in milliseconds. Nobody's kept waiting for
// it: the app's already open.
const GIVE_UP_AFTER = 20000
// How many journeys to ask for at once, so a weak signal gets them in pieces.
const AT_ONCE = 12

export const HAS_DATABASE = Boolean(url)
// Which one it is, so what's kept from another isn't taken for this one's.
export const DATABASE = url
export const DATABASE_KEY = key

// The photos made for published journeys are kept beside the database. In a
// journey's data one is 'photos/kamakura/1a2b3c.jpg', without the database's
// own address, so they'd all still work if it moved. This is the whole
// address of one, or undefined for any other photo.
export const photoAddress = (ref) =>
  url && /^photos\/[\w-]+\/[\w-]+\.jpg$/.test(ref)
    ? `${url}/storage/v1/object/public/journey-photos/${ref.slice('photos/'.length)}`
    : undefined

async function ask(query) {
  const response = await fetch(`${url}/rest/v1/published_journeys?${query}`, {
    headers: { apikey: key },
    signal: AbortSignal.timeout(GIVE_UP_AFTER),
  })
  if (!response.ok) {
    throw new Error(`The journeys’ database answered ${response.status}`)
  }
  return response.json()
}

// Which journeys are published, in order: [{ id, version }]. Small enough to
// ask for every time the app's opened.
export const listPublished = () => ask('select=id,version&order=position,id')

// The journeys with these ids: [{ id, version, data }].
export async function getPublished(ids) {
  const found = []
  for (let from = 0; from < ids.length; from += AT_ONCE) {
    const some = ids.slice(from, from + AT_ONCE).map((id) => `"${id}"`)
    found.push(...(await ask(`select=id,version,data&id=in.(${encodeURIComponent(some.join(','))})`)))
  }
  return found
}
