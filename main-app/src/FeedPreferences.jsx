import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

import CalendarBox from './CalendarBox.jsx'
import Header from './Header.jsx'
import PlaceMapScreen from './PlaceMapScreen.jsx'
import { dayKey, dayName } from './days.js'
import { withinText } from './feedOrder.js'
import { findAddress, spotText } from './feedPlace.js'
import {
  CURRENT_PLACE,
  FEED_MODES,
  isRefined,
  NEW_FEED_PREFS,
  NO_REFINEMENTS,
  PACE_CHOICES,
  TIME_CHOICES,
  WITHIN_CHOICES,
} from './feedPrefs.js'
import { locationAllowed } from './locationAccess.js'
import { PREFERENCES } from './travelPreferences.js'
import { useUnits } from './units.js'
import { useFeedPlace } from './useFeedPlace.js'
import {
  ActivePaceIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  BinocularsIcon,
  CalendarIcon,
  CheckIcon,
  ChevronDownIcon,
  ClockIcon,
  CloseIcon,
  CoupleIcon,
  FamilyIcon,
  GroupIcon,
  HeartIcon,
  LocateIcon,
  LotusIcon,
  MapIcon,
  MoodIcon,
  PaperPlaneIcon,
  PinIcon,
  ResetIcon,
  ScenicIcon,
  SlidersIcon,
  SoloIcon,
  SparkleIcon,
  TicketIcon,
  ToriiIcon,
} from './Icons.jsx'

import cranePicture from './assets/origami/crane.webp'
import dancerPicture from './assets/origami/dancer.webp'
import foxPicture from './assets/origami/fox.webp'
import heartPicture from './assets/origami/heart.webp'
import mountainsPicture from './assets/origami/mountains.webp'
import peachCranePicture from './assets/origami/crane-peach.webp'
import planePicture from './assets/origami/plane.webp'

// Home's preferences, from the symbol at the top left of the feed
// (HomePage.jsx), after the Home, Find & My Journeys handoff (17 Dec 2026)
// with the developer's changes to it. They took the place of Find My Journey.
//
// It's a page of its own (since 18 Dec 2026, the developer's call: it was a
// panel and sheets that slid over the feed). At the top: Nearby or Discover;
// for Nearby, the place it looks from and how far; then three bubbles, Mood,
// Who's going and Refine. Under a line is whichever of the three you're on,
// Mood to start with. A bubble with something picked turns orange and says
// what, with a ✕ to clear it.
//
// Everything picked is kept, and the feed changed, the moment it's tapped
// (feedOrder.js), so Done and ← both just go back to it.
//
// `startAtPlace` opens it with the place opened out, to pick one. `onChange`
// gets what's changed, or a function that's given the preferences as they are
// and gives back what to change (or null).

// The moods, each with its symbol for the bubble, and its origami figure, cut
// out of the handoff's mockup. `art` picks the tile's colours (App.css).
const MOODS = [
  { name: 'Peaceful', Icon: LotusIcon, picture: cranePicture, art: 'crane' },
  { name: 'Adventurous', Icon: ScenicIcon, picture: mountainsPicture, art: 'mountains' },
  { name: 'Romantic', Icon: HeartIcon, picture: heartPicture, art: 'heart' },
  { name: 'Curious', Icon: BinocularsIcon, picture: foxPicture, art: 'fox' },
  { name: 'Playful', Icon: PaperPlaneIcon, picture: planePicture, art: 'plane' },
  { name: 'Cultural', Icon: ToriiIcon, picture: dancerPicture, art: 'dancer' },
]

// `short` is for the bubble, where the whole name doesn't fit.
const COMPANIONS = [
  { name: 'Solo', Icon: SoloIcon },
  { name: 'Couple', Icon: CoupleIcon },
  { name: 'Family', Icon: FamilyIcon },
  { name: 'Friends / Group', short: 'Friends', Icon: GroupIcon },
]

// What's wrong when the phone can't say where you are.
const PLACE_PROBLEMS = {
  refused: 'Location is off for Unfold. Turn it on in your phone’s settings, or type an address.',
  unknown: 'Couldn’t find where you are just now. Try again, or type an address.',
}

