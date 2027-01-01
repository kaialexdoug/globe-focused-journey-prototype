// My Atlas's records, countries and map circles (main-app/src/travels.js,
// countries.js and atlasGroups.js). The app has no tests of its own, so they're
// here, as Your Guide's are.

import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

import './loadApp.mjs'

const travels = await import('../../main-app/src/travels.js')
const { countryAt, countryCode, countryNear, countryOfPin, readCountries, searchCountries, spotsOf } = await import('../../main-app/src/countries.js')
const { groupSpots } = await import('../../main-app/src/atlasGroups.js')
const { toWorld } = await import('../../main-app/src/mapCamera.js')

const { NO_TRAVELS, newPlace, samePlace, tidyTravels, travelCount, withCountry, withoutCountry, withoutPlace, withPlace } = travels
const countries = readCountries(
  JSON.parse(readFileSync(new URL('../../main-app/src/assets/countries.json', import.meta.url), 'utf8')),
)
const at = (lat, lng) => countryAt(countries, { lat, lng })?.code ?? null

const PARIS = { kind: 'city', name: 'Paris', country: 'FR', point: { lat: 48.8566, lng: 2.3522 } }

test('a country is marked once, and can be unmarked', () => {
  const once = withCountry(NO_TRAVELS, 'JP')
  assert.equal(withCountry(once, 'JP'), once)
  assert.deepEqual(once.countries.map(({ code }) => code), ['JP'])
  assert.deepEqual(withoutCountry(once, 'JP'), NO_TRAVELS)
  assert.deepEqual(NO_TRAVELS, { countries: [], places: [] })
})

test('a place marks its country, can be changed, and leaves its country when it goes', () => {
  const paris = newPlace(PARIS)
  const added = withPlace(NO_TRAVELS, paris)
  assert.deepEqual(added.countries.map(({ code }) => code), ['FR'])

  const changed = withPlace(added, { ...paris, name: '  Paris again ', when: ' Spring 2019 ', note: ' Rain. ' })
  assert.equal(changed.places.length, 1)
  assert.deepEqual([changed.places[0].name, changed.places[0].when, changed.places[0].note], ['Paris again', 'Spring 2019', 'Rain.'])
  assert.equal(changed.places[0].id, paris.id)

  const gone = withoutPlace(changed, paris.id)
  assert.equal(gone.places.length, 0)
  assert.equal(gone.countries.length, 1)
})

test('unmarking a country takes its places with it, and nobody else’s', () => {
  const both = withPlace(withPlace(NO_TRAVELS, newPlace(PARIS)), newPlace({ ...PARIS, name: 'Kyoto', country: 'JP', point: { lat: 35, lng: 135.77 } }))
  const left = withoutCountry(both, 'FR')
  assert.deepEqual(left.places.map(({ name }) => name), ['Kyoto'])
  assert.deepEqual(left.countries.map(({ code }) => code), ['JP'])
})

test('somewhere with no country is kept without one', () => {
  const sea = withPlace(NO_TRAVELS, newPlace({ ...PARIS, name: 'Crossing the Atlantic', country: null }))
  assert.equal(sea.countries.length, 0)
  assert.equal(travelCount(sea), '1 place')
})

test('the same place isn’t added twice, but two places of the same name can be', () => {
  const added = withPlace(NO_TRAVELS, newPlace(PARIS))
  assert.equal(samePlace(added, { ...PARIS, name: 'paris' })?.name, 'Paris')
  assert.equal(samePlace(added, { ...PARIS, name: 'Paris', country: 'US', point: { lat: 33.66, lng: -95.55 } }), null)
  assert.equal(samePlace(added, { ...PARIS, kind: 'place', name: 'Notre-Dame' }), null)
})

test('what was kept is read back the same, and anything broken is left out', () => {
  const kept = withPlace(withCountry(NO_TRAVELS, 'JP'), newPlace(PARIS))
  assert.deepEqual(tidyTravels(JSON.parse(JSON.stringify(kept))), kept)
  assert.deepEqual(tidyTravels(null), NO_TRAVELS)
  assert.deepEqual(tidyTravels({ countries: [{}, null, { code: 'JP' }], places: [{ id: 'a', name: 'Nowhere' }, null] }), {
    countries: [{ code: 'JP' }],
    places: [],
  })
})

test('the count reads right', () => {
  assert.equal(travelCount(NO_TRAVELS), '')
  assert.equal(travelCount(withCountry(NO_TRAVELS, 'JP')), '1 country')
  assert.equal(travelCount(withCountry(withPlace(NO_TRAVELS, newPlace(PARIS)), 'JP')), '2 countries · 1 place')
})

