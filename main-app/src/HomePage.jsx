import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'

import DistanceAway from './DistanceAway.jsx'
import FeedPreferences from './FeedPreferences.jsx'
import Header from './Header.jsx'
import JourneyFacts from './JourneyFacts.jsx'
import PhotoSlider from './PhotoSlider.jsx'
import { distanceParts } from './distance.js'
import { arrangeFeed, nearestJourney, withinText } from './feedOrder.js'
import { hasFeedPrefs } from './feedPrefs.js'
import { ArrowRightIcon, BookmarkIcon, PreferencesIcon, SearchIcon, SolidPinIcon } from './Icons.jsx'
import { townAndCountry } from './journeyStops'
import { useUnits } from './units.js'

import cranePicture from './assets/origami/crane-peach.webp'

// Home is a feed: the journeys, one screen at a time, after the feed's mockup.
// The logo, search and the preferences stay at the top, over the photo, which
// swipes left and right through the journey's photos and its stops'
// (PhotoSlider.jsx, with its dots under the logo). Lower down, the photo fades
// into the page (white, or dark in dark mode) and ends there, and on the page:
// where it is (in a bubble), its name with the bookmark beside it, what it's
// about, its three facts, and Unfold This Journey. `positionRef` remembers
// which one you were on, so you come back to it after opening a journey or
// going to another tab. Tapping anywhere on one opens it. Its button is there
// to make that obvious, and for the keyboard; its click reaches the card too.
// The bookmark's click stops short of the card, so saving a journey doesn't
// open it.
//
// Which journeys, and in what order, is down to the preferences (`prefs`,
// feedPrefs.js), from the symbol at the top left (FeedPreferences.jsx). While
// they're open the feed still scrolls, and tapping it puts them away rather
// than opening a journey.
function HomePage({ journeys, prefs, onChangePrefs, saved, onSelect, onToggleSaved, onSearch, positionRef }) {
  const feedRef = useRef(null)
  const units = useUnits()
  const nearby = prefs.mode === 'nearby'

  const [prefsOpen, setPrefsOpen] = useState(false)
  // What's open in the preferences (FeedPreferences.jsx).
  const [showing, setShowing] = useState(null)
  function openPrefs(what = null) {
    setShowing(what)
    setPrefsOpen(true)
  }
  const closePrefs = useCallback(() => {
    setShowing(null)
    setPrefsOpen(false)
  }, [])

  const shown = useMemo(() => arrangeFeed(journeys, prefs, units), [journeys, prefs, units])

  // Before it's drawn, so the first journey doesn't flash up on the way.
  useLayoutEffect(() => {
    feedRef.current.scrollTop = positionRef.current * feedRef.current.clientHeight
  }, [positionRef])

  // A different feed starts from the top, with the best match first.
  const order = shown.map((journey) => journey.id).join(' ')
  const orderRef = useRef(order)
  useLayoutEffect(() => {
    if (orderRef.current !== order) {
      orderRef.current = order
      feedRef.current.scrollTop = 0
    }
  }, [order])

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

  // With the preferences open, a tap on the feed puts them away: the panel, and
  // the sheet if one's open. (The buttons when there's nothing to show still do
  // what they say.)
  function putAway(event) {
    if (!prefsOpen || event.target.closest('.feedEmpty button')) {
      return
    }
    event.preventDefault()
    event.stopPropagation()
    closePrefs()
  }

  const classes = ['homePage', prefsOpen && 'isChoosing', shown.length === 0 && 'isEmpty'].filter(Boolean)
  const hasPrefs = hasFeedPrefs(prefs)

  return (
    <div className={classes.join(' ')}>
      <Header />
      <button
        className="feedCorner isLeft"
        onClick={() => openPrefs()}
        aria-label={hasPrefs ? 'Feed preferences, some chosen' : 'Feed preferences'}
        inert={prefsOpen}
      >
        <PreferencesIcon />
        {/* Something's picked that changes the feed. */}
        {hasPrefs && <span className="feedCornerDot" aria-hidden="true"></span>}
      </button>
      <button className="feedCorner isRight" onClick={onSearch} aria-label="Search journeys" inert={prefsOpen}>
        <SearchIcon />
      </button>

      <div className="feed" ref={feedRef} onScroll={rememberPosition} onClickCapture={putAway}>
        {shown.map((journey, index) => (
          <div key={journey.id} className="feedCard" onClick={() => onSelect(journey)}>
            <PhotoSlider className="feedPhoto" journey={journey} first={index === 0} remember />
            <div className="feedInfo">
              <div className="feedPlaceRow">
                <p className="feedPlace">
                  <SolidPinIcon />
                  {townAndCountry(journey.location)}
                </p>
                {/* On Nearby, from the place it looks from. */}
                <DistanceAway journey={journey} className="feedAway" away from={nearby ? prefs.place.point : null} />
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
        {shown.length === 0 && (
          <EmptyFeed
            journeys={journeys}
            prefs={prefs}
            units={units}
            onChangePrefs={onChangePrefs}
            onPickPlace={() => openPrefs('place')}
          />
        )}
      </div>

      <FeedPreferences
        isOpen={prefsOpen}
        showing={showing}
        prefs={prefs}
        onShow={setShowing}
        onChange={onChangePrefs}
        onClose={closePrefs}
      />
    </div>
  )
}

// In place of the journeys, when there aren't any: on Nearby without a place to
// look from, or without a journey close enough to it. It says which, and what
// to do about it.
function EmptyFeed({ journeys, prefs, units, onChangePrefs, onPickPlace }) {
  let title = 'Where should we look?'
  let text = 'Pick a place to see the journeys near it.'
  let label = 'Choose a Location'
  let act = onPickPlace

  if (prefs.place.point) {
    const nearest = nearestJourney(journeys, prefs, units)
    title = `Nothing within ${withinText(prefs.within, units)}`
    text = 'There aren’t any journeys close to here yet.'
    if (nearest) {
      const { value, unit } = distanceParts(nearest.meters, units)
      text = `The nearest journey to ${prefs.place.area ?? 'here'} is ${value} ${unit} away.`
      if (nearest.reachedBy) {
        label = `Look Within ${withinText(nearest.reachedBy, units)}`
        act = () => onChangePrefs({ within: nearest.reachedBy })
      }
    }
  }

  return (
    <div className="feedEmpty">
      <img src={cranePicture} alt="" />
      <h2>{title}</h2>
      <p>{text}</p>
      <button className="introBtn" onClick={act}>
        {label}
      </button>
      <button className="introBtn isGhost" onClick={() => onChangePrefs({ mode: 'discover' })}>
        See Discover
      </button>
    </div>
  )
}

export default HomePage
