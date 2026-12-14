import { useEffect, useMemo, useRef, useState } from 'react'

import { SectionHeader } from './Header.jsx'
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CameraIcon,
  CheckIcon,
  ChevronRightIcon,
  ClockIcon,
  CloseIcon,
  CulinaryIcon,
  HeartIcon,
  InteractiveIcon,
  NavigateIcon,
  ParthenonIcon,
  PinIcon,
  RestroomIcon,
  RouteIcon,
  StarIcon,
} from './Icons.jsx'
import LiveMap from './LiveMap.jsx'
import Narration from './Narration.jsx'
import PhotoScreen from './PhotoScreen.jsx'
import StopWeather from './StopWeather.jsx'
import { MAPS_API_KEY } from './config.js'
import { PARTS } from './journeyOrder.js'
import { detourAddsText, stayText } from './journeyTimes.js'
import { locationAllowed } from './locationAccess.js'
import { narrationFor } from './storyThread.js'
import { isImperial, toMiles, toYards, useUnits, YARDS_UP_TO } from './units.js'

// The two screens every stop on the journey uses, and the Detours page for a
// stop with detours. Each one is filled in from the cards in journeyStops.js.

// "Two short side trips", "one more detour", and so on.
const NUMBER_WORDS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine']

function numberWord(count) {
  return NUMBER_WORDS[count] ?? String(count)
}

// A stop: its photo across the top, with ← (back to the screen before) and
// SKIP → (past the rest of this step) in its top corners, then its heading
// and which step of the journey it is ("Discovery · Step 2 of 5"), its label
// and its name. What to do there (`children`) is under that, and scrolls,
// with a small END JOURNEY under its main button (unless the screen has an
// END JOURNEY button of its own: `endLink`). A detour isn't one of the
// journey's steps, so it just says Detour. Off the journey's order, the step
// is which stop of the walk it is (`step`, journeyOrder.js), not of the
// journey.
function StopScreen({
  className,
  journey,
  stop,
  heading,
  label,
  step: walkStep,
  endLink = true,
  onBack,
  onSkip,
  onStopJourney,
  children,
}) {
  const index = journey.route.indexOf(stop)
  const step = walkStep ?? index + 1
  const kicker = index === -1 ? heading : `${heading} · Step ${step} of ${journey.route.length}`

  return (
    <PhotoScreen
      className={className}
      photo={stop.photo}
      photoAlt={stop.photoAlt}
      photoPosition={stop.photoPosition}
      kicker={kicker}
      label={label}
      title={stop.name}
      onBack={onBack}
      onSkip={onSkip}
      skipLabel={index === -1 ? 'Skip this detour' : 'Skip this step'}
    >
      {children}
      {endLink && <EndJourney onStopJourney={onStopJourney} />}
    </PhotoScreen>
  )
}

// END JOURNEY, small and quiet under a screen's main button. "End your
// journey?" asks first (StopConfirmation.jsx).
export function EndJourney({ onStopJourney }) {
  return (
    <button className="backBtn pageEndLink endJourney" onClick={onStopJourney}>
      End Journey
    </button>
  )
}

// The same route in Google Maps itself (its app, if it's on the phone), with
// turn-by-turn directions. Google Maps finds where you are on its own.
function googleMapsUrl(stop) {
  const params = new URLSearchParams({ api: '1', destination: stop.mapPlace, travelmode: stop.travelMode })
  return `https://www.google.com/maps/dir/?${params}`
}

