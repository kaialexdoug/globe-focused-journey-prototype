// The database's own rules (database/setup.sql), run in a real Postgres
// (standIn.mjs): who can see and change what, that nobody's work is quietly
// lost, and that only what's approved is published.

import './loadApp.mjs'

import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { after, before, test } from 'node:test'
import { as, call, makeDatabase, PEOPLE, read } from './standIn.mjs'

const { ALL_JOURNEYS } = await import('../../main-app/src/journeyStops.js')
const { LISTS } = await import('../../main-app/src/whileHere.js')
const { toData } = await import('../../main-app/src/journeyFormat.js')

const TABLES = ['team', 'drafts', 'versions', 'pictures', 'published_journeys']
const params = (text) => new URLSearchParams(text)
const journey = (id, name = 'A walk') => ({ id, name, format: 1 })
const picture = (id, checksum) => ({ id, name: 'a.jpg', type: 'image/jpeg', width: 10, height: 8, checksum, info: null })

let db
let kai
let david
let stranger

before(async () => {
  db = await makeDatabase()
  const { rows } = await db.query('select id, email from auth.users')
  ;[kai, david, stranger] = PEOPLE.map(({ email }) => rows.find((row) => row.email === email).id)
})
after(() => db.close())

const run = (who, name, args) => as(db, who, (all) => call(all, name, args))
const see = (who, table, text = '') => as(db, who, (all) => read(all, table, params(text)))
const save = (who, data, revision = null, name = '') =>
  run(who, 'save_draft', { p_id: data.id, p_data: data, p_source: 'studio', p_name: name, p_revision: revision })
const publish = async (who, data) => {
  const { revision } = await save(who, data)
  await run(who, 'set_status', { p_id: data.id, p_status: 'approved', p_revision: revision })
  return run(who, 'publish_journey', { p_id: data.id, p_data: data, p_revision: revision })
}

test('setting it up twice does no harm', async () => {
  await save(kai, journey('twice'))
  await db.exec(readFileSync(new URL('../../database/setup.sql', import.meta.url), 'utf8'))
  assert.equal((await see(kai, 'drafts', 'id=eq.twice')).length, 1)
  assert.equal((await see(kai, 'team')).length, 2)
})

test('without a login, only published journeys can be read, and nothing changed', async () => {
  await save(kai, journey('secret'))
  await publish(kai, journey('open'))
  assert.deepEqual((await see(null, 'published_journeys', 'select=id')).map(({ id }) => id), ['open'])
  for (const table of TABLES.filter((each) => each !== 'published_journeys')) {
    await assert.rejects(see(null, table), /permission denied/)
  }
})

const CALLS = {
  save_draft: { p_id: 'mine', p_data: journey('mine') },
  set_status: { p_id: 'open', p_status: 'approved', p_revision: 1 },
  delete_draft: { p_id: 'open' },
  publish_journey: { p_id: 'open', p_data: journey('open'), p_revision: 1 },
  take_out: { p_id: 'open' },
  copy_in: { p_rows: [{ id: 'mine', data: journey('mine'), position: 1 }] },
  add_picture: { p_picture: picture('abcd', 'x') },
  set_picture_info: { p_id: 'abcd', p_info: {} },
}

test('nobody off the team can do anything, with a login or without', async () => {
  for (const [name, args] of Object.entries(CALLS)) {
    await assert.rejects(run(null, name, args), /permission denied/, name)
    await assert.rejects(run(stranger, name, args), /Only the Unfold team/, name)
  }
  for (const table of TABLES.filter((each) => each !== 'published_journeys')) {
    assert.deepEqual(await see(stranger, table), [], table)
  }
  assert.deepEqual((await see(stranger, 'published_journeys', 'select=id')).map(({ id }) => id), ['open'])
})

test('nobody can put themselves on the team, or go round the functions', async () => {
  for (const who of [null, stranger, kai]) {
    const attempts = [
      "select private.add_to_team('stranger@unfold.test', 'Me')",
      "insert into public.team (user_id, name) values (auth.uid(), 'Me')",
      "insert into public.published_journeys (id, position, data) values ('bad', 0, '{}')",
      "update public.published_journeys set data = '{}'",
      'delete from public.published_journeys',
      'delete from public.drafts',
      'delete from public.versions',
    ]
    for (const attempt of attempts) {
      await assert.rejects(as(db, who, (all) => all.exec(attempt)), /permission denied/, attempt)
    }
  }
})

test('every function that changes something is on the list above', async () => {
  const { rows } = await db.query(
    "select proname from pg_proc where pronamespace = 'public'::regnamespace and prosecdef order by proname",
  )
  assert.deepEqual(rows.map(({ proname }) => proname), Object.keys(CALLS).sort())
})

