import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

import CalendarBox from './CalendarBox.jsx'
import PlaceMapScreen from './PlaceMapScreen.jsx'
import { dayKey, dayName } from './days.js'
import { withinText } from './feedOrder.js'
import { findAddress, hasMoved, nameSpot, spotText } from './feedPlace.js'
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
import { findWhereYouAre, locationAllowed, onAccessAnswer } from './locationAccess.js'
import { PREFERENCES } from './travelPreferences.js'
import { useUnits } from './units.js'
import {
  ActivePaceIcon,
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
// A panel drops down from the top, under the logo: Nearby or Discover; for
// Nearby, the place it looks from and how far; then three bubbles, Mood, Who's
// going and Refine. Each bubble opens a sheet from the bottom, with the feed
// still showing between the two, not dimmed, and the bubbles still there to go
// from one sheet to another. Everything picked is kept, and the feed
// reordered, the moment it's tapped (feedOrder.js), so Done only puts the sheet
// away. A bubble with something picked turns orange and says what, with a ✕ to
// clear it.
//
// `showing` is what's open in it: null, 'place' (the place, opened out), or a
// sheet, 'mood', 'who' or 'refine'. `onChange` gets what's changed, or a
// function that's given the preferences as they are and gives back what to
// change (or null).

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

// Where you are is looked up once as the app opens, then each time the panel
// does.
let lookedSinceOpening = false

// Dragging the panel or a sheet away: down (`way` 1) or up (-1). What it gives
// back goes on the part to drag; `boxRef` is on the whole thing, which follows
// the finger, and goes if it's pulled far enough, or flicked.
function useDragAway(boxRef, way, onAway) {
  const drag = useRef(null)

  function settle() {
    boxRef.current.style.transition = ''
    boxRef.current.style.transform = ''
  }

  return {
    onPointerDown(event) {
      // So a quick pull that's off the bar by its first move still counts.
      event.currentTarget.setPointerCapture?.(event.pointerId)
      drag.current = { id: event.pointerId, from: event.clientY, at: event.timeStamp, by: 0, moved: false }
    },
    onPointerMove(event) {
      const now = drag.current
      if (!now || event.pointerId !== now.id) {
        return
      }
      now.by = Math.max(0, (event.clientY - now.from) * way)
      if (!now.moved) {
        if (now.by < 6) {
          return
        }
        now.moved = true
      }
      boxRef.current.style.transition = 'none'
      boxRef.current.style.transform = `translateY(${now.by * way}px)`
    },
    onPointerUp(event) {
      const now = drag.current
      drag.current = null
      if (!now?.moved) {
        return
      }
      settle()
      const speed = now.by / Math.max(1, event.timeStamp - now.at)
      if (now.by > 70 || (speed > 0.5 && now.by > 20)) {
        onAway()
      }
    },
    onPointerCancel() {
      if (drag.current?.moved) {
        settle()
      }
      drag.current = null
    },
  }
}

// One of the three bubbles. What's picked takes the place of its name.
function Bubble({ name, Icon, picked, isOpen, onOpen, onClear }) {
  return (
    <div className={`feedBubble${picked ? ' isPicked' : ''}${isOpen ? ' isOpen' : ''}`}>
      <button
        className="feedBubbleOpen"
        onClick={onOpen}
        aria-expanded={isOpen}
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

// A sheet that comes up from the bottom, over the feed and stopping short of
// the panel: a bar to drag it away by, its name with a ✕, its choices (which
// scroll if there's no room for them all), and Done. They're all here all the
// time, so they can slide, but out of reach until they're open.
function Sheet({ title, text, className = '', isOpen, withCrane = false, onClose, under, children }) {
  const boxRef = useRef(null)
  const titleId = useId()
  const dragHandlers = useDragAway(boxRef, 1, onClose)

  useEffect(() => {
    if (isOpen) {
      boxRef.current.focus({ preventScroll: true })
    }
  }, [isOpen])

  return (
    <section
      ref={boxRef}
      className={`feedSheet ${className}${isOpen ? ' isOpen' : ''}`}
      role="dialog"
      aria-labelledby={titleId}
      tabIndex={-1}
      inert={!isOpen}
    >
      <div className="feedSheetTop" {...dragHandlers}>
        <span className="feedGrabBar" aria-hidden="true"></span>
        {withCrane && <img className="feedSheetCrane" src={peachCranePicture} alt="" draggable={false} />}
        <h2 id={titleId} className="feedSheetTitle">
          {title}
        </h2>
        <p className="feedSheetText">{text}</p>
      </div>
      <button className="feedSheetClose" onClick={onClose} aria-label="Close">
        <CloseIcon />
      </button>
      <div className="feedSheetChoices">{children}</div>
      <div className="feedSheetEnd">
        <button className="introBtn" onClick={onClose}>
          Done
        </button>
        {under}
      </div>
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

function FeedPreferences({ isOpen, showing, prefs, onShow, onChange, onClose }) {
  const units = useUnits()
  const panelRef = useRef(null)
  const { mode, place } = prefs
  const nearby = mode === 'nearby'

  // How finding where you are is going: null, 'looking', 'refused' or
  // 'unknown'.
  const [placeStatus, setPlaceStatus] = useState(null)
  const [mapOpen, setMapOpen] = useState(false)
  const [calendarOpen, setCalendarOpen] = useState(false)
  // Whether Anything else is opened out, on Refine.
  const [moreOpen, setMoreOpen] = useState(false)

  // The place as it is now, for when an answer comes back later.
  const latestPlace = useRef(place)
  useEffect(() => {
    latestPlace.current = place
  }, [place])
  const finding = useRef(false)

  // A new place: it's used straight away, and named as soon as Google says
  // what it's called, unless it's been changed again by then.
  const pickPlace = useCallback(
    async (kind, point, named) => {
      onChange({ place: { kind, point, area: null, detail: null, ...named } })
      if (!named) {
        const found = await nameSpot(point)
        onChange((now) => {
          const isStillThere =
            now.place.kind === kind && now.place.point?.lat === point.lat && now.place.point?.lng === point.lng
          return isStillThere ? { place: { ...now.place, ...found } } : null
        })
      }
    },
    [onChange],
  )

  // Looks up where you are. `picking` is from Current Location, which asks the
  // phone if it has to, and changes the place to there. Otherwise it's the
  // panel opening, with the place there already, and nothing changes unless
  // you've moved. Gives back whether it was found.
  const findYou = useCallback(
    async (picking) => {
      if (finding.current) {
        return false
      }
      finding.current = true
      const looking = findWhereYouAre()
      if (picking || !latestPlace.current.point) {
        setPlaceStatus('looking')
      }
      try {
        const point = await looking
        setPlaceStatus(null)
        const now = latestPlace.current
        const isCurrent = now.kind === 'current'
        if (isCurrent ? hasMoved(now, point) : picking) {
          pickPlace('current', point)
        }
        return true
      } catch (error) {
        setPlaceStatus(error.message === 'refused' ? 'refused' : 'unknown')
        return false
      } finally {
        finding.current = false
      }
    },
    [pickPlace],
  )

  // With Nearby looking from where you are, that's looked up again each time
  // the panel opens (and once as the app does), if it's allowed. If the phone's
  // still asking, it waits for the answer.
  const followsYou = nearby && place.kind === 'current'
  useEffect(() => {
    if (!followsYou || (!isOpen && lookedSinceOpening)) {
      return
    }
    function look() {
      if (locationAllowed()) {
        lookedSinceOpening = true
        findYou(false)
      }
    }
    // A moment later, so it isn't part of drawing the panel.
    const timer = setTimeout(look)
    const stopWaiting = locationAllowed() ? null : onAccessAnswer(look)
    return () => {
      clearTimeout(timer)
      stopWaiting?.()
    }
  }, [followsYou, isOpen, findYou])

  // Escape puts away what's on top.
  useEffect(() => {
    if (!isOpen || mapOpen || calendarOpen) {
      return
    }
    function handleKey(event) {
      if (event.key === 'Escape') {
        if (showing) {
          onShow(null)
        } else {
          onClose()
        }
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isOpen, mapOpen, calendarOpen, showing, onShow, onClose])

  const dragHandlers = useDragAway(panelRef, -1, onClose)
  const toggle = (what) => onShow(showing === what ? null : what)

  function chooseMode(value) {
    onChange({ mode: value })
    if (value === 'discover') {
      if (showing === 'place') {
        onShow(null)
      }
    } else if (!place.point && !locationAllowed()) {
      // Nowhere to look from yet, so straight to picking somewhere.
      onShow('place')
    }
  }

  // Everything goes back to how it started, but you stay on the same tab.
  // Where you are is kept, if that's the place already.
  function reset() {
    onShow(null)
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
    <div className={isOpen ? 'feedPrefs isOpen' : 'feedPrefs'}>
      <section className="feedPanel" ref={panelRef} aria-label="Feed preferences" inert={!isOpen}>
        <button className="feedReset" onClick={reset} aria-label="Reset all preferences">
          <ResetIcon />
        </button>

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
              className={showing === 'place' ? 'feedFrom isOpen' : 'feedFrom'}
              onClick={() => toggle('place')}
              aria-expanded={showing === 'place'}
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

        {nearby && showing === 'place' && (
          <PlaceEditor
            place={place}
            status={placeStatus}
            onUseCurrent={async () => {
              if (await findYou(true)) {
                onShow(null)
              }
            }}
            onPick={({ point, area, detail }) => {
              setPlaceStatus(null)
              pickPlace('address', point, { area, detail })
              onShow(null)
            }}
            onOpenMap={() => setMapOpen(true)}
          />
        )}

        <div className="feedBubbles">
          <Bubble
            name="Mood"
            Icon={mood?.Icon ?? MoodIcon}
            picked={mood?.name}
            isOpen={showing === 'mood'}
            onOpen={() => toggle('mood')}
            onClear={() => onChange({ mood: null })}
          />
          <Bubble
            name="Who’s going"
            Icon={who?.Icon ?? FamilyIcon}
            picked={who && (who.short ?? who.name)}
            isOpen={showing === 'who'}
            onOpen={() => toggle('who')}
            onClear={() => onChange({ who: null })}
          />
          <Bubble
            name="Refine"
            Icon={SlidersIcon}
            picked={refined ? 'Refine' : undefined}
            isOpen={showing === 'refine'}
            onOpen={() => toggle('refine')}
            onClear={() => onChange(NO_REFINEMENTS)}
          />
        </div>

        <button className="feedPanelGrab" onClick={onClose} aria-label="Close preferences" {...dragHandlers}>
          <span className="feedGrabBar"></span>
        </button>
      </section>

      <div className="feedSheets">
        <Sheet
          title="Pick a mood"
          text="Tap a mood to update your feed."
          className="isMood"
          isOpen={isOpen && showing === 'mood'}
          onClose={() => onShow(null)}
        >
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
        </Sheet>

        <Sheet
          title="Who’s going?"
          text="Choose who’s coming along."
          withCrane
          isOpen={isOpen && showing === 'who'}
          onClose={() => onShow(null)}
        >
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
        </Sheet>

        <Sheet
          title="Refine your feed"
          text="Choose what fits your day."
          className="isRefine"
          withCrane
          isOpen={isOpen && showing === 'refine'}
          onClose={() => onShow(null)}
          under={
            <button className="refineClear" onClick={() => onChange(NO_REFINEMENTS)} disabled={!refined}>
              Clear filters
            </button>
          }
        >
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
        </Sheet>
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
            onShow(null)
          }}
          onBack={() => setMapOpen(false)}
        />
      )}
    </div>
  )
}

export default FeedPreferences
