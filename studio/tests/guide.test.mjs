// Your Guide's server (supabase/functions/guide/) and its part of the database
// (database/guide.sql), run together in a real Postgres (standIn.mjs), with a
// made-up Claude and made-up places: who can ask and how much, what the guide's
// told, and that nothing it wasn't given gets through to the app.

import './loadApp.mjs'

import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { after, before, beforeEach, test } from 'node:test'
import { as, call, makeDatabase, PEOPLE } from './standIn.mjs'

const { ALL_JOURNEYS } = await import('../../main-app/src/journeyStops.js')
const { LISTS } = await import('../../main-app/src/whileHere.js')
const { toData } = await import('../../main-app/src/journeyFormat.js')
const { makeGuide } = await import('../../supabase/functions/guide/answer.js')
const { ANSWER } = await import('../../supabase/functions/guide/prompt.js')
const { nearest, placeFrom, placesNear, placesToSave } = await import('../../supabase/functions/guide/places.js')

const GUIDE_SQL = readFileSync(new URL('../../database/guide.sql', import.meta.url), 'utf8')
const dataOf = (journey) => toData(journey, { suggestions: LISTS.find((list) => list[0].journeyId === journey.id) })
const TOKYO = dataOf(ALL_JOURNEYS.find(({ location, editable }) => editable && location.includes('TOKYO, JAPAN')))
const TWIN = dataOf(ALL_JOURNEYS.find(({ id }) => id === 'minnehaha'))

const cafe = { id: 'n1', kind: 'food', name: 'Quiet Cafe', localName: null, about: 'cafe', hours: '24/7', lat: 0, lng: 0, meters: 120 }
const shut = { ...cafe, id: 'n2', name: 'Shut Cafe', hours: 'Mo-Su off' }

let db
let kai
let stranger
let told
let reply
let places

// The database as the server has it, with its own role.
const database = {
  run: (name, args) =>
    db.transaction(async (all) => {
      await all.exec('set local role service_role')
      return call(all, name, args)
    }),
  userOf: async (token) => ({ 'kai-token': kai, 'stranger-token': stranger })[token] ?? null,
}
const guide = makeGuide({
  database,
  salt: 'salt',
  search: async () => {
    if (!places) throw new Error('off')
    return places
  },
  ask: async (asked) => {
    told = asked
    return { answer: reply, usage: { input: 4000, cached: 100, output: 90 } }
  },
})

const post = async (body, headers = {}) =>
  (await guide(new Request('http://guide', { method: 'POST', headers, body: JSON.stringify(body) }))).json()
const question = (more = {}) => ({
  action: 'ask',
  requestId: crypto.randomUUID(),
  journeyId: TWIN.id,
  stopId: TWIN.discovery.id,
  arrived: true,
  intent: 'hungry',
  walk: { visited: ['departure'], skipped: [] },
  device: crypto.randomUUID(),
  ...more,
})
// Each from a connection of its own, unless a test says.
const ask = (more, headers) => post(question(more), { 'x-forwarded-for': crypto.randomUUID(), ...headers })
const team = (name, args) => as(db, kai, (all) => call(all, name, args))

before(async () => {
  db = await makeDatabase()
  await db.exec('create role service_role nologin bypassrls; grant usage on schema public to service_role;')
  await db.exec(GUIDE_SQL)
  // Safe to run again.
  await db.exec(GUIDE_SQL)
  const { rows } = await db.query('select id, email from auth.users')
  ;[kai, , stranger] = PEOPLE.map(({ email }) => rows.find((row) => row.email === email).id)
  await team('copy_in', { p_rows: [TWIN, TOKYO].map((data, position) => ({ id: data.id, data, position })) })
})
after(() => db.close())
beforeEach(async () => {
  await db.query('delete from public.guide_questions')
  places = [cafe, shut]
  reply = { answer: 'Quiet Cafe is close by.', places: ['n1'], change: { kind: 'none', parts: [] }, sure: true }
})

test('the hours are read the same way as in the app', () => {
  const file = (path) => readFileSync(new URL(path, import.meta.url), 'utf8').replaceAll('\r\n', '\n')
  assert.equal(file('../../supabase/functions/guide/openingHours.js'), file('../../main-app/src/openingHours.js'))
})

