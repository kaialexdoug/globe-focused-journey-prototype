// Asking Your Guide (31 Dec 2026). The answers come from its server
// (supabase/functions/guide/), which is what talks to Claude, the AI behind it:
// the app never does, and has no key for it. Without the server (no signal, or
// no questions left), the buttons still answer from Unfold's own suggestions
// for the stop (guideNotes.js), which are in the app already.
//
// What's sent is the question, where you are on the journey, what you've picked
// in Home's preferences, and where you are if it's allowed. It isn't kept
// (database/guide.sql).

import { findWhereYouAre, locationAllowed } from './locationAccess.js'
import { DATABASE } from './journeySource.js'
import { loadGuideCode, loadGuideDevice } from './profileStore.js'
import { savedConditions } from './weather.js'

const ADDRESS = DATABASE && `${DATABASE}/functions/v1/guide`
const GIVE_UP_AFTER = 40000
const LOCATION_WAIT = 4000
// Weather codes from here on are rain, snow or storms (weather.js).
const WET_CODES = 51

async function send(body, wait = GIVE_UP_AFTER) {
  if (!ADDRESS) {
    throw new Error('There’s no server for the guide')
  }
  const response = await fetch(ADDRESS, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(wait),
  })
  return response.json()
}

// Where you are, if it's allowed and doesn't take long. Null otherwise.
export async function whereYouAre() {
  if (!locationAllowed()) {
    return null
  }
  const slow = new Promise((resolve) => setTimeout(() => resolve(null), LOCATION_WAIT))
  return Promise.race([findWhereYouAre().catch(() => null), slow])
}

// A question, with everything it needs to know (`context`, from App.jsx).
// Gives back what the server says, or { status: 'no', reason: 'offline' }.
export async function askGuide({ intent, message, earlier, context }) {
  const { journey, stop, at, walk, prefs, hours } = context
  const conditions = savedConditions(stop.mapPoint)
  try {
    const answer = await send({
      action: 'ask',
      requestId: crypto.randomUUID(),
      journeyId: journey.id,
      stopId: stop.id,
      arrived: at.arrived,
      intent,
      message,
      location: await whereYouAre(),
      walk: { visited: walk.visited, skipped: walk.skipped },
      hoursLeft: hours,
      prefs,
      weather: conditions && {
        celsius: conditions.now.celsius,
        feelsLike: conditions.now.feelsLike,
        wet: conditions.now.code >= WET_CODES,
      },
      earlier,
      device: loadGuideDevice(),
      code: loadGuideCode() ?? '',
    })
    return answer?.status ? answer : { status: 'no', reason: 'failed' }
  } catch {
    return { status: 'no', reason: 'offline' }
  }
}

// Whether an access code works: { ok, name }. Fails if it can't be checked.
export const checkCode = (code) => send({ action: 'check', code }, 15000)

// Counts that something was done, and nothing else about it. It doesn't matter
// if it doesn't get there.
export function tally(journeyId, kind) {
  send({ action: 'tally', journeyId, kind }, 10000).catch(() => {})
}
