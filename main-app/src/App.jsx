import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

import AddJourneyPage from './AddJourneyPage.jsx'
import AddedStopPage from './AddedStopPage.jsx'
import AtlasPage from './AtlasPage.jsx'
import FeedPreferences from './FeedPreferences.jsx'
import GuideSheet from './GuideSheet.jsx'
import HomePage from './HomePage.jsx'
import StopConfirmation from './StopConfirmation.jsx'
import SkipDetourPrompt from './SkipDetourPrompt.jsx'
import { ArrivedPage, ChooseStopPage, DetoursPage, DirectionsPage } from './StopPages.jsx'
import MemoryPage from './MemoryPage.jsx'
import SurveyPage from './SurveyPage.jsx'
import SearchPage from './SearchPage.jsx'
import GetReadyPage from './GetReadyPage.jsx'
import JourneyPage from './JourneyPage.jsx'
import LocationPrompt from './LocationPrompt.jsx'
import MyJourneysPage from './MyJourneysPage.jsx'
import TripPage from './TripPage.jsx'
import TripPlannerPage from './TripPlannerPage.jsx'
import { PhotoSpotPage, SuggestionsPage } from './WhileHere.jsx'
import { SaveTripPrompt } from './TripPrompts.jsx'
import { GUIDE_JOURNEYS } from './config.js'
import { askForAccess, checkAccess, declineAccess } from './locationAccess.js'
import {
  NavBar,
  ProfilePage,
  EditProfilePage,
  InterestsPage,
  TravelPreferencesPage,
  SettingsPage,
  SaveProgressPrompt,
  ExitCurrentPrompt,
} from './ProfilePages.jsx'
import { tidyFeedPrefs } from './feedPrefs.js'
import { hoursLeft, stopFrom, withAdded } from './guideChanges.js'
import { journeysToShow } from './journeyStops'
import { NO_TRAVELS, tidyTravels } from './travels.js'
import {
  loadProfile,
  storeProfile,
  loadProgress,
  storeProgress,
  loadSaved,
  storeSaved,
  loadTrips,
  storeTrips,
  loadTravels,
  storeTravels,
  loadUnits,
  storeUnits,
  loadTheme,
  storeTheme,
  loadExperimental,
  storeExperimental,
  loadFeedPrefs,
  storeFeedPrefs,
  newProfile,
  withJourneyStarted,
  withJourneyCompleted,
} from './profileStore'
import { useJourneys } from './publishedJourneys.js'
import { useGuide } from './useGuide.js'
import { NEW_WALK, PARTS, nextPart, stepOf, stepText, stopsLeft, withVisited } from './journeyOrder.js'
import { suggestionsFor } from './whileHere.js'
import {
  dayTitles,
  newDay,
  newTrip,
  tidyTrips,
  tripTitle,
  untitledName,
  withDay,
  withJourneys,
  withTripSaved,
} from './trips.js'
import { UnitsContext } from './units.js'
import { showTheme } from './theme.js'
import './App.css'

// The prototype follows the flow chart:
//   your journey → Departure → Discovery → Build, with optional detours
//   from there → Peak → Afterglow → Memory, looking back on the day
//   → the survey.
// Which stop each part is comes from the journey's card in journeyStops.js
// (Odawara: the station, Kamaboko-dori, the Local Culture Museum with the
// NINJA Museum as a detour, the castle, Miyuki-no-Hama).
// Home is a feed of the journeys, the way in to any of them, with preferences
// for which ones, and in what order (HomePage.jsx). They took over from Find My
// Journey, its questions and its matches, on 18 Dec 2026.
// Every page has a navbar along the bottom, for moving between Home, the Atlas
// (every journey on a map of the world), My Journeys and Profile. On a journey, it leaves the journey where
// it is, to pick up again with RESUME (on the journey's page, or its card on
// My Journeys). A journey only ends with END JOURNEY (under each screen's main
// button), or by beginning another one.
// My Journeys also has your trips: journeys put together day by day, in Trip
// Planner (TripPlannerPage.jsx).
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
const NAVBAR_TABS = ['home', 'atlas', 'myJourneys', 'profile']

