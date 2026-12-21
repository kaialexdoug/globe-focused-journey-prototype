import { useEffect, useRef, useState } from 'react'

import { BeforeGoCheck, BeforeGoPoints } from './BeforeYouGo.jsx'
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ChevronRightIcon,
  EffortIcon,
  InfoIcon,
  NavigateIcon,
  RouteIcon,
  SlidersIcon,
  TicketIcon,
  WalkIcon,
} from './Icons.jsx'
import PromptBox from './PromptBox.jsx'
import RouteMapScreen from './RouteMapScreen.jsx'
import GettingThere from './GettingThere.jsx'
import TodaysHours from './TodaysHours.jsx'
import WeatherReport from './WeatherReport.jsx'
import { sectionsOf } from './beforeYouGoSections.js'
import { eventNow } from './events.js'
import { metersAway, useHere } from './distance.js'
import { journeyPlaceName } from './journeyPlaces.js'
import { RIDE_WORDS, durationText, journeyHours, metersText, rideTotals, walkingTotals } from './journeyTimes.js'
import { canMapRoute } from './mapPins.js'
import { forecastSummary, lookUpConditions, savedConditions } from './weather.js'
import { useUnits } from './units.js'

// Get Ready, from GET READY FOR YOUR JOURNEY on the journey's page, before
// the journey begins, laid out after the developer's mockup (10 Dec 2026):
// - the journey's own photo, in a box with rounded corners, above the title
//   (the developer's request, 10 Dec 2026);
// - the journey's name as the title (it was "Get Ready for Your Journey"
//   until 11 Dec 2026, the developer's call);
// - how long the journey takes, how far it is on foot, and how hard;
// - the weather where it starts (weather.js), in a box of its own
//   (WeatherReport.jsx): a summary from now until the journey would end,
//   the temperature now, sunrise and sunset, and the next 24 hours under
//   HOURLY WEATHER;
// - Hours & closures and Transportation & parking from Before You Go
//   (BeforeYouGo.jsx), each opening on its own. On journeys with a chart of
//   their places' hours (`openingHours`), Hours & closures shows just
//   today's hours, live (TodaysHours.jsx), instead of the full write-up;
// - PREVIEW ROUTE, the map of the stops filling the screen
//   (RouteMapScreen.jsx), and, on the journeys being readied for it
//   (`editable`), EDIT JOURNEY, which for now just says it's coming soon;
// - on a journey made around an event (events.js), whether it's on today,
//   over the weather, and TICKETS; and on one inside a place with a marked
//   route of its own (VenueWay.jsx), VENUE MAP, the place's own, in place of
//   PREVIEW ROUTE;
// - and BEGIN JOURNEY.
//
// Just looking at it starts nothing: the journey only begins with BEGIN
// JOURNEY, which goes to the way to the first stop, with I'M HERE there for
// when you're already at it. (From 9 to 11 Dec 2026, within a kilometer of
// the first stop it went straight to the stop, arrived, but where you are is
// only roughly known: in the Twin Cities that can put you downtown, by the
// Minneapolis journey's first stop, so it skipped the way there for the
// developer's dad.) Only if where you are isn't known does "Are you at the
// starting point?" ask (StartPointPrompt, below). `onBegin` gets the screen
// to begin on: the way to the first stop ('departure'), or from that box,
// the first stop, arrived ('departureInfo').

// How hard the journey is, as bars on its effort icon.
const EFFORT_LEVELS = { Easy: 1, Moderate: 2, Active: 3 }

