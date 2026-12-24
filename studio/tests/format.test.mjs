// The journey format (main-app/src/journeyFormat.js): every journey in the
// app, turned into data and back, has to come out exactly as it went in.

import './loadApp.mjs'

import assert from 'node:assert/strict'
import { test } from 'node:test'

const { ALL_JOURNEYS } = await import('../../main-app/src/journeyStops.js')
const { LISTS, suggestionsFor } = await import('../../main-app/src/whileHere.js')
const { fromData, photosOf, stopsOf, toData } = await import('../../main-app/src/journeyFormat.js')
const { hoursText, journeyHours } = await import('../../main-app/src/journeyTimes.js')

const listOf = (journey) => LISTS.find((list) => list[0].journeyId === journey.id) ?? null

test('there are journeys to check', () => {
  assert.ok(ALL_JOURNEYS.length >= 66)
})

for (const journey of ALL_JOURNEYS) {
  test(`${journey.name} is the same after being data`, () => {
    const suggestions = journey.suggestions ?? listOf(journey)
    // Through text and back too, as that's how it's kept and sent.
    const data = JSON.parse(JSON.stringify(toData(journey, { suggestions })))
    const back = fromData(data)
    const hours = journeyHours(back)
    back.time = hoursText(hours)
    back.match.hours = hours
    const { suggestions: backSuggestions, ...rest } = back
    const { suggestions: _, ...original } = journey
    assert.deepEqual(rest, original)
    assert.deepEqual(backSuggestions ?? null, suggestions)
    // And While You're Here shows the same at every stop.
    for (const { stop, path } of stopsOf(data)) {
      const find = (from) => path.reduce((at, key) => at[key], from)
      assert.deepEqual(suggestionsFor(back, find(back)), suggestionsFor(journey, find(journey)), stop.id)
    }
  })

  test(`${journey.name}’s photos are all references`, () => {
    const photos = photosOf(toData(journey, { suggestions: listOf(journey) }))
    assert.ok(photos.length >= 6)
    for (const { ref, name } of photos) {
      assert.match(ref, /^assets\//, name)
    }
  })
}
