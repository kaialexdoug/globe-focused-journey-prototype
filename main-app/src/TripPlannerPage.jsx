import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

import DotsMenu from './DotsMenu.jsx'
import Header from './Header.jsx'
import JourneyRow from './JourneyRow.jsx'
import { DeleteDayPrompt } from './TripPrompts.jsx'
import { ArrowLeftIcon, BinIcon, CheckIcon, MoveIcon, PencilIcon, PlusIcon } from './Icons.jsx'
import { dayTitles, journeysIn, withDay, withDayTitle, withoutDay, withoutEntry } from './trips.js'
import { useDragToMove } from './useDragToMove.js'
import { useKeptScroll } from './useKeptScroll.js'

// What's on a day's card while the days are being moved: small, so there are
// plenty to the screen, with its journeys as a row of photos.
function SmallDay({ number, title, entries }) {
  return (
    <>
      <p className="planDayHead">
        <span className="planDayNumber">Day {number}</span>
        <span className="planDayName">{title}</span>
      </p>
      {entries.length > 0 ? (
        <div className="planThumbs">
          {entries.map(({ id, journey }) => (
            <img
              key={id}
              src={journey.photo}
              alt=""
              style={{ objectPosition: journey.photoPosition }}
              draggable={false}
            />
          ))}
        </div>
      ) : (
        <p className="planDayEmpty">No journeys yet</p>
      )}
    </>
  )
}

// The field with a day's name in it.
const nameId = (day) => `dayName-${day.id}`

// Enter on a name's the end of it, and puts the phone's keyboard away.
function endOnEnter(event) {
  if (event.key === 'Enter') {
    event.currentTarget.blur()
  }
}

