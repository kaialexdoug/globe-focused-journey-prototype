// Opening hours, worked out live (10 Dec 2026, the developer's request): each
// journey can have a hidden chart of when its places are open
// (`openingHours`), and Get Ready (TodaysHours.jsx) checks it against the
// time where the journey is (`timeZone`), to show each place's hours for
// today, and whether it's open, closing soon (2 hours or less) or closed
// (see "Closing very soon", below). The Details tab keeps the full write-up
// in words (`beforeYouGo.restrictions`), for planning. Every journey but the
// four experimental Cumberland walks has a chart (all done by 12 Dec 2026).
//
// The chart has one short line per place, in the order Get Ready lists them,
// in the style OpenStreetMap uses for opening hours (a small part of it):
//
//   openingHours: {
//     'Kansen-en Garden': '07:00-19:00; Nov-Feb 07:00-17:00',
//     'Mill City Museum': 'Th,Fr 10:00-16:00; Sa,Su 10:00-17:00',
//     'Higo Hosokawa Garden': { hours: '09:00-17:00; Nov-Jan 09:00-16:30; Dec 28-Jan 04 off', lastEntry: 30 },
//     'Mizu Inari Shrine': 'unknown',
//     'Natsume Sōseki’s birthplace': '24/7',
//   }
//
// A line is rules, split by ";". For any day, the last rule that fits it
// decides; a day no rule fits is closed. A rule is, in this order:
// - when in the year (optional): a month ("Dec"), months ("Nov-Feb"), a day
//   ("Jan 01"), days ("Dec 28-Jan 04"), or dates in one year only
//   ("2026 Dec 07-24", "2026 Dec 28-2027 Jan 03"). Ranges can wrap round the
//   new year.
// - which days of the week (optional): "Mo-Fr", "Th,Fr", "Tu-Su", or the
//   nth one of the month, "Mo[3]" (the third Monday) or "Mo[-1]" (the last).
// - the hours: "09:00-17:00", or two lots ("10:00-12:00,13:00-16:00"),
//   "24/7" (always open), "off" (closed), or "unknown" (not known, so
//   "Check hours").
// A place can also be { hours, lastEntry }: `lastEntry` is how many minutes
// before closing the last entry is (the countdown is to that).
//
// Just the hours, to be quick to skim (the developer's call, 10 Dec 2026): no
// notes. Things no chart can know (a museum closing between exhibitions, a
// garden shut in bad weather) are in the Details tab's write-up, and can be
// left as a code comment by the place's line.

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const WEEKDAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

// How far ahead to look for when a closed place next opens (past a winter
// closing, to the next summer).
const LOOK_AHEAD_DAYS = 370

// How close to closing (or last entry) counts as closing soon. Just the one
// warning: "Closing very soon", under 30 minutes, was taken off on 11 Dec 2026
// (the developer's call).
const SOON_MINUTES = 120

// --- Reading a line ---

// Each line is read once, then kept.
const readLines = new Map()

function rulesOf(line) {
  if (!readLines.has(line)) {
    readLines.set(
      line,
      line
        .split(';')
        .map((rule) => rule.trim())
        .filter(Boolean)
        .map(readRule),
    )
  }
  return readLines.get(line)
}

function readRule(text) {
  const words = text.split(/\s+/)
  const hours = readHours(words.pop())
  const daysWord = words.length > 0 && /^(Su|Mo|Tu|We|Th|Fr|Sa)\b/.test(words[words.length - 1]) ? words.pop() : null
  return {
    dates: words.length > 0 ? readDates(words.join(' ')) : null,
    days: daysWord ? readDays(daysWord) : null,
    hours,
  }
}

// "09:00-17:00" or "10:00-12:00,13:00-16:00" as minutes after midnight
// ([[540, 1020]]), "24/7" as 'always', "unknown" as 'unknown', "off" as [].
function readHours(word) {
  if (word === '24/7' || word === 'unknown') {
    return word === '24/7' ? 'always' : 'unknown'
  }
  if (word === 'off' || word === 'closed') {
    return []
  }
  return word.split(',').map((span) => span.split('-').map(minutesOf))
}

