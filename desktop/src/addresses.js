// Which addresses open in the app's own window, and which open in the
// person's normal browser.

// Unfold Studio, as it is online. The desktop app shows this very page, not a
// copy of it, so it's always the latest, everyone's on the same version, and
// what's published from here goes to the same database the app reads.
export const LIVE_STUDIO = 'https://kaialexdoug.github.io/globe-focused-journey-prototype/studio/'

// Where new versions of the desktop app itself are.
export const RELEASES = 'https://github.com/kaialexdoug/globe-focused-journey-prototype/releases'
export const LATEST_RELEASE = 'https://api.github.com/repos/kaialexdoug/globe-focused-journey-prototype/releases/latest'

function read(address) {
  try {
    return new URL(address)
  } catch {
    return null
  }
}

// Whether an address is one of the Studio's own.
export function isStudio(address, studio = LIVE_STUDIO) {
  const url = read(address)
  const home = new URL(studio)
  return Boolean(url) && url.origin === home.origin && url.pathname.startsWith(home.pathname)
}

// Whether it's all right to hand an address to the person's browser. Only web
// and email ones: others could open programs on their computer.
export function isForBrowser(address) {
  return ['https:', 'http:', 'mailto:'].includes(read(address)?.protocol)
}

// Whether one version, like '1.2.0', is newer than another.
export function isNewer(version, than) {
  const parts = (text) => text.split('.').map((part) => Number.parseInt(part, 10) || 0)
  const [a, b] = [parts(version), parts(than)]
  const at = [0, 1, 2].find((index) => (a[index] ?? 0) !== (b[index] ?? 0))
  return at !== undefined && (a[at] ?? 0) > (b[at] ?? 0)
}