test('a question gets an answer, and is told about the journey and the places', async () => {
  const got = await ask()
  assert.equal(got.status, 'ok')
  assert.deepEqual(got.places.map(({ name, status, from }) => [name, status, from]), [['Quiet Cafe', 'open', 'openstreetmap']])
  assert.equal(got.left, 2)
  assert.ok(told.facts.includes(TWIN.discovery.name) && told.facts.includes(TWIN.discovery.narration.at(-1).text))
  assert.ok(told.question.includes('n1 | food | Quiet Cafe'))
  assert.match(told.question, /Shut Cafe.*closed now/)
})

test('it works on a journey in Tokyo, in its own time', async () => {
  const got = await ask({ journeyId: TOKYO.id, stopId: TOKYO.build.id })
  assert.equal(got.status, 'ok')
  const hour = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Tokyo', hour: '2-digit', hourCycle: 'h23' }).format(new Date())
  assert.ok(told.question.includes(`Local time: ${hour}:`))
})

test('places it wasn’t given, and closed ones, never reach the app', async () => {
  reply.places = ['made-up', 'n2', 'n1', 'n1']
  assert.deepEqual((await ask()).places.map(({ id }) => id), ['n1'])
})

test('the journey’s own stops aren’t offered as somewhere new', async () => {
  places = [cafe, { ...cafe, id: 'n3', name: TWIN.peak.name }]
  reply.places = ['n3', 'n1']
  assert.deepEqual((await ask()).places.map(({ id }) => id), ['n1'])
})

test('a distance or a time it made up makes the answer unsure', async () => {
  reply.answer = 'Quiet Cafe is 90 m away and open until 9 pm.'
  assert.equal((await ask()).sure, false)
})

test('the peak can’t be skipped, nor anywhere they’ve been', async () => {
  reply.change = { kind: 'skip', parts: ['peak', 'departure', 'discovery', 'build'] }
  assert.deepEqual((await ask()).change, { kind: 'skip', parts: ['build'] })
  reply.change = { kind: 'skip', parts: ['peak'] }
  assert.equal((await ask()).change, null)
})

test('if the place search is down, it still answers, and says it’s unsure', async () => {
  places = null
  const got = await ask()
  assert.equal(got.status, 'ok')
  assert.equal(got.sure, false)
  assert.deepEqual(got.places, [])
})

test('three free questions a phone, and one that fails isn’t counted', async () => {
  const device = 'one-phone'
  const good = reply
  reply = null
  assert.equal((await ask({ device })).reason, 'failed')
  reply = good
  for (const left of [2, 1, 0]) assert.equal((await ask({ device })).left, left)
  assert.equal((await ask({ device })).reason, 'free_over')
})

test('a phone that keeps saying it’s new runs out too', async () => {
  const from = { 'x-forwarded-for': 'one-house' }
  for (let count = 0; count < 12; count++) assert.equal((await ask({}, from)).status, 'ok')
  assert.equal((await ask({}, from)).reason, 'free_over')
})

test('the same question sent twice only counts once', async () => {
  const requestId = crypto.randomUUID()
  assert.equal((await ask({ requestId })).status, 'ok')
  assert.equal((await ask({ requestId })).reason, 'repeat')
})

test('a code gives more, however it’s typed, until it’s used up or turned off', async () => {
  const { id, code } = await team('guide_make_code', { p_name: 'Dad', p_questions_a_day: 2 })
  assert.match(code, /^UNFOLD(-[0-9A-F]{4}){3}$/)
  assert.deepEqual(await post({ action: 'check', code: code.toLowerCase().replaceAll('-', ' ') }), { ok: true, name: 'Dad' })
  const got = await ask({ code })
  assert.deepEqual([got.plan, got.left], ['premium', 1])
  await ask({ code })
  assert.equal((await ask({ code })).reason, 'used')
  await team('guide_switch_code', { p_id: id, p_is_on: false })
  assert.equal((await ask({ code })).reason, 'code')
  assert.deepEqual(await post({ action: 'check', code: '' }), { ok: false })
})

