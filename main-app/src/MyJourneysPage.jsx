import { useRef, useState } from 'react'

import fujiPicture from './assets/my-journeys-fuji.jpg'

import { AddToTripPrompt, DeleteTripPrompt } from './TripPrompts.jsx'
import DistanceAway from './DistanceAway.jsx'
import DotsMenu from './DotsMenu.jsx'
import Header from './Header.jsx'
import { TimeAndPace } from './JourneyRow.jsx'
import { SignUpCard } from './ProfilePages.jsx'
import {
  ArrowRightIcon,
  BinIcon,
  BookmarkIcon,
  CheckIcon,
  ClockIcon,
  PencilIcon,
  PinIcon,
  PlayIcon,
  PlusIcon,
  RouteIcon,
  WalkIcon,
} from './Icons.jsx'
import { placeName } from './journeyStops'
import { tripSize, tripTitle } from './trips.js'
import { useKeptScroll } from './useKeptScroll.js'
import { useMouseScroll } from './useMouseScroll.js'

// My Journeys, after the Home, Find & My Journeys handoff's mockups (17 Dec
// 2026), in four tabs: the journeys you've saved, the one you're partway
// through, your trips, and the journeys you've finished. My Trips is the
// handoff's Trip Planner, renamed, and Completed isn't in it (both the
// developer's calls, 18 Dec 2026, as is everything being white rather than
// the mockups' cream).

const TABS = [
  { key: 'saved', name: 'Saved' },
  { key: 'current', name: 'Current' },
  { key: 'trips', name: 'My Trips' },
  { key: 'completed', name: 'Completed' },
]

// The journeys you've finished, most recently first.
function completedJourneys(journeys, profile) {
  if (!profile) {
    return []
  }
  return journeys
    .filter((journey) => profile.journeys[journey.id]?.timesCompleted > 0)
    .sort((a, b) => profile.journeys[b.id].lastCompletedAt.localeCompare(profile.journeys[a.id].lastCompletedAt))
}

// A journey's photo card, on Saved and Completed: the photo fading slowly
// into white, with the name, and the time and pace, at the bottom. Tapping it
// anywhere is `onOpen`. `corner` goes at the top right. What goes at the
// bottom right is either `action`, a button of its own, or `does`, words in
// the same shape that only say what tapping the card does.
function PhotoCard({ journey, onOpen, corner, action = null, does = null }) {
  return (
    <div className="photoCard">
      <button className="photoCardOpen" onClick={onOpen}>
        <img
          src={journey.photo}
          alt={journey.photoAlt}
          style={{ objectPosition: journey.photoPosition }}
          loading="lazy"
        />
        <DistanceAway journey={journey} className="cardAway" />
        <span className="photoCardWords">
          <span className="photoCardTitle">{journey.name}</span>
          <TimeAndPace journey={journey} />
        </span>
        {does && <span className="photoCardAction">{does}</span>}
      </button>
      {/* Beside the rest rather than in it, as a button can't hold a button. */}
      {corner}
      {action}
    </div>
  )
}

// What a tab says when there's nothing on it yet, with a way on (`onBrowse`)
// if there is one.
function NothingYet({ Icon, text, onBrowse }) {
  return (
    <div className="nothingYet">
      <Icon className="nothingYetIcon" />
      <div>
        <p>{text}</p>
        {onBrowse && (
          <button className="nothingYetGo" onClick={onBrowse}>
            Browse Journeys
            <ArrowRightIcon />
          </button>
        )}
      </div>
    </div>
  )
}

// The journeys you've saved, the latest first. Unsaving one takes it straight
// off. Add to Trip asks which trip and day it's for.
function SavedTab({ journeys, onOpenJourney, onToggleSaved, onAddToTrip, onBrowse }) {
  return (
    <>
      <h2 className="myTabTitle">Saved Journeys</h2>
      {journeys.length === 0 && (
        <NothingYet Icon={BookmarkIcon} text="Journeys you save will show up here." onBrowse={onBrowse} />
      )}
      <div className="photoCards">
        {journeys.map((journey) => (
          <PhotoCard
            key={journey.id}
            journey={journey}
            onOpen={() => onOpenJourney(journey)}
            corner={
              <button
                className="photoCardSave"
                onClick={() => onToggleSaved(journey.id)}
                aria-pressed="true"
                aria-label={`Save ${journey.name}`}
              >
                <BookmarkIcon />
              </button>
            }
            action={
              <button
                className="photoCardAction"
                onClick={() => onAddToTrip(journey)}
                aria-label={`Add ${journey.name} to a trip`}
              >
                <PlusIcon />
                Add to Trip
              </button>
            }
          />
        ))}
      </div>
    </>
  )
}