test('each country is there once, with a name and somewhere to look at', () => {
  assert.equal(new Set(countries.map(({ code }) => code)).size, countries.length)
  assert.equal(new Set(countries.map(({ name }) => name)).size, countries.length)
  for (const country of countries) {
    assert.match(country.code, /^[A-Z]{2}$/)
    assert.ok(country.rings.every((ring) => ring.length >= 3), country.name)
    assert.ok(spotsOf(country).every(({ lat, lng }) => Math.abs(lat) <= 85 && Math.abs(lng) <= 180), country.name)
  }
})

test('a spot is in the right country', () => {
  assert.deepEqual(
    [at(35.68, 139.69), at(44.98, -93.27), at(48.86, 2.35), at(-29.5, 28.3), at(-26.2, 28.05), at(41.9, 12.6)],
    ['JP', 'US', 'FR', 'LS', 'ZA', 'IT'],
  )
  assert.equal(at(0, -30), null)
  // The pieces put with the country most see them as part of.
  assert.deepEqual([at(45.2, 34.3), at(35.3, 33.5), at(9.56, 44.06), at(55.75, 37.6)], ['UA', 'CY', 'SO', 'RU'])
})

test('a pin on the edge of a simplified coast still has its country', () => {
  const pin = (lat, lng) => countryOfPin(countries, { lat, lng })?.code ?? null
  assert.deepEqual([pin(22.3, 114.17), pin(40.7, -74.01), pin(37.81, -122.48), pin(1.28, 103.85)], ['HK', 'US', 'US', 'SG'])
  assert.equal(pin(30, -40), null)
})

test('a tap just off the coast, or on a small island, still finds its country', () => {
  const off = { lat: 1.28, lng: 103.45 }
  assert.ok(['SG', 'MY', 'ID'].includes(countryNear(countries, off, 4)?.code))
  assert.equal(countryNear(countries, { lat: 0, lng: -30 }, 4), null)
  assert.equal(countryNear(countries, { lat: 35.95, lng: 14.9 }, 5)?.code, 'MT')
})

test('countries are found by the start of a name, other names, and without accents', () => {
  const found = (typed) => searchCountries(countries, typed).map(({ name }) => name)
  assert.equal(found('jap')[0], 'Japan')
  assert.equal(found('united')[0].startsWith('United'), true)
  assert.deepEqual(found('england'), ['United Kingdom'])
  assert.deepEqual(found('uk').slice(0, 1), ['Ukraine'])
  assert.ok(found('uk').includes('United Kingdom'))
  assert.deepEqual(found('bahamas'), ['The Bahamas'])
  assert.deepEqual(found('curacao'), ['Curaçao'])
  assert.deepEqual(found('   '), [])
})

test('land far from its country counts as part of it', () => {
  assert.deepEqual([countryCode('GF'), countryCode('JP'), countryCode(null)], ['FR', 'JP', null])
})

// What groupSpots did before: every pair, every time.
function slowGroups(items, near) {
  let groups = items.map((item) => ({ ...toWorld(item), items: [item] }))
  for (;;) {
    let closest = { apart: near, pair: null }
    groups.forEach((a, index) =>
      groups.slice(index + 1).forEach((b) => {
        const across = b.x + 256 * Math.round((a.x - b.x) / 256) - a.x
        const apart = Math.hypot(across, b.y - a.y)
        if (apart < closest.apart) {
          closest = { apart, pair: [a, b] }
        }
      }),
    )
    if (!closest.pair) {
      return groups
    }
    const [a, b] = closest.pair
    const both = [...a.items, ...b.items]
    const share = b.items.length / both.length
    groups = groups.filter((group) => group !== a && group !== b)
    groups.push({
      x: a.x + (b.x + 256 * Math.round((a.x - b.x) / 256) - a.x) * share,
      y: a.y + (b.y - a.y) * share,
      items: both,
    })
  }
}

test('circles are grouped as they always were, only faster', () => {
  let seed = 7
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const spots = Array.from({ length: 140 }, (_, id) => ({ id, lat: random() * 120 - 50, lng: random() * 360 - 180 }))
  const inThem = (groups) => groups.map(({ items }) => items.map(({ id }) => id).sort((a, b) => a - b).join(' ')).sort()
  for (const zoom of [0.5, 1.5, 3, 5]) {
    const near = 46 / 2 ** zoom
    assert.deepEqual(inThem(groupSpots(spots, (spot) => spot, near)), inThem(slowGroups(spots, near)), `at zoom ${zoom}`)
  }
  const many = Array.from({ length: 1000 }, (_, id) => ({ id, lat: random() * 120 - 50, lng: random() * 360 - 180 }))
  const startedAt = performance.now()
  const groups = groupSpots(many, (spot) => spot, 46 / 2 ** 1.5)
  const took = performance.now() - startedAt
  assert.equal(groups.reduce((sum, { items }) => sum + items.length, 0), 1000)
  assert.ok(took < 1500, `took ${Math.round(took)} ms`)
  console.log(`1,000 spots grouped in ${Math.round(took)} ms`)
})
