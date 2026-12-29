// The browser's own database (IndexedDB), only in this browser, on this
// computer. Without a shared one (login.js), it's where the Studio keeps
// everything: journeys being worked on, their saved versions, and pictures.
// With one, it only has copies of what's been fetched, to save doing it again,
// and any drafts from before (bringOver.js).

const NAME = 'unfold-studio'
// 1 had only heroImages, the first Studio's hero pictures (Nov 2026). 3 added
// what's published, for when there's a database (29 Dec 2026).
const VERSION = 3

let opening = null

function open() {
  if (!opening) {
    opening = new Promise((resolve, reject) => {
      const request = indexedDB.open(NAME, VERSION)
      request.onupgradeneeded = () => {
        const { result: db } = request
        const add = (name, options) => {
          if (!db.objectStoreNames.contains(name)) {
            return db.createObjectStore(name, options)
          }
          return null
        }
        add('heroImages')
        add('drafts', { keyPath: 'id' })
        add('pictures', { keyPath: 'id' })
        add('published', { keyPath: 'id' })
        add('versions', { keyPath: 'id' })?.createIndex('journeyId', 'journeyId')
      }
      request.onsuccess = () => {
        // Another tab with a newer Studio needs this one out of the way.
        request.result.onversionchange = () => {
          request.result.close()
          opening = null
        }
        resolve(request.result)
      }
      request.onerror = () => {
        opening = null
        reject(request.error)
      }
      request.onblocked = () => {
        opening = null
        reject(new Error('Unfold Studio is open in another tab. Close it there, then refresh this page.'))
      }
    })
  }
  return opening
}

async function run(stores, mode, use) {
  const db = await open()
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(stores, mode)
    const result = use(transaction)
    transaction.oncomplete = () => resolve(result?.result)
    transaction.onerror = () => reject(transaction.error)
    transaction.onabort = () => reject(transaction.error)
  })
}

export const getOne = (store, id) => run(store, 'readonly', (all) => all.objectStore(store).get(id))
export const getAll = (store) => run(store, 'readonly', (all) => all.objectStore(store).getAll())
export const getAllOf = (store, index, value) =>
  run(store, 'readonly', (all) => all.objectStore(store).index(index).getAll(value))

// Several things at once: all of them are kept, or if anything goes wrong,
// none. `changes` is a list of [store, 'put', what] or [store, 'delete', id].
export function change(changes) {
  const stores = [...new Set(changes.map(([store]) => store))]
  return run(stores, 'readwrite', (all) => {
    for (const [store, action, what] of changes) {
      all.objectStore(store)[action](what)
    }
  })
}
