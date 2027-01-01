// Looks up the places around every stop of every live journey and saves them
// for Your Guide, so nobody has to wait for a search (1 Jan 2027). Run it from
// the folder that has `supabase` in it, now and then, and after publishing new
// journeys:
//
//   node supabase/save-places.mjs                 looks them up, and keeps them here
//   node supabase/save-places.mjs --upload        and then puts them in the database
//   node supabase/save-places.mjs --upload-only   only puts the ones here in it
//
// The search is free and shared, and blocks anyone who asks too much: it did
// on 1 Jan 2027, when this asked two at a time and kept trying. So it asks for
// one group of stops at a time with a rest in between, which is a few hours for
// all of them, and stops altogether if it's told that's enough. Running it again
// carries on from there, as what's found is kept in supabase/.places/ (not in
// git). Places older than 60 days are looked up again. Uploading needs
// `npx supabase@3.8.0 login` first.
//
// The places are © OpenStreetMap contributors, and the app says so.

import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { setDefaultAutoSelectFamilyAttemptTimeout } from 'node:net'
import { fileURLToPath } from 'node:url'

import { PARTS } from './functions/guide/facts.js'
import { metersBetween, placesToSave } from './functions/guide/places.js'

// The app's own settings, read as words because its logo's in there too.
const config = readFileSync(new URL('../main-app/src/config.js', import.meta.url), 'utf8')
const [JOURNEYS_URL, JOURNEYS_KEY] = ['URL', 'KEY'].map((name) => config.match(new RegExp(`JOURNEYS_${name} = '(.+?)'`))[1])

const FOLDER = fileURLToPath(new URL('./.places/', import.meta.url))
const REST = 75000
// Stops this close to another are looked up together.
const TOGETHER_METERS = 3000
const GOOD_FOR = 60 * 24 * 60 * 60 * 1000
const UPLOAD_SIZE = 600000
const PROJECT = new URL(JOURNEYS_URL).hostname.split('.')[0]

// Node gives up on a far-off server after a quarter of a second otherwise.
setDefaultAutoSelectFamilyAttemptTimeout(5000)
mkdirSync(FOLDER, { recursive: true })

// Every stop and detour with a spot on the map, once each: where the guide
// looks from (answer.js). { [spot]: { lat, lng, journey } }
async function everySpot() {
  const response = await fetch(`${JOURNEYS_URL}/rest/v1/published_journeys?select=data&is_live=eq.true`, {
    headers: { apikey: JOURNEYS_KEY },
  })
  if (!response.ok) {
    throw new Error(`The journeys couldn't be read: ${response.status}`)
  }
  const spots = new Map()
  for (const { data } of await response.json()) {
    for (const stop of PARTS.flatMap((part) => [data[part], ...(data[part]?.detours ?? [])])) {
      const at = stop?.mapPoint ?? stop?.nearby?.find(({ mapPoint }) => mapPoint)?.mapPoint
      if (at) {
        const point = { lat: Number(at.lat.toFixed(4)), lng: Number(at.lng.toFixed(4)) }
        spots.set(`${point.lat},${point.lng}`, { ...point, journey: data.id })
      }
    }
  }
  return spots
}

const fileOf = (spot) => `${FOLDER}${spot}.json`
const isSaved = (spot) => existsSync(fileOf(spot)) && Date.now() - statSync(fileOf(spot)).mtimeMs < GOOD_FOR

// The ones still to look up, in groups near each other on the same journey.
function groupsOf(spots) {
  let groups = []
  for (const [spot, { lat, lng, journey }] of spots) {
    if (isSaved(spot)) {
      continue
    }
    const one = { spot, lat, lng, journey }
    const near = groups.filter((group) =>
      group.some((each) => each.journey === journey && metersBetween(each, one) < TOGETHER_METERS),
    )
    groups = [...groups.filter((group) => !near.includes(group)), [...near.flat(), one]]
  }
  return groups
}

async function lookUp(spots) {
  const waiting = groupsOf(spots)
  const all = waiting.length
  console.log(`${spots.size} spots, ${waiting.flat().length} to look up, in ${all} searches`)
  const failed = []
  const rest = () => new Promise((resolve) => setTimeout(resolve, REST))
  for (const [index, group] of waiting.entries()) {
    const name = `${group[0].journey} (${group.length})`
    if (index > 0) {
      await rest()
    }
    try {
      const lists = await placesToSave(group.map(({ lat, lng }) => ({ lat, lng })), rest)
      lists.forEach((places, at) => writeFileSync(fileOf(group[at].spot), JSON.stringify(places)))
      console.log(`${index + 1}/${all} ${name}: ${lists.map((places) => places.length).join(', ')} places`)
    } catch (error) {
      failed.push(name)
      console.log(`-- ${name}: ${error.message}`)
      if (error.isEnough) {
        console.log(`Stopped there. Don't run it again before ${new Date(error.until).toLocaleString()}.`)
        return [...failed, `and the ${all - index - 1} after it`]
      }
    }
  }
  return failed
}

// Words as Postgres takes them, and without the one character it can't.
const quoted = (text) => `'${text.replaceAll('\\u0000', '').replaceAll("'", "''")}'`

// As SQL, in files small enough to send.
function writeUploads(spots) {
  readdirSync(FOLDER).filter((name) => name.endsWith('.sql')).forEach((name) => rmSync(FOLDER + name))
  const files = []
  let rows = []
  let size = 0
  const finish = () => {
    if (rows.length > 0) {
      const file = `${FOLDER}upload-${String(files.length + 1).padStart(2, '0')}.sql`
      writeFileSync(
        file,
        `insert into public.guide_saved_places (spot, lat, lng, places, found_at) values\n${rows.join(',\n')}\n` +
          'on conflict (spot) do update set places = excluded.places, found_at = excluded.found_at;\n',
      )
      files.push(file)
    }
    rows = []
    size = 0
  }
  for (const [spot, { lat, lng }] of spots) {
    if (!existsSync(fileOf(spot))) {
      continue
    }
    const foundAt = new Date(statSync(fileOf(spot)).mtimeMs).toISOString()
    const row = `('${spot}', ${lat}, ${lng}, ${quoted(readFileSync(fileOf(spot), 'utf8'))}, '${foundAt}')`
    if (size + row.length > UPLOAD_SIZE) {
      finish()
    }
    rows.push(row)
    size += row.length
  }
  finish()
  return files
}

function upload(files) {
  for (const [index, file] of files.entries()) {
    console.log(`Uploading ${index + 1} of ${files.length}`)
    const { status } = spawnSync(
      `npx supabase@3.8.0 db query --remote=${PROJECT} --yes --output-format text --file "${file}"`,
      { shell: true, stdio: 'inherit' },
    )
    if (status !== 0) {
      throw new Error(`${file} didn't upload`)
    }
  }
}

const spots = await everySpot()
const onlyUpload = process.argv.includes('--upload-only')
const failed = onlyUpload ? [] : await lookUp(spots)
const files = writeUploads(spots)
console.log(`${files.length} files to upload, in ${FOLDER}`)
if (onlyUpload || process.argv.includes('--upload')) {
  upload(files)
}
if (failed.length > 0) {
  console.log(`${failed.length} couldn't be looked up, so run this again for them: ${failed.join('; ')}`)
  process.exitCode = 1
}
