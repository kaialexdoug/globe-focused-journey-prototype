// The app's journeys as they are now: its own, until there's a list from the
// database, and then that (24 Dec 2026). App.jsx gets them from here
// (useJourneys), and main.jsx starts it off.
//
// - The app opens with the copy kept on the phone, so it's just as quick, and
//   works without a signal. The first time, that's its own journeys.
// - Then it asks the database what's published, and fetches only the ones
//   that are new or have been published again. It asks again whenever you come
//   back to the app after a while.
// - If anything goes wrong, it stays as it was.
//
// With no database (config.js), none of this happens.

import { useState, useSyncExternalStore } from 'react'

import { DATABASE, HAS_DATABASE, getPublished, listPublished, photoAddress } from './journeySource.js'
import { ALL_JOURNEYS } from './journeyStops.js'
import { idsToGet, nextKept, withPublished } from './publishedList.js'

// How long the app waits for the kept copy before opening without it, and how
// long after asking the database it's worth asking again, in milliseconds.
const OPEN_WITHIN = 1500
const ASK_AGAIN_AFTER = 5 * 60 * 1000

let journeys = ALL_JOURNEYS
let kept = null
let asking = false
let askedAt = 0
const listeners = new Set()

// --- The copy on the phone ---
// In the browser's own database (IndexedDB), as it's more than what the rest
// of the app keeps things in (profileStore.js) has room for.

function openStore() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('unfold', 1)
    request.onupgradeneeded = () => request.result.createObjectStore('journeys')
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

async function withStore(mode, ask) {
  const db = await openStore()
  try {
    return await new Promise((resolve, reject) => {
      const transaction = db.transaction('journeys', mode)
      const request = ask(transaction.objectStore('journeys'))
      transaction.oncomplete = () => resolve(request.result)
      transaction.onabort = () => reject(transaction.error)
      transaction.onerror = () => reject(transaction.error)
    })
  } finally {
    db.close()
  }
}

async function readKept() {
  const found = await withStore('readonly', (store) => store.get('published'))
  return found?.from === DATABASE ? found.kept : null
}

const writeKept = (value) => withStore('readwrite', (store) => store.put({ from: DATABASE, kept: value }, 'published'))

// --- Putting them in the app ---

async function show(next) {
  const { photoUrls } = await import('./photoFiles.js')
  kept = next
  journeys = withPublished(ALL_JOURNEYS, kept, (ref) => photoUrls.get(ref) ?? photoAddress(ref))
  listeners.forEach((listener) => listener())
}

async function askDatabase() {
  if (asking || Date.now() - askedAt < ASK_AGAIN_AFTER) {
    return
  }
  asking = true
  try {
    const list = await listPublished()
    const ids = idsToGet(kept, list)
    const next = nextKept(kept, list, ids.length > 0 ? await getPublished(ids) : [])
    if (next) {
      await show(next)
      // Not waited for: if the phone's storage is full or off, they're still
      // there until the app's closed.
      writeKept(next).catch((error) => console.warn('Couldn’t keep the journeys on this phone:', error))
    }
    askedAt = Date.now()
  } catch (error) {
    // No signal, most likely. It's asked again next time.
    console.warn('Couldn’t check for new journeys:', error)
  } finally {
    asking = false
  }
}

async function openKept() {
  try {
    const found = await readKept()
    // Unless it took so long that the database got there first.
    if (found && !kept) {
      await show(found)
    }
  } catch (error) {
    console.warn('Couldn’t open the journeys kept on this phone:', error)
  }
}

// Before the app's drawn: ready once the kept copy's open, or it's taken too
// long. Asking the database carries on behind it.
export function startJourneys() {
  if (!HAS_DATABASE) {
    return Promise.resolve()
  }
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      askDatabase()
    }
  })
  const ready = Promise.race([openKept(), new Promise((resolve) => setTimeout(resolve, OPEN_WITHIN))])
  ready.then(askDatabase)
  return ready
}

// --- For the app's screens ---

function listen(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

const now = () => journeys

// Every journey. While `hold` is on, they stay as they are, so nothing changes
// under you partway through one; any new ones are there once it's off.
export function useJourneys(hold) {
  const latest = useSyncExternalStore(listen, now)
  const [shown, setShown] = useState(latest)
  if (latest !== shown && !hold) {
    setShown(latest)
  }
  return shown
}
