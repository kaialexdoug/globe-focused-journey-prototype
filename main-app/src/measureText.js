import { isImperial } from './units.js'

// Distances and heights written into a journey's own words, such as "about
// 1 km from the start", "about 1,000 metres up" or "a leash (6 feet or
// shorter)", shown in the units picked in Settings (10 Dec 2026, the
// developer's request), as the Details tab and Get Ready show them (Before
// You Go and the best time to go). They're written in either; they're found
// and changed as they're shown, so nothing needs marking up, and Unfold
// Studio's lists work the same.
//
// - Already in the units picked: left just as written.
// - Imperial: km become miles; metres become yards for a short way
//   (under a quarter of a mile, as on the Route tab), or miles; and heights
//   and climbs ("1,000 metres up", "a climb of about 20 metres", "500 m of
//   climbing") become feet.
// - Metric: miles become km; feet and yards become m (km from 1,000 m).
// Ranges ("6–7 km") keep one unit for both ends. "a mile", "half a
// kilometre" and "a quarter of a mile" are changed too. Speeds ("km/h") and
// hyphenated ones ("a 6 m-high gate") are left as they're written.

const NUMBER = String.raw`\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:\.\d+)?`
const UNIT = String.raw`km(?!\/)|kilomet(?:re|er)s?|metres?|meters?|m|miles?|mi|feet|foot|ft|yards?|yd`
const MEASURE = new RegExp(
  String.raw`\b(${NUMBER})(?:\s?[–-]\s?(${NUMBER}))?\s?(${UNIT})\b(?![-/])|\b(a quarter of a|quarter of a|half a|a)\s+(kilomet(?:re|er)|mile)\b`,
  'g',
)

// Each unit as meters, and which system it's in.
function unitOf(word) {
  const unit = word.toLowerCase()
  if (unit === 'km' || unit.startsWith('kilomet')) return { meters: 1000, imperial: false, short: false }
  if (unit === 'm' || unit.startsWith('metre') || unit.startsWith('meter'))
    return { meters: 1, imperial: false, short: true }
  if (unit === 'mi' || unit.startsWith('mile')) return { meters: 1609.344, imperial: true, short: false }
  if (unit === 'ft' || unit === 'feet' || unit === 'foot') return { meters: 0.3048, imperial: true, short: true }
  return { meters: 0.9144, imperial: true, short: true }
}

const FRACTIONS = { a: 1, 'half a': 0.5, 'a quarter of a': 0.25, 'quarter of a': 0.25 }

// A height or a climb, rather than a way to go: "1,000 metres up", "100 feet
// of stairs", "500 m of climbing", "a climb of about 20 metres".
function isHeight(text, start, end) {
  const after = text.slice(end)
  const clause = text
    .slice(0, start)
    .split(/[.;:,(]/)
    .pop()
  return (
    /^\s+(up|high|tall|above|deep|of (climbing|climb|stairs|ascent))\b/i.test(after) ||
    /\b(climb|climbing|ascent|elevation|altitude)\b/i.test(clause)
  )
}

function rounded(value, steps) {
  const [, step] = steps.find(([under]) => value < under)
  return step < 1 ? Math.round(value * 10) / 10 : Math.round(value / step) * step
}

const numberText = (value) => value.toLocaleString('en-US', { maximumFractionDigits: 1 })

// Meters (one, or two for a range) in the units picked, with the unit once.
function inPicked(meters, height, imperial) {
  const most = Math.max(...meters)
  let unit, values
  if (imperial && height) {
    unit = 'feet'
    values = meters.map((each) =>
      rounded(each / 0.3048, [
        [100, 5],
        [1000, 10],
        [Infinity, 100],
      ]),
    )
  } else if (imperial && most / 0.9144 < 440) {
    unit = 'yards'
    values = meters.map((each) => rounded(each / 0.9144, [[Infinity, 10]]))
  } else if (imperial) {
    values = meters.map((each) =>
      rounded(each / 1609.344, [
        [10, 0.1],
        [100, 1],
        [Infinity, 10],
      ]),
    )
    unit = values.length === 1 && values[0] === 1 ? 'mile' : 'miles'
  } else if (most < 1000) {
    unit = 'm'
    values = meters.map((each) =>
      rounded(each, [
        [10, 0.1],
        [100, 1],
        [Infinity, 10],
      ]),
    )
  } else {
    unit = 'km'
    values = meters.map((each) =>
      rounded(each / 1000, [
        [10, 0.1],
        [100, 1],
        [Infinity, 10],
      ]),
    )
  }
  return `${values.map(numberText).join('–')} ${unit}`
}

// The text, with its distances and heights in the units picked.
export function inUnits(text, units) {
  if (typeof text !== 'string') return text
  const imperial = isImperial(units)
  return text.replace(MEASURE, (found, from, to, word, fraction, fractionUnit, start) => {
    const unit = unitOf(word ?? fractionUnit)
    if (unit.imperial === imperial) return found
    const amounts = fraction ? [FRACTIONS[fraction.toLowerCase()]] : [from, to].filter(Boolean)
    const meters = amounts.map((amount) => Number(String(amount).replace(/,/g, '')) * unit.meters)
    return inPicked(meters, unit.short && isHeight(text, start, start + found.length), imperial)
  })
}