const PLACE_KINDS = {
  current: 'Where you are',
  address: 'The address you picked',
  map: 'Your pin on the map',
}

// One of the three bubbles. What's picked takes the place of its name, and the
// one you're on has an orange mark on the line under it.
function Bubble({ name, Icon, picked, isCurrent, onOpen, onClear }) {
  return (
    <div className={`feedBubble${picked ? ' isPicked' : ''}${isCurrent ? ' isCurrent' : ''}`}>
      <button
        className="feedBubbleOpen"
        onClick={onOpen}
        aria-pressed={isCurrent}
        aria-label={picked && picked !== name ? `${name}: ${picked}` : undefined}
      >
        <Icon />
        <span>{picked ?? name}</span>
      </button>
      {picked && (
        <button className="feedBubbleClear" onClick={onClear} aria-label={`Clear ${name}`}>
          <CloseIcon />
        </button>
      )}
    </div>
  )
}

// What's under the line: the name of the bubble you're on, and its choices.
function Section({ title, text, withCrane = false, children }) {
  const titleId = useId()
  return (
    <section className="feedSection" aria-labelledby={titleId}>
      {withCrane && <img className="feedSectionCrane" src={peachCranePicture} alt="" draggable={false} />}
      <h2 id={titleId} className="feedSectionTitle">
        {title}
      </h2>
      <p className="feedSectionText">{text}</p>
      {children}
    </section>
  )
}

// A question on Refine, over its answers.
function Question({ name, Icon, children }) {
  const id = useId()
  return (
    <div className="refineQuestion" role="group" aria-labelledby={id}>
      <h3 id={id} className="refineName">
        <Icon />
        {name}
      </h3>
      <div className="refinePills">{children}</div>
    </div>
  )
}

function Pill({ isPicked, onClick, children }) {
  return (
    <button className={isPicked ? 'refinePill isPicked' : 'refinePill'} aria-pressed={isPicked} onClick={onClick}>
      {children}
    </button>
  )
}

// The place, opened out: all of where it is, and the three ways to change it.
// `status` is how finding where you are is going, and `onPick` gets the place
// an address turned out to be.
function PlaceEditor({ place, status, onUseCurrent, onPick, onOpenMap }) {
  const [address, setAddress] = useState('')
  // What came of looking an address up: null, 'looking', { problem }, or
  // { found }, when it could be more than one place.
  const [search, setSearch] = useState(null)
  const inputRef = useRef(null)

  async function find(event) {
    event.preventDefault()
    const wanted = address.trim()
    if (!wanted || search === 'looking') {
      return
    }
    inputRef.current.blur()
    setSearch('looking')
    try {
      const found = await findAddress(wanted)
      if (found.length === 1) {
        setSearch(null)
        onPick(found[0])
      } else if (found.length > 1) {
        setSearch({ found })
      } else {
        setSearch({ problem: `Couldn’t find “${wanted}”. Try adding the town or country.` })
      }
    } catch (error) {
      console.warn('Couldn’t look up the address:', error)
      setSearch({ problem: 'Couldn’t look that up just now. Try again, or pick a spot on the map.' })
    }
  }

  let message = search?.problem ?? PLACE_PROBLEMS[status]
  if (search === 'looking') {
    message = 'Looking it up…'
  } else if (status === 'looking') {
    message = 'Finding where you are…'
  }

  // The phone can't say any more, so it's only where you were.
  const isOld = place.kind === 'current' && PLACE_PROBLEMS[status]

  return (
    <div className="placeEditor">
      {place.point && (
        <p className="placeNow">
          <span className="placeNowKind">{isOld ? 'Where you last were' : PLACE_KINDS[place.kind]}</span>
          {place.detail ?? spotText(place.point)}
        </p>
      )}
      <form className="placeSearch" onSubmit={find}>
        <input
          ref={inputRef}
          type="text"
          value={address}
          onChange={(event) => {
            setAddress(event.target.value)
            setSearch(null)
          }}
          placeholder="Type an address or a place"
          aria-label="Address or place"
          autoComplete="off"
          enterKeyHint="search"
        />
        <button type="submit" disabled={!address.trim() || search === 'looking'} aria-label="Find this address">
          <ArrowRightIcon />
        </button>
      </form>
      {search?.found && (
        <ul className="placeFound" aria-label="Which one?">
          {search.found.map((each) => (
            <li key={`${each.detail} ${each.point.lat}`}>
              <button onClick={() => onPick(each)}>
                <PinIcon />
                {each.detail}
              </button>
            </li>
          ))}
        </ul>
      )}
      <p className="placeMessage" role="status">
        {message}
      </p>
      <div className="placeWays">
        <button onClick={onUseCurrent} disabled={status === 'looking'}>
          <LocateIcon />
          Current location
        </button>
        <button onClick={onOpenMap}>
          <MapIcon />
          Open map
        </button>
      </div>
    </div>
  )
}

