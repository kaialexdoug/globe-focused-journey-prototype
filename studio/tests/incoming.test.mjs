// Journeys coming in from a file or a chat (src/model/incoming.js), comparing
// two of them (compare.js), and showing unfinished ones (forPreview.js).

import './loadApp.mjs'

import assert from 'node:assert/strict'
import { test } from 'node:test'

const { ALL_JOURNEYS } = await import('../../main-app/src/journeyStops.js')
const { LISTS } = await import('../../main-app/src/whileHere.js')
const { fromData, PARTS, stopsOf, toData } = await import('../../main-app/src/journeyFormat.js')
const { hoursText, journeyHours } = await import('../../main-app/src/journeyTimes.js')
const { readJourney, readText } = await import('../src/model/incoming.js')
const { blankJourney, copyOf } = await import('../src/model/blank.js')
const { compare } = await import('../src/model/compare.js')
const { inOrder, setAt } = await import('../src/model/data.js')
const { forPreview } = await import('../src/model/forPreview.js')

const dataOf = (journey) =>
  toData(journey, { suggestions: journey.suggestions ?? LISTS.find((list) => list[0].journeyId === journey.id) })
const all = ALL_JOURNEYS.map(dataOf)
const fuji = all.find(({ id }) => id === 'fujiyoshida')

for (const data of all) {
  test(`${data.name} comes in as it was sent`, () => {
    const { data: read, notes } = readJourney(JSON.parse(JSON.stringify(data)))
    assert.deepEqual(notes, [])
    assert.deepEqual(
      compare(data, read).map(({ where, field, was, is }) => `${where}, ${field}: ${was} → ${is}`),
      [],
    )
    assert.deepEqual(inOrder(read), inOrder(data))
  })
}

test('an answer from a chat is found among its words', () => {
  const answer = `Here’s your journey!\n\n\`\`\`json\n${JSON.stringify(fuji)}\n\`\`\`\n\nEnjoy it {if you can}`
  assert.throws(() => readText(answer), /can’t be read/)
  assert.equal(readText(answer.replace(' {if you can}', '')).name, fuji.name)
  assert.throws(() => readText('no journey here'), /no journey/)
  assert.throws(() => readJourney({ name: 'Not a journey' }), /none of the five steps/)
})

test('a half-finished answer is filled out, with nothing strange kept', () => {
  const { data, notes } = readJourney(
    {
      name: 'A Small Walk',
      stars: 5,
      departure: { name: 'The Station', stayMinutes: ['10', 5], narration: 'It starts here.', mapPoint: { lat: 'x' } },
      peak: { name: 'The Top', photo: 'https://example.com/photo.jpg', travelMode: 'flying' },
      suggestions: [
        { stage: 'peak', category: 'lookCloser', title: 'Look', body: 'Down.' },
        { stage: 'peak', category: 'constructor', title: 'No', body: 'Such thing.' },
      ],
    },
    { fresh: true },
  )
  assert.deepEqual(data.departure.stayMinutes, [5, 10])
  assert.deepEqual(data.departure.narration, [{ text: 'It starts here.' }])
  assert.equal(data.departure.mapPoint, null)
  assert.equal(data.peak.photo, '')
  assert.equal(data.peak.travelMode, 'walking')
  assert.equal(data.suggestions.length, 1)
  assert.equal(data.suggestions[0].stopId, data.peak.id)
  assert.equal(notes.length, 5)
})

test('a copy has ids of its own, and is otherwise the same', () => {
  const copy = copyOf(fuji, 'Another Fuji')
  assert.notEqual(copy.id, fuji.id)
  const ids = new Set(stopsOf(copy).map(({ stop }) => stop.id))
  for (const { stop } of stopsOf(fuji)) {
    assert.ok(!ids.has(stop.id))
  }
  assert.ok(copy.suggestions.every((each) => each.journeyId === copy.id && ids.has(each.stopId)))
  assert.deepEqual([...new Set(compare(fuji, copy).map(({ field }) => field))].slice(0, 1), ['Name'])
})

test('every difference is found, and said in words', () => {
  const changed = setAt(setAt(fuji, ['peak', 'narration', 0, 'text'], 'New words.'), ['blurb'], 'A new line.')
  const found = compare(fuji, changed)
  assert.deepEqual(
    found.map(({ where, field, is }) => [where, field, is]),
    [
      ['Journey', 'Line under its name', 'A new line.'],
      ['Peak', 'Story, 1', 'New words.'],
    ],
  )
})

test('unfinished journeys can still be shown', () => {
  for (const data of [blankJourney('Untitled journey'), ...all]) {
    const journey = fromData(forPreview(data))
    assert.match(hoursText(journeyHours(journey)), /^~/)
    assert.equal(journey.route.length, PARTS.length)
    assert.ok(journey.location.includes(' · '))
  }
})