function GetReadyPage({ journey, onBack, onBegin }) {
  const units = useUnits()
  const here = useHere()
  const metersToStart = metersAway(here, journey)
  const [askingWhere, setAskingWhere] = useState(false)
  const [previewing, setPreviewing] = useState(false)
  const [editSoon, setEditSoon] = useState(false)
  const previewRef = useRef(null)
  const point = journey.departure.mapPoint
  const [conditions, setConditions] = useState(() => (point ? savedConditions(point) : null))
  const [failed, setFailed] = useState(!point)
  // Goes up by one each time TRY AGAIN is pressed, to look it up again.
  const [tries, setTries] = useState(0)

  useEffect(() => {
    if (!point) {
      return undefined
    }
    let current = true
    // Asked even when the weather's already on the page: if it was kept from
    // the last few minutes, this just gives the same back. (Stopping here
    // instead could leave the page checking forever, if the weather came in
    // after the page first looked for it, but before this.)
    lookUpConditions(point)
      .then((found) => {
        if (current) setConditions(found)
      })
      .catch(() => {
        if (current) setFailed(true)
      })
    return () => {
      current = false
    }
  }, [point, tries])

  function begin() {
    if (metersToStart === null) {
      setAskingWhere(true)
    } else {
      onBegin('departure')
    }
  }

  // Back to "Checking today's weather…", and look again.
  function tryAgain() {
    setFailed(false)
    setTries((count) => count + 1)
  }

  // Back from the map, to PREVIEW ROUTE.
  function closePreview() {
    setPreviewing(false)
    previewRef.current?.focus()
  }

  const place = journeyPlaceName(journey)
  const hours = journeyHours(journey)
  const walking = walkingTotals(journey)
  const ride = rideTotals(journey)
  const summary = conditions ? forecastSummary(conditions, hours, units) : null
  const canPreview = canMapRoute(journey)
  const event = journey.event ? eventNow(journey) : null

  return (
    <div className="stepPage getReadyPage">
      {/* No logo, as on the journey's own screens. */}
      <div className="stepBar noLogo">
        <button className="stepBack hasLabel" onClick={onBack} aria-label="Back to the journey">
          <ArrowLeftIcon />
          Back
        </button>
      </div>

      {/* The journey's own photo, the first on its Home card. */}
      <img
        className="readyHero"
        src={journey.photo}
        alt={journey.photoAlt ?? ''}
        style={{ objectPosition: journey.photoPosition }}
      />

      <h1 className="stepTitle">{journey.name}</h1>

      {/* How long it takes, and how hard it is. */}
      <div className="readyWalk">
        <div className="readyWalkItem">
          <WalkIcon className="readyWalkIcon" />
          <div>
            <p className="readyWalkValue">About {durationText(hours * 60)}</p>
            <p className="readyWalkSub">
              {metersText(walking.meters, units)} on foot
              {ride && ` · ${metersText(ride.meters, units)} by ${RIDE_WORDS[ride.modes.includes('driving') ? 'driving' : ride.modes[0]]}`}
            </p>
          </div>
        </div>
        <div className="readyWalkItem">
          <EffortIcon className="readyWalkIcon isEffort" level={EFFORT_LEVELS[journey.difficulty] ?? 1} />
          <div>
            <p className="readyWalkSub">Effort</p>
            <p className="readyWalkValue">{journey.difficulty}</p>
          </div>
        </div>
      </div>

      {event && (
        <div className="readyNotice" role="status">
          <TicketIcon className="readyNoticeIcon" />
          <div>
            <p className="readyNoticeTitle">{event.title}</p>
            <p className="readyNoticeText">{event.text}</p>
          </div>
        </div>
      )}

      {conditions ? (
        <WeatherReport
          conditions={conditions}
          summary={summary}
          heading={`Current conditions for ${place}`}
          place={place}
          units={units}
        />
      ) : failed ? (
        // With TRY AGAIN in the middle, under the words.
        <div className="readyNotice isUnknown" role="status">
          <InfoIcon className="readyNoticeIcon" />
          <div>
            <p className="readyNoticeTitle">Couldn’t get today’s weather</p>
            <p className="readyNoticeText">Have a look at the sky, and the forecast, before you set off.</p>
          </div>
          {point && (
            <button className="readyRetry" onClick={tryAgain}>
              Try Again
            </button>
          )}
        </div>
      ) : (
        <p className="readyLoading" role="status">
          Checking today’s weather…
        </p>
      )}

      <ReadyFolds journey={journey} />

      {(canPreview || journey.editable || journey.venue || event?.tickets) && (
        <div className="readyActions">
          {canPreview && (
            <button ref={previewRef} className="readyAction" onClick={() => setPreviewing(true)}>
              <RouteIcon className="readyActionIcon" />
              Preview Route
            </button>
          )}
          {journey.venue && (
            <a className="readyAction" href={journey.venue.map} target="_blank" rel="noopener noreferrer">
              <RouteIcon className="readyActionIcon" />
              Venue Map
            </a>
          )}
          {event?.tickets && (
            <a className="readyAction" href={journey.event.tickets} target="_blank" rel="noopener noreferrer">
              <TicketIcon className="readyActionIcon" />
              Tickets
            </a>
          )}
          {journey.editable && (
            <button className="readyAction" onClick={() => setEditSoon(true)}>
              <SlidersIcon className="readyActionIcon" />
              Edit Journey
            </button>
          )}
        </div>
      )}

      <button className="introBtn readyStart" onClick={begin}>
        Begin Journey
        <ArrowRightIcon />
      </button>

      {askingWhere && (
        <StartPointPrompt
          stop={journey.departure}
          onImHere={() => {
            setAskingWhere(false)
            onBegin('departureInfo')
          }}
          onDirections={() => {
            setAskingWhere(false)
            onBegin('departure')
          }}
          onCancel={() => setAskingWhere(false)}
        />
      )}

      {previewing && <RouteMapScreen journey={journey} onDone={closePreview} />}

      {editSoon && (
        <PromptBox
          title="Editing journeys is coming soon"
          text="Soon you’ll be able to change this journey’s steps to suit your day."
          onDismiss={() => setEditSoon(false)}
        >
          <button className="introBtn" onClick={() => setEditSoon(false)}>
            OK
          </button>
        </PromptBox>
      )}
    </div>
  )
}

