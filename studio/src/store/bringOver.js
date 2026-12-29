// Drafts made in this browser before there was a database, to be brought over
// to it (29 Dec 2026). They're left in the browser too, just in case, and
// marked so they're only brought over once.

import { DATABASE } from '../../../main-app/src/journeySource.js'
import { photosOf } from '../../../main-app/src/journeyFormat.js'
import { copyOf } from '../model/blank.js'
import { fingerprint } from '../model/data.js'
import { SavedSince } from './database.js'
import { change, getAll } from './db.js'
import { createDraft, getEntry, ownJourney, uniqueName } from './journeys.js'
import { HAS_DATABASE } from './login.js'
import { addPicture } from './pictures.js'

// One that's just as it is in the app has nothing to bring.
function isInTheApp({ id, putIn, savedAt }) {
  const app = ownJourney(id)
  return Boolean(app && putIn) && putIn.saved === savedAt && putIn.text === fingerprint(app)
}

export async function draftsHere() {
  if (!HAS_DATABASE) {
    return []
  }
  const drafts = await getAll('drafts').catch(() => [])
  return drafts.filter((draft) => draft.movedTo !== DATABASE && !isInTheApp(draft))
}

export async function bringOver(draft) {
  const pictures = new Map((await getAll('pictures')).map((picture) => [picture.id, picture]))
  let text = JSON.stringify(draft.data)
  for (const id of new Set(photosOf(draft.data).map(({ ref }) => ref.match(/^picture:(.+)$/)?.[1]))) {
    const { file, name, info } = pictures.get(id) ?? {}
    if (file) {
      const picture = await addPicture(new File([file], name, { type: file.type }), info)
      text = text.replaceAll(`"picture:${id}"`, `"picture:${picture.id}"`)
    }
  }
  const data = JSON.parse(text)
  const from = draft.from ?? 'studio'
  try {
    if (getEntry(data.id)?.draft) {
      throw new SavedSince({})
    }
    await createDraft(data, from)
  } catch (error) {
    if (!(error instanceof SavedSince)) {
      throw error
    }
    // The team already has a draft of the same journey, so this is another.
    await createDraft(copyOf(data, uniqueName(`${data.name} (from this browser)`)), 'copy')
  }
  await change([['drafts', 'put', { ...draft, movedTo: DATABASE }]])
}