// The journey you're partway through (there's only ever one), and how far
// along it you are (`where`). Resume Journey, or tapping anywhere on the card,
// picks it up where you left off.
function CurrentTab({ journey, where, onResume, onBrowse }) {
  return (
    <>
      <h2 className="myTabTitle">Current Journey</h2>
      {journey ? (
        <button className="currentCard" onClick={onResume}>
          <img src={journey.photo} alt={journey.photoAlt} style={{ objectPosition: journey.photoPosition }} />
          <span className="currentWords">
            <span className="currentTitle">{journey.name}</span>
            <span className="currentProgress">
              <span className="currentBar">
                <span style={{ width: `${(where.stopsDone / where.stopCount) * 100}%` }}></span>
              </span>
              {where.stopsDone} / {where.stopCount} stops
            </span>
            <span className="currentFacts">
              <span>
                <ClockIcon />
                {journey.time.replace('hours', 'hrs')}
              </span>
              <span>
                <WalkIcon />
                {journey.difficulty}
              </span>
              <span>
                <PinIcon />
                {placeName(journey.location)}
              </span>
            </span>
            <span className="introBtn">
              <PlayIcon />
              Resume Journey
            </span>
          </span>
        </button>
      ) : (
        <NothingYet Icon={RouteIcon} text="You’re not partway through a journey." onBrowse={onBrowse} />
      )}
    </>
  )
}

// A trip's journeys in a row you scroll left and right through, in the order
// you'll walk them: with a finger, or by dragging it with the mouse. Tapping
// it opens the trip.
function TripPhotos({ photos, onOpen }) {
  const rowRef = useRef(null)
  useMouseScroll(rowRef)

  return (
    <div className="tripPhotos" ref={rowRef} onClick={onOpen}>
      {photos.map(({ id, day, journey }) => (
        <div className="tripPhoto" key={id}>
          <img
            src={journey.photo}
            alt=""
            style={{ objectPosition: journey.photoPosition }}
            loading="lazy"
            draggable={false}
          />
          <p className="tripPhotoDay">Day {day}</p>
          <p className="tripPhotoTitle">{journey.name}</p>
        </div>
      ))}
    </div>
  )
}

// One of your trips: its name, how big it is, and its journeys' photos.
// Tapping it opens the trip, and its dots have Edit Trip and Delete Trip.
function TripCard({ trip, journeyOf, onOpen, onEdit, onDelete }) {
  const title = tripTitle(trip)
  const photos = trip.days.flatMap((day, index) =>
    day.journeys
      .map((entry) => ({ id: entry.id, day: index + 1, journey: journeyOf(entry.journeyId) }))
      .filter(({ journey }) => journey),
  )

  return (
    <div className="tripCard">
      {/* Stretched over the whole card, but under the row of photos, which has
          to be able to scroll. */}
      <button className="tripCardOpen" onClick={onOpen}>
        <span className="tripCardTitle">{title}</span>
        <span className="tripCardSize">{tripSize(trip)}</span>
      </button>
      <DotsMenu
        label={`${title}: edit or delete`}
        items={[
          { name: 'Edit Trip', Icon: PencilIcon, onPick: onEdit },
          { name: 'Delete Trip', Icon: BinIcon, onPick: onDelete, isRed: true },
        ]}
      />
      {photos.length > 0 ? (
        <TripPhotos photos={photos} onOpen={onOpen} />
      ) : (
        <p className="tripCardEmpty">No journeys in it yet.</p>
      )}
    </div>
  )
}

function TripsTab({ trips, journeyOf, onNewTrip, onOpenTrip, onEditTrip, onDeleteTrip }) {
  return (
    <>
      <div className="myTabHead">
        <h2 className="myTabTitle">My Trips</h2>
        <button className="newTrip" onClick={() => onNewTrip()}>
          <PlusIcon />
          New Trip
        </button>
      </div>
      {trips.length === 0 && (
        <NothingYet Icon={RouteIcon} text="Put journeys together into a trip, day by day, and it’ll show up here." />
      )}
      <div className="tripCards">
        {trips.map((trip) => (
          <TripCard
            key={trip.id}
            trip={trip}
            journeyOf={journeyOf}
            onOpen={() => onOpenTrip(trip)}
            onEdit={() => onEditTrip(trip)}
            onDelete={() => onDeleteTrip(trip)}
          />
        ))}
      </div>
    </>
  )
}

// The journeys you've finished, with a green tick. Tapping one starts it
// again, from Get Ready, or if you're already partway through it again, picks
// it up. They're only kept on a profile, so without one there's a way to make
// it instead.
function CompletedTab({ journeys, currentId, hasProfile, onStartAgain, onCreateProfile }) {
  return (
    <>
      <h2 className="myTabTitle">Completed Journeys</h2>
      {!hasProfile && (
        <SignUpCard
          label="No profile yet"
          text="With a profile, the journeys you finish are kept here, with your stats. It’s just your name."
          onCreate={onCreateProfile}
        />
      )}
      {hasProfile && journeys.length === 0 && (
        <NothingYet Icon={CheckIcon} text="Journeys you finish will show up here." />
      )}
      <div className="photoCards">
        {journeys.map((journey) => (
          <PhotoCard
            key={journey.id}
            journey={journey}
            onOpen={() => onStartAgain(journey)}
            corner={
              <span className="photoCardDone" role="img" aria-label="Completed">
                <CheckIcon />
              </span>
            }
            does={journey.id === currentId ? 'Resume' : 'Start Again'}
          />
        ))}
      </div>
    </>
  )
}