test('the whole guide has a limit for the day, and can be turned off', async () => {
  await team('guide_change_settings', { p_settings: { all_a_day: 1 } })
  assert.equal((await ask()).status, 'ok')
  assert.equal((await ask()).reason, 'busy')
  await team('guide_change_settings', { p_settings: { is_on: false, all_a_day: 1000 } })
  assert.equal((await ask()).reason, 'off')
  await team('guide_change_settings', { p_settings: { is_on: true } })
})

test('the team can ask about a draft, and a login that isn’t the team’s gets nothing extra', async () => {
  const draft = { ...TWIN, id: 'draft-only' }
  await team('save_draft', { p_id: draft.id, p_data: draft })
  const from = (token) => ask({ journeyId: draft.id }, { authorization: `Bearer ${token}` })
  assert.equal((await from('kai-token')).plan, 'team')
  assert.equal((await from('stranger-token')).reason, 'journey')
  assert.equal((await ask({ journeyId: draft.id })).reason, 'journey')
})

test('nobody but the server can count questions, and nobody but the team can see them', async () => {
  for (const who of [null, stranger, kai]) {
    await assert.rejects(as(db, who, (all) => call(all, 'guide_check_code', { p_code: 'x' })), /permission denied/)
    await assert.rejects(as(db, who, (all) => all.query('select * from public.guide_codes')), /permission denied/)
  }
  await assert.rejects(as(db, null, (all) => call(all, 'guide_overview')), /permission denied/)
  await assert.rejects(as(db, stranger, (all) => call(all, 'guide_overview')), /Only the Unfold team/)
})

test('the team’s page has the totals, and nothing about what was asked or where', async () => {
  await ask({ intent: 'message', message: 'a very private question', location: { lat: 44.9153, lng: -93.211 } })
  await post({ action: 'tally', journeyId: TWIN.id, kind: 'opened' })
  const overview = await team('guide_overview')
  assert.equal(overview.days[0].answered, 1)
  assert.equal(overview.events.opened, 1)
  assert.equal(overview.intents.message, 1)
  const kept = JSON.stringify([
    overview,
    (await db.query('select * from public.guide_questions')).rows,
    (await db.query('select * from public.guide_places')).rows,
  ])
  assert.ok(!kept.includes('private') && !kept.includes('44.91'))
})

test('nonsense is turned away', async () => {
  assert.equal((await post({ action: 'ask' })).reason, 'failed')
  assert.equal((await ask({ intent: 'message', message: '   ' })).reason, 'failed')
  assert.equal((await ask({ intent: 'constructor' })).reason, 'failed')
  assert.equal((await ask({ stopId: 'nowhere' })).reason, 'journey')
})

