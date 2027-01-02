// The photos that come with a journey from an AI chat (2 Jan 2027): what it's
// asked for (src/model/aiPrompt.js), what its answer says about them
// (incoming.js), opening the zip file (unzip.js), and which photo goes where
// by its name (matchPhotos.js).

import './loadApp.mjs'

import assert from 'node:assert/strict'
import { test } from 'node:test'
import { crc32, deflateRawSync } from 'node:zlib'

const { aiPrompt } = await import('../src/model/aiPrompt.js')
const { RULES } = await import('../src/model/checks.js')
const { getAt, setAt } = await import('../src/model/data.js')
const { readJourney, readText } = await import('../src/model/incoming.js')
const { matchPhotos } = await import('../src/model/matchPhotos.js')
const { withPhoto } = await import('../src/model/photo.js')
const { unzip } = await import('../src/model/unzip.js')

const ANSWERS = { place: 'Kamakura', start: '', moods: [], withWho: [], difficulty: 'Easy', hours: '2 hours', transport: 'Walking', peak: '', notes: '' }

const picture = (file, more = {}) => ({
  file,
  alt: 'A gate',
  creator: 'Someone',
  license: 'CC BY 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/4.0',
  source: 'https://commons.wikimedia.org/wiki/File:Some_Gate.jpg',
  place: 'Its page says so',
  ...more,
})
const step = (name, file) => ({ name, narration: [{ text: 'Here.' }], ...(file ? { picture: picture(file) } : {}) })
const ANSWER = {
  name: 'A Walk by the Sea',
  picture: picture('cover-sea.jpg'),
  departure: step('The Station', '1-departure-station.jpg'),
  discovery: step('The Temple', '2-discovery-temple.jpg'),
  build: { ...step('The Steps', '3-build-steps.jpg'), detours: [step('The Tea House', 'detour-1-tea-house.jpg')] },
  peak: step('The Great Buddha', '4-peak-great-buddha.jpg'),
  afterglow: step('The Beach'),
  suggestions: [
    { stage: 'peak', category: 'constructor', title: 'No', body: 'Such thing.' },
    { stage: 'peak', category: 'lookCloser', title: 'Look', body: 'Down.' },
    { stage: 'peak', category: 'photoSpot', title: 'From the left', body: 'Stand here.', picture: picture('photo-spot-1-left.jpg') },
  ],
}
const read = (answer = ANSWER) => readJourney(JSON.parse(JSON.stringify(answer)), { fresh: true })
const findProblems = (data, id) => RULES.find((each) => each.id === id).find(data)
const files = (...names) => names.map((name) => ({ name }))
const byKey = ({ found }) => Object.fromEntries([...found].map(([key, { name }]) => [key, name]))

test('the request asks for a zip file of named photos', () => {
  const prompt = aiPrompt(ANSWERS, 'The rules.')
  for (const words of ['one zip file', '"cover-"', '"1-departure-"', '"5-afterglow-"', '"detour-1-"', '"photo-spot-1-"', 'CC BY-SA', 'Never one you\'ve generated']) {
    assert.ok(prompt.includes(words), words)
  }
  assert.ok(!prompt.includes('There are no photos in your answer'))
  // The cover, five steps and a Photo Op Spot each have one.
  assert.equal(prompt.match(/"picture": a picture/g).length, 7)
  assert.ok(!prompt.includes('undefined'))
})

test('an answer says where every photo goes, and what’s known about it', () => {
  const { data, notes, pictures } = read()
  assert.deepEqual(
    pictures.map(({ key, what, name, file }) => [key, what, name, file]),
    [
      ['cover', 'Cover', '', 'cover-sea.jpg'],
      ['departure', 'Departure', 'The Station', '1-departure-station.jpg'],
      ['discovery', 'Discovery', 'The Temple', '2-discovery-temple.jpg'],
      ['build', 'Build', 'The Steps', '3-build-steps.jpg'],
      ['peak', 'Peak', 'The Great Buddha', '4-peak-great-buddha.jpg'],
      ['afterglow', 'Afterglow', 'The Beach', ''],
      ['detour-1', 'Detour', 'The Tea House', 'detour-1-tea-house.jpg'],
      ['photo-spot-1', 'Photo Op Spot', 'From the left', 'photo-spot-1-left.jpg'],
    ],
  )
  // Nothing's shown for a photo until its file's here.
  assert.equal(data.photo, '')
  assert.equal(data.peak.photo, '')
  assert.ok(!JSON.stringify(data).includes('great-buddha.jpg'))
  // One suggestion was left out, and the spot's place is still right.
  assert.equal(notes.length, 1)
  const spot = pictures.at(-1)
  assert.equal(getAt(data, spot.path.slice(0, 2)).title, 'From the left')
})