// Hours & closures and Transportation & parking, from Before You Go in the
// Details tab (BeforeYouGo.jsx): a plain line each, with its symbol and a
// chevron, that opens on its own to show the same points (or, for Hours &
// closures on a journey with an hours chart, today's hours, live), and the
// note to check them. Only the ones the journey has something for.
function ReadyFolds({ journey }) {
  const { beforeYouGo } = journey
  const [openKeys, setOpenKeys] = useState([])
  const sections = sectionsOf(beforeYouGo, ['restrictions', 'getting'])
  if (sections.length === 0) {
    return null
  }

  function toggle(key) {
    setOpenKeys((keys) => (keys.includes(key) ? keys.filter((each) => each !== key) : [...keys, key]))
  }

  return (
    <ul className="readyFolds">
      {sections.map(({ key, title, Icon }) => {
        const isOpen = openKeys.includes(key)
        return (
          <li key={key} className={isOpen ? 'readyFold isOpen' : 'readyFold'}>
            <h2 className="readyFoldHeading">
              <button
                className="readyFoldToggle"
                onClick={() => toggle(key)}
                aria-expanded={isOpen}
                aria-controls={`ready-${key}`}
              >
                <Icon className="readyFoldIcon" />
                <span className="readyFoldTitle">{title}</span>
                <ChevronRightIcon className="readyFoldChevron" />
              </button>
            </h2>
            {/* Opens out smoothly (the routeFold classes in App.css). */}
            <div className={isOpen ? 'routeFold isOpen' : 'routeFold'} id={`ready-${key}`} inert={!isOpen}>
              <div className="routeFoldInner">
                <div className="readyFoldBody">
                  {key === 'restrictions' && journey.openingHours ? (
                    <TodaysHours journey={journey} />
                  ) : key === 'getting' && journey.transport ? (
                    <GettingThere journey={journey} />
                  ) : (
                    <BeforeGoPoints points={beforeYouGo[key]} />
                  )}
                  <BeforeGoCheck checked={beforeYouGo.checked} />
                </div>
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

// "Are you at the starting point?", from BEGIN JOURNEY when where you are
// isn't known (location off, refused, or not found yet): I'M HERE (straight
// to the first stop, arrived) or GET DIRECTIONS (the way there). CANCEL,
// tapping outside or Escape stays on Get Ready, with nothing started.
function StartPointPrompt({ stop, onImHere, onDirections, onCancel }) {
  return (
    <PromptBox
      title="Are you at the starting point?"
      text={`We can’t tell where you are right now. The journey starts at ${stop.name}.`}
      onDismiss={onCancel}
    >
      <button className="introBtn startPointHere" onClick={onImHere}>
        I’m Here – Begin Journey
        <ArrowRightIcon />
      </button>
      <button className="introBtn isGhost hasIcon" onClick={onDirections}>
        <NavigateIcon />
        Get Directions
      </button>
      <button className="backBtn" onClick={onCancel}>
        Cancel
      </button>
    </PromptBox>
  )
}

export default GetReadyPage
