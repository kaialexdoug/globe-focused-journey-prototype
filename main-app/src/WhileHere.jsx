import { useCallback, useLayoutEffect, useMemo, useRef, useState } from 'react'

import EmbedMap from './EmbedMap.jsx'
import {
  AccessibilityIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  BinocularsIcon,
  CalendarIcon,
  CameraIcon,
  ChevronRightIcon,
  ClockIcon,
  CoupleIcon,
  CulinaryIcon,
  DollarIcon,
  FamilyIcon,
  HeartIcon,
  HiddenGemIcon,
  InfoIcon,
  InteractiveIcon,
  LotusIcon,
  NavigateIcon,
  PinIcon,
  PlusIcon,
  SparkleIcon,
  SunIcon,
  ToriiIcon,
  WalkIcon,
} from './Icons.jsx'
import LiveMap from './LiveMap.jsx'
import PhotoScreen from './PhotoScreen.jsx'
import { googleMapsUrl } from './googleMaps.js'
import { durationText, metersText } from './journeyTimes.js'
import { inUnits } from './measureText.js'
import { useUnits } from './units.js'
import { CATEGORIES, monthChecked } from './whileHere.js'

// While You're Here, the bridge from a stop's story to the stop itself, after
// the handoff of 18 Dec 2026 (whileHere.js has what's in it, and how it's
// picked). It's a card on the stop's arrived screen, and two screens over it:
// the suggestions, and a Photo Op Spot, with the way to it. They open on top
// of the stop (App.jsx), so where you are on the journey never changes, and
// Resume Journey goes back to it just as it was.

const ICONS = {
  lookCloser: BinocularsIcon,
  hiddenDiscovery: HiddenGemIcon,
  culturalMoment: ToriiIcon,
  quietMoment: LotusIcon,
  momentTogether: CoupleIcon,
  familyMission: FamilyIcon,
  exploreMore: WalkIcon,
  photoSpot: CameraIcon,
  photoMemory: InteractiveIcon,
  memoryKeeping: HeartIcon,
  tasteLocal: CulinaryIcon,
  takeABreak: SunIcon,
  goodToKnow: InfoIcon,
  happening: CalendarIcon,
}

// The Unfold Suggestion: its name, with a sparkle, then the suggestion.
function Lead({ lead }) {
  const units = useUnits()
  return (
    <>
      <p className="hereLeadLabel">
        <SparkleIcon />
        Unfold Suggestion
      </p>
      <p className="hereLeadText">{inUnits(lead.body, units)}</p>
    </>
  )
}

// How far to trust what's here: when it was checked, or that it's one of the
// old tips, which nobody has been through yet.
function CheckedNote({ checked }) {
  return (
    <p className="beforeGoCheck hereChecked">
      <InfoIcon className="beforeGoCheckIcon" />
      <span>
        {checked
          ? `Checked ${monthChecked(checked)}. Hours and rules can change, so look again before a special trip.`
          : 'We’re still checking these tips, so look up hours and prices before you go.'}
      </span>
    </p>
  )
}

// The card on a stop's arrived screen, under the suggested time: the Unfold
// Suggestion, and View Suggestions if there's anything more. A stop with only
// practical things (somewhere to eat, the restrooms) just has them here. When
// you come back from the suggestions (`cameBack`), the screen's where you left
// it, at this card, rather than at its top.
export function WhileHereCard({ whileHere, cameBack, onOpen }) {
  const units = useUnits()
  const cardRef = useRef(null)
  const { lead, rows, checked } = whileHere

  useLayoutEffect(() => {
    if (cameBack) {
      cardRef.current.scrollIntoView({ block: 'center' })
      cardRef.current.querySelector('button')?.focus({ preventScroll: true })
    }
  }, [cameBack])

  return (
    <section className="startCard whileHere" ref={cardRef}>
      <h2 className="hereHeading">While you’re here</h2>
      {lead ? (
        <>
          <Lead lead={lead} />
          {rows.length > 0 && (
            <button className="hereView" onClick={onOpen}>
              View Suggestions
              <ChevronRightIcon />
            </button>
          )}
        </>
      ) : (
        <>
          <ul className="herePlain">
            {rows.map(({ id, category, body }) => {
              const RowIcon = ICONS[category]
              return (
                <li key={id}>
                  <RowIcon />
                  <div>
                    <p className="hereRowName">{CATEGORIES[category].label}</p>
                    <p className="hereText">{inUnits(body, units)}</p>
                  </div>
                </li>
              )
            })}
          </ul>
          <CheckedNote checked={checked} />
        </>
      )}
    </section>
  )
}

// A line about a suggestion that's worth its own symbol: when, how much, or
// getting about. Only there if we know it.
function Fact({ FactIcon, text }) {
  const units = useUnits()
  return (
    <p className="hereFact">
      <FactIcon />
      <span>{inUnits(text, units)}</span>
    </p>
  )
}