test('each photo lands in its place, with its credit, for someone to look at', () => {
  const { data, pictures } = read()
  let made = data
  for (const { path, alt, info, isSpot } of pictures) {
    made = setAt(made, path, withPhoto(getAt(made, path), { ref: 'picture:abc', alt, info: { ...info, byAi: true } }, isSpot))
  }
  assert.equal(made.photo, 'picture:abc')
  assert.equal(made.build.detours[0].photo, 'picture:abc')
  assert.equal(made.peak.photoInfo.license, 'CC BY 4.0')
  const spot = made.suggestions.at(-1).photo
  assert.deepEqual([spot.src, spot.author, spot.license], ['picture:abc', 'Someone', 'CC BY 4.0'])
  assert.equal(findProblems(made, 'PHOTO-BY-AI').length, 8)
  const approved = setAt(made, ['peak', 'photoInfo', 'approved'], '2027-01-02')
  assert.equal(findProblems(approved, 'PHOTO-BY-AI').length, 7)
  // The one with nothing known about it can't be used until someone says.
  assert.deepEqual(findProblems(made, 'PHOTO-RIGHTS').map(({ part }) => part), ['afterglow'])
})

test('photos are matched by the names in the answer', () => {
  const { pictures } = read()
  const match = matchPhotos(pictures, files('4-Peak_Great Buddha.PNG', 'photos/cover-sea.jpg', '1-departure-station.jpg', 'IMG_2041.jpg'))
  assert.deepEqual(byKey(match), {
    cover: 'photos/cover-sea.jpg',
    departure: '1-departure-station.jpg',
    peak: '4-Peak_Great Buddha.PNG',
  })
  assert.deepEqual(match.left, files('IMG_2041.jpg'))
})

test('or by the part they start with, if the names are different', () => {
  const { pictures } = read({ ...ANSWER, picture: undefined, peak: step('The Great Buddha') })
  const match = matchPhotos(
    pictures,
    files('peak.jpg', 'cover.webp', '5-afterglow-beach (1).jpg', '3-build-lookout-peak.jpg', 'detour.jpg', 'photo-spot-left.jpg', 'peaks-of-japan.jpg'),
  )
  assert.deepEqual(byKey(match), {
    cover: 'cover.webp',
    build: '3-build-lookout-peak.jpg',
    peak: 'peak.jpg',
    afterglow: '5-afterglow-beach (1).jpg',
    'detour-1': 'detour.jpg',
    'photo-spot-1': 'photo-spot-left.jpg',
  })
  assert.deepEqual(match.left, files('peaks-of-japan.jpg'))
})

test('or by its name on Commons, for one downloaded by hand', () => {
  const peak = { ...step('The Great Buddha'), picture: picture('4-peak.jpg', { source: 'https://commons.wikimedia.org/wiki/File:K%C5%8Dtoku-in_Buddha,_2019.jpg' }) }
  const { pictures } = read({ name: 'One', peak })
  assert.deepEqual(byKey(matchPhotos(pictures, files('1280px-Kōtoku-in_Buddha,_2019.jpg'))), { peak: '1280px-Kōtoku-in_Buddha,_2019.jpg' })
  // A broken link is no reason to stop.
  assert.equal(matchPhotos([{ key: 'peak', source: 'https://commons.wikimedia.org/wiki/File:%E0%A4%A' }], files('a.jpg')).found.size, 0)
})

