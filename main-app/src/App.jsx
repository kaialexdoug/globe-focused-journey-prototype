import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'

import findPicture from './assets/find-my-journey.jpg'

import DistanceAway from './DistanceAway.jsx'
import Header from './Header.jsx'
import PhotoSlider from './PhotoSlider.jsx'
import StopConfirmation from './StopConfirmation.jsx'
import SkipDetourPrompt from './SkipDetourPrompt.jsx'
import { ArrivedPage, ChooseStopPage, DetoursPage, DirectionsPage } from './StopPages.jsx'
import { CompanionPage, DetailsPage, MatchesPage, MoodPage, PreferencesPage } from './FindMyJourney.jsx'
import MemoryPage from './MemoryPage.jsx'
import SurveyPage from './SurveyPage.jsx'
import SearchPage from './SearchPage.jsx'
import GetReadyPage from './GetReadyPage.jsx'
import JourneyFacts from './JourneyFacts.jsx'
import JourneyPage from './JourneyPage.jsx'
import LocationPrompt from './LocationPrompt.jsx'
import { askForAccess, checkAccess, declineAccess } from './locationAccess.js'
import {
  NavBar,
  MyJourneysPage,
  CompletedJourneysPage,
  SavedJourneysPage,
  ProfilePage,
  EditProfilePage,
  InterestsPage,
  TravelPreferencesPage,
  SettingsPage,
  SaveProgressPrompt,
  ExitCurrentPrompt,
} from './ProfilePages.jsx'
import { ArrowRightIcon, BookmarkIcon, SearchIcon, SolidPinIcon } from './Icons.jsx'
import { ALL_JOURNEYS, journeysToShow, townAndCountry } from './journeyStops'
import {
  loadProfile,
  storeProfile,
  loadProgress,
  storeProgress,
  loadSaved,
  storeSaved,
  loadUnits,
  storeUnits,
  loadTheme,
  storeTheme,
  loadExperimental,
  storeExperimental,
  newProfile,
  withJourneyStarted,
  withJourneyCompleted,
} from './profileStore'
import { NEW_WALK, PARTS, nextPart, stepOf, stopsLeft, withVisited } from './journeyOrder.js'
import { UnitsContext } from './units.js'
import { showTheme } from './theme.js'
import { preloadImages } from './preloadImages.js'
import './App.css'

// Find My Journey's picture, fetched as soon as the app's open, so it's there
// the moment you tap Find.
preloadImages([findPicture])

// The prototype follows the flow chart:
//   your journey → Departure → Discovery → Build, with optional detours
//   from there → Peak → Afterglow → Memory, looking back on the day
//   → the survey.
// Which stop each part is comes from the journey's card in journeyStops.js
// (Odawara: the station, Kamaboko-dori, the Local Culture Museum with the
// NINJA Museum as a detour, the castle, Miyuki-no-Hama).
// Home is a feed of every journey, the shortcut straight to any of them.
// Find My Journey is the other way in: its intro, three steps of questions, then
// Journeys for You, every journey from the best match for your answers to the
// worst.
// Every page has a navbar along the bottom, for moving between Home, Find My
// Journey, My Journeys and Profile. On a journey, it leaves the journey where
// it is, to pick up again with RESUME (on the journey's page, or its card on
// My Journeys). A journey only ends with END JOURNEY (under each screen's main
// button), or by beginning another one.
//
// On the journey's screens, ← (top left) goes back to the screen before, the
// way you came, and SKIP (top right) past the rest of the part of the journey
// you're on: from the build stop's directions or its narration alike, to the
// directions to the recommended next stop (the peak, in the journey's order).
// On the journeys made for it, CHOOSE NEXT STOP on a stop's arrived screen can
// go to any stop instead (journeyOrder.js); the order is only for that run.

// The pages of the journey itself, and which part of the journey each one is
// about (a detour's pages are about whichever detour you're on). Used to
// keep where you are, and to say where you left off. Get Ready
// (GetReadyPage.jsx) isn't one: the journey begins after it, with BEGIN
// JOURNEY.
const JOURNEY_PAGES = {
  departure: 'departure',
  departureInfo: 'departure',
  discovery: 'discovery',
  discoveryInfo: 'discovery',
  build: 'build',
  buildInfo: 'build',
  detours: 'build',
  detour: null,
  detourInfo: null,
  peak: 'peak',
  peakInfo: 'peak',
  afterglow: 'afterglow',
  afterglowInfo: 'afterglow',
}

// Where ← goes when there's no record of the way you came (a journey left
// partway before ← was added): the screen before, in the usual order. Back
// to Get Ready leaves the journey where it is, to pick up again.
const SCREEN_BEFORE = {
  departure: 'getReady',
  departureInfo: 'departure',
  discovery: 'departureInfo',
  discoveryInfo: 'discovery',
  build: 'discoveryInfo',
  buildInfo: 'build',
  detours: 'buildInfo',
  detour: 'detours',
  detourInfo: 'detour',
  peak: 'buildInfo',
  peakInfo: 'peak',
  afterglow: 'peakInfo',
  afterglowInfo: 'afterglow',
}

// The navbar's tabs.
const NAVBAR_TABS = ['home', 'find', 'myJourneys', 'profile']

