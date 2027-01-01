// Makes src/assets/countries.json, the shapes of the world's countries for My
// Atlas (src/countries.js), from Natural Earth's, which are in the public
// domain. They only need making again if a border or a name changes.
//
//   1. Download ne_50m_admin_0_countries.geojson from
//      github.com/nvkelso/natural-earth-vector (in its geojson folder).
//   2. node scripts/make-countries.mjs <where it is>
//
// Places that run themselves (Hong Kong, Puerto Rico, Greenland…) are on their
// own, so they can be marked by themselves. Natural Earth draws land as it's
// held, and here the few pieces that most countries see as part of another are
// put with it, which is also what Google calls them.

import { readFileSync, writeFileSync } from 'node:fs'

const [from] = process.argv.slice(2)
if (!from) {
  console.error('Say where ne_50m_admin_0_countries.geojson is.')
  process.exit(1)
}

// Nobody lives there, or it has no shape worth tapping.
const LEFT_OUT = [
  'Siachen Glacier',
  'Ashmore and Cartier Islands',
  'Australian Indian Ocean Territories',
  'Heard Island and McDonald Islands',
]
const PART_OF = { 'Turkish Republic of Northern Cyprus': 'CY', Somaliland: 'SO' }
// The piece of Russia's shape with this spot in it goes with Ukraine.
const CRIMEA = [34.3, 45.2]

const NAMES = {
  CD: 'DR Congo',
  CG: 'Congo',
  CI: 'Ivory Coast',
  CN: 'China',
  CV: 'Cape Verde',
  CZ: 'Czechia',
  FM: 'Micronesia',
  TF: 'French Southern Lands',
  US: 'United States',
  VI: 'US Virgin Islands',
}

// What else people might type for it.
const ALSO = {
  AE: 'UAE Dubai',
  BA: 'Bosnia',
  BY: 'Byelorussia',
  CD: 'Democratic Republic of the Congo Zaire',
  CG: 'Republic of the Congo Brazzaville',
  CI: 'Cote d’Ivoire',
  CV: 'Cabo Verde',
  CZ: 'Czech Republic',
  GB: 'UK England Scotland Wales Northern Ireland Great Britain',
  IE: 'Eire',
  KR: 'Korea ROK',
  KP: 'Korea DPRK',
  MK: 'Macedonia',
  MM: 'Burma',
  NL: 'Holland',
  PS: 'West Bank Gaza',
  SZ: 'Swaziland',
  TL: 'Timor-Leste',
  TR: 'Türkiye',
  US: 'USA America',
  VA: 'Holy See',
}

const inRing = ([x, y], ring) =>
  ring.reduce((inside, [xa, ya], index) => {
    const [xb, yb] = ring.at(index - 1)
    return ya > y !== yb > y && x < ((xb - xa) * (y - ya)) / (yb - ya) + xa ? !inside : inside
  }, false)

// To the nearest hundredth of a degree (about 1 km), each point as how far it
// is from the one before, in Google's "encoded polyline" letters.
function number(value) {
  let left = value < 0 ? ~(value << 1) : value << 1
  let letters = ''
  while (left >= 0x20) {
    letters += String.fromCharCode((0x20 | (left & 0x1f)) + 63)
    left >>= 5
  }
  return letters + String.fromCharCode(left + 63)
}
function ringText(ring) {
  let [x, y] = [0, 0]
  let text = ''
  let count = 0
  for (const [lng, lat] of ring) {
    // Google's maps stop at 85°, and Antarctica doesn't.
    const [nextX, nextY] = [Math.round(lng * 100), Math.round(Math.max(-85, lat) * 100)]
    if (count === 0 || nextX !== x || nextY !== y) {
      text += number(nextY - y) + number(nextX - x)
      ;[x, y] = [nextX, nextY]
      count += 1
    }
  }
  return count > 3 ? text : null
}

const countries = new Map()
const add = (code, polygons) => countries.get(code).polygons.push(...polygons)
const shapes = JSON.parse(readFileSync(from, 'utf8')).features.map(({ properties, geometry }) => ({
  name: properties.NAME_EN,
  code: properties.ISO_A2_EH,
  polygons: geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.coordinates,
}))
for (const { name, code, polygons } of shapes) {
  if (!LEFT_OUT.includes(name) && !PART_OF[name]) {
    countries.set(code, { name: NAMES[code] ?? name, polygons: [...polygons] })
  }
}
for (const { name, polygons } of shapes) {
  if (PART_OF[name]) {
    add(PART_OF[name], polygons)
  }
}
const russia = countries.get('RU')
const crimea = russia.polygons.filter(([ring]) => inRing(CRIMEA, ring))
if (crimea.length !== 1 || crimea[0][0].length > 500) {
  throw new Error('Crimea isn’t a piece of its own in this file. Look at it again.')
}
russia.polygons = russia.polygons.filter((polygon) => polygon !== crimea[0])
add('UA', crimea)

const list = [...countries]
  .map(([code, { name, polygons }]) => ({
    code,
    name,
    ...(ALSO[code] ? { also: ALSO[code] } : {}),
    rings: polygons.flat().map(ringText).filter(Boolean),
  }))
  .sort((a, b) => a.code.localeCompare(b.code))
for (const { code, name, rings } of list) {
  if (!/^[A-Z]{2}$/.test(code) || rings.length === 0) {
    throw new Error(`Something’s wrong with ${name} (${code})`)
  }
}
const text = JSON.stringify(list)
writeFileSync(new URL('../src/assets/countries.json', import.meta.url), `${text}\n`)
console.log(`${list.length} countries and territories, ${Math.round(text.length / 1000)} KB`)