function minutesOf(clock) {
  const [hours, minutes] = clock.split(':').map(Number)
  return hours * 60 + minutes
}

// When in the year, as a test for a day ({ year, month, day }, months from 0).
function readDates(text) {
  const found = text.match(
    /^(?:(\d{4}) )?([A-Z][a-z]{2})(?: (\d{2}))?(?:-(?:(\d{4}) )?([A-Z][a-z]{2})?(?: ?(\d{2}))?)?$/,
  )
  if (!found) {
    throw new Error(`Opening hours: can't read "${text}"`)
  }
  const [, fromYear, fromMonthName, fromDay, toYear, toMonthName, toDay] = found
  const fromMonth = MONTHS.indexOf(fromMonthName)
  const toMonth = toMonthName ? MONTHS.indexOf(toMonthName) : fromMonth
  // Whole months: "Dec", "Nov-Feb".
  if (!fromDay) {
    return ({ month }) =>
      fromMonth <= toMonth ? month >= fromMonth && month <= toMonth : month >= fromMonth || month <= toMonth
  }
  const from = fromMonth * 100 + Number(fromDay)
  const to = toMonth * 100 + Number(toDay ?? fromDay)
  // Dates in one year only: "2026 Dec 07-24".
  if (fromYear) {
    const start = Number(fromYear) * 10000 + from
    const end = Number(toYear ?? fromYear) * 10000 + to
    return ({ year, month, day }) =>
      year * 10000 + month * 100 + day >= start && year * 10000 + month * 100 + day <= end
  }
  // The same days every year: "Jan 01", "Dec 28-Jan 04".
  return ({ month, day }) => {
    const key = month * 100 + day
    return from <= to ? key >= from && key <= to : key >= from || key <= to
  }
}

// Days of the week, as a test for a day ({ day, weekday, length }).
function readDays(text) {
  const nth = text.match(/^(Su|Mo|Tu|We|Th|Fr|Sa)\[(-?\d)\]$/)
  if (nth) {
    const weekday = WEEKDAYS.indexOf(nth[1])
    const count = Number(nth[2])
    return (date) =>
      date.weekday === weekday &&
      (count > 0
        ? Math.ceil(date.day / 7) === count
        : date.day > date.length + count * 7 && date.day <= date.length + (count + 1) * 7)
  }
  const chosen = new Set()
  for (const part of text.split(',')) {
    const [first, last = first] = part.split('-').map((name) => WEEKDAYS.indexOf(name))
    if (first < 0 || last < 0) {
      throw new Error(`Opening hours: can't read "${text}"`)
    }
    for (let weekday = first; ; weekday = (weekday + 1) % 7) {
      chosen.add(weekday)
      if (weekday === last) break
    }
  }
  return (date) => chosen.has(date.weekday)
}

// --- Days and times where the journey is ---

// The day and time now at the journey (its `timeZone`, such as
// 'Asia/Tokyo'), or the phone's own without one.
export function placeNow(timeZone, at = new Date()) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', {
      timeZone,
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
      hourCycle: 'h23',
    })
      .formatToParts(at)
      .map((part) => [part.type, part.value]),
  )
  return {
    ...calendarDay(Number(parts.year), Number(parts.month) - 1, Number(parts.day)),
    minutes: (Number(parts.hour) % 24) * 60 + Number(parts.minute),
  }
}

// A calendar day, with its weekday and its month's length, counting on from
// another by `ahead` days.
export function calendarDay(year, month, day, ahead = 0) {
  const date = new Date(Date.UTC(year, month, day + ahead))
  return {
    year: date.getUTCFullYear(),
    month: date.getUTCMonth(),
    day: date.getUTCDate(),
    weekday: date.getUTCDay(),
    length: new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0)).getUTCDate(),
  }
}

export function weekdayName(date) {
  return WEEKDAY_NAMES[date.weekday]
}

// The hours a place keeps on a day.
function hoursOn(rules, date) {
  let decided = { hours: [] }
  for (const rule of rules) {
    if ((!rule.dates || rule.dates(date)) && (!rule.days || rule.days(date))) {
      decided = rule
    }
  }
  return decided
}