// The simpler map, Google's embedded one: the route from where you were
// when it opened, without following you. For stops without an exact spot on
// their card, and whenever the live map can't load. `children` go on top of
// the map, like Open in Google Maps on a stop's directions screen, and on
// top of the placeholder while it loads, so they can be used straight away.
function EmbedMap({ stop, children }) {
  const [origin, setOrigin] = useState(null)
  // No location (not allowed when the app opened, unavailable, or too slow)
  // still gets a map: just the stop on its own, without directions to it.
  const [locationFailed, setLocationFailed] = useState(() => !locationAllowed() || !('geolocation' in navigator))

  useEffect(() => {
    if (!locationAllowed() || !('geolocation' in navigator)) {
      return
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setOrigin({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        })
      },
      () => setLocationFailed(true),
      { timeout: 10000 },
    )
  }, [])

  const place = encodeURIComponent(stop.mapPlace)
  let mapSrc = null
  if (origin) {
    mapSrc = `https://www.google.com/maps/embed/v1/directions?key=${MAPS_API_KEY}&origin=${origin.lat},${origin.lng}&destination=${place}&mode=${stop.travelMode}`
  } else if (locationFailed) {
    mapSrc = `https://www.google.com/maps/embed/v1/place?key=${MAPS_API_KEY}&q=${place}`
  }

  if (!mapSrc) {
    // The same size as the map, so nothing jumps when it arrives.
    return (
      <div className="mapPlaceholder">
        <span role="status">Loading your location and map…</span>
        {children}
      </div>
    )
  }

  return (
    <>
      {locationFailed && <p className="mapNote">We couldn't find your location — here's {stop.name}.</p>}
      <div className="mapContainer">
        <iframe
          title={`Map to ${stop.name}`}
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          src={mapSrc}
        ></iframe>
        {children}
      </div>
    </>
  )
}

// Getting there: the stop, then a map from wherever you are to it, with a
// small Open in Google Maps in its top corner, for following it in Google
// Maps itself, then I'M HERE. The map's the live one, following you, if the
// stop's card has its exact spot (and it loads). Above the map, the weather
// there (StopWeather.jsx), for a stop with its exact spot. The photo is
// shorter here than on other stop screens, and the map takes whatever room is
// left, so it all fits on the screen without scrolling (see App.css). Off the
// journey's order, its label ("Your next stop" or "Your last stop") and step
// come from the walk (journeyOrder.js) instead of the stop's card.
export function DirectionsPage({ journey, stop, label, step, onImHere, onBack, onSkip, onStopJourney }) {
  const [liveFailed, setLiveFailed] = useState(false)
  const live = Boolean(stop.mapPoint) && !liveFailed
  const weather = Boolean(stop.mapPoint)

  const mapsLink = (
    <a className="mapsOverlay" href={googleMapsUrl(stop)} target="_blank" rel="noopener noreferrer">
      <NavigateIcon />
      Open in Google Maps
    </a>
  )

  return (
    <StopScreen
      className="directionsPage"
      journey={journey}
      stop={stop}
      heading={stop.directionsHeading}
      label={label ?? stop.directionsLabel}
      step={step}
      onBack={onBack}
      onSkip={onSkip}
      onStopJourney={onStopJourney}
    >
      {/* A new one for each stop (the key), folded and with its own place. */}
      {weather && <StopWeather key={stop.id} journey={journey} stop={stop} />}
      {live ? (
        <LiveMap stop={stop} onFail={() => setLiveFailed(true)}>
          {mapsLink}
        </LiveMap>
      ) : (
        <EmbedMap stop={stop}>{mapsLink}</EmbedMap>
      )}

      <button className="introBtn" onClick={onImHere}>
        I’m Here
        <ArrowRightIcon />
      </button>
    </StopScreen>
  )
}

// What the narration screen says about detours still to take, if any:
// a stop's own (with a `detoursNote` on its card, like Toki no Kane), or, on
// a detour, the others from the same stop.
function detourOffer(stop, detoursLeft, detoursFrom) {
  if (!detoursLeft || detoursLeft.length === 0) {
    return null
  }
  const left = detoursLeft.length
  if (stop.detoursNote) {
    return {
      label: left === 1 ? 'Optional detour' : 'Optional detours',
      text: stop.detoursNote,
      skip: `Or you can skip ${left === 1 ? 'it' : 'them'} and keep going.`,
    }
  }
  return {
    label: left === 1 ? 'One more detour' : 'More detours',
    text:
      left === 1
        ? `There’s one more detour from ${detoursFrom.name}, if you’re up for it.`
        : `There are ${numberWord(left)} more detours from ${detoursFrom.name}, if you’re up for it.`,
    skip: `Or skip ${left === 1 ? 'it' : 'them'} and head back to the route.`,
  }
}

