// Journeys from the database (main-app/src/publishedList.js): the app shows
// what's published, keeps what people have started or saved, and never lets a
// broken one, or a database that's gone wrong, empty it or stop it.

import './loadApp.mjs'

import assert from 'node:assert/strict'
import { test } from 'node:test'

const { ALL_JOURNEYS, journeysToShow } = await import('../../main-app/src/journeyStops.js')
const { LISTS, suggestionsFor } = await import('../../main-app/src/whileHere.js')
const { photosOf, toData } = await import('../../main-app/src/journeyFormat.js')
const { idsToGet, isWhole, nextKept, withPublished } = await import('../../main-app/src/publishedList.js')
const { blankJourney } = await import('../src/model/blank.js')

const all = ALL_JOURNEYS.map((journey) =>
  toData(journey, { suggestions: LISTS.find((list) => list[0].journeyId === journey.id) }),
)
const ownPhotos = new Map(all.flatMap(photosOf).map(({ ref }) => [ref, ref]))
const addressOf = (ref) => ownPhotos.get(ref) ?? (ref.startsWith('photos/') ? `https://photos.test/${ref}` : undefined)
const rowOf = (data, version = 1) => ({ id: data.id, version, data })
const keptWith = (rows) => nextKept(null, rows, rows)
const shownIds = (journeys) => journeys.filter(({ retired }) => !retired).map(({ id }) => id)
const fuji = all.find(({ id }) => id === 'fujiyoshida')
const odawara = all.find(({ id }) => id === 'odawara')

test('every journey the app has would be let in', () => {
  assert.deepEqual(all.filter((data) => !isWhole(data)).map(({ id }) => id), [])
})

test('all of them, through the database and back, are just the same', () => {
  const journeys = withPublished(ALL_JOURNEYS, keptWith(all.map((data) => rowOf(data))), addressOf)
  assert.equal(journeys.length, ALL_JOURNEYS.length)
  for (const [index, journey] of journeys.entries()) {
    const { suggestions, ...rest } = journey
    const { suggestions: own, ...before } = ALL_JOURNEYS[index]
    assert.deepEqual(rest, before)
    for (const stop of journey.route) {
      const same = ALL_JOURNEYS[index].route.find(({ id }) => id === stop.id)
      assert.deepEqual(suggestionsFor(journey, stop), suggestionsFor(ALL_JOURNEYS[index], same))
    }
    assert.ok(Array.isArray(suggestions) && (own === undefined || Array.isArray(own)))
  }
})

test('the app shows only what is published, in that order', () => {
  const journeys = withPublished(ALL_JOURNEYS, keptWith([rowOf(fuji), rowOf(odawara)]), addressOf)
  assert.deepEqual(shownIds(journeys), ['fujiyoshida', 'odawara'])
  assert.deepEqual(journeysToShow(journeys, 'on').map(({ id }) => id), ['fujiyoshida', 'odawara'])
  // The rest can still be found, for anyone who's saved or started one.
  assert.equal(journeys.length, ALL_JOURNEYS.length)
  assert.equal(ALL_JOURNEYS.some(({ retired }) => retired), false)
})

test('one taken out after it was on the phone is kept, but not shown', () => {
  const mine = { ...fuji, id: 'mine', name: 'Mine' }
  const before = keptWith([rowOf(fuji), rowOf(mine)])
  const after = nextKept(before, [rowOf(fuji)], [])
  const journeys = withPublished(ALL_JOURNEYS, after, addressOf)
  assert.deepEqual(shownIds(journeys), ['fujiyoshida'])
  assert.equal(journeys.find(({ id }) => id === 'mine').retired, true)
})

test('only new and changed ones are fetched', () => {
  const kept = keptWith([rowOf(fuji), rowOf(odawara)])
  assert.deepEqual(idsToGet(kept, [rowOf(fuji), rowOf(odawara, 2), { id: 'new', version: 1 }]), ['odawara', 'new'])
  assert.deepEqual(idsToGet(null, [rowOf(fuji)]), ['fujiyoshida'])
  assert.equal(nextKept(kept, [rowOf(fuji), rowOf(odawara)], []), null)
})

test('a changed one shows its change', () => {
  const kept = keptWith([rowOf(fuji)])
  const next = nextKept(kept, [rowOf(fuji, 2)], [rowOf({ ...fuji, name: 'Renamed' }, 2)])
  assert.equal(withPublished(ALL_JOURNEYS, next, addressOf)[0].name, 'Renamed')
})

test('an empty list changes nothing', () => {
  assert.equal(nextKept(keptWith([rowOf(fuji)]), [], []), null)
  assert.equal(nextKept(null, { message: 'no' }, []), null)
  assert.equal(withPublished(ALL_JOURNEYS, null, addressOf), ALL_JOURNEYS)
  assert.equal(withPublished(ALL_JOURNEYS, { order: ['nowhere'], rows: {} }, addressOf), ALL_JOURNEYS)
})

test('a broken one is left out, and the good copy stays', () => {
  const broken = [
    { ...fuji, format: 99 },
    { ...fuji, peak: undefined },
    { ...fuji, peak: { ...fuji.peak, stayMinutes: [null, null] } },
    { ...fuji, peak: { ...fuji.peak, mapPoint: null } },
    { ...fuji, peak: { ...fuji.peak, narration: [{}] } },
    { ...fuji, build: { ...fuji.build, detours: [{ name: 'Half done' }] } },
    { ...fuji, location: 'Japan' },
    { ...fuji, timeZone: 'Asia/Nowhere' },
    { ...fuji, event: { name: 'Lights', ends: 'soon' } },
    blankJourney('Blank'),
    null,
    'fujiyoshida',
  ]
  const kept = keptWith([rowOf({ ...fuji, name: 'Good copy' }), rowOf(odawara)])
  for (const data of broken) {
    assert.equal(isWhole(data), false)
    const next = nextKept(kept, [{ id: 'fujiyoshida', version: 2 }, rowOf(odawara)], [{ id: 'fujiyoshida', version: 2, data }])
    assert.equal(withPublished(ALL_JOURNEYS, next ?? kept, addressOf)[0].name, 'Good copy')
  }
})

test('photos are the app’s own, the published ones’ or from the web, and nothing else', () => {
  const withCover = (photo) => withPublished(ALL_JOURNEYS, keptWith([rowOf({ ...fuji, name: 'New', photo }), rowOf(odawara)]), addressOf)[0]
  assert.equal(withCover('https://photos.test/fuji.jpg').photo, 'https://photos.test/fuji.jpg')
  assert.equal(withCover('photos/fujiyoshida/1a2b.jpg').photo, 'https://photos.test/photos/fujiyoshida/1a2b.jpg')
  // Then it's the app's own journey instead.
  for (const photo of ['picture:abc', 'assets/journey/gone.jpg', 'javascript:alert(1)', 'http://photos.test/fuji.jpg']) {
    assert.equal(withCover(photo).name, fuji.name)
  }
})