// A suggestion under View Suggestions: its category, and what it is, with a
// plus that opens it out. A Photo Op Spot has a whole screen to itself, so it
// has a chevron, and goes there instead.
function SuggestionRow({ suggestion, rowRef, onOpenSpot }) {
  const units = useUnits()
  const [isOpen, setIsOpen] = useState(false)
  const { id, category, title, body, time, cost, access } = suggestion
  const RowIcon = ICONS[category]
  const isSpot = category === 'photoSpot'
  const EndIcon = isSpot ? ChevronRightIcon : PlusIcon

  return (
    <li className={isOpen ? 'hereRow isOpen' : 'hereRow'} ref={rowRef}>
      <h3 className="hereRowHeading">
        <button
          className="hereRowToggle"
          onClick={isSpot ? () => onOpenSpot(id) : () => setIsOpen(!isOpen)}
          aria-expanded={isSpot ? undefined : isOpen}
          aria-controls={isSpot ? undefined : `here-${id}`}
        >
          <RowIcon className="hereRowIcon" />
          <span className="hereRowWords">
            <span className="hereRowName">{CATEGORIES[category].label}</span>
            <span className="hereRowTitle">{title}</span>
          </span>
          <EndIcon className={isSpot ? 'hereRowEnd' : 'hereRowEnd isPlus'} />
        </button>
      </h3>
      {!isSpot && (
        // Opens out smoothly (the routeFold classes in App.css).
        <div className={isOpen ? 'routeFold isOpen' : 'routeFold'} id={`here-${id}`} inert={!isOpen}>
          <div className="routeFoldInner">
            <div className="hereRowBody">
              <p className="hereText">{inUnits(body, units)}</p>
              {time && <Fact FactIcon={ClockIcon} text={time} />}
              {cost && <Fact FactIcon={DollarIcon} text={cost} />}
              {access && <Fact FactIcon={AccessibilityIcon} text={access} />}
            </div>
          </div>
        </div>
      )}
    </li>
  )
}

// View Suggestions: the same stop (its photo, step and name), with the Unfold
// Suggestion and the rest of what's here. ← goes back to the stop. Back from
// a Photo Op Spot (`fromSpot`, its id), it's at that row.
export function SuggestionsPage({ stop, kicker, whileHere, fromSpot, onOpenSpot, onBack }) {
  const { lead, rows, checked } = whileHere
  const spotRow = useRef(null)

  useLayoutEffect(() => {
    if (spotRow.current) {
      spotRow.current.scrollIntoView({ block: 'center' })
      spotRow.current.querySelector('button').focus({ preventScroll: true })
    }
  }, [])

  return (
    <PhotoScreen
      className="suggestionsPage"
      photo={stop.photo}
      photoAlt={stop.photoAlt}
      photoPosition={stop.photoPosition}
      kicker={kicker}
      title={stop.name}
      onBack={onBack}
    >
      <section className="startCard whileHere">
        <h2 className="hereHeading">While you’re here</h2>
        <div className="hereLeadBox">
          <Lead lead={lead} />
        </div>
        <ul className="hereRows">
          {rows.map((row) => (
            <SuggestionRow
              key={row.id}
              suggestion={row}
              rowRef={row.id === fromSpot ? spotRow : null}
              onOpenSpot={onOpenSpot}
            />
          ))}
        </ul>
      </section>
      <CheckedNote checked={checked} />
    </PhotoScreen>
  )
}

// What a Photo Op Spot says about taking the photo, in order (its `guide`).
const GUIDE = [
  { key: 'stand', label: 'Stand here' },
  { key: 'face', label: 'Face' },
  { key: 'frame', label: 'Frame' },
  { key: 'camera', label: 'Camera' },
  { key: 'light', label: 'Best light' },
  { key: 'access', label: 'Access' },
]

// How to take the photo, in a card that opens, like the ones in Before You Go
// (BeforeYouGo.jsx): only for whoever wants it. It starts open on a spot with
// no map, where it's all there is to say where to stand.
function SpotTips({ spot }) {
  const units = useUnits()
  const { guide, place } = spot
  const [isOpen, setIsOpen] = useState(!place)

  return (
    <section className={isOpen ? 'beforeGoCard spotTips isOpen' : 'beforeGoCard spotTips'}>
      <h2 className="beforeGoHeading">
        <button
          className="beforeGoToggle"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-controls="spotTips"
        >
          <CameraIcon className="beforeGoIcon" />
          <span className="spotTipsWords">
            <span className="spotTipsTitle">How to take this photo</span>
            <span className="spotTipsHint">Angle, framing and the best light</span>
          </span>
          <ChevronRightIcon className="beforeGoChevron" />
        </button>
      </h2>
      {/* Opens out smoothly (the routeFold classes in App.css). */}
      <div className={isOpen ? 'routeFold isOpen' : 'routeFold'} id="spotTips" inert={!isOpen}>
        <div className="routeFoldInner">
          <dl className="spotGuide">
            {GUIDE.filter(({ key }) => guide[key]).map(({ key, label }) => (
              <div key={key}>
                <dt>{label}</dt>
                <dd>{inUnits(guide[key], units)}</dd>
              </div>
            ))}
            {place && (
              <div>
                <dt>Where the pin’s from</dt>
                <dd>
                  {place.from}, {monthChecked(place.checked)}.
                </dd>
              </div>
            )}
          </dl>
        </div>
      </div>
    </section>
  )
}