// The pages that come under one of its tabs, so that tab is lit on them too.
const NAVBAR_TAB_OF = {
  findMood: 'find',
  findWho: 'find',
  findDetails: 'find',
  findPreferences: 'find',
  findMatches: 'find',
  search: 'home',
  completedJourneys: 'myJourneys',
  savedJourneys: 'myJourneys',
  profileInterests: 'profile',
  profilePreferences: 'profile',
  editProfile: 'profile',
  settings: 'profile',
}

// Which tab is lit on a page, or null for none (a journey under way, and the
// survey).
function navbarTabOf(page) {
  return NAVBAR_TABS.includes(page) ? page : (NAVBAR_TAB_OF[page] ?? null)
}

// What Find My Journey's answers start as: nothing yet, except that its details
// step starts with a time and a pace already picked, as on the mockup. `place`
// is what's typed in Where to?, and `date` the day you're going ("2026-11-14"),
// or null for now.
const NEW_FIND_ANSWERS = {
  mood: null,
  companion: null,
  place: '',
  date: null,
  time: '2–4 hrs',
  pace: 'Moderate',
  preferences: [],
}

// Every journey's detours.
const ALL_DETOURS = ALL_JOURNEYS.flatMap((journey) => journey.route.flatMap((stop) => stop.detours ?? []))

function journeyWithId(id) {
  return ALL_JOURNEYS.find((journey) => journey.id === id) ?? null
}

// Where a saved journey was left off, in words, and how many of its stops are
// done (detours aren't counted, as they're not on every run).
// Where you were on a journey, as kept on this device. Until 9 Dec 2026, Get
// Ready was the journey's first screen, so a journey left there is picked up
// on the way to the first stop instead, with ← back to Get Ready.
function keptProgress() {
  const kept = loadProgress()
  if (kept?.page !== 'getReady') {
    return kept
  }
  return { ...kept, page: 'departure', trail: [{ page: 'getReady', detourId: null }] }
}

// How far a journey left partway before 11 Dec 2026 had got, as it was kept
// without its walk (journeyOrder.js): the stops before the one it's on, in the
// journey's order, and on a detour or the Detours page, the build stop too.
function walkBefore(progress) {
  const part = JOURNEY_PAGES[progress.page] ?? 'build'
  const pastBuild = progress.page === 'detours' || !JOURNEY_PAGES[progress.page]
  return { ...NEW_WALK, visited: PARTS.slice(0, PARTS.indexOf(part) + (pastBuild ? 1 : 0)) }
}

function whereLeftOff(progress) {
  const journey = journeyWithId(progress.journeyId)
  const part = JOURNEY_PAGES[progress.page]
  const partStop = part ? journey[part] : null
  const detour = ALL_DETOURS.find((each) => each.id === progress.detourId)
  const stop = partStop ?? detour ?? journey.build
  const arrived = progress.page.endsWith('Info') || progress.page === 'detours'
  const { visited } = progress.walk ?? walkBefore(progress)
  return {
    text: `${arrived ? 'You’re at' : 'Heading to'} ${stop.name}`,
    // The stops you've been to count as done, and the one you're at. On a
    // detour, that's the build stop it branches off from.
    stopsDone: visited.length + (arrived && part && !visited.includes(part) ? 1 : 0),
    stopCount: journey.route.length,
  }
}

