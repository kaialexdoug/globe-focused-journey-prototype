// The profile: just a name, kept on this device (in the browser's storage),
// with the journeys you've started and finished, and a few totals. There's no
// account or password, and the profile never leaves the device.
// (The place in Home's preferences goes to Google to be named: feedPlace.js.)
//
// The journey you're partway through is kept separately, and saved at every
// step, so you can pick it up again even after closing the app.

const PROFILE_KEY = 'unfold.profile'
const PROGRESS_KEY = 'unfold.progress'
const SAVED_KEY = 'unfold.saved'
// Saved journeys were "liked" journeys, kept under this, before.
const OLD_LIKES_KEY = 'unfold.likes'
const UNITS_KEY = 'unfold.units'
const THEME_KEY = 'unfold.theme'
const EXPERIMENTAL_KEY = 'unfold.experimental'
const FEED_PREFS_KEY = 'unfold.feedPrefs'
const TRIPS_KEY = 'unfold.trips'
const TRAVELS_KEY = 'unfold.travels'

// Browser storage can be switched off or full. Then nothing is kept, and the
// app carries on without it.
function read(key) {
  try {
    const saved = localStorage.getItem(key)
    return saved ? JSON.parse(saved) : null
  } catch {
    return null
  }
}

function write(key, value) {
  try {
    if (value == null) {
      localStorage.removeItem(key)
    } else {
      localStorage.setItem(key, JSON.stringify(value))
    }
  } catch {
    // Not kept, and nothing else to do about it.
  }
}

export const loadProfile = () => read(PROFILE_KEY)
export const storeProfile = (profile) => write(PROFILE_KEY, profile)

// The journey under way: { journeyId, page, detourId, detoursTaken }, or null.
export const loadProgress = () => read(PROGRESS_KEY)
export const storeProgress = (progress) => write(PROGRESS_KEY, progress)

// The ids of the journeys you've saved, with or without a profile. Journeys
// liked before saving took liking's place carry over as saved ones, and the
// old list is cleared once they have, leaving its key free for when liking
// comes back. (Then this fallback can go.)
export const loadSaved = () => read(SAVED_KEY) ?? read(OLD_LIKES_KEY) ?? []
export function storeSaved(saved) {
  write(SAVED_KEY, saved)
  write(OLD_LIKES_KEY, null)
}

// The trips put together in Trip Planner (trips.js), newest first, with or
// without a profile, like the saved journeys.
export const loadTrips = () => read(TRIPS_KEY)
export const storeTrips = (trips) => write(TRIPS_KEY, trips)

// The countries, cities and places you've been to, on My Atlas (travels.js),
// with or without a profile, like the trips.
export const loadTravels = () => read(TRAVELS_KEY)
export const storeTravels = (travels) => write(TRAVELS_KEY, travels)

// Metric or imperial (units.js), for when there's no profile to keep it on.
// With a profile, it's kept on the profile instead (`units`).
export const loadUnits = () => read(UNITS_KEY) ?? 'metric'
export const storeUnits = (units) => write(UNITS_KEY, units)

// Light or dark (theme.js), for this device, with or without a profile, and
// kept if the profile's deleted. (A key of its own: an old version kept a
// theme under "unfold.settings", dark by default, which isn't read.)
export const loadTheme = () => (read(THEME_KEY) === 'dark' ? 'dark' : 'light')
export const storeTheme = (theme) => write(THEME_KEY, theme)

// Whether the experimental journeys show (Settings), for this device, like
// the theme: 'on', or 'off' unless it's been turned on.
export const loadExperimental = () => (read(EXPERIMENTAL_KEY) === 'on' ? 'on' : 'off')
export const storeExperimental = (experimental) => write(EXPERIMENTAL_KEY, experimental)

// Home's preferences (feedPrefs.js), for when there's no profile to keep them
// on. With one, they're kept on it instead (`feedPrefs`), as the units are.
export const loadFeedPrefs = () => read(FEED_PREFS_KEY)
export const storeFeedPrefs = (feedPrefs) => write(FEED_PREFS_KEY, feedPrefs)

// `units` and `feedPrefs` are what you'd chosen before having a profile,
// carried onto it.
export function newProfile(name, units = 'metric', feedPrefs = null) {
  return {
    name,
    createdAt: new Date().toISOString(),
    // By journey id: { startedAt, timesCompleted, lastCompletedAt,
    // lastDetoursTaken }. Being here means you "own" the journey.
    journeys: {},
    stats: { journeysStarted: 0, journeysCompleted: 0, stopsVisited: 0, detoursTaken: 0 },
    // The names picked on My Interests and My Preferences. (Profiles made
    // before these existed don't have them.)
    interests: [],
    preferences: [],
    // 'metric' or 'imperial', from Settings. (Older profiles don't have it,
    // and go by what's kept on the device.)
    units,
    // What's picked in Home's preferences. (Older profiles don't have it, and
    // start with nothing picked.)
    feedPrefs,
  }
}

export function withJourneyStarted(profile, journeyId) {
  const before = profile.journeys[journeyId] ?? { timesCompleted: 0 }
  return {
    ...profile,
    journeys: {
      ...profile.journeys,
      [journeyId]: { ...before, startedAt: new Date().toISOString() },
    },
    stats: { ...profile.stats, journeysStarted: profile.stats.journeysStarted + 1 },
  }
}

// `detoursTaken` is the ids of the detours taken on this run, and
// `stopCount` every stop on the route plus those detours.
export function withJourneyCompleted(profile, journeyId, detoursTaken, stopCount) {
  const before = profile.journeys[journeyId] ?? { timesCompleted: 0 }
  return {
    ...profile,
    journeys: {
      ...profile.journeys,
      [journeyId]: {
        ...before,
        timesCompleted: before.timesCompleted + 1,
        lastCompletedAt: new Date().toISOString(),
        lastDetoursTaken: detoursTaken,
      },
    },
    stats: {
      ...profile.stats,
      journeysCompleted: profile.stats.journeysCompleted + 1,
      stopsVisited: profile.stats.stopsVisited + stopCount,
      detoursTaken: profile.stats.detoursTaken + detoursTaken.length,
    },
  }
}

// Your Guide (guide.js): a made-up id for this phone, only for counting its
// free questions, and the access code for more, if there is one.
const GUIDE_DEVICE_KEY = 'unfold.guideDevice'
const GUIDE_CODE_KEY = 'unfold.guideCode'

export function loadGuideDevice() {
  const kept = read(GUIDE_DEVICE_KEY)
  if (kept) {
    return kept
  }
  const made = crypto.randomUUID()
  write(GUIDE_DEVICE_KEY, made)
  return made
}

export const loadGuideCode = () => read(GUIDE_CODE_KEY)
export const storeGuideCode = (code) => write(GUIDE_CODE_KEY, code)