// `tab` is the one you're on, kept by App so it's still that one when you come
// back, and `keptScroll` how far down it you were.
function MyJourneysPage({
  tab,
  onTab,
  keptScroll,
  profile,
  journeys,
  progress,
  where,
  saved,
  trips,
  onResume,
  onOpenJourney,
  onToggleSaved,
  onStartAgain,
  onBrowse,
  onCreateProfile,
  onNewTrip,
  onOpenTrip,
  onEditTrip,
  onDeleteTrip,
  onAddToTrip,
}) {
  const pageRef = useRef(null)
  const tabRefs = useRef({})
  useKeptScroll(pageRef, keptScroll, 'myJourneys')

  // The journey being added to a trip, and the trip being deleted, while
  // their boxes are up.
  const [adding, setAdding] = useState(null)
  const [deleting, setDeleting] = useState(null)

  const journeyOf = (id) => journeys.find((journey) => journey.id === id)

  // Along the tabs with the arrow keys.
  function moveAlong(event) {
    const by = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
    if (by) {
      event.preventDefault()
      const index = TABS.findIndex(({ key }) => key === tab)
      const { key } = TABS.at((index + by) % TABS.length)
      onTab(key)
      tabRefs.current[key].focus()
    }
  }

  let content
  if (tab === 'current') {
    content = (
      <CurrentTab journey={journeyOf(progress?.journeyId)} where={where} onResume={onResume} onBrowse={onBrowse} />
    )
  } else if (tab === 'trips') {
    content = (
      <TripsTab
        trips={trips}
        journeyOf={journeyOf}
        onNewTrip={onNewTrip}
        onOpenTrip={onOpenTrip}
        onEditTrip={onEditTrip}
        onDeleteTrip={setDeleting}
      />
    )
  } else if (tab === 'completed') {
    content = (
      <CompletedTab
        journeys={completedJourneys(journeys, profile)}
        currentId={progress?.journeyId}
        hasProfile={profile !== null}
        onStartAgain={onStartAgain}
        onCreateProfile={onCreateProfile}
      />
    )
  } else {
    content = (
      <SavedTab
        // The latest is last in `saved`.
        journeys={saved.map(journeyOf).filter(Boolean).reverse()}
        onOpenJourney={onOpenJourney}
        onToggleSaved={onToggleSaved}
        // With no trips to choose from, it's straight on to a new one.
        onAddToTrip={(journey) => (trips.length > 0 ? setAdding(journey) : onNewTrip(journey.id))}
        onBrowse={onBrowse}
      />
    )
  }

  return (
    <div className="myJourneysPage" ref={pageRef}>
      <div className="myHero">
        <img className="myHeroArt" src={fujiPicture} alt="" />
        <Header />
        <h1 className="myTitle">My Journeys</h1>
        <p className="myText">Your adventures, memories, and where to next.</p>
      </div>

      <div className="myTabs" role="tablist" aria-label="My Journeys">
        {TABS.map(({ key, name }) => (
          <button
            key={key}
            ref={(element) => {
              tabRefs.current[key] = element
            }}
            className={tab === key ? 'myTab isCurrent' : 'myTab'}
            role="tab"
            id={`myTab-${key}`}
            aria-selected={tab === key}
            aria-controls="myTabPanel"
            tabIndex={tab === key ? 0 : -1}
            onClick={() => onTab(key)}
            onKeyDown={moveAlong}
          >
            {/* The name's there twice, the second in bold and unseen, so the
                tabs don't shift as the one you're on turns bold. */}
            <span className="myTabName" data-name={name}>
              {name}
            </span>
          </button>
        ))}
      </div>

      {/* Keyed by tab, so each fades in. */}
      <div className="myTabPanel" role="tabpanel" id="myTabPanel" aria-labelledby={`myTab-${tab}`} key={tab}>
        {content}
      </div>

      {adding && (
        <AddToTripPrompt
          journey={adding}
          trips={trips}
          onPickDay={(trip, dayId) => {
            setAdding(null)
            onAddToTrip(trip, dayId, adding.id)
          }}
          onNewTrip={() => onNewTrip(adding.id)}
          onClose={() => setAdding(null)}
        />
      )}

      {deleting && (
        <DeleteTripPrompt
          trip={deleting}
          onDelete={() => {
            setDeleting(null)
            onDeleteTrip(deleting)
          }}
          onKeep={() => setDeleting(null)}
        />
      )}
    </div>
  )
}

export default MyJourneysPage
