// Journeys from the first Studio (src/store/oldDrafts.js), which has to bring
// over everything that was in them, and leave them whole enough to open.

import './loadApp.mjs'

import assert from 'node:assert/strict'
import { test } from 'node:test'

const { fromOld } = await import('../src/store/oldDrafts.js')
const { check } = await import('../src/model/checks.js')
const { forPreview } = await import('../src/model/forPreview.js')
const { fromData, stopsOf } = await import('../../main-app/src/journeyFormat.js')

const step = (type, title, more = {}) => ({
  id: `stop-${title}`,
  type,
  title,
  mapPlace: `${title}, Kyoto`,
  mapPoint: { lat: 35, lng: 135 },
  stayMinutes: [10, 20],
  travelMode: 'walking',
  travelMinutes: 5,
  distanceMeters: 400,
  effort: { level: 'moderate', note: 'Up a slope' },
  ...more,
})

const OLD = {
  id: 'new-abc',
  name: 'Lanterns at dusk',
  createdAt: '2026-12-01T00:00:00.000Z',
  stops: [step('departure', 'Gion'), step('peak', 'Yasaka'), step('hook', 'Alley'), step('build', 'Ninenzaka'), step('discovery', 'Bridge'), step('peak', 'Pagoda'), step('build', 'Teahouse')],
  info: {
    location: 'Kyoto, Kyoto Prefecture, Japan',
    types: ['Cultural', 'Scenic'],
    walkingEffort: 'easy',
    expectation: 'richExperience',
    whyCool: 'First.\n\nSecond.',
    discovery: 'A lane',
    significance: 'Old',
    feeling: 'Calm',
    seasons: ['spring', 'fall'],
    seasonWhy: 'Blossom and leaves.',
    timeOfDay: 'other',
    timeOfDayOther: 'Just after sunset',
    timeWhy: 'The lanterns.',
    beforeYouGo: { notes: ['Bring a coat.'] },
  },
}

test('everything in an old journey comes over', () => {
  const data = fromOld(OLD, 'p1')
  assert.equal(data.location, 'KYOTO · KYOTO PREFECTURE, JAPAN')
  assert.equal(data.photo, 'picture:p1')
  assert.deepEqual(data.description, ['First.', 'Second.'])
  assert.equal(data.bestTime.season, 'Spring or fall')
  assert.equal(data.bestTime.timeOfDay, 'Just after sunset')
  assert.deepEqual(data.beforeYouGo.notes, ['Bring a coat.'])
  assert.deepEqual(stopsOf(data).map(({ stop }) => stop.name).sort(), OLD.stops.map(({ title }) => title).sort())
  assert.equal(data.peak.name, 'Yasaka')
  assert.equal(data.afterglow.name, 'Alley')
  assert.deepEqual(data.build.detours.map(({ name }) => name), ['Pagoda', 'Teahouse'])
})

test('one with next to nothing in it still opens', () => {
  for (const old of [OLD, { id: 'new-x', name: 'Untitled journey' }, { id: 'new-y', name: 'Two', stops: [step('departure', 'A')], info: {} }]) {
    const data = fromOld(old)
    assert.ok(check(data).length > 0)
    assert.ok(fromData(forPreview(data), (photo) => photo).name)
  }
})
