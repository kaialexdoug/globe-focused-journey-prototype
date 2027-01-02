// The app's settings, all in one place: its name and tagline, its logo, and
// the addresses and keys it talks to. Change them here, and the rest of the
// app follows.
//
// Two files can't read this one, because they're plain files the browser
// fetches before the app runs. If the name changes, change it there too:
//   index.html                 the browser tab's title, and the home screen
//                              name on iPhones
//   public/manifest.webmanifest  the installed app's name, and its colours

/* global __BUILD_TIME__ */

import logo from './assets/unfold-logo.png'

export const APP_NAME = 'Unfold'
export const APP_TAGLINE = 'Curated. Authentic. Unforgettable.'
export const APP_LOGO = logo

// When this copy was built (set in vite.config.js), like "24 Oct, 18:31",
// at the bottom of Profile → Settings. If a phone shows an older time than
// the latest push, it hasn't picked up the new version yet.
export const APP_VERSION = new Date(__BUILD_TIME__).toLocaleString(undefined, {
  day: 'numeric',
  month: 'short',
  hour: 'numeric',
  minute: '2-digit',
})

// Google Maps Embed API, for the maps on the journey stops. It's visible to
// anyone using the app, as every embed key is, so it's locked in Google Cloud
// to this app's web address (see the checklist in the README).
export const MAPS_API_KEY = 'AIzaSyDZjr1gJKoiUhpzva9V5SBzekO-yqxXDbo'

// The live map's style (LiveMap.jsx). Google's demo one is fine for testing;
// for a public launch, make a Map ID of your own in Google Cloud (Google Maps
// Platform → Map management) and put it here.
export const MAP_ID = 'DEMO_MAP_ID'

// The database the journeys come from, and where Unfold Studio keeps them: its
// address, and its publishable key. Both are visible to anyone using the app,
// so it's only ever the publishable key, never a secret one. With no address,
// the app has just its own journeys, and the Studio keeps drafts in the
// browser. database/README.md has how it was set up.
export const JOURNEYS_URL = 'https://xkfofaceolwzhbshscdb.supabase.co'
export const JOURNEYS_KEY = 'sb_publishable_kaqaINLpkbXZrMNuBNhjUw_Pd4jkgpc'

// The journeys with Your Guide in the live app, by their ids (since 2 Jan
// 2027): the ones with the places around their stops saved, so it's quick and
// finds things (supabase/README.md). Add one once its places are saved. With
// none here, it's nowhere. On your own computer, with npm run dev, it's on
// every journey.
export const GUIDE_JOURNEYS = [
  'aizuwakamatsu',
  'hakone',
  'kamakura',
  'nikko',
  'odawara',
  'yanaka',
  'yokohama',
]

// Where finished surveys go: the Google Apps Script web app attached to the
// survey's Google Sheet (its code is in google-apps-script/survey.gs).
export const SURVEY_URL =
  'https://script.google.com/macros/s/AKfycbzSH98EjBgXxcfZ13B5ruOcEZkJ56cR4moBZIMTF14QqAjrmSFqwtercNYgjBiHFICbOQ/exec'
