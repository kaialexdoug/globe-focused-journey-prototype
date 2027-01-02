// What Your Guide can change on a journey (main-app/src/guideChanges.js), on
// every journey, so it's right for the Twin Cities ones and the Tokyo ones
// alike: the Peak and where you've been always stay, and what it says about
// the time and the walking adds up.

import './loadApp.mjs'

import assert from 'node:assert/strict'
import { test } from 'node:test'

const { ALL_JOURNEYS } = await import('../../main-app/src/journeyStops.js')
const { NEW_WALK, PARTS } = await import('../../main-app/src/journeyOrder.js')
const { canChange, canSkip, hoursLeft, planGo, planPlace, planSkip, stopFrom, stopsToCome, withAdded } = await import(
  '../../main-app/src/guideChanges.js'
)
const { notesFor } = await import('../../main-app/src/guideNotes.js')
const { suggestionsFor } = await import('../../main-app/src/whileHere.js')
const { findStop, possibleChanges } = await import('../../supabase/functions/guide/facts.js')

const able = ALL_JOURNEYS.filter(canChange)
const names = (journey, parts) => parts.map((part) => journey[part].name)
const shown = (stops) => stops.map(({ name }) => name)
// Everywhere you could be, walking in order.
const everywhere = PARTS.flatMap((part, index) =>
  [false, true].map((arrived) => ({ at: { part, arrived }, walk: { ...NEW_WALK, visited: PARTS.slice(0, index) } })),
)

test('there are journeys to try it on, in the Twin Cities and Tokyo', () => {
  assert.ok(able.length > 50)
  assert.ok(able.some(({ location }) => location.includes('MINNESOTA')) && able.some(({ location }) => location.includes('TOKYO')))
})

test('nothing can leave out the Peak, the start or where you’ve been', () => {
  for (const journey of able) {
    for (const { at, walk } of everywhere) {
      const been = at.arrived ? [...walk.visited, at.part] : walk.visited
      const can = canSkip(journey, at, walk)
      assert.ok(!can.some((part) => part === 'peak' || part === 'departure' || been.includes(part)))
      const plan = planSkip(journey, at, walk, PARTS)
      if (!been.includes('peak')) {
        assert.ok(!plan || shown(plan.after).includes(journey.peak.name), journey.id)
        assert.ok(!plan?.walk.skipped.includes('peak'))
      }
    }
  }
})

test('leaving a stop out is shorter, and the rest stay in order', () => {
  for (const journey of able) {
    const at = { part: 'departure', arrived: true }
    for (const part of canSkip(journey, at, NEW_WALK)) {
      const plan = planSkip(journey, at, NEW_WALK, [part])
      assert.ok(plan.minutes.after < plan.minutes.before, `${journey.id} without ${part}`)
      assert.deepEqual(shown(plan.after), names(journey, PARTS.slice(1).filter((each) => each !== part)))
      assert.equal(plan.goTo, null)
      assert.deepEqual(NEW_WALK.skipped, [])
    }
  }
})

test('leaving out the one you’re on the way to goes to the next, or finishes', () => {
  const journey = able[0]
  const walk = { ...NEW_WALK, visited: ['departure'] }
  assert.equal(planSkip(journey, { part: 'discovery', arrived: false }, walk, ['discovery']).goTo, 'build')
  const last = { ...NEW_WALK, visited: PARTS.slice(0, 4) }
  const plan = planSkip(journey, { part: 'afterglow', arrived: false }, last, ['afterglow'])
  assert.deepEqual([plan.goTo, plan.after, plan.minutes.after], ['finish', [], 0])
})

test('going somewhere else next keeps every other stop', () => {
  for (const journey of able) {
    const plan = planGo(journey, { part: 'departure', arrived: true }, NEW_WALK, 'peak')
    assert.equal(plan.after[0].name, journey.peak.name)
    assert.equal(plan.after.length, 4, journey.id)
    assert.match(plan.impact, /before the stops that lead up to it/)
    assert.ok(plan.walk.offOrder)
  }
  const [journey] = able
  assert.equal(planGo(journey, { part: 'build', arrived: true }, { ...NEW_WALK, visited: ['departure'] }, 'departure'), null)
  assert.equal(planGo(journey, { part: 'departure', arrived: true }, NEW_WALK, 'discovery'), null)
})