test('every journey can be put into words, at every stop', async () => {
  const { factsFor, findStop } = await import('../../supabase/functions/guide/facts.js')
  for (const journey of ALL_JOURNEYS.map(dataOf)) {
    for (const part of ['departure', 'discovery', 'build', 'peak', 'afterglow']) {
      for (const { id } of [journey[part], ...(journey[part].detours ?? [])]) {
        const facts = factsFor(journey, findStop(journey, id))
        assert.ok(!/undefined|\[object|null/.test(facts), `${journey.id} ${id}: ${facts.match(/.{40}(undefined|\[object|null).{20}/)}`)
        assert.ok(facts.length < 30000, `${journey.id} is ${facts.length} long`)
      }
    }
  }
})

test('places from OpenStreetMap: private ones left out, English names first, nearest first', () => {
  const node = (id, tags, lat = 0) => ({ type: 'node', id, lat, lon: 0, tags })
  assert.equal(placeFrom(node(1, { amenity: 'toilets', access: 'private' })), null)
  assert.equal(placeFrom(node(1, { amenity: 'cafe' })), null)
  assert.equal(placeFrom(node(1, { amenity: 'toilets' })).name, 'Public restroom')
  const temple = placeFrom(node(2, { amenity: 'place_of_worship', name: '放生寺', 'name:en': 'Hojoji' }))
  assert.deepEqual([temple.name, temple.localName], ['Hojoji', '放生寺'])
  const two = [node(3, { amenity: 'cafe', name: 'Far' }, 0.002), node(4, { amenity: 'cafe', name: 'Near' }, 0.001)].map(placeFrom)
  assert.deepEqual(nearest(two, { lat: 0, lng: 0 }).map(({ name }) => name), ['Near', 'Far'])
})

// The box a search asks for, and how far it reaches past one point, in metres.
const boxOf = (query) => {
  const [south, west, north, east] = decodeURIComponent(String(query)).match(/bbox:([-\d.,]+)/)[1].split(',').map(Number)
  return { south, west, north, east }
}
const reachOf = (query) => Math.round(((boxOf(query).north - boxOf(query).south) * 111195) / 2 / 100) * 100

test('it looks further when there’s nothing close, and keeps what it finds', async () => {
  const real = globalThis.fetch
  const asked = []
  globalThis.fetch = async (_, { body }) => {
    asked.push(String(body))
    const far = reachOf(body) === 2000
    return Response.json({ elements: far ? [{ type: 'node', id: 9, lat: 1.01, lon: 1, tags: { amenity: 'cafe', name: 'Out There' } }] : [] })
  }
  try {
    const store = new Map()
    const kept = {
      saved: async () => null,
      get: async (spot) => store.get(spot),
      put: async (spot, found) => store.set(spot, found),
    }
    const at = { lat: 1.00004, lng: 1.00004 }
    assert.deepEqual((await placesNear(at, 'food', kept)).map(({ name }) => name), ['Out There'])
    await placesNear(at, 'food', kept)
    assert.equal(asked.length, 2)
    // Their own spot is rounded: the middle of the box is 1, and not 1.00004.
    const { south, north } = boxOf(asked[0])
    assert.equal(((south + north) / 2).toFixed(5), '1.00000')
    // If looking further doesn't work, what's close by will do.
    globalThis.fetch = async (_, { body }) => {
      if (reachOf(body) === 2000) throw new Error('off')
      return Response.json({ elements: [{ type: 'node', id: 8, lat: 2, lon: 2, tags: { amenity: 'toilets' } }] })
    }
    assert.deepEqual((await placesNear({ lat: 2, lng: 2 }, 'food', kept)).map(({ kind }) => kind), ['restroom'])
    globalThis.fetch = async () => {
      throw new Error('off')
    }
    await assert.rejects(placesNear({ lat: 3, lng: 3 }, 'food', kept))
  } finally {
    globalThis.fetch = real
  }
})

// Runs something with a made-up search: `answer(query, address)` is what it
// says. Gives back every address that was asked.
async function withSearch(answer, run) {
  const real = globalThis.fetch
  const asked = []
  globalThis.fetch = async (address, { body }) => {
    asked.push(String(address))
    return answer(decodeURIComponent(String(body)), asked.length)
  }
  try {
    await run()
  } finally {
    globalThis.fetch = real
  }
  return asked
}
const spotOf = (id, lat, tags) => ({ type: 'node', id, lat, lon: 0, tags })

test('places saved ahead of time need no search, and are as far as you are from them', async () => {
  const saved = [{ ...cafe, name: 'By the stop', lat: 0.001 }, { ...cafe, id: 'n5', name: 'By you', lat: 0.004 }]
  const asked = await withSearch(
    () => assert.fail('It searched'),
    async () => {
      const found = await placesNear({ lat: 0.0041, lng: 0 }, 'restroom', { saved: async () => saved })
      assert.deepEqual(found.map(({ name, meters }) => [name, meters]), [['By you', 11], ['By the stop', 345]])
    },
  )
  assert.equal(asked.length, 0)
})

test('a search that’s too busy is tried once more, and only where it’s allowed', async () => {
  const kept = { saved: async () => null, get: async () => null, put: async () => null }
  const asked = await withSearch(
    (_, time) => (time === 1 ? new Response('busy', { status: 504 }) : Response.json({ elements: [spotOf(1, 0, { amenity: 'toilets' })] })),
    async () => assert.equal((await placesNear({ lat: 0, lng: 0 }, 'restroom', kept)).length, 1),
  )
  assert.equal(asked.length, 2)
  // It isn't for apps like this one.
  assert.ok(asked.every((address) => !address.includes('overpass-api.de')))
})

test('a search that’s had enough is left alone until it says', async () => {
  // Its own copy, as it remembers.
  const { placesNear, placesToSave } = await import('../../supabase/functions/guide/places.js?had-enough')
  const kept = { saved: async () => null, get: async () => null, put: async () => null }
  const at = { lat: 0, lng: 0 }
  const real = Date.now
  let asked
  try {
    asked = await withSearch(
      (_, time) =>
        time === 1
          ? new Response('enough', { status: 429, headers: { 'Retry-After': '600' } })
          : Response.json({ elements: [spotOf(1, 0, { amenity: 'toilets' })] }),
      async () => {
        await assert.rejects(placesNear(at, 'restroom', kept), /had enough/)
        // Neither the guide nor the script asks again, until the ten minutes are up.
        await assert.rejects(placesNear(at, 'restroom', kept), /had enough/)
        await assert.rejects(placesToSave([at]), ({ isEnough, until }) => isEnough && until > Date.now() + 590000)
        Date.now = () => real() + 601000
        assert.equal((await placesNear(at, 'restroom', kept)).length, 1)
      },
    )
  } finally {
    Date.now = real
  }
  assert.equal(asked.length, 2)
})

test('the places to save: more of them, and further only for what’s missing', async () => {
  const cafes = Array.from({ length: 60 }, (_, id) => spotOf(id, id / 1e5, { amenity: 'cafe', name: `Cafe ${id}` }))
  const town = [
    ...cafes,
    spotOf(100, 0, { leisure: 'park', name: 'Park' }),
    spotOf(101, 0, { historic: 'yes', name: 'Gate' }),
    spotOf(102, 0.02, { amenity: 'toilets' }),
    spotOf(103, 0.02, { amenity: 'cafe', name: 'Far Cafe' }),
    // In a corner of the box, so too far from either of them.
    { ...spotOf(104, 0.038, { amenity: 'toilets', name: 'Too Far' }), lon: 0.02 },
  ]
  const asked = await withSearch(
    (query) => Response.json({ elements: town.filter(({ lat }) => lat >= boxOf(query).south && lat <= boxOf(query).north) }),
    async () => {
      // Two stops 2 km apart, looked up together, each get their own.
      const [places, second] = await placesToSave([{ lat: 0, lng: 0 }, { lat: 0.018, lng: 0 }])
      assert.deepEqual(second.map(({ name }) => name), ['Public restroom', 'Far Cafe', 'Park', 'Gate'])
      const count = (wanted) => places.filter(({ kind }) => kind === wanted).length
      assert.deepEqual([count('food'), count('quiet'), count('sight'), count('restroom')], [40, 1, 1, 1])
      assert.ok(places.every((place) => place.name !== 'Far Cafe' && place.name !== 'Too Far' && !('meters' in place)))
    },
  )
  assert.equal(asked.length, 2)
})

test('the database gives the nearest stop’s saved places, and only to the server', async () => {
  const save = (spot, lat, lng, name) =>
    db.query('insert into public.guide_saved_places (spot, lat, lng, places) values ($1, $2, $3, $4)', [spot, lat, lng, JSON.stringify([{ name }])])
  await save('a', 60, 10, 'A')
  await save('b', 60.005, 10, 'B')
  const near = async (lat, lng) => (await database.run('guide_saved_near', { p_lat: lat, p_lng: lng }))?.[0].name ?? null
  assert.equal(await near(60.001, 10), 'A')
  assert.equal(await near(60.004, 10), 'B')
  // This far north, 0.014 of a degree across is under 800 m, and 0.016 isn't.
  assert.equal(await near(60, 10.014), 'A')
  assert.equal(await near(60, 10.016), null)
  await assert.rejects(team('guide_saved_near', { p_lat: 60, p_lng: 10 }), /permission denied/)
  await assert.rejects(as(db, kai, (all) => all.query('select * from public.guide_saved_places')), /permission denied/)
})

test('the shape asked of Claude is one it takes', () => {
  assert.deepEqual(ANSWER.required, Object.keys(ANSWER.properties))
  assert.equal(ANSWER.additionalProperties, false)
})