// The pages that come under one of its tabs, so that tab is lit on them too.
const NAVBAR_TAB_OF = {
  search: 'home',
  feedPreferences: 'home',
  trip: 'myJourneys',
  tripPlanner: 'myJourneys',
  addJourney: 'myJourneys',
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

// One of a journey's detours, or a place Your Guide added to this walk
// (guideChanges.js), or null if there's none with that id.
function detourWithId(journey, id, walk) {
  const detours = journey.route.flatMap((stop) => stop.detours ?? [])
  return [...detours, ...(walk?.added ?? [])].find((detour) => detour.id === id) ?? null
}

// How long the word that something's been added to a trip stays up.
const ADDED_NOTE_TIME = 5000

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

function whereLeftOff(progress, journey) {
  const part = JOURNEY_PAGES[progress.page]
  const partStop = part ? journey[part] : null
  const stop = partStop ?? detourWithId(journey, progress.detourId, progress.walk) ?? journey.build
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
  // Which screen is showing: "home", "myJourneys", "profile", "atlas",
  // "profileInterests", "profilePreferences", "editProfile", "settings",
  // "trip", "tripPlanner", "addJourney", "search", "feedPreferences",
  // "seeJourney", "getReady", any of the JOURNEY_PAGES above, "memory" or
  // "survey".
  const [page, setPage] = useState('home')

  // Every journey there is. New ones from the database only come in on the
  // pages under a tab, never while you're looking at a journey or on one.
  const allJourneys = useJourneys(navbarTabOf(page) === null)
  const journeyWithId = (id) => allJourneys.find((each) => each.id === id) ?? null

  // Which journey Home's feed was on (`index`), and the journeys it had, in
  // order, kept here because the feed itself is gone whenever you're on another
  // screen. With different ones, it starts again from the top.
  const feedPositionRef = useRef({ order: null, index: 0 })

  // What's typed on Search, and how far down some of the pages you were, by
  // page (useKeptScroll.js), so both are as you left them when you come back
  // from a journey.
  const [searchQuery, setSearchQuery] = useState('')
  const keptScroll = useRef({})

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
  const [journeyId, setJourneyId] = useState(() => progress?.journeyId ?? allJourneys[0].id)
  const journey = journeyWithId(journeyId) ?? allJourneys[0]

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
  // While You're Here, the same way: { page, screen, spotId }, the arrived
  // screen it's over, and which of its own screens is open: 'suggestions', or
  // a Photo Op Spot ('spot', whose id is `spotId`). 'back' is neither of them:
  // the stop again, where you left it. None of this is kept, so opening the
  // app again is back at the stop.
  const [lookingAt, setLookingAt] = useState(null)
  // Your Guide, while it's open over a stop: { page, startWith, opener }, the screen
  // it's over, one of its buttons if that's what was tapped to open it, and
  // what was tapped, to go back to after.
  const [guideOn, setGuideOn] = useState(null)
  const guide = useGuide()
  const closeGuide = useCallback(() => setGuideOn(null), [])
  function closeOverStop() {
    setChoosingOn(null)
    setLookingAt(null)
    setGuideOn(null)
  }

  // The page a journey will start on, while "Make a profile?" asks first.
  const [pendingStart, setPendingStart] = useState(null)
  // The same, while "End your current journey?" asks first.
  const [pendingSwitch, setPendingSwitch] = useState(null)
  // Looking back at a finished journey's Memory page, from My Journeys.
  const [revisitingMemory, setRevisitingMemory] = useState(false)

  // Where you are and which way you're facing, asked for once, as the app
  // opens (locationAccess.js). Mostly that's just the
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

  // Your trips (trips.js), newest first, kept on this device.
  const [trips, setTrips] = useState(() => tidyTrips(loadTrips()))

  useEffect(() => {
    storeTrips(trips)
  }, [trips])

  // The tab My Journeys is on, so it's still that one when you come back to
  // it. Leaving a journey partway turns it to Current, where the journey's
  // waiting, and finishing one to Completed.
  const [myTab, setMyTab] = useState(() => (progress ? 'current' : 'saved'))

  // The trip you're looking at, and the one in Trip Planner: { trip, before,
  // from }, as it is now, as it was when it was opened, and the page it was
  // opened from. It's kept here so it's still there after Add Journey, or
  // after a look at a journey in it. Then the day a journey's being added to.
  const [openTripId, setOpenTripId] = useState(null)
  const [planning, setPlanning] = useState(null)
  const [addingTo, setAddingTo] = useState(null)
  // Where you were going, while "Save your trip?" asks first.
  const [leavingPlanner, setLeavingPlanner] = useState(null)

  // Add to Trip says where it's put the journey, for a few seconds: { text,
  // tripId }.
  const [addedNote, setAddedNote] = useState(null)

  useEffect(() => {
    if (addedNote) {
      const timer = setTimeout(() => setAddedNote(null), ADDED_NOTE_TIME)
      return () => clearTimeout(timer)
    }
  }, [addedNote])

  // The journey picked on the Atlas, and whether its route's showing
  // (AtlasPage.jsx), so it's as you left it when you come back from a journey.
  const [atlasPick, setAtlasPick] = useState({ pickedId: null, withRoute: false })
  // Which of its tabs you're on, 'discover' or 'mine' (My Atlas).
  const [atlasTab, setAtlasTab] = useState('discover')

  // The countries, cities and places you've been to (travels.js).
  const [travels, setTravels] = useState(() => tidyTravels(loadTravels()))

  useEffect(() => {
    storeTravels(travels)
  }, [travels])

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

  // What's picked in Home's preferences (feedPrefs.js): kept on your profile,
  // or on this device until you have one, like the units.
  const [deviceFeedPrefs, setDeviceFeedPrefs] = useState(loadFeedPrefs)
  const hasProfile = profile !== null
  const keptFeedPrefs = hasProfile ? profile.feedPrefs : deviceFeedPrefs
  const feedPrefs = useMemo(() => tidyFeedPrefs(keptFeedPrefs), [keptFeedPrefs])

  useEffect(() => {
    storeFeedPrefs(deviceFeedPrefs)
  }, [deviceFeedPrefs])

  // `change` is what's changed, or a function that gives it from the
  // preferences as they are at that moment, or null for nothing (a place's name
  // comes a moment after it's picked, say, and by then it may have changed).
  const changeFeedPrefs = useCallback(
    (change) => {
      function changed(kept) {
        const prefs = tidyFeedPrefs(kept)
        return { ...prefs, ...(typeof change === 'function' ? change(prefs) : change) }
      }
      if (hasProfile) {
        setProfile((current) => current && { ...current, feedPrefs: changed(current.feedPrefs) })
      } else {
        setDeviceFeedPrefs(changed)
      }
    },
    [hasProfile],
  )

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
  // journeys still being tested show on Home and in Search (`shownJourneys`). The pages for what you've saved, started or
  // finished go by every journey, so nothing you've done goes missing.
  const [experimental, setExperimental] = useState(loadExperimental)
  // An event's journey goes from them when it's over (events.js), so they're
  // looked at again each new hour.
  const thisHour = new Date().setMinutes(0, 0, 0)
  const shownJourneys = useMemo(
    () => journeysToShow(allJourneys, experimental, thisHour),
    [allJourneys, experimental, thisHour],
  )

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
    setProfile(newProfile(name, units, feedPrefs))
  }

  // Everything on the profile goes, Home's preferences and their place with it,
  // but the units you'd picked stay.
  function deleteProfile() {
    setDeviceUnits(units)
    setDeviceFeedPrefs(null)
    setProfile(null)
    storeProgress(null)
    setProgress(null)
    setSaved([])
    setTrips([])
    setTravels(NO_TRAVELS)
    setMyTab('saved')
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
    closeOverStop()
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
      setMyTab('current')
      setPage(before)
    } else if (last) {
      setTrail(trail.slice(0, -1))
      showStep(journey, last.page, last.detourId, walk)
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
  // guardLeaving) gets the way to go on, and says whether it's asking. Trip
  // Planner's is leavePlanner.
  const leaveGuard = useRef(null)
  const guardLeaving = useCallback((guard) => {
    leaveGuard.current = guard
  }, [])

  function goToTab(tab) {
    if (leaveGuard.current?.(() => leaveForTab(tab))) {
      return
    }
    leavePlanner(() => leaveForTab(tab))
  }

  function leaveForTab(tab) {
    if (onJourney) {
      setProgress({ journeyId: journey.id, page, detourId: detour?.id ?? null, detoursTaken, trail, walk })
      setMyTab('current')
    }
    setAddedNote(null)
    keptScroll.current = {}
    setPage(tab)
  }

  // A new search from Home, so with nothing typed yet.
  function openSearch() {
    setSearchQuery('')
    delete keptScroll.current.search
    setPage('search')
  }

  // Home's preferences, with the place opened out to pick one if `atPlace`.
  const [prefsAtPlace, setPrefsAtPlace] = useState(false)
  function openFeedPrefs(atPlace = false) {
    setPrefsAtPlace(atPlace)
    setPage('feedPreferences')
  }

  function openJourney(chosen, from = 'home') {
    setJourneyId(chosen.id)
    setJourneyOpenedFrom(from)
    setAddedNote(null)
    setPage('seeJourney')
  }

  // Another tab on My Journeys.
  function changeMyTab(tab) {
    setAddedNote(null)
    setMyTab(tab)
  }

  // Start Again, on a journey you've finished: to Get Ready, as from the
  // journey's page, which is where ← goes back to (and its memory is). One
  // you're partway through again already is picked up instead.
  function startAgain(chosen) {
    if (underWay?.journeyId === chosen.id) {
      resumeJourney()
      return
    }
    setJourneyId(chosen.id)
    setJourneyOpenedFrom('myJourneys')
    setPage('getReady')
  }

  function openTrip(tripId) {
    setOpenTripId(tripId)
    setAddedNote(null)
    delete keptScroll.current.trip
    setPage('trip')
  }

  // Trip Planner, on one of your trips (less any journeys that aren't in the
  // app any more), or a new one, with a journey on its first day already if
  // it's from Add to Trip. ← goes back to the page it was opened from.
  function openPlanner(trip, from = 'myJourneys') {
    const before = {
      ...trip,
      days: trip.days.map((day) => ({ ...day, journeys: day.journeys.filter((entry) => journeyWithId(entry.journeyId)) })),
    }
    showPlanner({ trip: before, before, from })
  }

  function openNewTrip(journeyId = null) {
    const before = newTrip()
    const trip = journeyId ? withJourneys(before, before.days[0].id, [journeyId]) : before
    showPlanner({ trip, before, from: 'myJourneys' })
  }

  function showPlanner(plan) {
    setPlanning(plan)
    setAddedNote(null)
    delete keptScroll.current.tripPlanner
    setPage('tripPlanner')
  }

  // `change` is a function that gives the trip with something changed.
  const changeTrip = useCallback((change) => {
    setPlanning((plan) => {
      const trip = change(plan.trip)
      return trip === plan.trip ? plan : { ...plan, trip }
    })
  }, [])

  // Out of Trip Planner to anywhere else (`goOn`), from any of its pages: if
  // there's something to save, "Save your trip?" asks first.
  function leavePlanner(goOn) {
    const leave = () => {
      setPlanning(null)
      setLeavingPlanner(null)
      if (journeyOpenedFrom === 'tripPlanner') {
        setJourneyOpenedFrom('myJourneys')
      }
      goOn()
    }
    if (planning && JSON.stringify(planning.trip) !== JSON.stringify(planning.before)) {
      setLeavingPlanner(() => leave)
    } else {
      leave()
    }
  }

  // The trip in Trip Planner goes on My Trips, a new one at the top.
  function saveTrip() {
    setTrips(withTripSaved(trips, planning.trip))
    setMyTab('trips')
  }

  // SAVE AND EXIT.
  function saveAndExit() {
    if (!trips.some((each) => each.id === planning.trip.id)) {
      delete keptScroll.current.myJourneys
    }
    saveTrip()
    setPlanning(null)
    setPage('myJourneys')
  }

  // Add to Trip, on a saved journey, once the trip and the day are picked: a
  // `dayId` of null is a new day, on the end.
  function addToTrip(trip, dayId, journeyId) {
    const day = trip.days.find((each) => each.id === dayId) ?? newDay()
    const withItsDay = dayId ? trip : withDay(trip, day)
    const changed = withJourneys(withItsDay, day.id, [journeyId])
    const number = changed.days.findIndex((each) => each.id === day.id) + 1
    setTrips(trips.map((each) => (each.id === trip.id ? changed : each)))
    setAddedNote({ text: `Added to Day ${number} of ${tripTitle(trip)}`, tripId: trip.id })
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
    closeOverStop()
    setTrail([{ page: 'getReady', detourId: null }])
    setRevisitingMemory(false)
    setProgress(null)
    if (saveTo) {
      setProfile(withJourneyStarted(saveTo, journey.id))
    }
    setPage(firstPage)
  }

  // One of a journey's screens, on the detour it was on. If the journey's been
  // published again without its detours, it's the stop they branched off.
  function showStep(itsJourney, next, detourId, itsWalk) {
    const itsDetour = detourWithId(itsJourney, detourId, itsWalk)
    const gone = next === 'detours' ? !itsJourney.build.detours?.length : JOURNEY_PAGES[next] === null && !itsDetour
    setDetour(itsDetour)
    setPage(gone ? 'buildInfo' : next)
  }

  function resumeJourney() {
    setJourneyId(progress.journeyId)
    setDetoursTaken(progress.detoursTaken)
    setTrail(progress.trail ?? [])
    setWalk(progress.walk ?? walkBefore(progress))
    closeOverStop()
    setRevisitingMemory(false)
    showStep(journeyWithId(progress.journeyId), progress.page, progress.detourId, progress.walk)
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
    closeOverStop()
    setRevisitingMemory(false)
    setMyTab('completed')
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
    closeOverStop()
    if (myTab === 'current') {
      setMyTab('saved')
    }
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
    const started = withJourneyStarted(newProfile(name, units, feedPrefs), journey.id)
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
  // At a place Your Guide added, it's the stop you were on when you added it.
  const addedStop = (page === 'detour' || page === 'detourInfo') && detour?.added ? detour.added : null
  const here = onJourney ? (JOURNEY_PAGES[page] ?? addedStop?.part ?? 'build') : null
  const nextUp = here ? nextPart(journey, here, walk) : null

  // While You're Here, on a stop's arrived screen: what there is to do there
  // for whoever's picked in Home's preferences, and which of its screens is
  // open over the stop, if any.
  let hereStop = null
  if (onJourney && page.endsWith('Info') && !addedStop) {
    hereStop = page === 'detourInfo' ? detour : journey[here]
  }
  const whileHere = hereStop && suggestionsFor(journey, hereStop, feedPrefs)
  const looking = whileHere && lookingAt?.page === page ? lookingAt : null
  const photoSpot = whileHere?.rows.find((each) => each.id === looking?.spotId)
  const lookAt = (screen, spotId = null) => setLookingAt({ page, screen, spotId })
  const overStop = looking && looking.screen !== 'back' ? looking.screen : null

  // Your Guide, on every stop's screens and its detours': what it needs to
  // know about where you are (guide.js). Not at a place it added itself.
  let guideContext = null
  if (onJourney && page !== 'detours' && !addedStop) {
    const stop = JOURNEY_PAGES[page] ? journey[here] : detour
    // On a detour, you've been to the stop it branches off.
    const at = { part: here, arrived: page.endsWith('Info') || page === 'detour', via: page === 'detour' ? stop.name : undefined }
    guideContext = {
      journey,
      stop,
      at,
      walk,
      hours: hoursLeft(journey, at, walk),
      whileHere: suggestionsFor(journey, stop, feedPrefs),
      prefs: {
        who: feedPrefs.who,
        mood: feedPrefs.mood,
        pace: feedPrefs.pace,
        likes: [...(profile?.interests ?? []), ...(profile?.preferences ?? []), ...feedPrefs.preferences],
      },
    }
  }
  // Without it, there's nothing on the screen to open the guide with.
  const openGuide =
    GUIDE_JOURNEYS.includes(journey?.id) || import.meta.env.DEV
      ? (startWith = null) => setGuideOn({ page, startWith, opener: document.activeElement })
      : null
  const guideOpen = guideContext !== null && guideOn?.page === page

  // A change you've said yes to (guideChanges.js). A place it found is
  // somewhere to go now, like a detour, then on to where you were going.
  function applyChange({ walk: nextWalk, goTo }, place) {
    if (goTo === 'place') {
      const after = page.endsWith('Info') ? null : { page, detourId: detour?.id ?? null }
      const stop = stopFrom(place, { part: here }, after)
      goOn('detour', stop, withAdded(nextWalk, stop))
    } else if (goTo === 'finish') {
      finishJourney()
    } else if (goTo) {
      goOn(goTo, detour, nextWalk)
    } else {
      setWalk(nextWalk)
      setGuideOn(null)
    }
  }

  // On from a place it added: to where you were going when you added it.
  function leaveAdded() {
    const { after } = addedStop
    if (after) {
      goOn(after.page, detourWithId(journey, after.detourId, walk))
    } else if (nextUp) {
      goOn(nextUp)
    } else {
      finishJourney()
    }
  }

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
    whileHere,
    cameBack: looking?.screen === 'back',
    onSeeSuggestions: () => lookAt('suggestions'),
    onOpenGuide: openGuide,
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
  } else if (overStop) {
    // While You're Here: the suggestions, then a Photo Op Spot, each with ←
    // to the one before. Resume Journey is the stop again.
    const step = stepText(journey, hereStop, hereStop.arrivedHeading, walkStep(here))
    if (overStop === 'spot') {
      content = (
        <PhotoSpotPage
          spot={photoSpot}
          returnsTo={step}
          onResume={() => lookAt('back')}
          onBack={() => lookAt('suggestions', photoSpot.id)}
        />
      )
    } else {
      content = (
        <SuggestionsPage
          stop={hereStop}
          kicker={step}
          whileHere={whileHere}
          fromSpot={looking.spotId}
          onOpenSpot={(id) => lookAt('spot', id)}
          onBack={() => lookAt('back')}
        />
      )
    }
  } else if (page === 'profile') {
    content = (
      <ProfilePage
        profile={profile}
        journeys={allJourneys}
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
          setExperimental(chosenExperimental)
          setPage('profile')
        }}
        onClose={() => setPage('profile')}
      />
    )
  } else if (page === 'myJourneys') {
    content = (
      <MyJourneysPage
        tab={myTab}
        onTab={changeMyTab}
        keptScroll={keptScroll}
        profile={profile}
        journeys={allJourneys}
        progress={underWay}
        where={underWay ? whereLeftOff(underWay, journeyWithId(underWay.journeyId)) : null}
        saved={saved}
        trips={trips}
        onResume={resumeJourney}
        onOpenJourney={(chosen) => openJourney(chosen, 'myJourneys')}
        onToggleSaved={toggleSaved}
        onStartAgain={startAgain}
        onBrowse={() => setPage('home')}
        onCreateProfile={createProfile}
        onNewTrip={openNewTrip}
        onOpenTrip={(trip) => openTrip(trip.id)}
        onEditTrip={openPlanner}
        onDeleteTrip={(trip) => setTrips(trips.filter((each) => each.id !== trip.id))}
        onAddToTrip={addToTrip}
      />
    )
  } else if (page === 'trip' && trips.some((trip) => trip.id === openTripId)) {
    const trip = trips.find((each) => each.id === openTripId)
    content = (
      <TripPage
        trip={trip}
        journeys={allJourneys}
        keptScroll={keptScroll}
        onOpenJourney={(chosen) => openJourney(chosen, 'trip')}
        onEdit={() => openPlanner(trip, 'trip')}
        onBack={() => {
          setMyTab('trips')
          setPage('myJourneys')
        }}
      />
    )
  } else if (page === 'tripPlanner' && planning) {
    content = (
      <TripPlannerPage
        trip={planning.trip}
        blankName={untitledName(trips, planning.trip)}
        journeys={allJourneys}
        keptScroll={keptScroll}
        onChange={changeTrip}
        onAddJourney={(dayId) => {
          setAddingTo(dayId)
          setPage('addJourney')
        }}
        onOpenJourney={(chosen) => openJourney(chosen, 'tripPlanner')}
        onSave={saveAndExit}
        onBack={() => leavePlanner(() => setPage(planning.from))}
      />
    )
  } else if (page === 'addJourney' && planning) {
    // The day's journeys go on it as they're added, but like everything in
    // Trip Planner, only for good with SAVE AND EXIT.
    const index = planning.trip.days.findIndex((day) => day.id === addingTo)
    content = (
      <AddJourneyPage
        dayName={`Day ${index + 1} · ${dayTitles(planning.trip.days)[index]}`}
        there={planning.trip.days[index].journeys.map((entry) => entry.journeyId)}
        savedJourneys={saved.map(journeyWithId).filter(Boolean).reverse()}
        journeys={shownJourneys}
        onAdd={(journeyIds) => {
          changeTrip((trip) => withJourneys(trip, addingTo, journeyIds))
          setPage('tripPlanner')
        }}
        onBack={() => setPage('tripPlanner')}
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
  } else if (addedStop) {
    // A place Your Guide added.
    const { after } = addedStop
    const onward = after?.page ?? nextUp
    const nextStop = onward === 'detour' ? detourWithId(journey, after.detourId, walk) : journey[onward]
    content = (
      <AddedStopPage
        stop={detour}
        arrived={page === 'detourInfo'}
        nextStop={nextStop}
        onImHere={() => goOn('detourInfo')}
        onContinue={leaveAdded}
        onBack={goBack}
        onStopJourney={stopJourney}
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
        onOpenGuide={openGuide}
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
        onOpenGuide={openGuide}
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
    // it was opened from. Opened from Trip Planner, going on with the journey
    // is leaving the trip, so it might need saving first.
    content = (
      <JourneyPage
        journey={journey}
        saved={saved.includes(journey.id)}
        onToggleSaved={() => toggleSaved(journey.id)}
        onClose={() => setPage(journeyOpenedFrom)}
        onGetReady={() => leavePlanner(() => setPage('getReady'))}
        onResume={() => leavePlanner(resumeJourney)}
        onViewMemory={() => leavePlanner(viewMemory)}
        completed={journeyRecord?.timesCompleted > 0}
        // Only if it's this journey that was left partway.
        underWay={underWay?.journeyId === journey.id ? whereLeftOff(underWay, journey) : null}
      />
    )
  } else if (page === 'search') {
    content = (
      <SearchPage
        journeys={shownJourneys}
        query={searchQuery}
        onQueryChange={setSearchQuery}
        saved={saved}
        keptScroll={keptScroll}
        onSelect={(chosen) => openJourney(chosen, 'search')}
        onToggleSaved={toggleSaved}
        onBack={() => setPage('home')}
      />
    )
  } else if (page === 'feedPreferences') {
    content = (
      <FeedPreferences
        prefs={feedPrefs}
        startAtPlace={prefsAtPlace}
        onChange={changeFeedPrefs}
        onDone={() => setPage('home')}
      />
    )
  } else if (page === 'atlas') {
    content = (
      <AtlasPage
        journeys={shownJourneys}
        pickedId={atlasPick.pickedId}
        withRoute={atlasPick.withRoute}
        onChange={setAtlasPick}
        onOpenJourney={(chosen) => openJourney(chosen, 'atlas')}
        tab={atlasTab}
        onTab={setAtlasTab}
        travels={travels}
        onChangeTravels={setTravels}
      />
    )
  } else {
    content = (
      <HomePage
        journeys={shownJourneys}
        prefs={feedPrefs}
        onChangePrefs={changeFeedPrefs}
        saved={saved}
        onSelect={openJourney}
        onToggleSaved={toggleSaved}
        onSearch={openSearch}
        onOpenPrefs={openFeedPrefs}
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
    askingAccess ||
    guideOpen ||
    showStopConfirmation ||
    showSkipDetour ||
    pendingStart !== null ||
    pendingSwitch !== null ||
    leavingPlanner !== null

  // Each screen's own, as two of them can be over a stop's arrived screen.
  let screenKey = page
  if (choosingOn === page) {
    screenKey = `${page}:choose`
  } else if (overStop) {
    screenKey = `${page}:${overStop}`
  }

  // On a phone this is the whole screen. On a laptop it's drawn as a phone
  // in the middle of the window — see the bottom of App.css.

  return (
    // Metric or imperial, for every page and box (units.js).
    <UnitsContext value={units}>
      <div className="phone">
        {/* Keyed by page so each screen starts scrolled to the top. Inert while
            a box is up over it, so nothing behind can be tapped or tabbed to,
            and the same goes for the navbar. */}
        <div className="screen" key={screenKey} inert={boxOpen}>
          {content}
        </div>

        {/* My Journeys is marked while you're away from a journey you're on. */}
        <NavBar
          current={navbarTab}
          onNavigate={goToTab}
          journeyGoing={underWay !== null && !onJourney}
          inert={boxOpen}
        />

        {/* Always there, so a screen reader says what turns up in it. */}
        <div className="addedNote" role="status">
          {addedNote && (
            <div className="addedNoteBox">
              <p>{addedNote.text}</p>
              <button onClick={() => openTrip(addedNote.tripId)}>See Trip</button>
            </div>
          )}
        </div>

        {guideOpen && (
          <GuideSheet
            guide={guide}
            context={guideContext}
            startWith={guideOn.startWith}
            opener={guideOn.opener}
            onClose={closeGuide}
            onApply={applyChange}
          />
        )}

        {leavingPlanner && (
          <SaveTripPrompt
            onSave={() => {
              saveTrip()
              leavingPlanner()
            }}
            onDontSave={leavingPlanner}
            onStay={() => setLeavingPlanner(null)}
          />
        )}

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
              startJourney(pendingStart, newProfile(name, units, feedPrefs))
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

export default App