function FeedPreferences({ prefs, startAtPlace = false, onChange, onDone }) {
  const units = useUnits()
  const pageRef = useRef(null)
  const { mode, place } = prefs
  const nearby = mode === 'nearby'

  // Which bubble you're on: 'mood', 'who' or 'refine'.
  const [section, setSection] = useState('mood')
  const [placeOpen, setPlaceOpen] = useState(startAtPlace)
  const [mapOpen, setMapOpen] = useState(false)
  const [calendarOpen, setCalendarOpen] = useState(false)
  // Whether Anything else is opened out, on Refine.
  const [moreOpen, setMoreOpen] = useState(false)
  const { status: placeStatus, setStatus: setPlaceStatus, pickPlace, findYou } = useFeedPlace(prefs, onChange, true)

  // The place opens out at the top, so that's where the page goes, however far
  // down its choices you were.
  useLayoutEffect(() => {
    if (placeOpen) {
      pageRef.current.scrollTop = 0
    }
  }, [placeOpen])

  // Escape puts away what's on top, then goes back.
  useEffect(() => {
    if (mapOpen || calendarOpen) {
      return
    }
    function handleKey(event) {
      if (event.key === 'Escape') {
        if (placeOpen) {
          setPlaceOpen(false)
        } else {
          onDone()
        }
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [mapOpen, calendarOpen, placeOpen, onDone])

  function showSection(name) {
    setSection(name)
    setPlaceOpen(false)
    pageRef.current.scrollTop = 0
  }

  function chooseMode(value) {
    onChange({ mode: value })
    if (value === 'discover') {
      setPlaceOpen(false)
    } else if (!place.point && !locationAllowed()) {
      // Nowhere to look from yet, so straight to picking somewhere.
      setPlaceOpen(true)
    }
  }

  // Everything goes back to how it started, but you stay on the same tab.
  // Where you are is kept, if that's the place already.
  function reset() {
    setPlaceOpen(false)
    setMoreOpen(false)
    setPlaceStatus(null)
    onChange((now) => ({
      ...NEW_FEED_PREFS,
      mode: now.mode,
      place: now.place.kind === 'current' ? now.place : CURRENT_PLACE,
    }))
  }

  function togglePreference(name) {
    onChange(({ preferences }) => ({
      preferences: preferences.includes(name) ? preferences.filter((each) => each !== name) : [...preferences, name],
    }))
  }

  const mood = MOODS.find((each) => each.name === prefs.mood)
  const who = COMPANIONS.find((each) => each.name === prefs.who)
  const refined = isRefined(prefs)
  let placeName = place.area
  if (!placeName && place.point) {
    placeName = place.kind === 'current' ? 'Current location' : 'Your pin'
  } else if (!placeName) {
    placeName = placeStatus === 'looking' ? 'Finding you…' : 'Set a location'
  }

  return (
    <div className={nearby && placeOpen ? 'feedPrefs isPlacing' : 'feedPrefs'} ref={pageRef}>
      <div className="feedPrefsPage">
        <div className="feedPrefsTop">
          <div className="feedPrefsBar">
            <button className="stepBack" onClick={onDone} aria-label="Back">
              <ArrowLeftIcon />
            </button>
            <Header />
            <button className="feedReset" onClick={reset} aria-label="Reset all preferences">
              <ResetIcon />
            </button>
          </div>

          <div className="feedModes" role="group" aria-label="Which journeys">
            {FEED_MODES.map(({ value, label }) => (
              <button
                key={value}
                className={mode === value ? 'feedMode isCurrent' : 'feedMode'}
                aria-pressed={mode === value}
                onClick={() => chooseMode(value)}
              >
                {label}
              </button>
            ))}
            <span className={nearby ? 'feedModeLine' : 'feedModeLine isSecond'} aria-hidden="true"></span>
          </div>

          {nearby && (
            <div className="feedPlaceChoice">
              <button
                className={placeOpen ? 'feedFrom isOpen' : 'feedFrom'}
                onClick={() => setPlaceOpen(!placeOpen)}
                aria-expanded={placeOpen}
                aria-label={`Looking from: ${placeName}`}
              >
                <PinIcon />
                <span className="feedFromName">{placeName}</span>
                <ChevronDownIcon />
              </button>
              <label className="feedWithin">
                Within:
                <span className="feedWithinPick">
                  <select value={prefs.within} onChange={(event) => onChange({ within: Number(event.target.value) })}>
                    {WITHIN_CHOICES.map((within) => (
                      <option key={within} value={within}>
                        {withinText(within, units)}
                      </option>
                    ))}
                  </select>
                  <ChevronDownIcon />
                </span>
              </label>
            </div>
          )}

          {nearby && placeOpen && (
            <PlaceEditor
              place={place}
              status={placeStatus}
              onUseCurrent={async () => {
                if (await findYou(true)) {
                  setPlaceOpen(false)
                }
              }}
              onPick={({ point, area, detail }) => {
                setPlaceStatus(null)
                pickPlace('address', point, { area, detail })
                setPlaceOpen(false)
              }}
              onOpenMap={() => setMapOpen(true)}
            />
          )}

          <div className="feedBubbles">
            <Bubble
              name="Mood"
              Icon={mood?.Icon ?? MoodIcon}
              picked={mood?.name}
              isCurrent={section === 'mood'}
              onOpen={() => showSection('mood')}
              onClear={() => onChange({ mood: null })}
            />
            <Bubble
              name="Who’s going"
              Icon={who?.Icon ?? FamilyIcon}
              picked={who && (who.short ?? who.name)}
              isCurrent={section === 'who'}
              onOpen={() => showSection('who')}
              onClear={() => onChange({ who: null })}
            />
            <Bubble
              name="Refine"
              Icon={SlidersIcon}
              picked={refined ? 'Refine' : undefined}
              isCurrent={section === 'refine'}
              onOpen={() => showSection('refine')}
              onClear={() => onChange(NO_REFINEMENTS)}
            />
          </div>
        </div>

        {section === 'mood' && (
          <Section key="mood" title="Pick a mood" text="Tap a mood to update your feed.">
            <div className="moodTiles">
              {MOODS.map(({ name, picture, art }) => {
                const isPicked = prefs.mood === name
                return (
                  <button
                    key={name}
                    className={`moodTile is-${art}${isPicked ? ' isPicked' : ''}`}
                    aria-pressed={isPicked}
                    onClick={() => onChange({ mood: isPicked ? null : name })}
                  >
                    <img src={picture} alt="" draggable={false} />
                    <span className="moodTileName">{name}</span>
                    {isPicked && <CheckIcon className="pickedTick" />}
                  </button>
                )
              })}
            </div>
          </Section>
        )}

        {section === 'who' && (
          <Section key="who" title="Who’s going?" text="Choose who’s coming along." withCrane>
            <div className="whoTiles">
              {COMPANIONS.map(({ name, Icon }) => {
                const isPicked = prefs.who === name
                return (
                  <button
                    key={name}
                    className={isPicked ? 'whoTile isPicked' : 'whoTile'}
                    aria-pressed={isPicked}
                    onClick={() => onChange({ who: isPicked ? null : name })}
                  >
                    <Icon />
                    <span>{name}</span>
                    {isPicked && <CheckIcon className="pickedTick" />}
                  </button>
                )
              })}
            </div>
          </Section>
        )}

        {section === 'refine' && (
          <Section key="refine" title="Refine your feed" text="Choose what fits your day." withCrane>
            <Question name="When" Icon={CalendarIcon}>
              <Pill isPicked={!prefs.when} onClick={() => onChange({ when: null, date: null })}>
                Anytime
              </Pill>
              <Pill isPicked={prefs.when === 'today'} onClick={() => onChange({ when: 'today', date: null })}>
                Today
              </Pill>
              <Pill isPicked={prefs.when === 'weekend'} onClick={() => onChange({ when: 'weekend', date: null })}>
                This weekend
              </Pill>
              <Pill isPicked={prefs.when === 'date'} onClick={() => setCalendarOpen(true)}>
                <CalendarIcon />
                {prefs.when === 'date' ? dayName(prefs.date) : 'Pick a date'}
              </Pill>
            </Question>

            {/* Only the journeys made around an event (events.js). */}
            <Question name="Events" Icon={TicketIcon}>
              <Pill isPicked={!prefs.events} onClick={() => onChange({ events: false })}>
                Every journey
              </Pill>
              <Pill isPicked={prefs.events} onClick={() => onChange({ events: true })}>
                Events only
              </Pill>
            </Question>

            <Question name="Time available" Icon={ClockIcon}>
              {[null, ...TIME_CHOICES].map((time) => (
                <Pill key={time ?? 'any'} isPicked={prefs.time === time} onClick={() => onChange({ time })}>
                  {time ?? 'Any length'}
                </Pill>
              ))}
            </Question>

            <Question name="Pace" Icon={ActivePaceIcon}>
              {[null, ...PACE_CHOICES].map((pace) => (
                <Pill key={pace ?? 'any'} isPicked={prefs.pace === pace} onClick={() => onChange({ pace })}>
                  {pace ?? 'Any pace'}
                </Pill>
              ))}
            </Question>

            {/* Folded up until it's wanted, saying what's picked. */}
            <div className={moreOpen ? 'refineMore isOpen' : 'refineMore'}>
              <button className="refineMoreOpen" onClick={() => setMoreOpen(!moreOpen)} aria-expanded={moreOpen}>
                <SparkleIcon />
                <span className="refineMoreWords">
                  <span className="refineMoreName">Anything else</span>
                  {!moreOpen && prefs.preferences.length > 0 && (
                    <span className="refineMorePicked">{prefs.preferences.join(', ')}</span>
                  )}
                </span>
                <ChevronDownIcon />
              </button>
              {moreOpen && (
                <div className="refinePills">
                  {PREFERENCES.map(({ name, Icon }) => (
                    <Pill key={name} isPicked={prefs.preferences.includes(name)} onClick={() => togglePreference(name)}>
                      <Icon />
                      {name}
                    </Pill>
                  ))}
                </div>
              )}
            </div>
            <button className="refineClear" onClick={() => onChange(NO_REFINEMENTS)} disabled={!refined}>
              Clear filters
            </button>
          </Section>
        )}

        <div className="feedPrefsEnd">
          <button className="introBtn" onClick={onDone}>
            Done
          </button>
        </div>
      </div>

      {calendarOpen &&
        createPortal(
          <CalendarBox
            today={dayKey(new Date())}
            date={prefs.when === 'date' ? prefs.date : null}
            onChoose={(date) => {
              // It gives null for today.
              onChange(date ? { when: 'date', date } : { when: 'today', date: null })
              setCalendarOpen(false)
            }}
            onDismiss={() => setCalendarOpen(false)}
          />,
          document.querySelector('.phone') ?? document.body,
        )}

      {mapOpen && (
        <PlaceMapScreen
          start={place.point}
          onDone={(point) => {
            setMapOpen(false)
            setPlaceStatus(null)
            pickPlace('map', point)
            setPlaceOpen(false)
          }}
          onBack={() => setMapOpen(false)}
        />
      )}
    </div>
  )
}

export default FeedPreferences