// Whether a place opens at all on a day: 'open', 'closed', or 'unknown' (its
// hours aren't known, or can't be read). For When, in Home's preferences.
export function openOnDay(place, date) {
  try {
    const { hours } = hoursOn(rulesOf(typeof place === 'string' ? place : place.hours), date)
    if (hours === 'unknown') {
      return 'unknown'
    }
    return hours === 'always' || hours.length > 0 ? 'open' : 'closed'
  } catch {
    return 'unknown'
  }
}

// "7 AM", "4:30 PM", "noon", "midnight".
function clockOf(minutes) {
  if (minutes % 1440 === 0) return 'midnight'
  if (minutes === 720) return 'noon'
  const hours = Math.floor(minutes / 60)
  const suffix = hours < 12 ? 'AM' : 'PM'
  const hour = hours % 12 === 0 ? 12 : hours % 12
  return minutes % 60 === 0 ? `${hour} ${suffix}` : `${hour}:${String(minutes % 60).padStart(2, '0')} ${suffix}`
}

function spansText(spans) {
  return spans.map(([open, close]) => `${clockOf(open)}–${clockOf(close)}`).join(', ')
}

// When a place that's closed now opens next: later today, or on a day to
// come ("tomorrow", a weekday this week, or a date after that). Null if it
// isn't known (a day with unknown hours comes first) or isn't for a year.
function nextOpening(rules, now) {
  const later = hoursOn(rules, now).hours
  if (Array.isArray(later)) {
    const next = later.find(([open]) => open > now.minutes)
    if (next) {
      const reopens = later.some(([, close]) => close <= now.minutes)
      return `Opens ${reopens ? 'again ' : ''}at ${clockOf(next[0])}`
    }
  }
  for (let ahead = 1; ahead <= LOOK_AHEAD_DAYS; ahead++) {
    const date = calendarDay(now.year, now.month, now.day, ahead)
    const { hours } = hoursOn(rules, date)
    if (hours === 'unknown') return null
    if (hours === 'always' || hours.length > 0) {
      const when =
        ahead === 1 ? 'tomorrow' : ahead < 7 ? WEEKDAY_NAMES[date.weekday] : `${MONTH_NAMES[date.month]} ${date.day}`
      return hours === 'always' ? `Opens ${when}` : `Opens ${when} at ${clockOf(hours[0][0])}`
    }
  }
  return null
}

// A place's hours today, and how it stands now (`now` from placeNow):
// { status, today, lastEntry, next }, where status is 'open', 'soon'
// (closing in 2 hours or less), 'closed' or 'unknown'. With a last entry, the countdown is to that, and once it's
// passed the place counts as closed.
export function hoursToday(place, now) {
  const { hours: line, lastEntry = 0 } = typeof place === 'string' ? { hours: place } : place
  // A line that can't be read shows as "Check hours", rather than
  // stopping the page.
  let rules
  try {
    rules = rulesOf(line)
  } catch (error) {
    console.error(error)
    return { status: 'unknown', today: 'Hours not confirmed', lastEntry: null, next: null }
  }
  const { hours } = hoursOn(rules, now)
  if (hours === 'always') {
    return { status: 'open', today: 'Open 24 hours', lastEntry: null, next: null }
  }
  if (hours === 'unknown') {
    return { status: 'unknown', today: 'Hours not confirmed', lastEntry: null, next: null }
  }
  const today = hours.length > 0 ? spansText(hours) : 'Closed today'
  const lastClose = hours.length > 0 ? hours[hours.length - 1][1] : null
  const lastEntryText = lastEntry && lastClose !== null ? clockOf(lastClose - lastEntry) : null
  const span = hours.find(([open, close]) => now.minutes >= open && now.minutes < close - lastEntry)
  if (!span) {
    return { status: 'closed', today, lastEntry: lastEntryText, next: nextOpening(rules, now) }
  }
  const left = span[1] - lastEntry - now.minutes
  const status = left <= SOON_MINUTES ? 'soon' : 'open'
  return { status, today, lastEntry: lastEntryText, next: null }
}
