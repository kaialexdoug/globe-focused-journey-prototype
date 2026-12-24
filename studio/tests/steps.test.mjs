// Moving steps around and borrowing them from other journeys (steps.js).

import './loadApp.mjs'

import assert from 'node:assert/strict'
import { test } from 'node:test'

const { ALL_JOURNEYS } = await import('../../main-app/src/journeyStops.js')
const { LISTS } = await import('../../main-app/src/whileHere.js')
const { PARTS, stopsOf, toData } = await import('../../main-app/src/journeyFormat.js')
const { blankStop } = await import('../src/model/blank.js')
const { addDetour, removeDetour, swapSteps, borrowStep } = await import('../src/model/steps.js')

const find = (id) =>
  toData(
    ALL_JOURNEYS.find((journey) => journey.id === id),
    { suggestions: LISTS.find((list) => list[0].journeyId === id) },
  )
const fuji = find('fujiyoshida')
const kamakura = find('kamakura')

// Every suggestion has to say the part its step is, or the app won't show it.
function inStep(data) {
  const stages = new Map(stopsOf(data).map(({ stop, part }) => [stop.id, part]))
  assert.ok(data.suggestions.length > 0)
  for (const { stopId, stage, journeyId } of data.suggestions) {
    assert.equal(stage, stages.get(stopId))
    assert.equal(journeyId, data.id)
  }
}

test('swapping two steps swaps what they are, and clears the ways between', () => {
  const swapped = swapSteps(fuji, 'build', 'peak')
  assert.equal(swapped.build.name, fuji.peak.name)
  assert.equal(swapped.peak.name, fuji.build.name)
  assert.equal(swapped.build.detours.length, fuji.build.detours.length)
  assert.ok(!('detours' in swapped.peak))
  for (const part of ['build', 'peak', 'afterglow']) {
    assert.equal(swapped[part].travelMinutes, null)
    assert.equal(swapped[part].distanceMeters, null)
  }
  assert.equal(swapped.build.detours[0].travelMinutes, null)
  assert.deepEqual(swapped.discovery, fuji.discovery)
  inStep(swapped)
})

test('a new first step has no way there from another', () => {
  const swapped = swapSteps(fuji, 'discovery', 'departure')
  assert.equal(swapped.departure.name, fuji.discovery.name)
  assert.ok(!('distanceMeters' in swapped.departure) && !('effort' in swapped.departure))
  assert.ok('distanceMeters' in swapped.discovery && 'effort' in swapped.discovery)
  inStep(swapped)
})

test('a step from another journey brings everything but how to get there', () => {
  const borrowed = borrowStep(fuji, ['peak'], kamakura.peak, kamakura.suggestions)
  assert.equal(borrowed.peak.name, kamakura.peak.name)
  assert.equal(borrowed.peak.photo, kamakura.peak.photo)
  assert.deepEqual(borrowed.peak.narration, kamakura.peak.narration)
  assert.notEqual(borrowed.peak.id, kamakura.peak.id)
  assert.equal(borrowed.peak.travelMinutes, null)
  assert.equal(borrowed.afterglow.travelMinutes, null)
  assert.equal(borrowed.build.travelMinutes, fuji.build.travelMinutes)
  assert.equal(
    borrowed.suggestions.filter(({ stopId }) => stopId === borrowed.peak.id).length,
    kamakura.suggestions.filter(({ stopId }) => stopId === kamakura.peak.id).length,
  )
  assert.ok(!borrowed.suggestions.some(({ stopId }) => stopId === fuji.peak.id))
  inStep(borrowed)
})

test('detours come and go with everything of theirs', () => {
  const detour = blankStop('detour')
  const data = addDetour(fuji, detour)
  assert.equal(data.build.detours.at(-1), detour)
  const without = removeDetour(removeDetour(data, detour.id), fuji.build.detours[0].id)
  assert.ok(!('detours' in without.build) && !('detoursNote' in without.build))
  assert.ok(!without.suggestions.some(({ stopId }) => stopId === fuji.build.detours[0].id))
  assert.deepEqual(PARTS.map((part) => without[part].name), PARTS.map((part) => fuji[part].name))
})