test('photos: the team adds them, the public sees only finished ones', async () => {
  const add = (who, bucket, name) =>
    as(db, who, (all) => all.query('insert into storage.objects (bucket_id, name) values ($1, $2)', [bucket, name]))
  await add(kai, 'studio-pictures', 'one')
  await add(kai, 'journey-photos', 'one.jpg')
  for (const who of [null, stranger]) {
    await assert.rejects(add(who, 'journey-photos', 'bad.jpg'), /row-level security/)
    const { rows } = await as(db, who, (all) => all.query('select name from storage.objects'))
    assert.deepEqual(rows, [])
  }
  await assert.rejects(add(kai, 'somewhere-else', 'bad.jpg'), /row-level security/)
  const { rows } = await as(db, david, (all) => all.query('select name from storage.objects'))
  assert.deepEqual(rows, [{ name: 'one' }])
  const buckets = await db.query('select id, public from storage.buckets order by id')
  assert.deepEqual(buckets.rows, [
    { id: 'journey-photos', public: true },
    { id: 'studio-pictures', public: false },
  ])
})

test('a save is kept in the history, with who made it', async () => {
  const first = await save(kai, journey('walk', 'One'), 0, 'As it started')
  assert.equal(first.revision, 1)
  assert.equal('data' in first, false)
  const second = await save(david, journey('walk', 'Two'), 1)
  assert.equal(second.revision, 2)
  const versions = await see(kai, 'versions', 'journey_id=eq.walk&order=id')
  assert.deepEqual(
    versions.map(({ data, name, saved_by }) => [data.name, name, saved_by]),
    [
      ['One', 'As it started', kai],
      ['Two', '', david],
    ],
  )
})

test('one person’s save never quietly goes over another’s', async () => {
  await save(kai, journey('both', 'Start'), 0)
  await save(david, journey('both', 'David’s'), 1)
  await assert.rejects(save(kai, journey('both', 'Kai’s'), 1), (error) => {
    assert.equal(error.code, 'UF001')
    assert.equal(JSON.parse(error.detail).by, 'David')
    return true
  })
  await assert.rejects(save(kai, journey('both', 'Kai’s'), 0), { code: 'UF001' })
  assert.equal((await see(kai, 'drafts', 'id=eq.both'))[0].data.name, 'David’s')
  // On purpose, it can, and David's is still in the history.
  await save(kai, journey('both', 'Kai’s'), null)
  const names = (await see(kai, 'versions', 'journey_id=eq.both&order=id')).map(({ data }) => data.name)
  assert.deepEqual(names, ['Start', 'David’s', 'Kai’s'])
})

test('the history keeps the last 40, and any with a name', async () => {
  await save(kai, journey('long', 'First'), 0, 'As it started')
  for (let count = 1; count <= 45; count++) {
    await save(kai, journey('long', `Save ${count}`))
  }
  const names = (await see(kai, 'versions', 'journey_id=eq.long&order=id')).map(({ data }) => data.name)
  assert.equal(names.length, 41)
  assert.equal(names[0], 'First')
  assert.equal(names[1], 'Save 6')
  assert.equal(names.at(-1), 'Save 45')
})

test('only what’s approved is published, just as it was saved', async () => {
  const { revision } = await save(kai, journey('new'), 0)
  const go = (data = journey('new'), at = revision) =>
    run(kai, 'publish_journey', { p_id: 'new', p_data: data, p_revision: at })
  await assert.rejects(go(), /Approved first/)
  await run(kai, 'set_status', { p_id: 'new', p_status: 'review', p_revision: revision })
  await assert.rejects(go(), /Approved first/)
  await assert.rejects(run(david, 'set_status', { p_id: 'new', p_status: 'approved', p_revision: 7 }), { code: 'UF001' })
  await run(david, 'set_status', { p_id: 'new', p_status: 'approved', p_revision: revision })
  await assert.rejects(go(journey('other')), /whole journey/)
  await assert.rejects(go({ ...journey('new'), photo: 'picture:abc' }), /photos aren’t ready/)
  await assert.rejects(go(journey('new'), revision - 1), { code: 'UF001' })
  await go()
  const [draft] = await see(kai, 'drafts', 'id=eq.new')
  const [row] = await see(null, 'published_journeys', 'id=eq.new')
  assert.equal(draft.published_revision, draft.revision)
  assert.equal(Number(draft.published_version), Number(row.version))
  // Changing it afterwards leaves the app's alone, and needs approving again.
  await save(kai, journey('new', 'Changed'))
  assert.equal((await see(kai, 'drafts', 'id=eq.new'))[0].status, 'review')
  assert.equal((await see(null, 'published_journeys', 'id=eq.new'))[0].data.name, 'A walk')
  await assert.rejects(run(kai, 'set_status', { p_id: 'new', p_status: 'published', p_revision: 2 }), /check constraint/)
})