function App() {
  // Which screen is showing: "home", "myJourneys", "profile", "find",
  // "findMood", "findWho", "findDetails", "findPreferences", "findMatches",
  // "profileInterests", "profilePreferences", "editProfile", "settings",
  // "completedJourneys",
  // "savedJourneys", "search", "seeJourney", any of the JOURNEY_PAGES above,
  // "memory" or "survey".
  const [page, setPage] = useState('home')

  // What you've told Find My Journey so far, by the names on its cards: the
  // ones `match` on a journey's card uses, for matching journeys to them later.
  const [findAnswers, setFindAnswers] = useState(NEW_FIND_ANSWERS)

  // Which journey Home's feed was on, kept here because the feed itself is
  // gone whenever you're on another screen. And how far down Journeys for You
  // you were, the same way.
  const feedPositionRef = useRef(0)
  const matchesPositionRef = useRef(0)

  // What's typed on Search, and how far down its results you were, so both are
  // as you left them when you come back from a journey.
  const [searchQuery, setSearchQuery] = useState('')
  const searchPositionRef = useRef(0)

  // Where the journey you've opened goes back to when you close it.
  const [journeyOpenedFrom, setJourneyOpenedFrom] = useState('home')

  // The ids of the journeys you've saved, kept on this device.
  const [saved, setSaved] = useState(loadSaved)

  // Your profile, if you've made one, and where you are in the journey you're
  // on, while you're somewhere else in the app (or it's been closed). Both
  // are kept on this device.
  const [profile, setProfile] = useState(loadProfile)
  const [progress, setProgress] = useState(keptProgress)

  // The journey you're looking at or on: the one left partway, to begin
  // with, or else the featured one.
  const [journeyId, setJourneyId] = useState(() => progress?.journeyId ?? ALL_JOURNEYS[0].id)
  const journey = journeyWithId(journeyId) ?? ALL_JOURNEYS[0]

  const [showStopConfirmation, setShowStopConfirmation] = useState(false)

  // The detour you're on (its card from journeyStops.js), and the ids of the
  // ones you've taken. A detour counts as taken once you press I'M HERE.
  const [detour, setDetour] = useState(null)
  const [detoursTaken, setDetoursTaken] = useState([])
  const [showSkipDetour, setShowSkipDetour] = useState(false)

  // The journey's screens you came through to reach this one, oldest first:
  // each one's page, and on a detour, which detour. ← goes back along it. It's
  // kept with where you are, so it still works after picking the journey up
  // again.
  const [trail, setTrail] = useState(() => progress?.trail ?? [])

  // Which stops you've been to and skipped on this run, and whether you've
  // gone off the journey's order (journeyOrder.js). Kept with where you are,
  // and cleared when the journey's finished or ended.
  const [walk, setWalk] = useState(() => (progress ? (progress.walk ?? walkBefore(progress)) : NEW_WALK))
  // Choose Next Stop, while it's open over a stop's arrived screen: that
  // screen's page.
  const [choosingOn, setChoosingOn] = useState(null)

  // The page a journey will start on, while "Make a profile?" asks first.
  const [pendingStart, setPendingStart] = useState(null)
  // The same, while "End your current journey?" asks first.
  const [pendingSwitch, setPendingSwitch] = useState(null)
  // Looking back at a finished journey's Memory page, from My Journeys.
  const [revisitingMemory, setRevisitingMemory] = useState(false)

  // Where you are and which way you're facing, asked for once, as the app
  // opens, and nowhere else (locationAccess.js). Mostly that's just the
  // phone's own box, but an iPhone needs a tap to ask for the compass, so it
  // gets the app's own box (LocationPrompt.jsx), asking for both at once.
  const [askingAccess, setAskingAccess] = useState(false)
  useEffect(() => {
    let current = true
    checkAccess().then((needsTap) => {
      if (current) setAskingAccess(needsTap)
    })
    return () => {
      current = false
    }
  }, [])

  // The profile is kept on this device whenever it changes.
  useEffect(() => {
    storeProfile(profile)
  }, [profile])

  useEffect(() => {
    storeSaved(saved)
  }, [saved])

  // Metric or imperial (Settings): kept on your profile, or on this device
  // until you have one. Every page reads it from UnitsContext (units.js).
  const [deviceUnits, setDeviceUnits] = useState(loadUnits)
  const units = profile?.units ?? deviceUnits

  useEffect(() => {
    storeUnits(deviceUnits)
  }, [deviceUnits])

  function changeUnits(chosen) {
    if (profile) {
      setProfile({ ...profile, units: chosen })
    } else {
      setDeviceUnits(chosen)
    }
  }

  // Light or dark (Settings), kept on this device (theme.js). While Settings
  // is open, the one being tried there (`themePreview`) shows instead, until
  // it's saved, or not: leaving Settings any way at all goes back to `theme`.
  const [theme, setTheme] = useState(loadTheme)
  const [themePreview, setThemePreview] = useState(null)
  const shownTheme = page === 'settings' && themePreview ? themePreview : theme

  useEffect(() => {
    storeTheme(theme)
  }, [theme])

  useEffect(() => {
    showTheme(shownTheme)
  }, [shownTheme])

  function openSettings() {
    setThemePreview(null)
    setPage('settings')
  }

  // Experimental Journeys (Settings), kept on this device: whether the
  // journeys still being tested show on Home, in Search and in Find My
  // Journey (`shownJourneys`). The pages for what you've saved, started or
  // finished go by every journey, so nothing you've done goes missing.
  const [experimental, setExperimental] = useState(loadExperimental)
  const shownJourneys = journeysToShow(experimental)

  useEffect(() => {
    storeExperimental(experimental)
  }, [experimental])

  // On a journey, where you are, at every step, so it can be picked up again
  // after going elsewhere in the app, or even after closing it. With or
  // without a profile.
  const onJourney = page in JOURNEY_PAGES
  useEffect(() => {
    if (onJourney) {
      storeProgress({ journeyId: journey.id, page, detourId: detour?.id ?? null, detoursTaken, trail, walk })
    }
  }, [onJourney, page, detour, detoursTaken, trail, walk, journey.id])

  function createProfile(name) {
    setProfile(newProfile(name, units))
  }

  // Everything on the profile goes, but the units you'd picked stay.
  function deleteProfile() {
    setDeviceUnits(units)
    setProfile(null)
    storeProgress(null)
    setProgress(null)
    setSaved([])
  }

  function toggleSaved(journeyId) {
    setSaved(saved.includes(journeyId) ? saved.filter((each) => each !== journeyId) : [...saved, journeyId])
  }

  // END JOURNEY on a journey: "End your journey?" asks first.
  const stopJourney = () => setShowStopConfirmation(true)

  // On to another of the journey's screens (and on a detour, which one),
  // with this one remembered for ←. Leaving a stop's arrived screen, you've
  // been there. `nextWalk` is the walk with any other change made.
  function goOn(next, nextDetour = detour, nextWalk = walk) {
    const leaving = page.endsWith('Info') ? JOURNEY_PAGES[page] : null
    setWalk(leaving ? withVisited(nextWalk, leaving) : nextWalk)
    setTrail([...trail, { page, detourId: detour?.id ?? null }])
    setDetour(nextDetour)
    setChoosingOn(null)
    setPage(next)
  }

  // ← on the journey's screens: back to the one before, the way you came.
  // From the first one, that's Get Ready, before the journey, so the journey
  // is left where it is, as the one you're on, as when going to a tab.
  function goBack() {
    const last = trail.at(-1)
    const before = last?.page ?? SCREEN_BEFORE[page]
    if (!(before in JOURNEY_PAGES)) {
      setProgress({ journeyId: journey.id, page, detourId: detour?.id ?? null, detoursTaken, trail, walk })
      setPage(before)
    } else if (last) {
      setTrail(trail.slice(0, -1))
      setDetour(ALL_DETOURS.find((each) => each.id === last.detourId) ?? null)
      setPage(last.page)
    } else {
      setPage(SCREEN_BEFORE[page])
    }
  }

  // SKIP on the journey's screens: past the rest of this part of the journey,
  // whichever of its screens you're on, to the directions to the recommended
  // next stop. With none left, that's the end of the journey. A stop skipped
  // on the way to it can still be chosen later. On a detour, "Skip this
  // detour?" asks first, as it can go to another detour instead.
  function skipPart() {
    if (page === 'detour' || page === 'detourInfo') {
      setShowSkipDetour(true)
      return
    }
    const part = JOURNEY_PAGES[page]
    const onTheWay = page === part && !walk.visited.includes(part)
    let nextWalk = withVisited(walk, part)
    if (onTheWay) {
      nextWalk = walk.skipped.includes(part) ? walk : { ...walk, skipped: [...walk.skipped, part] }
    }
    const next = nextPart(journey, part, nextWalk)
    if (next) {
      goOn(next, detour, nextWalk)
    } else {
      finishJourney()
    }
  }

  // What every one of the journey's stop screens has: ←, SKIP and END JOURNEY.
  const journeyControls = { onBack: goBack, onSkip: skipPart, onStopJourney: stopJourney }

  // A tab on the navbar. On a journey, it leaves the journey where it is, as
  // the one you're on, to pick up again later. A page with changes still to
  // save (Settings) can ask first: its check (`leaveGuard`, set with
  // guardLeaving) gets the way to go on, and says whether it's asking.
  const leaveGuard = useRef(null)
  const guardLeaving = useCallback((guard) => {
    leaveGuard.current = guard
  }, [])

  function goToTab(tab) {
    if (leaveGuard.current?.(() => leaveForTab(tab))) {
      return
    }
    leaveForTab(tab)
  }

  function leaveForTab(tab) {
    if (onJourney) {
      setProgress({ journeyId: journey.id, page, detourId: detour?.id ?? null, detoursTaken, trail, walk })
    }
    setPage(tab)
  }

  // A new set of matches, so from the top of the list.
  function seeMatches() {
    matchesPositionRef.current = 0
    setPage('findMatches')
  }

  // A new search from Home, so with nothing typed yet.
  function openSearch() {
    setSearchQuery('')
    searchPositionRef.current = 0
    setPage('search')
  }

  function openJourney(chosen, from = 'home') {
    setJourneyId(chosen.id)
    setJourneyOpenedFrom(from)
    setPage('seeJourney')
  }

  // BEGIN JOURNEY on Get Ready, once it knows which screen to begin on (the
  // first stop, or the way there). You can only be on one journey at a time,
  // so with another left partway, you're asked first whether to end it.
  // Otherwise, with a profile, it's started on it. Without one, you're asked
  // first whether to make one.
  function beginJourney(firstPage) {
    if (underWay && underWay.journeyId !== journey.id) {
      setPendingSwitch(firstPage)
    } else if (profile) {
      startJourney(firstPage, profile)
    } else {
      setPendingStart(firstPage)
    }
  }

  // Every run starts with no detours taken, and ends any other (or where you
  // were on this one): there's only ever one journey you're on. It starts from
  // Get Ready, so ← from its first screen goes back there. `saveTo` is the
  // profile to record it on, or null without one.
  function startJourney(firstPage, saveTo) {
    setDetour(null)
    setDetoursTaken([])
    setWalk(NEW_WALK)
    setChoosingOn(null)
    setTrail([{ page: 'getReady', detourId: null }])
    setRevisitingMemory(false)
    setProgress(null)
    if (saveTo) {
      setProfile(withJourneyStarted(saveTo, journey.id))
    }
    setPage(firstPage)
  }

  function resumeJourney() {
    setJourneyId(progress.journeyId)
    setDetour(ALL_DETOURS.find((each) => each.id === progress.detourId) ?? null)
    setDetoursTaken(progress.detoursTaken)
    setTrail(progress.trail ?? [])
    setWalk(progress.walk ?? walkBefore(progress))
    setChoosingOn(null)
    setRevisitingMemory(false)
    setPage(progress.page)
  }

  // The end of a journey: it's no longer the one you're on, and with a
  // profile, it's recorded there as finished. Any order chosen along the way
  // goes, so the next run is in the journey's own order.
  function finishJourney() {
    if (profile) {
      const stopCount = journey.route.length + detoursTaken.length
      setProfile(withJourneyCompleted(profile, journey.id, detoursTaken, stopCount))
    }
    storeProgress(null)
    setProgress(null)
    setTrail([])
    setWalk(NEW_WALK)
    setChoosingOn(null)
    setRevisitingMemory(false)
    setPage('memory')
  }

  // Ending a journey partway, from END JOURNEY: where you were is cleared,
  // any order chosen along the way too, and it's back to Home.
  function endJourney() {
    storeProgress(null)
    setProgress(null)
    setDetour(null)
    setDetoursTaken([])
    setTrail([])
    setWalk(NEW_WALK)
    setChoosingOn(null)
    setPage('home')
  }

  // Looking back on a journey you've finished.
  function viewMemory() {
    setDetoursTaken(profile.journeys[journey.id].lastDetoursTaken ?? [])
    setRevisitingMemory(true)
    setPage('memory')
  }

  // Making a profile from the Memory page: this journey goes on it, finished.
  function createProfileFromMemory(name) {
    const started = withJourneyStarted(newProfile(name, units), journey.id)
    const stopCount = journey.route.length + detoursTaken.length
    setProfile(withJourneyCompleted(started, journey.id, detoursTaken, stopCount))
  }

  // The journey you're on, while you're somewhere else in the app (whichever
  // journey it is), and this journey's record on your profile.
  const underWay = progress && journeyWithId(progress.journeyId) ? progress : null
  const journeyRecord = profile?.journeys[journey.id]

  // The build stop's detours you haven't taken yet, and of those, the ones
  // other than the detour you're on. A journey can have none, like the
  // Cumberland ones.
  const detoursLeft = (journey.build.detours ?? []).filter((each) => !detoursTaken.includes(each.id))
  const otherDetoursLeft = detoursLeft.filter((each) => each !== detour)

  // On the journey: the stop whose screens you're on (on a detour, the build
  // stop it branches off from), and the recommended next stop after it.
  const here = onJourney ? (JOURNEY_PAGES[page] ?? 'build') : null
  const nextUp = here ? nextPart(journey, here, walk) : null

  // The bottom of a stop's arrived screen: CONTINUE to the recommended next
  // stop (FINISH JOURNEY from the last one left), "Next stop: …", and on the
  // journeys made for it (`editable`), CHOOSE NEXT STOP, while there's a stop
  // you haven't been to. Off the journey's order, the Thread's left out.
  const canChoose = journey.editable && PARTS.some((part) => part !== here && !walk.visited.includes(part))
  const arrivedControls = {
    continueLabel: nextUp ? 'Continue' : 'Finish Journey',
    onContinue: nextUp ? () => goOn(nextUp) : finishJourney,
    nextStop: nextUp ? journey[nextUp] : null,
    onChooseStop: canChoose ? () => setChoosingOn(page) : null,
    standardOrder: !walk.offOrder,
  }

  // Off the journey's order, a stop's directions say "Your next stop", or
  // "Your last stop" for the last one left, and its step is which stop of the
  // walk it is. In the order, they're as on the stop's card.
  const directionsLabel = (part) =>
    walk.offOrder ? (stopsLeft(walk, part).length === 0 ? 'Your last stop' : 'Your next stop') : undefined
  const walkStep = (part) => (walk.offOrder ? stepOf(walk, part) : undefined)

  // DONE on Choose Next Stop: on to the stop chosen. Any but the recommended
  // one takes the walk off the journey's order, so the Thread's left out
  // from then on. A stop skipped earlier and chosen now isn't skipped any more.
  function chooseStop(part) {
    goOn(part, detour, {
      ...walk,
      skipped: walk.skipped.filter((each) => each !== part),
      offOrder: walk.offOrder || part !== nextUp,
    })
  }

  let content

  if (choosingOn === page && here) {
    content = (
      <ChooseStopPage
        journey={journey}
        here={page.endsWith('Info') ? JOURNEY_PAGES[page] : null}
        walk={walk}
        recommended={nextUp}
        onDone={chooseStop}
        onBack={() => setChoosingOn(null)}
      />
    )
  } else if (page === 'profile') {
    content = (
      <ProfilePage
        profile={profile}
        journeys={ALL_JOURNEYS}
        onCreateProfile={createProfile}
        onEditProfile={() => setPage('editProfile')}
        onOpenInterests={() => setPage('profileInterests')}
        onOpenPreferences={() => setPage('profilePreferences')}
        onOpenSettings={openSettings}
      />
    )
  } else if (page === 'profileInterests' || page === 'profilePreferences') {
    // Both kept on the profile, as lists of names. Older profiles don't have
    // them yet.
    const list = page === 'profileInterests' ? 'interests' : 'preferences'
    const PickPage = page === 'profileInterests' ? InterestsPage : TravelPreferencesPage
    content = (
      <PickPage
        chosen={profile?.[list] ?? []}
        onToggle={(name) =>
          setProfile((current) => {
            const chosen = current[list] ?? []
            return {
              ...current,
              [list]: chosen.includes(name) ? chosen.filter((each) => each !== name) : [...chosen, name],
            }
          })
        }
        onDone={() => setPage('profile')}
        onBack={() => setPage('profile')}
      />
    )
  } else if (page === 'editProfile' && profile) {
    // DONE goes back to Profile, saving your name if you say so, and so does
    // deleting your profile.
    content = (
      <EditProfilePage
        profile={profile}
        onSave={(name) => {
          setProfile({ ...profile, name })
          setPage('profile')
        }}
        onDelete={() => {
          deleteProfile()
          setPage('profile')
        }}
        onClose={() => setPage('profile')}
      />
    )
  } else if (page === 'settings') {
    // The same: DONE goes back to Profile, saving the units, the theme and
    // Experimental Journeys if you say so. A theme tapped shows straight away,
    // to see what it's like.
    content = (
      <SettingsPage
        units={units}
        theme={theme}
        experimental={experimental}
        onTryTheme={setThemePreview}
        guardLeaving={guardLeaving}
        onSave={(chosenUnits, chosenTheme, chosenExperimental) => {
          changeUnits(chosenUnits)
          setTheme(chosenTheme)
          if (chosenExperimental !== experimental) {
            // Home's journeys have changed, so it starts again from the top.
            feedPositionRef.current = 0
            setExperimental(chosenExperimental)
          }
          setPage('profile')
        }}
        onClose={() => setPage('profile')}
      />
    )
  } else if (page === 'myJourneys') {
    content = (
      <MyJourneysPage
        profile={profile}
        journeys={ALL_JOURNEYS}
        progress={underWay}
        where={underWay ? whereLeftOff(underWay) : null}
        saved={saved}
        onResume={resumeJourney}
        onOpenJourney={(chosen) => openJourney(chosen, 'myJourneys')}
        onToggleSaved={toggleSaved}
        onSeeCompleted={() => setPage('completedJourneys')}
        onSeeSaved={() => setPage('savedJourneys')}
        onBrowse={() => setPage('home')}
        onCreateProfile={createProfile}
      />
    )
  } else if (page === 'completedJourneys') {
    content = (
      <CompletedJourneysPage
        profile={profile}
        journeys={ALL_JOURNEYS}
        saved={saved}
        onOpenJourney={(chosen) => openJourney(chosen, 'completedJourneys')}
        onToggleSaved={toggleSaved}
        onBack={() => setPage('myJourneys')}
      />
    )
  } else if (page === 'savedJourneys') {
    content = (
      <SavedJourneysPage
        journeys={ALL_JOURNEYS}
        saved={saved}
        onOpenJourney={(chosen) => openJourney(chosen, 'savedJourneys')}
        onToggleSaved={toggleSaved}
        onBack={() => setPage('myJourneys')}
      />
    )
  } else if (page === 'survey') {
    content = (
      <SurveyPage
        journey={journey}
        detoursTaken={detoursTaken}
        profileName={profile?.name}
        onBack={() => setPage('memory')}
        onHome={() => setPage('home')}
      />
    )
  } else if (page === 'memory') {
    content = (
      <MemoryPage
        journey={journey}
        detoursTaken={detoursTaken}
        profileName={profile?.name}
        // Only straight after finishing: making a profile, and the survey.
        onCreateProfile={profile || revisitingMemory ? null : createProfileFromMemory}
        onSurvey={revisitingMemory ? null : () => setPage('survey')}
        doneLabel={revisitingMemory ? 'Back to My Journeys' : 'Back to Home'}
        onDone={() => setPage(revisitingMemory ? 'myJourneys' : 'home')}
      />
    )
  } else if (page === 'detourInfo') {
    content = (
      <ArrivedPage
        journey={journey}
        stop={detour}
        detoursLeft={detoursLeft}
        detoursFrom={journey.build}
        onSeeDetours={() => goOn('detours')}
        {...arrivedControls}
        {...journeyControls}
      />
    )
  } else if (page === 'detour') {
    // Counted as taken once, however many times you come back to it with ←.
    content = (
      <DirectionsPage
        journey={journey}
        stop={detour}
        onImHere={() => {
          if (!detoursTaken.includes(detour.id)) {
            setDetoursTaken([...detoursTaken, detour.id])
          }
          goOn('detourInfo')
        }}
        {...journeyControls}
      />
    )
  } else if (page === 'detours') {
    content = (
      <DetoursPage
        from={journey.build}
        done={detoursTaken}
        onTakeDetour={(chosen) => goOn('detour', chosen)}
        onContinue={() => (nextUp ? goOn(nextUp) : finishJourney())}
        {...journeyControls}
      />
    )
  } else if (PARTS.includes(page)) {
    // A stop's directions, then I'M HERE.
    content = (
      <DirectionsPage
        journey={journey}
        stop={journey[page]}
        label={directionsLabel(page)}
        step={walkStep(page)}
        onImHere={() => goOn(`${page}Info`)}
        {...journeyControls}
      />
    )
  } else if (page.endsWith('Info') && PARTS.includes(JOURNEY_PAGES[page])) {
    // A stop's arrived screen. The build stop's also offers its detours
    // (CONTINUE skips them).
    const part = JOURNEY_PAGES[page]
    content = (
      <ArrivedPage
        journey={journey}
        stop={journey[part]}
        step={walkStep(part)}
        detoursLeft={part === 'build' ? detoursLeft : undefined}
        onSeeDetours={part === 'build' ? () => goOn('detours') : undefined}
        {...arrivedControls}
        {...journeyControls}
      />
    )
  } else if (page === 'getReady') {
    // Before the journey: BEGIN JOURNEY starts it, on the first stop or the
    // way there. Back is to the journey's page, with nothing started (and any
    // journey you're on still the one you're on).
    content = <GetReadyPage journey={journey} onBack={() => setPage('seeJourney')} onBegin={beginJourney} />
  } else if (page === 'seeJourney') {
    // The journey's page, in three tabs (JourneyPage.jsx). Back is to where
    // it was opened from.
    content = (
      <JourneyPage
        journey={journey}
        saved={saved.includes(journey.id)}
        onToggleSaved={() => toggleSaved(journey.id)}
        onClose={() => setPage(journeyOpenedFrom)}
        onGetReady={() => setPage('getReady')}
        onResume={resumeJourney}
        onViewMemory={viewMemory}
        completed={journeyRecord?.timesCompleted > 0}
        // Only if it's this journey that was left partway.
        underWay={underWay?.journeyId === journey.id ? whereLeftOff(underWay) : null}
      />
    )
  } else if (page === 'search') {
    content = (
      <SearchPage
        journeys={shownJourneys}
        query={searchQuery}
        onQueryChange={setSearchQuery}
        saved={saved}
        positionRef={searchPositionRef}
        onSelect={(chosen) => openJourney(chosen, 'search')}
        onToggleSaved={toggleSaved}
        onBack={() => setPage('home')}
      />
    )
  } else if (page === 'findMatches') {
    content = (
      <MatchesPage
        journeys={shownJourneys}
        answers={findAnswers}
        saved={saved}
        positionRef={matchesPositionRef}
        onSelect={(chosen) => openJourney(chosen, 'findMatches')}
        onToggleSaved={toggleSaved}
        onBack={() => setPage('findDetails')}
      />
    )
  } else if (page === 'findPreferences') {
    content = (
      <PreferencesPage
        chosen={findAnswers.preferences}
        // From the answers as they are at that moment, so taps in quick
        // succession all count.
        onToggle={(name) =>
          setFindAnswers((answers) => ({
            ...answers,
            preferences: answers.preferences.includes(name)
              ? answers.preferences.filter((each) => each !== name)
              : [...answers.preferences, name],
          }))
        }
        onDone={() => setPage('findDetails')}
        onBack={() => setPage('findDetails')}
      />
    )
  } else if (page === 'findDetails') {
    content = (
      <DetailsPage
        journeys={shownJourneys}
        answers={findAnswers}
        onAnswer={(change) => setFindAnswers((answers) => ({ ...answers, ...change }))}
        onMore={() => setPage('findPreferences')}
        onFind={seeMatches}
        onSkip={() => {
          setFindAnswers({ ...findAnswers, place: '', date: null, time: null, pace: null, preferences: [] })
          seeMatches()
        }}
        onBack={() => setPage('findWho')}
      />
    )
  } else if (page === 'findWho') {
    content = (
      <CompanionPage
        onChoose={(companion) => {
          setFindAnswers({ ...findAnswers, companion })
          setPage('findDetails')
        }}
        onSkip={() => {
          setFindAnswers({ ...findAnswers, companion: null })
          setPage('findDetails')
        }}
        onBack={() => setPage('findMood')}
      />
    )
  } else if (page === 'findMood') {
    content = (
      <MoodPage
        onChoose={(mood) => {
          setFindAnswers({ ...findAnswers, mood })
          setPage('findWho')
        }}
        onSkip={() => {
          setFindAnswers({ ...findAnswers, mood: null })
          setPage('findWho')
        }}
        onBack={() => setPage('find')}
      />
    )
  } else if (page === 'find') {
    content = (
      <FindJourneyPage
        onStart={() => {
          setFindAnswers(NEW_FIND_ANSWERS)
          setPage('findMood')
        }}
      />
    )
  } else {
    content = (
      <HomePage
        journeys={shownJourneys}
        saved={saved}
        onSelect={openJourney}
        onToggleSaved={toggleSaved}
        onSearch={openSearch}
        positionRef={feedPositionRef}
      />
    )
  }

  // See Your Journey comes under the tab it was opened from, and a finished
  // journey's Memory page under My Journeys when it's looked back on from there.
  let navbarTab = navbarTabOf(page)
  if (page === 'seeJourney') {
    navbarTab = navbarTabOf(journeyOpenedFrom)
  } else if (page === 'memory' && revisitingMemory) {
    navbarTab = 'myJourneys'
  }

  const boxOpen =
    askingAccess || showStopConfirmation || showSkipDetour || pendingStart !== null || pendingSwitch !== null

  // On a phone this is the whole screen. On a laptop it's drawn as a phone
  // in the middle of the window — see the bottom of App.css.

  return (
    // Metric or imperial, for every page and box (units.js).
    <UnitsContext value={units}>
      <div className="phone">
        {/* Keyed by page so each screen starts scrolled to the top. Inert while
            a box is up over it, so nothing behind can be tapped or tabbed to,
            and the same goes for the navbar. */}
        <div className="screen" key={choosingOn === page ? `${page}:choose` : page} inert={boxOpen}>
          {content}
        </div>

        {/* My Journeys is marked while you're away from a journey you're on. */}
        <NavBar
          current={navbarTab}
          onNavigate={goToTab}
          journeyGoing={underWay !== null && !onJourney}
          inert={boxOpen}
        />

        {askingAccess && (
          <LocationPrompt
            // Straight from the tap, as an iPhone needs.
            onAllow={() => {
              askForAccess()
              setAskingAccess(false)
            }}
            onNotNow={() => {
              declineAccess()
              setAskingAccess(false)
            }}
          />
        )}

        {showSkipDetour && (
          <SkipDetourPrompt
            hasOtherDetours={otherDetoursLeft.length > 0}
            onSeeOtherDetours={() => {
              setShowSkipDetour(false)
              goOn('detours')
            }}
            onContinueJourney={() => {
              setShowSkipDetour(false)
              if (nextUp) {
                goOn(nextUp)
              } else {
                finishJourney()
              }
            }}
            onStay={() => setShowSkipDetour(false)}
          />
        )}

        {showStopConfirmation && (
          <StopConfirmation
            onConfirm={() => {
              setShowStopConfirmation(false)
              endJourney()
            }}
            onCancel={() => setShowStopConfirmation(false)}
          />
        )}

        {pendingSwitch && (
          <ExitCurrentPrompt
            currentName={journeyWithId(underWay.journeyId).name}
            nextName={journey.name}
            // The one you were on ends there and then, then the new one
            // starts as any other does.
            onExit={() => {
              setPendingSwitch(null)
              storeProgress(null)
              setProgress(null)
              if (profile) {
                startJourney(pendingSwitch, profile)
              } else {
                setPendingStart(pendingSwitch)
              }
            }}
            onResume={() => {
              setPendingSwitch(null)
              resumeJourney()
            }}
            onStay={() => setPendingSwitch(null)}
          />
        )}

        {pendingStart && (
          <SaveProgressPrompt
            onSave={(name) => {
              setPendingStart(null)
              startJourney(pendingStart, newProfile(name, units))
            }}
            onSkip={() => {
              setPendingStart(null)
              startJourney(pendingStart, null)
            }}
            onCancel={() => setPendingStart(null)}
          />
        )}
      </div>
    </UnitsContext>
  )
}