// The suggested time to spend at a stop, after its narration: a guide for
// planning the day, worded so it doesn't hurry anyone.
function StayCard({ stop }) {
  return (
    <div className="startCard stayCard">
      <p className="startCardLabel">Suggested time here</p>
      <div className="startCardRow">
        <ClockIcon />
        <div>
          <p className="startCardName isTime">{stayText(stop)}</p>
          <p className="startCardNote">Just a guide for planning your day. There’s no rush.</p>
        </div>
      </div>
    </div>
  )
}

// While you're here (`whileHere` on a stop, 14 Dec 2026, the developer's
// request), under the suggested time: the bridge from the story to the stop
// itself. Things to do here and a way to make a memory of it, written for the
// kind of journey it is (a couple's, a family's, friends', one person's), then
// somewhere to eat or drink nearby and the nearest restrooms. Each is a
// sentence or two (or a list of them); any a stop doesn't have is left out,
// and so is the whole card if it has none. Choosing these for each traveller,
// rather than for the journey, is for later.
const WHILE_HERE = [
  { key: 'do', label: 'Things to do', RowIcon: InteractiveIcon },
  { key: 'memory', label: 'Make a memory', RowIcon: HeartIcon },
  { key: 'food', label: 'Food & drink', RowIcon: CulinaryIcon },
  { key: 'restroom', label: 'Restrooms', RowIcon: RestroomIcon },
]