test('a new one goes first, and publishing again changes its version but not its place', async () => {
  await publish(kai, journey('placeA'))
  await publish(kai, journey('placeB'))
  const list = async () => (await see(null, 'published_journeys', 'select=id,version,position&order=position,id'))
  const before = await list()
  assert.deepEqual(before.slice(0, 2).map(({ id }) => id), ['placeB', 'placeA'])
  await publish(kai, journey('placeA', 'Again'))
  const then = await list()
  assert.deepEqual(then.map(({ id }) => id), before.map(({ id }) => id))
  assert.notEqual(Number(then[1].version), Number(before[1].version))
  assert.equal(Number(then[0].version), Number(before[0].version))
})

test('one that’s taken out is gone from the app, and still in the Studio', async () => {
  await publish(kai, journey('out'))
  await run(kai, 'delete_draft', { p_id: 'out' })
  assert.equal((await see(null, 'published_journeys', 'id=eq.out')).length, 1)
  await run(kai, 'take_out', { p_id: 'out' })
  assert.equal((await see(null, 'published_journeys', 'id=eq.out')).length, 0)
  assert.equal((await see(kai, 'published_journeys', 'id=eq.out')).length, 1)
  assert.equal((await see(kai, 'drafts', 'id=eq.out'))[0].data.name, 'A walk')
  await publish(kai, journey('out'))
  assert.equal((await see(null, 'published_journeys', 'id=eq.out')).length, 1)
})

test('copying the app’s own in never goes over what’s there', async () => {
  const rows = ['copyA', 'copyB', 'placeA'].map((id, index) => ({ id, data: journey(id, 'Copied'), position: 100 + index }))
  assert.equal(await run(kai, 'copy_in', { p_rows: rows }), 2)
  assert.equal(await run(kai, 'copy_in', { p_rows: rows }), 0)
  assert.equal((await see(null, 'published_journeys', 'id=eq.placeA'))[0].data.name, 'Again')
  await assert.rejects(run(kai, 'copy_in', { p_rows: [{ id: 'x1', data: journey('x2'), position: 1 }] }), /whole journey/)
})

test('deleting a draft leaves the app’s alone, but one that was taken out goes for good', async () => {
  await publish(kai, journey('gone'))
  await run(kai, 'delete_draft', { p_id: 'gone' })
  assert.equal((await see(kai, 'published_journeys', 'id=eq.gone')).length, 1)
  await run(kai, 'take_out', { p_id: 'gone' })
  await run(kai, 'delete_draft', { p_id: 'gone' })
  assert.equal((await see(kai, 'published_journeys', 'id=eq.gone')).length, 0)
  assert.equal((await see(kai, 'versions', 'journey_id=eq.gone')).length, 0)
})

test('all the app’s own go in and come back exactly as they were, in order', async () => {
  const other = await makeDatabase()
  const rows = ALL_JOURNEYS.map((each, position) => ({
    id: each.id,
    data: toData(each, { suggestions: LISTS.find((list) => list[0].journeyId === each.id) }),
    position,
  }))
  const { rows: people } = await other.query("select id from auth.users where email = 'kai@unfold.test'")
  assert.equal(await as(other, people[0].id, (all) => call(all, 'copy_in', { p_rows: JSON.stringify(rows) })), rows.length)
  const got = await as(other, null, (all) => read(all, 'published_journeys', params('select=id,data&order=position,id')))
  assert.deepEqual(got.map(({ id }) => id), rows.map(({ id }) => id))
  for (const [index, { data }] of got.entries()) {
    // Compared as text, as the order of what's inside matters too.
    assert.equal(JSON.stringify(data), JSON.stringify(rows[index].data))
  }
  await other.close()
})

test('the same picture is only kept once', async () => {
  const one = await run(kai, 'add_picture', { p_picture: picture('pic1', 'same') })
  const two = await run(david, 'add_picture', { p_picture: picture('pic2', 'same') })
  assert.equal(one.id, 'pic1')
  assert.equal(two.id, 'pic1')
  await run(kai, 'set_picture_info', { p_id: 'pic1', p_info: { creator: 'Kai' } })
  assert.deepEqual((await see(david, 'pictures', 'id=eq.pic1'))[0].info, { creator: 'Kai' })
})
