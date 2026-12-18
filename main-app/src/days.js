// Days, as "2026-11-14", for picking when you're going: the calendar
// (CalendarBox.jsx) and Refine on Home (FeedPreferences.jsx).

// A day as "2026-11-14", in the phone's own time zone.
export function dayKey(date) {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

export function dayFromKey(key) {
  const [year, month, day] = key.split('-').map(Number)
  return new Date(year, month - 1, day)
}

// "Sat, Nov 14".
export function dayName(key) {
  return dayFromKey(key).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
}
