import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'

import DistanceAway from './DistanceAway.jsx'
import Header from './Header.jsx'
import JourneyFacts from './JourneyFacts.jsx'
import PhotoSlider from './PhotoSlider.jsx'
import { distanceParts } from './distance.js'
import { arrangeFeed, countWithin, nearestJourney, withinText } from './feedOrder.js'
import { hasFeedPrefs, hasPicks, NO_PICKS } from './feedPrefs.js'
import { ArrowRightIcon, BookmarkIcon, PreferencesIcon, SearchIcon, SolidPinIcon } from './Icons.jsx'
import { townAndCountry } from './journeyStops'
import { useUnits } from './units.js'
import { useFeedPlace } from './useFeedPlace.js'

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
// feedPrefs.js), from the symbol at the top left, which opens their page
// (FeedPreferences.jsx).
function HomePage({
  journeys,
  prefs,
  onChangePrefs,
  saved,
  onSelect,
  onToggleSaved,
  onSearch,
  onOpenPrefs,
  positionRef,
}) {
  const feedRef = useRef(null)
  const units = useUnits()
  const nearby = prefs.mode === 'nearby'

  // With Nearby looking from where you are, that's looked up as the app opens.
  useFeedPlace(prefs, onChangePrefs, false)

  const shown = useMemo(() => arrangeFeed(journeys, prefs, units), [journeys, prefs, units])

  // Back to the journey you were on, before it's drawn, so the first one
  // doesn't flash up on the way. A different feed (from the preferences, say)
  // starts from the top, with the closest or the best match.
  const order = shown.map((journey) => journey.id).join(' ')
  useLayoutEffect(() => {
    if (positionRef.current.order !== order) {
      positionRef.current = { order, index: 0 }
    }
    feedRef.current.scrollTop = positionRef.current.index * feedRef.current.clientHeight
  }, [order, positionRef])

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
    positionRef.current.index = Math.round(scrollTop / clientHeight)
  }

  const hasPrefs = hasFeedPrefs(prefs)

  return (
    <div className={shown.length === 0 ? 'homePage isEmpty' : 'homePage'}>
      <Header />
      <button
        className="feedCorner isLeft"
        onClick={() => onOpenPrefs()}
        aria-label={hasPrefs ? 'Feed preferences, some chosen' : 'Feed preferences'}
      >
        <span className="feedCornerIcon">
          <PreferencesIcon />
          {/* Something's picked that changes the feed. */}
          {hasPrefs && <span className="feedCornerDot" aria-hidden="true"></span>}
        </span>
        <span className="feedCornerName">Preferences</span>
      </button>
      <button className="feedCorner isRight" onClick={onSearch} aria-label="Search journeys">
        <span className="feedCornerIcon">
          <SearchIcon />
        </span>
        <span className="feedCornerName">Search</span>
      </button>

      <div className="feed" ref={feedRef} onScroll={rememberPosition}>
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
            onPickPlace={() => onOpenPrefs(true)}
          />
        )}
      </div>
    </div>
  )
}

// In place of the journeys, when there aren't any: on Nearby without a place to
// look from, without a journey close enough to it, or with none of the close
// ones fitting what's picked; or on Discover, without an event on. It says
// which, and the two best things to do about it, the first in orange.
function EmptyFeed({ journeys, prefs, units, onChangePrefs, onPickPlace }) {
  const discover = { label: 'See Discover', act: () => onChangePrefs({ mode: 'discover' }) }
  let title = 'Where should we look?'
  let text = 'Pick a place to see the journeys near it.'
  let ways = []

  // Discover only runs out with Events only picked.
  if (prefs.mode === 'discover') {
    title = 'No events just now'
    text = prefs.when
      ? 'None of the events here are on then. Try another day, or see every journey.'
      : 'There aren’t any on at the moment. New ones will turn up here.'
    ways = [{ label: 'See Every Journey', act: () => onChangePrefs({ events: false }) }]
  } else if (prefs.place.point) {
    const distance = withinText(prefs.within, units)
    const leftOut = countWithin(journeys, prefs, units)
    const picky = hasPicks(prefs)
    const nearest = nearestJourney(journeys, prefs, units)
    const away = nearest && Object.values(distanceParts(nearest.meters, units)).join(' ')

    if (leftOut > 0) {
      title = 'Nothing nearby fits your picks'
      text =
        leftOut === 1
          ? `There’s a journey within ${distance}, but it doesn’t fit everything you picked.`
          : `There are ${leftOut} journeys within ${distance}, but none fit everything you picked.`
      if (nearest) {
        text += ` The nearest that does is ${away} away.`
      }
    } else {
      title = `Nothing within ${distance}`
      text = 'There aren’t any journeys close to here yet.'
      if (nearest) {
        text = `The nearest journey to ${prefs.place.area ?? 'here'}${picky ? ' that fits your picks' : ''} is ${away} away.`
      }
    }

    if (nearest?.reachedBy) {
      ways.push({
        label: `Look Within ${withinText(nearest.reachedBy, units)}`,
        act: () => onChangePrefs({ within: nearest.reachedBy }),
      })
    }
    if (leftOut > 0 || (picky && !nearest?.reachedBy)) {
      ways.push({ label: 'Clear My Picks', act: () => onChangePrefs(NO_PICKS) })
    }
  }
  if (ways.length === 0) {
    ways.push({ label: 'Choose a Location', act: onPickPlace })
  }
  if (prefs.mode === 'nearby') {
    ways.push(discover)
  }

  return (
    <div className="feedEmpty">
      <img src={cranePicture} alt="" />
      <h2>{title}</h2>
      <p>{text}</p>
      {ways.slice(0, 2).map(({ label, act }, index) => (
        <button key={label} className={index === 0 ? 'introBtn' : 'introBtn isGhost'} onClick={act}>
          {label}
        </button>
      ))}
    </div>
  )
}

export default HomePage
