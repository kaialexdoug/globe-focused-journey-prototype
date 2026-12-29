// The Studio's side of the database (src/store/database.js), with Supabase's
// own library, against the stand-in (standIn.mjs): what the Studio asks for,
// what the app then gets, and that what goes wrong is said in plain words.

import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import { createClient } from '@supabase/supabase-js'
import { databaseOn, SavedSince } from '../src/store/database.js'
import { KEY, PEOPLE, startStandIn } from './standIn.mjs'

const [KAI, DAVID, STRANGER] = PEOPLE
const journey = (id, name = 'A walk') => ({ format: 1, id, name, openingHours: { Zoo: '9–5', Aquarium: '10–6' } })

let standIn
let kai
let david

async function person({ email, password }) {
  const client = createClient(standIn.url, KEY, { auth: { persistSession: false, autoRefreshToken: false } })
  if (email) {
    const { error } = await client.auth.signInWithPassword({ email, password })
    assert.equal(error, null)
  }
  return databaseOn(client)
}

// The way the app asks (main-app/src/journeySource.js).
const asApp = async (query) =>
  (await fetch(`${standIn.url}/rest/v1/published_journeys?${query}`, { headers: { apikey: KEY } })).json()

before(async () => {
  standIn = await startStandIn()
  ;[kai, david] = await Promise.all([person(KAI), person(DAVID)])
})
after(() => standIn.stop())

const start = (who, data) => who.save({ data, source: 'studio', name: 'As it started', revision: 0 })

test('the wrong password is refused', async () => {
  const client = createClient(standIn.url, KEY, { auth: { persistSession: false } })
  const { error } = await client.auth.signInWithPassword({ email: KAI.email, password: 'wrong' })
  assert.equal(error.code, 'invalid_credentials')
})

test('a draft one of the team saves is there for the rest, just as it was', async () => {
  const saved = await start(kai, journey('shared'))
  assert.equal(saved.revision, 1)
  assert.equal(saved.status, 'draft')
  const list = await david.drafts()
  assert.equal(list.find(({ id }) => id === 'shared').revision, 1)
  assert.equal('data' in list[0], false)
  const [{ data }] = await david.wholeDrafts(['shared'])
  assert.equal(JSON.stringify(data), JSON.stringify(journey('shared')))
})

test('someone else’s save since is said, with who, and can be saved over', async () => {
  await start(kai, journey('both'))
  await david.save({ data: journey('both', 'David’s'), source: 'studio', name: '', revision: 1 })
  await assert.rejects(kai.save({ data: journey('both', 'Kai’s'), source: 'studio', name: '', revision: 1 }), (error) => {
    assert.ok(error instanceof SavedSince)
    assert.equal(error.by, 'David')
    assert.ok(!Number.isNaN(Date.parse(error.at)))
    return true
  })
  await kai.save({ data: journey('both', 'Kai’s'), source: 'studio', name: '', revision: null })
  const versions = await kai.versions('both')
  assert.deepEqual(versions.map(({ name }) => name), ['', '', 'As it started'])
  assert.equal((await kai.versionData(versions[1].id)).name, 'David’s')
})

test('published, the app has it, and taken out, it doesn’t', async () => {
  const data = journey('toPublish')
  const { revision } = await start(kai, data)
  await assert.rejects(kai.publish(data, revision), /Approved first/)
  await kai.setStatus('toPublish', 'approved', revision)
  await kai.publish(data, revision)
  const [listed] = await asApp('select=id,version&order=position,id')
  assert.equal(listed.id, 'toPublish')
  const [row] = await asApp(`select=id,version,data&id=in.(${encodeURIComponent('"toPublish"')})`)
  assert.equal(JSON.stringify(row.data), JSON.stringify(data))
  assert.equal(row.version, listed.version)
  const draft = (await kai.drafts()).find(({ id }) => id === 'toPublish')
  assert.equal(draft.published_revision, draft.revision)
  assert.equal(draft.published_version, row.version)
  await kai.takeOut('toPublish')
  assert.deepEqual(await asApp('select=id,version&order=position,id'), [])
})

test('pictures are shared, and published photos are for everyone', async () => {
  const file = new Blob(['a picture'], { type: 'image/jpeg' })
  const about = { id: 'pic12345', name: 'a.jpg', type: file.type, width: 10, height: 8, checksum: 'abc', info: { creator: 'Kai' } }
  const kept = await kai.addPicture(about, file)
  assert.equal(kept.id, 'pic12345')
  assert.equal(await (await david.pictureFile('pic12345')).text(), 'a picture')
  assert.equal((await david.addPicture({ ...about, id: 'pic67890' }, file)).id, 'pic12345')
  await david.setPictureInfo('pic12345', { creator: 'David' })
  assert.deepEqual((await kai.pictures()).map(({ id, info }) => [id, info.creator]), [['pic12345', 'David']])

  await kai.addPhoto('toPublish/1a2b.jpg', file)
  // The same one again is fine.
  await kai.addPhoto('toPublish/1a2b.jpg', file)
  const at = (place, name) => fetch(`${standIn.url}/storage/v1/object/public/${place}/${name}`)
  const photo = await at('journey-photos', 'toPublish/1a2b.jpg')
  assert.equal(photo.headers.get('content-type'), 'image/jpeg')
  assert.equal(await photo.text(), 'a picture')
  assert.equal((await at('studio-pictures', 'pic12345')).ok, false)
})

test('a login that isn’t on the team, or none, gets nothing', async () => {
  const stranger = await person(STRANGER)
  assert.deepEqual(await stranger.team(), [])
  assert.deepEqual(await stranger.drafts(), [])
  await assert.rejects(start(stranger, journey('mine')), /Only the Unfold team/)
  await assert.rejects(stranger.addPhoto('mine/1a2b.jpg', new Blob(['x'], { type: 'image/jpeg' })), /couldn’t be uploaded/)
  const nobody = await person({})
  await assert.rejects(nobody.drafts(), /not logged in any more/)
  await assert.rejects(start(nobody, journey('mine')), /not logged in any more/)
})

test('with no connection, it says so', async () => {
  standIn.mood.off = true
  try {
    await assert.rejects(kai.setStatus('shared', 'review', 1), /can’t be reached/)
    await assert.rejects(kai.addPhoto('shared/9f9f.jpg', new Blob(['x'], { type: 'image/jpeg' })), /can’t be reached/)
  } finally {
    standIn.mood.off = false
  }
})