test('a place on the way adds to the day and leaves nothing out', () => {
  for (const journey of ALL_JOURNEYS.filter(({ discovery }) => discovery.mapPoint)) {
    const at = { part: 'discovery', arrived: true }
    const walk = { ...NEW_WALK, visited: ['departure'] }
    const { lat, lng } = journey.discovery.mapPoint
    const place = { id: 'n1', kind: 'food', name: 'A Cafe', point: { lat: lat + 0.001, lng } }
    const plan = planPlace(journey, at, walk, place)
    assert.deepEqual(shown(plan.after), ['A Cafe', ...names(journey, ['build', 'peak', 'afterglow'])])
    assert.ok(plan.minutes.after > plan.minutes.before && plan.meters.after >= plan.meters.before)
    const way = planPlace(journey, at, walk, place, { way: { meters: 5000, minutes: 70 } })
    assert.ok(way.minutes.after > plan.minutes.after)
    assert.ok(way.warnings.includes('It’s a fair bit more walking.'))
  }
})

test('it says when a stop would be shut by the time you got there', () => {
  const journey = able.find(({ timeZone }) => timeZone === 'Asia/Tokyo')
  const now = new Date(Date.now() + 9 * 3600000)
  const minutes = now.getUTCHours() * 60 + now.getUTCMinutes()
  if (minutes < 30 || minutes > 1200) return
  const at = { part: 'build', arrived: true }
  const walk = { ...NEW_WALK, visited: ['departure', 'discovery'] }
  const close = minutes + journey.peak.travelMinutes + 5
  const clock = `${String(Math.floor(close / 60)).padStart(2, '0')}:${String(close % 60).padStart(2, '0')}`
  const closing = { ...journey, openingHours: { [journey.peak.name]: `00:00-${clock}` } }
  const place = { id: 'n1', kind: 'food', name: 'A Cafe', point: journey.build.mapPoint }
  assert.deepEqual(planPlace(closing, at, walk, place).warnings, [`${journey.peak.name} may be closed by the time you get there.`])
})

test('a place that’s added is kept once, with somewhere to go after it', () => {
  const place = { id: 'n1', name: 'A Cafe', point: { lat: 1, lng: 2 } }
  const stop = stopFrom(place, { part: 'build' }, null)
  const walk = withAdded(withAdded(NEW_WALK, stop), stop)
  assert.equal(walk.added.length, 1)
  assert.deepEqual(JSON.parse(JSON.stringify(walk.added[0])), stop)
  assert.equal(NEW_WALK.added, undefined)
})

test('the server only suggests what the app would do', () => {
  for (const journey of ALL_JOURNEYS) {
    for (const { at, walk } of everywhere) {
      const found = findStop(journey, journey[at.part].id)
      const { skip, go } = possibleChanges(journey, found, walk, at.arrived)
      assert.deepEqual([...skip].sort(), canSkip(journey, at, walk).sort(), journey.id)
      for (const part of go.filter((each) => each !== stopsToCome(journey, at, walk)[0])) {
        assert.ok(planGo(journey, at, walk, part), `${journey.id} ${at.part} to ${part}`)
      }
    }
  }
})

test('the time left never goes up along the way', () => {
  for (const journey of ALL_JOURNEYS) {
    const left = everywhere.map(({ at, walk }) => hoursLeft(journey, at, walk))
    assert.ok(left.every((each, index) => index === 0 || each <= left[index - 1]), journey.id)
    assert.equal(left.at(-1), 0)
  }
})

test('without the server, asking for a restroom only ever gets one', () => {
  for (const journey of ALL_JOURNEYS) {
    for (const part of PARTS) {
      const whileHere = suggestionsFor(journey, journey[part], {})
      const notes = notesFor('restroom', { journey, stop: journey[part], whileHere })
      assert.ok(!notes || /restroom|toilet|bathroom/i.test(notes.answer))
    }
  }
})

test('without the server, the buttons still have Unfold’s own suggestions', () => {
  let answered = 0
  for (const journey of ALL_JOURNEYS) {
    for (const part of PARTS) {
      const stop = journey[part]
      const whileHere = suggestionsFor(journey, stop, {})
      for (const intent of ['hungry', 'restroom', 'quiet', 'tellMore', 'explore', 'unexpected']) {
        const notes = notesFor(intent, { journey, stop, whileHere })
        if (notes) {
          answered += 1
          assert.ok(notes.answer && notes.places.every(({ point, name }) => point && name))
        }
      }
    }
  }
  assert.ok(answered > 500, `only ${answered}`)
})

test('the journeys the guide is switched on for are all real ones', async () => {
  const { GUIDE_JOURNEYS } = await import('../../main-app/src/config.js')
  const ids = new Set(ALL_JOURNEYS.map(({ id }) => id))
  assert.deepEqual(GUIDE_JOURNEYS.filter((id) => !ids.has(id)), [])
})