// Trip Planner, after the handoff's mockup: a trip's name, then its days in
// order, each with a name of its own and the journeys on it. New Trip on My
// Trips opens it on an empty trip, and Edit on one you've made. Nothing's kept
// until Save and Exit: leaving any other way asks first, if there's something
// to save (App's leavePlanner). `blankName` is what the trip will be called if
// its name's left blank.
//
// The dots on a day have Edit Title, Move and Delete Day, and on a journey,
// Move and Remove. Move sets all the days, or all the journeys, gently shaking,
// like the apps on an iPhone, to drag into another order (useDragToMove.js); a
// journey can go to another day too. Done Moving stops it.
function TripPlannerPage({
  trip,
  blankName,
  journeys,
  keptScroll,
  onChange,
  onAddJourney,
  onOpenJourney,
  onSave,
  onBack,
}) {
  const scrollerRef = useRef(null)
  useKeptScroll(scrollerRef, keptScroll, 'tripPlanner')

  // "days" or "journeys" while they're being moved, or null.
  const [moving, setMoving] = useState(null)
  const { listRef, ghostRef, dragged, listEvents, handle } = useDragToMove({ moving, days: trip.days, onChange })

  // The day being deleted, while the box asks.
  const [deletingId, setDeletingId] = useState(null)

  const titles = dayTitles(trip.days)
  const entriesOf = (day) =>
    day.journeys.map((entry) => ({ id: entry.id, journey: journeys.find((each) => each.id === entry.journeyId) }))

  // A day just added comes into view.
  const dayCount = useRef(trip.days.length)
  useEffect(() => {
    if (trip.days.length > dayCount.current) {
      const card = listRef.current.lastElementChild
      card.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
    }
    dayCount.current = trip.days.length
  }, [trip.days, listRef])

  // The days get smaller to be moved, so the one you tapped Move on is
  // brought back into view.
  const [movingFrom, setMovingFrom] = useState(null)
  useEffect(() => {
    if (moving === 'days') {
      listRef.current.querySelector(`[data-day="${movingFrom}"]`)?.scrollIntoView({ block: 'nearest' })
    }
  }, [moving, movingFrom, listRef])

  function dayMenu(day) {
    const items = [
      { name: 'Edit Title', Icon: PencilIcon, onPick: () => document.getElementById(nameId(day)).focus() },
      {
        name: 'Move',
        Icon: MoveIcon,
        onPick: () => {
          setMovingFrom(day.id)
          setMoving('days')
        },
      },
      {
        name: 'Delete Day',
        Icon: BinIcon,
        isRed: true,
        onPick: () => (day.journeys.length > 0 ? setDeletingId(day.id) : onChange((now) => withoutDay(now, day.id))),
      },
    ]
    // An only day has nowhere to move to.
    return trip.days.length > 1 ? items : items.filter(({ name }) => name !== 'Move')
  }

  function entryMenu(id) {
    const items = [
      { name: 'Move', Icon: MoveIcon, onPick: () => setMoving('journeys') },
      { name: 'Remove', Icon: BinIcon, isRed: true, onPick: () => onChange((now) => withoutEntry(now, id)) },
    ]
    // Nor does an only journey, on an only day.
    return trip.days.length > 1 || journeysIn(trip).length > 1 ? items : items.slice(1)
  }

  // What's being dragged, drawn again to follow your finger.
  function ghost() {
    const index = trip.days.findIndex((day) => day.id === dragged.id)
    if (index >= 0) {
      return (
        <div className="planDay isSmall">
          <SmallDay number={index + 1} title={titles[index]} entries={entriesOf(trip.days[index])} />
        </div>
      )
    }
    const entry = trip.days.flatMap(entriesOf).find(({ id }) => id === dragged.id)
    return (
      entry && (
        <div className="planEntry">
          <JourneyRow journey={entry.journey} />
        </div>
      )
    )
  }

  const canMove = (id) => (dragged?.id === id ? 'canMove isDragged' : 'canMove')
  const deleting = trip.days.findIndex((day) => day.id === deletingId)
  // While things are being moved, nothing else can be tapped.
  const isStill = moving === null

  return (
    <div className={isStill ? 'stepPage tripMaker' : 'stepPage tripMaker isMoving'}>
      <div className="scroller" ref={scrollerRef}>
        <div className="stepBar">
          <button className="stepBack" onClick={onBack} aria-label="Back">
            <ArrowLeftIcon />
          </button>
          <Header />
        </div>

        <h1 className="stepTitle">Trip Planner</h1>

        <label className="tripName" inert={!isStill}>
          <input
            type="text"
            value={trip.title}
            placeholder={blankName}
            aria-label="Trip name"
            maxLength={60}
            enterKeyHint="done"
            autoComplete="off"
            onChange={(event) => {
              const title = event.target.value
              onChange((now) => ({ ...now, title }))
            }}
            onKeyDown={endOnEnter}
          />
          <PencilIcon />
        </label>

        <div className="planDays" ref={listRef} {...listEvents}>
          {trip.days.map((day, index) => {
            const entries = entriesOf(day)
            if (moving === 'days') {
              return (
                <section
                  className={`planDay isSmall ${canMove(day.id)}`}
                  key={day.id}
                  data-day={day.id}
                  {...handle(day.id, `day ${index + 1}, ${titles[index]}`)}
                >
                  <SmallDay number={index + 1} title={titles[index]} entries={entries} />
                </section>
              )
            }
            return (
              <section className="planDay" key={day.id} data-day={day.id} aria-label={`Day ${index + 1}`}>
                <div className="planDayHead" inert={!isStill}>
                  <span className="planDayNumber">Day {index + 1}</span>
                  <input
                    className="planDayName"
                    id={nameId(day)}
                    type="text"
                    value={day.title}
                    placeholder={titles[index]}
                    aria-label={`Name of day ${index + 1}`}
                    maxLength={40}
                    enterKeyHint="done"
                    autoComplete="off"
                    onChange={(event) => {
                      const title = event.target.value
                      onChange((now) => withDayTitle(now, day.id, title))
                    }}
                    onKeyDown={endOnEnter}
                  />
                  <DotsMenu label={`Day ${index + 1}: edit, move or delete`} items={dayMenu(day)} />
                </div>

                {entries.map(({ id, journey }) =>
                  isStill ? (
                    <div className="planEntry" key={id}>
                      <button className="planEntryOpen" onClick={() => onOpenJourney(journey)}>
                        <JourneyRow journey={journey} />
                      </button>
                      <DotsMenu label={`${journey.name}: move or remove`} items={entryMenu(id)} />
                    </div>
                  ) : (
                    <div
                      className={`planEntry ${canMove(id)}`}
                      key={id}
                      data-entry={id}
                      {...handle(id, `${journey.name}, on day ${index + 1}`)}
                    >
                      <JourneyRow journey={journey} />
                    </div>
                  ),
                )}
                {!isStill && entries.length === 0 && <p className="planDrop">Drag a journey here</p>}

                <button className="planAdd" onClick={() => onAddJourney(day.id)} inert={!isStill}>
                  <PlusIcon />
                  Add Journey
                </button>
              </section>
            )
          })}
        </div>

        <button className="planAddDay" onClick={() => onChange((now) => withDay(now))} inert={!isStill}>
          <PlusIcon />
          Add Day
        </button>
      </div>

      <div className="tripMakerEnd">
        {isStill ? (
          <button className="introBtn" onClick={onSave}>
            Save and Exit
          </button>
        ) : (
          <>
            <p className="planHint">
              {moving === 'days'
                ? 'Drag the days into the order you want.'
                : 'Drag a journey up or down, or to another day.'}
            </p>
            <button className="introBtn" onClick={() => setMoving(null)}>
              <CheckIcon />
              Done Moving
            </button>
          </>
        )}
      </div>

      {dragged &&
        createPortal(
          <div className="dragGhost" ref={ghostRef} style={{ width: dragged.width }}>
            {ghost()}
          </div>,
          document.querySelector('.phone'),
        )}

      {deleting >= 0 && (
        <DeleteDayPrompt
          name={`Day ${deleting + 1} · ${titles[deleting]}`}
          onDelete={() => {
            setDeletingId(null)
            onChange((now) => withoutDay(now, deletingId))
          }}
          onKeep={() => setDeletingId(null)}
        />
      )}
    </div>
  )
}

export default TripPlannerPage
