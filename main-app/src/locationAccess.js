// Where you are, and which way you're facing: the app asks for both once,
// when it opens (checkAccess, from App.jsx), and next to nowhere else.
//
// Where you are is the phone's own "Allow location?" box. Which way you're
// facing is the compass, for the beam from your dot on the live map
// (LiveMap.jsx). An iPhone only lets the app use the compass once you've
// said yes, and only asks straight after a tap. So on an iPhone the app opens
// with a box of its own (LocationPrompt.jsx), and its one tap, ALLOW
// LOCATION, asks for both. The iPhone still confirms each in a box of its
// own: Apple doesn't let the two be asked as one. Elsewhere the compass needs
// no asking, so there's only the phone's box for where you are.
//
// The phone remembers what's been said, so the app checks first and only
// asks what it doesn't know. Whatever the answer, nothing asks again until
// the app's next opened: a page that wants where you are (Home's distances,
// a stop's map) only looks if it's allowed (locationAllowed), and goes
// without otherwise. The one exception is Current location, in Home's
// preferences: tapping it is asking for it, so it asks the phone
// (findWhereYouAre).

const COMPASS_NEEDS_ASKING =
  typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function'

// Each "allowed", "refused", or "unknown" until there's an answer.
let location = 'unknown'
let compass = COMPASS_NEEDS_ASKING ? 'unknown' : 'allowed'
const listeners = new Set()

function answered() {
  listeners.forEach((listener) => listener())
}

export const locationAllowed = () => location === 'allowed'
export const compassAllowed = () => compass === 'allowed'

// Calls `listener` each time an answer comes. Gives back a function that
// stops it.
export function onAccessAnswer(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

// What the phone already says about where you are, without asking:
// "granted", "denied", or "prompt" (not asked yet, or it won't say, or it's
// taking more than a second and a half to).
async function locationPermission() {
  const slow = new Promise((resolve) => setTimeout(() => resolve('prompt'), 1500))
  try {
    return await Promise.race([
      navigator.permissions.query({ name: 'geolocation' }).then((status) => status.state),
      slow,
    ])
  } catch {
    return 'prompt'
  }
}

// The same for the compass on an iPhone: asking without a tap gives the
// answer if there's been one, and otherwise just fails, without a box.
async function compassPermission() {
  try {
    return await DeviceOrientationEvent.requestPermission()
  } catch {
    return 'prompt'
  }
}

// The phone's own box for where you are. Anything but a no counts as allowed
// (a location that's slow to come, say), so pages can look again later.
function askForLocation() {
  if (!('geolocation' in navigator)) {
    location = 'refused'
    answered()
    return
  }
  navigator.geolocation.getCurrentPosition(
    () => {
      location = 'allowed'
      answered()
    },
    (error) => {
      location = error.code === error.PERMISSION_DENIED ? 'refused' : 'allowed'
      answered()
    },
    { maximumAge: 60000, timeout: 20000, enableHighAccuracy: false },
  )
}

// Where you are now ({ lat, lng }), asking the phone for it if need be, so only
// for when it's allowed already or from a tap that asks for it. Fails with
// 'refused' as its message if the phone says no, or 'unknown' if it can't tell.
export function findWhereYouAre() {
  return new Promise((resolve, reject) => {
    if (!('geolocation' in navigator)) {
      reject(new Error('refused'))
      return
    }
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        location = 'allowed'
        answered()
        resolve({ lat: coords.latitude, lng: coords.longitude })
      },
      (error) => {
        const refused = error.code === error.PERMISSION_DENIED
        if (refused) {
          location = 'refused'
          answered()
        }
        reject(new Error(refused ? 'refused' : 'unknown'))
      },
      { maximumAge: 60000, timeout: 15000, enableHighAccuracy: false },
    )
  })
}

let checking = null

// When the app opens: finds out what's already been said, and asks the
// phone straight away for where you are if that's all that's left. Gives
// back whether the app's own box is needed for the rest (true on an iPhone
// that hasn't been asked about the compass).
export function checkAccess() {
  checking ??= (async () => {
    const [where, facing] = await Promise.all([
      locationPermission(),
      COMPASS_NEEDS_ASKING ? compassPermission() : 'granted',
    ])
    if (where !== 'prompt') {
      location = where === 'granted' ? 'allowed' : 'refused'
    }
    if (facing !== 'prompt') {
      compass = facing === 'granted' ? 'allowed' : 'refused'
    }
    answered()
    if (compass === 'unknown') {
      return true
    }
    if (location === 'unknown') {
      askForLocation()
    }
    return false
  })()
  return checking
}

// ALLOW LOCATION, called straight from the tap: the compass first (it has to
// be straight from a tap), then where you are, once that's answered, so the
// phone's two boxes come one after the other.
export function askForAccess() {
  if (compass !== 'unknown') {
    if (location === 'unknown') {
      askForLocation()
    }
    return
  }
  DeviceOrientationEvent.requestPermission()
    .then((answer) => {
      compass = answer === 'granted' ? 'allowed' : 'refused'
    })
    .catch(() => {
      compass = 'refused'
    })
    .finally(() => {
      answered()
      if (location === 'unknown') {
        askForLocation()
      }
    })
}

// NOT NOW: nothing's asked, and nothing will be until the app's next opened.
export function declineAccess() {
  if (location === 'unknown') {
    location = 'refused'
  }
  if (compass === 'unknown') {
    compass = 'refused'
  }
  answered()
}
