// Putting a journey in the app (saveToApp.js): the file it writes has to give
// back the same journey, and it can only write where it's meant to.

import './loadApp.mjs'

import assert from 'node:assert/strict'
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { after, test } from 'node:test'
import { pathToFileURL } from 'node:url'

const { ALL_JOURNEYS } = await import('../../main-app/src/journeyStops.js')
const { fromData, toData } = await import('../../main-app/src/journeyFormat.js')
const { putIn, takeOut } = await import('../saveToApp.js')

// A pretend app, to write to.
const app = mkdtempSync(join(tmpdir(), 'unfold-app-'))
after(() => rmSync(app, { recursive: true, force: true }))
const SRC = new URL('../../main-app/src/', import.meta.url)
writeFileSync(join(app, 'package.json'), '{"type":"module"}')
writeFileSync(join(app, 'journeyFormat.js'), `export * from ${JSON.stringify(new URL('journeyFormat.js', SRC).href)}`)

const data = toData(ALL_JOURNEYS.find(({ id }) => id === 'fujiyoshida'))
const photo = 'assets/studio/fujiyoshida/cover-ab12.jpg'

function addAppPhotos() {
  mkdirSync(join(app, 'assets/journey/fujiyoshida'), { recursive: true })
  for (const name of readdirSync(new URL('assets/journey/fujiyoshida/', SRC))) {
    writeFileSync(join(app, 'assets/journey/fujiyoshida', name), '')
  }
}

test('a journey with a photo that isn’t there is turned away', async () => {
  await assert.rejects(putIn({ data }, app), /isn’t there/)
  assert.ok(!existsSync(join(app, 'studioJourneys')))
})

test('what goes in comes out the same', async () => {
  addAppPhotos()
  const changed = { ...data, name: 'It’s "Fuji" \u2028 `again` ${1}', photo }
  await putIn({ data: changed, photos: [{ path: photo, base64: Buffer.from('picture').toString('base64') }] }, app)
  assert.equal(readFileSync(join(app, photo), 'utf8'), 'picture')
  const file = pathToFileURL(join(app, 'studioJourneys/fujiyoshida.js'))
  const source = readFileSync(file, 'utf8')
  // Each photo it uses is imported, once.
  assert.equal(source.match(/^import photo\d+ from/gm).length, new Set(source.match(/^import photo.*$/gm)).size)
  // Loaded as the app would, with pictures standing in for themselves.
  const plain = source
    .replace(/^import (photo\d+) from "\.\.\/(.*)"$/gm, 'const $1 = "$2"')
    .replace("'../journeyFormat.js'", JSON.stringify(pathToFileURL(join(app, 'journeyFormat.js')).href))
  const loaded = join(app, 'loaded.mjs')
  writeFileSync(loaded, plain)
  const { default: journey } = await import(pathToFileURL(loaded))
  assert.deepEqual(journey, fromData(changed))
})

test('photos it no longer uses are cleared away, and only its own', async () => {
  const next = 'assets/studio/fujiyoshida/cover-cd34.jpg'
  mkdirSync(join(app, 'assets/studio/another'), { recursive: true })
  writeFileSync(join(app, 'assets/studio/another/kept.jpg'), '')
  await putIn({ data: { ...data, photo: next }, photos: [{ path: next, base64: '' }] }, app)
  assert.deepEqual(readdirSync(join(app, 'assets/studio/fujiyoshida')), ['cover-cd34.jpg'])
  assert.ok(existsSync(join(app, 'assets/studio/another/kept.jpg')))
  assert.ok(existsSync(join(app, data.departure.photo)))
})

test('it only writes where it’s meant to', async () => {
  await assert.rejects(putIn({ data: { ...data, id: '../../oops' } }, app), /no id/)
  await assert.rejects(putIn({ data, photos: [{ path: 'assets/studio/another/kept.jpg', base64: '' }] }, app), /can’t go there/)
  await assert.rejects(putIn({ data, photos: [{ path: 'assets/studio/fujiyoshida/../x.jpg', base64: '' }] }, app), /can’t go there/)
  await assert.rejects(putIn({ data: { ...data, photo: '../package.json' } }, app), /isn’t there/)
  await assert.rejects(takeOut({ id: '..' }, app), /isn’t a journey/)
})

test('taking it out leaves nothing of it', async () => {
  await takeOut({ id: 'fujiyoshida' }, app)
  assert.deepEqual(readdirSync(join(app, 'studioJourneys')), [])
  assert.ok(!existsSync(join(app, 'assets/studio/fujiyoshida')))
  assert.ok(existsSync(join(app, 'assets/studio/another/kept.jpg')))
  await assert.rejects(takeOut({ id: 'fujiyoshida' }, app), /wasn’t put in/)
})