// "2:14 PM", kept on one line.
const timeNow = () => new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }).replace(' ', '\u00a0')

// The way to a Photo Op Spot: the live map, from where you are to the exact
// spot to stand (not the stop), how far that is, and the last of the way in
// words. How far comes from Google as the map opens, from where you are then,
// and is only there if it does: with no location, or no way on foot, the map
// shows the spot, and the words and Open in Google Maps do the rest.
function SpotMap({ spot }) {
  const units = useUnits()
  const { name, point, approach } = spot.place
  const [liveFailed, setLiveFailed] = useState(false)
  // The route once it's known: { meters, minutes, at }, or 'none'.
  const [route, setRoute] = useState(null)

  // For the maps, a place like a stop. The same one each time, or the live map
  // would start again.
  const place = useMemo(
    () => ({
      name: `the ${name.toLowerCase()}`,
      mapName: name,
      photo: spot.photo.src,
      mapPlace: `${point.lat},${point.lng}`,
      mapPoint: point,
      travelMode: 'walking',
    }),
    [name, point, spot],
  )
  const keepRoute = useCallback((found) => setRoute(found ? { ...found, at: timeNow() } : 'none'), [])

  const mapsLink = (
    <a className="mapsOverlay" href={googleMapsUrl(place)} target="_blank" rel="noopener noreferrer">
      <NavigateIcon />
      Open in Google Maps
    </a>
  )

  return (
    <section>
      <h2 className="spotWhere">
        <PinIcon />
        <span>Where to stand: {name}</span>
      </h2>
      {liveFailed ? (
        <EmbedMap stop={place}>{mapsLink}</EmbedMap>
      ) : (
        <LiveMap stop={place} onFail={() => setLiveFailed(true)} onRoute={keepRoute} twoFingers>
          {mapsLink}
        </LiveMap>
      )}
      <div role="status">
        {route === 'none' && (
          <p className="spotRouteNote">We couldn’t find a way there on foot from where you are, so here’s the spot itself.</p>
        )}
        {route && route !== 'none' && (
          <>
            <p className="spotRoute">
              <WalkIcon />
              About {durationText(route.minutes)} walk · {metersText(route.meters, units)}
            </p>
            <p className="spotRouteNote">Google Maps’ estimate, from where you were at {route.at}.</p>
          </>
        )}
      </div>
      <p className="hereText spotApproach">{inUnits(approach, units)}</p>
    </section>
  )
}

// A Photo Op Spot: the photo it's after (a real one, with who took it), the
// map to where to stand for it, and how to take your own, if you'd like to
// know. Without an exact spot that's been checked, it says so, and there's no
// map. Until 20 Dec 2026 the tips were all laid out, with the spot's
// coordinates, and the map had a screen of its own behind Get Directions.
export function PhotoSpotPage({ spot, returnsTo, onResume, onBack }) {
  const units = useUnits()
  const { photo, place } = spot

  return (
    <div className="detoursPage spotPage">
      {/* ← and where it goes back to (no logo, as it's during a journey). */}
      <div className="stepBar noLogo">
        <button className="stepBack hasLabel" onClick={onBack}>
          <ArrowLeftIcon />
          Back to Suggestions
        </button>
      </div>
      <div className="pageBody">
        <h1 className="spotPageTitle">Photo Op Spot</h1>
        <figure className="spotPhoto">
          <img src={photo.src} alt={photo.alt} />
          <figcaption>
            Photo:{' '}
            <a href={photo.source} target="_blank" rel="noopener noreferrer">
              {photo.author}
            </a>
            ,{' '}
            <a href={photo.licenseUrl} target="_blank" rel="license noopener noreferrer">
              {photo.license}
            </a>
          </figcaption>
        </figure>

        <h2 className="spotName">{spot.title}</h2>
        <p className="hereText">{inUnits(spot.body, units)}</p>

        {place ? (
          <SpotMap spot={spot} />
        ) : (
          <div className="spotBox">
            <InfoIcon />
            <div>
              <p className="spotBoxName">No map for this one</p>
              <p>We haven’t checked the exact spot to stand, so go by the landmarks below.</p>
            </div>
          </div>
        )}
        <SpotTips spot={spot} />

        <button className="introBtn" onClick={onResume}>
          Resume Journey
          <ArrowRightIcon />
        </button>
        <p className="nextStopLine">Returns to {returnsTo}</p>
      </div>
    </div>
  )
}
