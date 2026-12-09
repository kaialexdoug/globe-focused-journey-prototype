import { useEffect, useState } from 'react'

import { ArrowLeftIcon, ArrowRightIcon, EffortIcon, InfoIcon, NavigateIcon, WalkIcon } from './Icons.jsx'
import PromptBox from './PromptBox.jsx'
import WeatherReport from './WeatherReport.jsx'
import { metersAway, useHere } from './distance.js'
import { journeyPlaceName } from './journeyPlaces.js'
import { durationText, journeyHours, metersText, rideTotals, walkingTotals } from './journeyTimes.js'
import { forecastSummary, lookUpConditions, savedConditions } from './weather.js'
import { useUnits } from './units.js'

// Get Ready, from GET READY FOR YOUR JOURNEY on the journey's page, before
// the journey begins: today's conditions where the journey starts
// (weather.js), so you know what to expect. The temperature now, sunrise and
// sunset, the next 24 hours an hour at a time, and a summary of the weather
// from now until the journey would end (all in WeatherReport.jsx). Then how
// long it takes and how hard it is, and BEGIN JOURNEY.
//
// Just looking at it starts nothing: the journey only begins with BEGIN
// JOURNEY. Within a kilometer of the first stop, that goes straight to it,
// arrived, and further away, to the way there. Only if where you are isn't
// known does "Are you at the starting point?" ask (StartPointPrompt, below).
// `onBegin` gets the screen to begin on: the first stop, arrived
// ('departureInfo'), or the way there ('departure').

// How hard the journey is, as bars on its effort icon.
const EFFORT_LEVELS = { Easy: 1, Moderate: 2, Active: 3 }

// How close to the first stop counts as being there already. Where you are
// is only roughly known (distance.js), so it's generous.
const NEAR_START_METERS = 1000

function GetReadyPage({ journey, onBack, onBegin }) {
  const units = useUnits()
  const here = useHere()
  const metersToStart = metersAway(here, journey)
  const [askingWhere, setAskingWhere] = useState(false)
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
      onBegin(metersToStart <= NEAR_START_METERS ? 'departureInfo' : 'departure')
    }
  }

  // Back to "Checking today's weather…", and look again.
  function tryAgain() {
    setFailed(false)
    setTries((count) => count + 1)
  }

  const place = journeyPlaceName(journey)
  const hours = journeyHours(journey)
  const walking = walkingTotals(journey)
  const ride = rideTotals(journey)
  const summary = conditions ? forecastSummary(conditions, hours, units) : null

  return (
    <div className="stepPage getReadyPage">
      {/* No logo, as on the journey's own screens. */}
      <div className="stepBar noLogo">
        <button className="stepBack hasLabel" onClick={onBack} aria-label="Back to the journey">
          <ArrowLeftIcon />
          Back
        </button>
      </div>

      <h1 className="stepTitle">Get Ready for Your Journey</h1>
      <p className="stepText">Today’s conditions for {place}</p>

      {conditions ? (
        <WeatherReport conditions={conditions} summary={summary} place={place} units={units} />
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

      {/* How long it takes, and how hard it is. */}
      <div className="readyWalk">
        <div className="readyWalkItem">
          <WalkIcon className="readyWalkIcon" />
          <div>
            <p className="readyWalkValue">About {durationText(hours * 60)}</p>
            <p className="readyWalkSub">
              {metersText(walking.meters, units)} on foot
              {ride && ` · ${metersText(ride.meters, units)} by ${ride.modes.includes('driving') ? 'car' : 'train'}`}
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
    </div>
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
