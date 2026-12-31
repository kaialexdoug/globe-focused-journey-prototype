// What the database knows about Your Guide, the app's AI guide, in words and
// totals (guide/GuidePage.jsx). It never has what anyone asked, only that they
// did, and with which button.

// The guide's buttons (INTENTS in supabase/functions/guide/prompt.js).
const INTENTS = {
  message: 'Typed their own question',
  hungry: 'I’m hungry',
  restroom: 'I need a restroom',
  quiet: 'A quiet moment',
  tellMore: 'Tell me more',
  explore: 'What’s worth seeing nearby',
  unexpected: 'Something unexpected',
}

// What people did (guide_events in database/guide.sql).
const EVENTS = {
  opened: 'Opened the guide',
  directions: 'Got directions to a place',
  change_shown: 'Were shown a change to their journey',
  change_accepted: 'Took the change',
  change_declined: 'Kept their journey as it was',
}

// The most common first, each { key, name, count }. One that's newer than this
// list goes by its own name.
const counted = (names, counts) =>
  Object.entries(counts)
    .map(([key, count]) => ({ key, name: names[key] ?? key, count }))
    .sort((a, b) => b.count - a.count)

export const intentsIn = ({ intents }) => counted(INTENTS, intents)
export const eventsIn = ({ events }) => counted(EVENTS, events)

// Claude Haiku 5.5's prices on 31 December 2026, in dollars for a million
// tokens (platform.claude.com/docs/en/about-claude/pricing). `input` is what
// it costs with keeping it for the next question, which is a little more than
// without, so this is never less than the bill. If the guide changes to
// another model (supabase/functions/guide/claude.js), change these too.
const PRICES = { input: 0.125, cached: 0.01, output: 0.5 }

// Around what one question costs, for before there are any to go by.
export const ABOUT_EACH = 0.001

export const costOf = (day) =>
  (day.input_tokens * PRICES.input + day.cached_tokens * PRICES.cached + day.output_tokens * PRICES.output) / 1e6

// The last 30 days together: { answered, failed, unsure, cost, seconds }.
// `seconds` is how long an answer takes, or null if there weren't any.
export function totalsOf({ days }) {
  const sum = (of) => days.reduce((total, day) => total + of(day), 0)
  const answered = sum((day) => day.answered)
  return {
    answered,
    failed: sum((day) => day.failed),
    unsure: sum((day) => day.unsure),
    cost: sum(costOf),
    seconds: answered > 0 ? sum((day) => (day.average_ms ?? 0) * day.answered) / answered / 1000 : null,
  }
}

// '$1.20', or 'less than 1¢'.
export function money(dollars) {
  if (dollars === 0) {
    return '$0'
  }
  return dollars < 0.01 ? 'less than 1¢' : `$${dollars.toFixed(2)}`
}

const DAY = { day: 'numeric', month: 'short' }
const withYear = (when) => new Date(when).toLocaleDateString('en-US', { ...DAY, year: 'numeric' })

// How an access code stands: { isWorking, text }.
export function codeStanding({ is_on: isOn, ends_at: endsAt }, now = Date.now()) {
  if (endsAt && new Date(endsAt) <= now) {
    return { isWorking: false, text: `Ended ${withYear(endsAt)}` }
  }
  if (!isOn) {
    return { isWorking: false, text: 'Turned off' }
  }
  return { isWorking: true, text: endsAt ? `Works until ${withYear(endsAt)}` : 'Works until you turn it off' }
}

// A day in the database's time (UTC), like 'Dec 31'.
export const dayName = (day) => new Date(`${day}T00:00:00Z`).toLocaleDateString('en-US', { ...DAY, timeZone: 'UTC' })