test('one photo can be named for two places', () => {
  const { pictures } = read({ ...ANSWER, picture: picture('4-peak-great-buddha.jpg') })
  assert.deepEqual(byKey(matchPhotos(pictures, files('4-peak-great-buddha.jpg'))), {
    cover: '4-peak-great-buddha.jpg',
    peak: '4-peak-great-buddha.jpg',
  })
})

test('an answer with words about its zip file around it can still be read', () => {
  const answer = `Here it is.\n\n\`\`\`json\n${JSON.stringify(ANSWER)}\n\`\`\`\n\n[Download sea-photos.zip](sandbox:/mnt/data/sea-photos.zip)`
  assert.equal(readText(answer).name, ANSWER.name)
})

// --- Zip files ---

// A zip file, made by hand. `squeezed` files are smaller in it than they were.
function zipOf(entries, note = '') {
  const parts = []
  const list = []
  let at = 0
  for (const { name, bytes, squeezed = true, flags = 0x800, says = bytes.length } of entries) {
    const title = Buffer.from(name)
    const inside = squeezed ? deflateRawSync(bytes) : bytes
    const about = Buffer.alloc(26)
    about.writeUInt16LE(20, 0)
    about.writeUInt16LE(flags, 2)
    about.writeUInt16LE(squeezed ? 8 : 0, 4)
    about.writeUInt32LE(crc32(bytes), 10)
    about.writeUInt32LE(inside.length, 14)
    about.writeUInt32LE(says, 18)
    about.writeUInt16LE(title.length, 22)
    const head = Buffer.concat([Buffer.from('PK\x03\x04', 'latin1'), about, title, inside])
    const rest = Buffer.alloc(14)
    rest.writeUInt32LE(at, 10)
    list.push(Buffer.concat([Buffer.from('PK\x01\x02', 'latin1'), Buffer.from([20, 0]), about, rest, title]))
    parts.push(head)
    at += head.length
  }
  const listed = Buffer.concat(list)
  const end = Buffer.alloc(22)
  end.write('PK\x05\x06', 'latin1')
  end.writeUInt16LE(entries.length, 8)
  end.writeUInt16LE(entries.length, 10)
  end.writeUInt32LE(listed.length, 12)
  end.writeUInt32LE(at, 16)
  end.writeUInt16LE(note.length, 20)
  return new Blob([...parts, listed, end, note])
}

const big = Buffer.alloc(300000, 'photo ')
const small = Buffer.from('a small one')

test('a zip file’s opened, and only what’s wanted comes out', async () => {
  const zip = zipOf(
    [
      { name: 'photos/', bytes: Buffer.alloc(0), squeezed: false },
      { name: 'photos/4-peak-円覚寺.jpg', bytes: big },
      { name: 'photos/cover.jpg', bytes: small, squeezed: false },
      { name: 'readme.txt', bytes: small },
    ],
    'made by a chat',
  )
  const found = await unzip(zip, (name) => name.endsWith('.jpg'))
  assert.deepEqual(found.map(({ name }) => name), ['photos/4-peak-円覚寺.jpg', 'photos/cover.jpg'])
  assert.ok(big.equals(found[0].bytes))
  assert.ok(small.equals(found[1].bytes))
  assert.equal((await unzip(zip, (name) => name.endsWith('.jpg'), 1000)).length, 1)
})

test('one that’s broken, locked or lying about its size says what to do instead', async () => {
  const all = () => true
  const good = Buffer.from(await zipOf([{ name: 'a.jpg', bytes: big }]).arrayBuffer())
  for (const bad of [
    new Blob(['not a zip file at all, just some words']),
    new Blob([]),
    new Blob([good.subarray(0, good.length - 30)]),
    zipOf([{ name: 'a.jpg', bytes: big, flags: 0x801 }]),
    zipOf([{ name: 'a.jpg', bytes: big, says: 10 }]),
    zipOf([{ name: 'a.jpg', bytes: small, says: 5000 }]),
  ]) {
    await assert.rejects(unzip(bad, all), /Unzip it on your computer/)
  }
})
