// The checks (src/model/checks.js): the app's journeys are the ones we know
// are good, so none of the finished ones should be held back, and each rule
// has to notice when the thing it's about is missing.

import './loadApp.mjs'

import assert from 'node:assert/strict'
import { test } from 'node:test'

const { ALL_JOURNEYS } = await import('../../main-app/src/journeyStops.js')
const { LISTS } = await import('../../main-app/src/whileHere.js')
const { toData } = await import('../../main-app/src/journeyFormat.js')
const { check, RULES } = await import('../src/model/checks.js')
const { blankJourney } = await import('../src/model/blank.js')
const { setAt } = await import('../src/model/data.js')

const dataOf = (journey) =>
  toData(journey, { suggestions: journey.suggestions ?? LISTS.find((list) => list[0].journeyId === journey.id) })
const blockers = (data) => check(data).filter(({ level }) => level === 'blocker')

test('every rule has an id of its own', () => {
  assert.equal(new Set(RULES.map(({ id }) => id)).size, RULES.length)
})

for (const journey of ALL_JOURNEYS) {
  test(`${journey.name} has nothing holding it back`, () => {
    assert.deepEqual(
      blockers(dataOf(journey))
        // Whether an event's over depends on the day this is run.
        .filter(({ rule }) => rule !== 'EVENT-OVER')
        .map(({ rule, text }) => `${rule}: ${text}`),
      [],
    )
  })
}

test('an empty journey is held back by everything it needs', () => {
  const found = new Set(blockers(blankJourney('Untitled journey')).map(({ rule }) => rule))
  for (const id of [
    'JOURNEY-NAME',
    'JOURNEY-PLACE',
    'COVER-PHOTO',
    'INTRO',
    'AT-A-GLANCE',
    'WHY-COOL',
    'BEST-TIME',
    'ENDING',
    'STEP-NAME',
    'STEP-PLACE',
    'STEP-PHOTO',
    'STEP-STORY',
    'STEP-WORDS',
    'STEP-STAY',
    'STEP-TRAVEL',
  ]) {
    assert.ok(found.has(id), id)
  }
})

const fuji = dataOf(ALL_JOURNEYS.find(({ id }) => id === 'fujiyoshida'))
const rulesFound = (data) => check(data).map(({ rule }) => rule)

test('In the Shadow of Fuji: each kind of mistake is noticed', () => {
  const spot = fuji.suggestions.findIndex(({ category, lead }) => category === 'photoSpot' && !lead)
  const mistakes = [
    ['ROUTE-TOO-SHORT', ['peak', 'mapPoint'], { lat: 35.8, lng: 138.8 }],
    ['WALK-PACE', ['discovery', 'travelMinutes'], 1],
    ['STORY-LENGTH', ['peak', 'narration'], [{ text: 'Look up.' }]],
    ['STORY-THREAD', ['peak', 'narration'], [{ text: 'Look up.' }]],
    ['PHOTO-RIGHTS', ['photo'], 'picture:abc'],
    ['PHOTO-ALT', ['peak', 'photoAlt'], ''],
    ['PHOTO-TWICE', ['peak', 'photo'], fuji.discovery.photo],
    ['PHOTO-MOVED', ['peak', 'photoInfo'], { approvedFor: { lat: 0, lng: 0 } }],
    ['HOURS-READ', ['openingHours', 'Honcho-dori'], 'nine to five'],
    ['TIME-ZONE', ['timeZone'], ''],
    ['HOURS-MISSING', ['openingHours'], undefined],
    ['BEFORE-YOU-GO', ['beforeYouGo', 'bring'], []],
    ['EVENT-OVER', ['event'], { name: 'Honcho-dori', ends: '2020-01-01', note: '' }],
    ['SUGGESTION-WORDS', ['suggestions', spot, 'body'], ''],
    ['SPOT-COMPLETE', ['suggestions', spot, 'photo', 'license'], ''],
    ['LEAD-MISSING', ['suggestions'], fuji.suggestions.filter(({ lead }) => !lead)],
    ['SPOT-COUNT', ['suggestions'], []],
    ['EM-DASH', ['blurb'], 'Up — and up.'],
  ]
  for (const [rule, path, value] of mistakes) {
    assert.ok(!rulesFound(fuji).includes(rule), `${rule} before`)
    assert.ok(rulesFound(setAt(fuji, path, value)).includes(rule), `${rule} after`)
  }
})