// Home is a feed: every journey, one screen at a time, after the feed's
// mockup. The logo and search stay at the top, over the photo, which swipes
// left and right through the journey's photos and its stops' (PhotoSlider.jsx,
// with its dots under the logo). Lower down,
// the photo fades into the page (white, or dark in dark mode) and ends there,
// and on the page: where it is (in a bubble), its name with the bookmark
// beside it, what it's about, its three facts, and Unfold This Journey. `positionRef` remembers which one
// you were on, so you come back to it after opening a journey or going to
// another tab. Tapping anywhere on one opens it. Its button is there to make
// that obvious, and for the keyboard; its click reaches the card too. The
// bookmark's click stops short of the card, so saving a journey doesn't open
// it.
function HomePage({ journeys, saved, onSelect, onToggleSaved, onSearch, positionRef }) {
  const feedRef = useRef(null)

  // Before it's drawn, so the first journey doesn't flash up on the way.
  useLayoutEffect(() => {
    feedRef.current.scrollTop = positionRef.current * feedRef.current.clientHeight
  }, [positionRef])

  // A mouse wheel moves the feed only a little each turn, and the snapping pulls
  // that back to where it started. So a turn goes to the next journey. A trackpad
  // swipe sends a stream of these, which count as one turn until they stop.
  useEffect(() => {
    const feed = feedRef.current
    let lastWheelAt = 0

    function turnThePage(event) {
      // Ctrl and the wheel, or a pinch on a trackpad, is the browser zooming.
      if (event.ctrlKey) {
        return
      }
      event.preventDefault()
      const sameTurn = event.timeStamp - lastWheelAt < 200
      lastWheelAt = event.timeStamp
      if (sameTurn) {
        return
      }
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      feed.scrollBy({
        top: Math.sign(event.deltaY) * feed.clientHeight,
        behavior: reduceMotion ? 'auto' : 'smooth',
      })
    }

    // Added by hand, because React's onWheel isn't allowed to preventDefault.
    feed.addEventListener('wheel', turnThePage, { passive: false })
    return () => feed.removeEventListener('wheel', turnThePage)
  }, [])

  function rememberPosition(event) {
    const { scrollTop, clientHeight } = event.currentTarget
    positionRef.current = Math.round(scrollTop / clientHeight)
  }

  return (
    <div className="homePage">
      <Header />
      <button className="feedSearch" onClick={onSearch} aria-label="Search journeys">
        <SearchIcon />
      </button>
      <div className="feed" ref={feedRef} onScroll={rememberPosition}>
        {journeys.map((journey, index) => (
          <div key={journey.id} className="feedCard" onClick={() => onSelect(journey)}>
            <PhotoSlider className="feedPhoto" journey={journey} first={index === 0} remember />
            <div className="feedInfo">
              <div className="feedPlaceRow">
                <p className="feedPlace">
                  <SolidPinIcon />
                  {townAndCountry(journey.location)}
                </p>
                <DistanceAway journey={journey} className="feedAway" away />
                {/* The AI Generated and Unfold Verified tags (AiBadge and
                    VerifiedBadge in Header.jsx) are left off for now. Each
                    journey still says which it is (`aiMade` or `verified`),
                    so they can go back here: {journey.aiMade && <AiBadge />}
                    and {journey.verified && <VerifiedBadge />}. */}
              </div>
              <div className="feedTitleRow">
                <h2 className="feedTitle">{journey.name}</h2>
                <button
                  className={saved.includes(journey.id) ? 'feedSave isSaved' : 'feedSave'}
                  onClick={(event) => {
                    event.stopPropagation()
                    onToggleSaved(journey.id)
                  }}
                  aria-pressed={saved.includes(journey.id)}
                  aria-label={`Save ${journey.name}`}
                >
                  <BookmarkIcon />
                </button>
              </div>
              <p className="feedTeaser">{journey.blurb}</p>
              <JourneyFacts journey={journey} />
              <button className="feedDiscover">
                Unfold This Journey
                <ArrowRightIcon />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// The first screen of Find My Journey: the question, a picture of a path
// splitting in two, and the button that starts the steps (FindMyJourney.jsx).
function FindJourneyPage({ onStart }) {
  return (
    <div className="findPage">
      <Header />
      <h1 className="findTitle">
        What kind of day
        <br />
        do you want?
      </h1>
      <p className="findText">
        Tell us your mood, who’s coming,
        <br />
        and how much time you have.
      </p>

      <div className="findHero">
        <img src={findPicture} alt="" />
      </div>

      <button className="findStart" onClick={onStart}>
        Find My Journey
        <ArrowRightIcon />
      </button>
    </div>
  )
}

export default App
