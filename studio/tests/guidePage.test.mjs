// The Studio's page for Your Guide (src/guide/GuidePage.jsx): what it asks the
// database for, how it says what comes back, and a journey's notes for it. The
// guide itself is tested in guide.test.mjs.

import './loadApp.mjs'

import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { after, before, test } from 'node:test'
import { createClient } from '@supabase/supabase-js'
import { databaseOn, NoGuideYet } from '../src/store/database.js'
import { codeStanding, costOf, dayName, eventsIn, intentsIn, money, totalsOf } from '../src/model/guide.js'
import { KEY, PEOPLE, startStandIn } from './standIn.mjs'

const { ALL_JOURNEYS } = await import('../../main-app/src/journeyStops.js')
const { fromData, toData } = await import('../../main-app/src/journeyFormat.js')
const { check } = await import('../src/model/checks.js')
const { compare } = await import('../src/model/compare.js')
const { GUIDE_NOTES_MOST } = await import('../src/model/choices.js')
const { readJourney } = await import('../src/model/incoming.js')

const fuji = toData(ALL_JOURNEYS.find(({ id }) => id === 'fujiyoshida'))

// --- A journey's notes for it ---

test('a journey’s notes for the guide are kept everywhere it goes', () => {
  const data = { ...fuji, guideNotes: 'The gate by the river shuts at 4 in winter.' }
  assert.equal(toData(fromData(data)).guideNotes, data.guideNotes)
  const { data: read, notes } = readJourney(JSON.parse(JSON.stringify(data)))
  assert.deepEqual(notes, [])
  assert.equal(read.guideNotes, data.guideNotes)
  assert.deepEqual(
    compare(fuji, data).map(({ field, was, is }) => [field, was, is]),
    [['Notes for Your Guide', '', data.guideNotes]],
  )
})

test('notes that are too long hold a journey back', () => {
  const found = (guideNotes) => check({ ...fuji, guideNotes }).filter(({ rule }) => rule === 'GUIDE-NOTES-LENGTH')
  assert.deepEqual(found(undefined), [])
  assert.deepEqual(found('x'.repeat(GUIDE_NOTES_MOST)), [])
  assert.equal(found('x'.repeat(GUIDE_NOTES_MOST + 1))[0].level, 'blocker')
})

// --- In words ---

const NO_DAYS = { days: [], intents: {}, events: {} }
const day = { day: '2026-12-31', answered: 2, failed: 1, unsure: 1, input_tokens: 8000, cached_tokens: 4000, output_tokens: 600, average_ms: 3000 }

test('what it’s been asked is totalled, with what it cost', () => {
  assert.deepEqual(totalsOf(NO_DAYS), { answered: 0, failed: 0, unsure: 0, cost: 0, seconds: null })
  const { cost, ...rest } = totalsOf({ days: [day, { ...day, day: '2026-12-30', answered: 6, average_ms: 5000 }] })
  assert.deepEqual(rest, { answered: 8, failed: 2, unsure: 2, seconds: 4.5 })
  assert.equal(cost.toFixed(6), (costOf(day) * 2).toFixed(6))
  // 8,000 at $0.125, 4,000 at $0.01 and 600 at $0.50 for a million.
  assert.equal(costOf(day).toFixed(6), '0.001340')
  assert.deepEqual([0, 0.004, 0.01, 1.2].map(money), ['$0', 'less than 1¢', '$0.01', '$1.20'])
  assert.equal(dayName('2026-12-31'), 'Dec 31')
})

test('buttons are in words, the most used first, and a new one goes by its own name', () => {
  assert.deepEqual(
    intentsIn({ intents: { hungry: 1, message: 4, somethingNew: 2 } }).map(({ name }) => name),
    ['Typed their own question', 'somethingNew', 'I’m hungry'],
  )
  assert.equal(eventsIn({ events: { change_accepted: 1 } })[0].name, 'Took the change')
})

test('an access code says whether it works', () => {
  const now = Date.parse('2026-12-31T12:00:00Z')
  const standing = (code) => codeStanding(code, now)
  assert.deepEqual(standing({ is_on: true, ends_at: null }), { isWorking: true, text: 'Works until you turn it off' })
  assert.equal(standing({ is_on: true, ends_at: '2027-01-15T12:00:00Z' }).text, 'Works until Jan 15, 2027')
  assert.deepEqual(standing({ is_on: false, ends_at: null }), { isWorking: false, text: 'Turned off' })
  assert.deepEqual(standing({ is_on: true, ends_at: '2026-12-15T12:00:00Z' }), { isWorking: false, text: 'Ended Dec 15, 2026' })
})

// --- Asking the database ---

let standIn
let kai
let stranger

async function person({ email, password }) {
  const client = createClient(standIn.url, KEY, { auth: { persistSession: false, autoRefreshToken: false } })
  const { error } = await client.auth.signInWithPassword({ email, password })
  assert.equal(error, null)
  return databaseOn(client)
}

before(async () => {
  standIn = await startStandIn()
  ;[kai, stranger] = await Promise.all([person(PEOPLE[0]), person(PEOPLE[2])])
})
after(() => standIn.stop())

test('before the guide’s part is in the database, it says so', async () => {
  await assert.rejects(kai.guide(), NoGuideYet)
  await assert.rejects(kai.makeGuideCode({ name: 'Dad', aDay: 40, days: null }), NoGuideYet)
})

const GUIDE_SQL = new URL('../../database/guide.sql', import.meta.url)

test('once it is, the team can look after it, and nobody else', { skip: !existsSync(GUIDE_SQL) }, async () => {
  await standIn.db.exec('create role service_role nologin bypassrls; grant usage on schema public to service_role;')
  await standIn.db.exec(readFileSync(GUIDE_SQL, 'utf8'))

  const { settings, codes, ...used } = await kai.guide()
  assert.deepEqual(codes, [])
  assert.deepEqual(used, NO_DAYS)
  await kai.changeGuide({ is_on: false })
  await kai.changeGuide({ free_questions: 5, free_a_day: 50, all_a_day: 500 })
  assert.deepEqual((await kai.guide()).settings, { ...settings, is_on: false, free_questions: 5, free_a_day: 50, all_a_day: 500 })

  const { code, name, id } = await kai.makeGuideCode({ name: 'Dad', aDay: 40, days: 30 })
  assert.equal(name, 'Dad')
  await kai.makeGuideCode({ name: 'Bryce', aDay: 10, days: null })
  await kai.switchGuideCode(id, false)
  const after = (await kai.guide()).codes
  const dad = after.find((each) => each.id === id)
  assert.ok(code.endsWith(dad.ending))
  assert.deepEqual([dad.questions_a_day, dad.asked, codeStanding(dad).text], [40, 0, 'Turned off'])
  assert.equal(codeStanding(after.find((each) => each.id !== id)).text, 'Works until you turn it off')

  await assert.rejects(stranger.guide(), /Only the Unfold team/)
  await assert.rejects(stranger.changeGuide({ is_on: true }), /Only the Unfold team/)
  await assert.rejects(stranger.makeGuideCode({ name: 'Me', aDay: 40, days: null }), /Only the Unfold team/)
})