function WhileHereCard({ whileHere }) {
  const rows = WHILE_HERE.filter(({ key }) => whileHere?.[key]?.length > 0)
  if (rows.length === 0) {
    return null
  }
  return (
    <div className="startCard whileHere">
      <p className="startCardLabel">While you’re here</p>
      <ul className="whileHereList">
        {rows.map(({ key, label, RowIcon }) => (
          <li key={key} className="whileHereRow">
            <RowIcon />
            <div>
              <p className="whileHereLabel">{label}</p>
              {[whileHere[key]].flat().map((text) => (
                <p key={text} className="whileHereText">
                  {text}
                </p>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

// About how far a nearby spot is: "about 350 m away", or "about 1.5 km away".
// In imperial, "about 400 yd away", or "about 0.9 mi away" from a quarter of
// a mile.
function distanceText(meters, units) {
  if (isImperial(units)) {
    const yards = toYards(meters)
    if (yards < YARDS_UP_TO) {
      return `about ${Math.max(50, Math.round(yards / 50) * 50)} yd away`
    }
    return `about ${Math.round(toMiles(meters) * 10) / 10} mi away`
  }
  if (meters < 1000) {
    return `about ${Math.max(50, Math.round(meters / 50) * 50)} m away`
  }
  return `about ${Math.round(meters / 100) / 10} km away`
}

// What kind of spot a nearby one is (`kind`), after the V2 handoff's three
// groups: a photo spot or view, somewhere to eat or drink, or a museum or
// monument. It's a small tag on the spot's photo (or before its name, in the
// simple list). A spot without a `kind` has no tag.
const NEARBY_KINDS = {
  photo: { label: 'Photo spot', Icon: CameraIcon },
  food: { label: 'Food & drink', Icon: CulinaryIcon },
  culture: { label: 'Museums & culture', Icon: ParthenonIcon },
}

function NearbyKind({ kind }) {
  const each = NEARBY_KINDS[kind]
  if (!each) {
    return null
  }
  return (
    <span className="nearbyKind">
      <each.Icon />
      {each.label}
    </span>
  )
}

// Interesting spots close to a stop (`nearby` on its card), after the
// suggested time: each one's name, how far it is, and what it is.
//
// If every spot has a photo and its exact spot (`photo` and `mapPoint`, as on
// the Waseda, Miami Beach and Nassau journeys), each is a card with
// directions to it (NearbyCard), and only one card's map is open at a time.
// Otherwise it's a simple list.
function NearbySpots({ spots }) {
  const units = useUnits()
  const [openSpot, setOpenSpot] = useState(null)
  const asCards = spots.every((spot) => spot.photo && spot.mapPoint)

  return (
    <div className="nearby">
      <p className="startCardLabel">{spots.length === 1 ? 'Interesting spot nearby' : 'Interesting spots nearby'}</p>
      {asCards ? (
        <div className="nearbyCards">
          {spots.map((spot) => (
            <NearbyCard
              key={spot.name}
              spot={spot}
              open={openSpot === spot.name}
              onToggle={() => setOpenSpot(openSpot === spot.name ? null : spot.name)}
            />
          ))}
        </div>
      ) : (
        <ul className="nearbyList">
          {spots.map((spot) => (
            <li key={spot.name}>
              <NearbyKind kind={spot.kind} />
              <p className="nearbyName">
                {spot.name} <span className="nearbyDistance">{distanceText(spot.meters, units)}</span>
              </p>
              <p className="nearbyNote">{spot.note}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

// A nearby spot as a card, like a small one from Journeys for You: its photo,
// with its name and how far it is along the bottom, then what it is. SEE
// DIRECTIONS opens the live map under it, from wherever you are to the spot
// (or the embedded map, if the live one can't load), and HIDE DIRECTIONS
// closes it again. Open in Google Maps is there too, for turn-by-turn
// directions. Like a stop's map, each opening counts as a Google map load.
function NearbyCard({ spot, open, onToggle }) {
  const units = useUnits()
  const mapRef = useRef(null)
  const [liveFailed, setLiveFailed] = useState(false)
  // The spot as the maps take a stop: somewhere to walk to. Kept the same
  // between renders, so the live map doesn't start again.
  const place = useMemo(() => ({ ...spot, travelMode: 'walking' }), [spot])

  // Brought into view when it opens, as it can open below the screen.
  useEffect(() => {
    if (open) {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      mapRef.current?.scrollIntoView({ block: 'nearest', behavior: reduceMotion ? 'auto' : 'smooth' })
    }
  }, [open])

  const distance = distanceText(spot.meters, units)

  return (
    <div className="nearbyCard">
      <div className="nearbyCardPhoto">
        <img src={spot.photo} alt={spot.photoAlt ?? ''} style={{ objectPosition: spot.photoPosition }} loading="lazy" />
        <NearbyKind kind={spot.kind} />
        <p className="nearbyCardName">{spot.name}</p>
        <p className="nearbyCardDistance">
          <PinIcon />
          {distance[0].toUpperCase() + distance.slice(1)}
        </p>
      </div>
      <p className="nearbyCardNote">{spot.note}</p>
      <div className="nearbyCardActions">
        <button
          className={open ? 'nearbyDirections isOpen' : 'nearbyDirections'}
          onClick={onToggle}
          aria-expanded={open}
        >
          {open ? 'Hide Directions' : 'See Directions'}
          <ChevronRightIcon />
        </button>
        <a className="nearbyMapsLink" href={googleMapsUrl(place)} target="_blank" rel="noopener noreferrer">
          <NavigateIcon />
          Open in Google Maps
        </a>
      </div>
      {open && (
        <div className="nearbyMap" ref={mapRef}>
          {liveFailed ? <EmbedMap stop={place} /> : <LiveMap stop={place} onFail={() => setLiveFailed(true)} />}
        </div>
      )}
    </div>
  )
}

// How much longer the detours on offer would make the day: "Adds about 45 min".
function DetourAdds({ detours }) {
  return (
    <p className="detourAdds">
      <ClockIcon />
      {detourAddsText(detours)}
    </p>
  )
}

// Being there: the stop again, then its narration, the suggested time to
// spend there, and any interesting spots nearby. If there are detours to offer (`detoursLeft`, the ones not
// taken yet), they come next, saying how much time they'd add, with CONTINUE
// underneath for skipping them. On a detour, `detoursFrom` is the stop the
// detours belong to. The last stop says Finish Journey instead of Continue
// (`continueLabel`).
export function ArrivedPage({
  journey,
  stop,
  detoursLeft,
  detoursFrom,
  onSeeDetours,
  continueLabel = 'Continue',
  onContinue,
  nextStop,
  onChooseStop,
  standardOrder = true,
  step,
  onBack,
  onSkip,
  onStopJourney,
}) {
  const offer = onSeeDetours ? detourOffer(stop, detoursLeft, detoursFrom) : null

  return (
    <StopScreen
      className="arrivedPage"
      journey={journey}
      stop={stop}
      heading={stop.arrivedHeading}
      label={stop.arrivedLabel}
      step={step}
      endLink={!onChooseStop}
      onBack={onBack}
      onSkip={onSkip}
      onStopJourney={onStopJourney}
    >
      {/* Without the Thread once you've gone off the journey's order. */}
      <Narration paragraphs={narrationFor(stop, { standardOrder })} />

      {stop.stayMinutes && <StayCard stop={stop} />}

      <WhileHereCard whileHere={stop.whileHere} />

      {stop.nearby?.length > 0 && <NearbySpots spots={stop.nearby} />}

      {offer && (
        <>
          <div className="detourCard">
            <p className="startCardLabel">{offer.label}</p>
            <p className="detourCardText">{offer.text}</p>
            <DetourAdds detours={detoursLeft} />
            <button className="introBtn isGhost" onClick={onSeeDetours}>
              {detoursLeft.length === 1 ? 'See Detour' : 'See Detours'}
              <ArrowRightIcon />
            </button>
          </div>
          <p className="detourSkip">{offer.skip}</p>
        </>
      )}

      <button className="introBtn" onClick={onContinue}>
        {continueLabel}
        <ArrowRightIcon />
      </button>

      {/* Where CONTINUE goes, then, on the journeys made for it, CHOOSE NEXT
          STOP and END JOURNEY side by side (11 Dec 2026). */}
      {nextStop && (
        <p className="nextStopLine">
          Next stop: <strong>{nextStop.name}</strong>
        </p>
      )}
      {onChooseStop && (
        <div className="readyActions nextStopActions">
          <button className="readyAction" onClick={onChooseStop}>
            <RouteIcon className="readyActionIcon" />
            Choose Next Stop
          </button>
          <button className="readyAction" onClick={onStopJourney}>
            <CloseIcon className="readyActionIcon" />
            End Journey
          </button>
        </div>
      )}
    </StopScreen>
  )
}

// CHOOSE NEXT STOP, from a stop's arrived screen: every stop of the journey,
// in its order. The recommended one (where CONTINUE goes) has a star and
// RECOMMENDED; the one you're at says YOU'RE HERE, and ones you've been to
// VISITED, both greyed out; ones skipped can still be chosen. Tapping a stop
// marks it in orange, and DONE (grey until then) goes to its directions.
// Choosing any but the recommended one leaves the Thread out for the rest of
// the run (App.jsx). ← goes back to the arrived screen, with nothing changed.
// Detours aren't listed: they're still offered at their own stop.
export function ChooseStopPage({ journey, here, walk, recommended, onDone, onBack }) {
  const [chosen, setChosen] = useState(null)

  return (
    <div className="detoursPage chooseStopPage">
      {/* No logo, as it's during a journey. */}
      <div className="stepBar noLogo">
        <button className="stepBack hasLabel" onClick={onBack}>
          <ArrowLeftIcon />
          Back
        </button>
      </div>
      <div className="pageBody">
        <SectionHeader text="Choose Next Stop" />
        <p className="detoursIntro">Where to next? The recommended stop is the one the journey would take you to.</p>

        <ul className="chooseStopList">
          {PARTS.map((part) => {
            const stop = journey[part]
            const isHere = part === here
            const visited = !isHere && walk.visited.includes(part)
            const skipped = !isHere && !visited && walk.skipped.includes(part)
            const isChosen = chosen === part
            let className = 'chooseStop'
            if (isHere || visited) className += ' isDone'
            if (isChosen) className += ' isChosen'
            return (
              <li key={part}>
                <button
                  className={className}
                  disabled={isHere || visited}
                  aria-pressed={isChosen}
                  onClick={() => setChosen(part)}
                >
                  <img
                    className="chooseStopPhoto"
                    src={stop.photo}
                    alt=""
                    style={{ objectPosition: stop.photoPosition }}
                  />
                  <span className="chooseStopText">
                    <span className="chooseStopName">{stop.name}</span>
                    <span className="chooseStopTags">
                      {part === recommended && (
                        <span className="chooseStopTag isRecommended">
                          <StarIcon className="chooseStopTagIcon" />
                          Recommended
                        </span>
                      )}
                      {isHere && <span className="chooseStopTag">You’re here</span>}
                      {visited && (
                        <span className="chooseStopTag">
                          <CheckIcon className="chooseStopTagIcon" />
                          Visited
                        </span>
                      )}
                      {skipped && <span className="chooseStopTag">Skipped</span>}
                    </span>
                  </span>
                </button>
              </li>
            )
          })}
        </ul>

        <button className="introBtn chooseStopDone" disabled={!chosen} onClick={() => onDone(chosen)}>
          Done
          <ArrowRightIcon />
        </button>
      </div>
    </div>
  )
}

// The detours you can take from a stop, each with its photo, what it's
// about, how much time it adds, and TAKE THIS DETOUR. Ones already taken on
// this run of the journey (their ids are in `done`) are greyed out. CONTINUE
// skips the rest, as SKIP → does at the top. ← goes back to the screen before.
export function DetoursPage({ from, done, onTakeDetour, onContinue, onBack, onSkip, onStopJourney }) {
  const count = from.detours.length
  const anyTaken = from.detours.some((detour) => done.includes(detour.id))

  let intro
  if (count === 1) {
    intro = `A short side trip from ${from.name}, if you’re curious.`
  } else {
    const howMany = numberWord(count)
    intro = `${howMany[0].toUpperCase() + howMany.slice(1)} short side trips from ${from.name}. `
    intro += count === 2 ? 'Take one, both, or neither.' : 'Take as many as you like, or none.'
  }

  return (
    <div className="detoursPage">
      {/* No logo, as it's during a journey. */}
      <div className="stepBar noLogo">
        <button className="stepBack hasLabel" onClick={onBack}>
          <ArrowLeftIcon />
          Back
        </button>
        <button className="stepSkip" onClick={onSkip} aria-label="Skip the detours">
          Skip
          <ArrowRightIcon />
        </button>
      </div>
      <div className="pageBody">
        <SectionHeader text="Detours" />
        <p className="detoursIntro">{intro}</p>

        {from.detours.map((detour) => {
          const taken = done.includes(detour.id)
          return (
            <div key={detour.id} className={taken ? 'detourOption isTaken' : 'detourOption'}>
              <div className="detourOptionPhoto">
                <img src={detour.photo} alt={detour.photoAlt} style={{ objectPosition: detour.photoPosition }} />
                {taken && <p className="detourTakenTag">✓ VISITED</p>}
                <h2 className="heroTitle">{detour.name}</h2>
              </div>
              <div className="detourOptionBody">
                <p className="detourOptionTeaser">{detour.teaser}</p>
                {!taken && <DetourAdds detours={[detour]} />}
                {taken ? (
                  <button className="introBtn isDone" disabled>
                    Detour Taken
                  </button>
                ) : (
                  <button className="introBtn" onClick={() => onTakeDetour(detour)}>
                    Take This Detour
                    <ArrowRightIcon />
                  </button>
                )}
              </div>
            </div>
          )
        })}

        <p className="detourSkip">{anyTaken ? 'Or head back to the route.' : 'Or skip the detours and keep going.'}</p>
        <button className="introBtn isGhost" onClick={onContinue}>
          Continue
          <ArrowRightIcon />
        </button>

        <EndJourney onStopJourney={onStopJourney} />
      </div>
    </div>
  )
}
