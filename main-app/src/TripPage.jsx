import { useRef } from 'react'

import Header from './Header.jsx'
import JourneyRow from './JourneyRow.jsx'
import { ArrowLeftIcon, ChevronRightIcon, PencilIcon } from './Icons.jsx'
import { dayTitles, tripSize, tripTitle } from './trips.js'
import { useKeptScroll } from './useKeptScroll.js'

// One of your trips, from My Trips, to look at: its days in order, with the
// journeys on each, which open from here. Nothing can be changed by accident:
// Edit, at the top right, goes on to Trip Planner for that (the developer's
// call, 18 Dec 2026).
function TripPage({ trip, journeys, keptScroll, onOpenJourney, onEdit, onBack }) {
  const pageRef = useRef(null)
  useKeptScroll(pageRef, keptScroll, 'trip')

  const titles = dayTitles(trip.days)

  return (
    <div className="stepPage tripPage" ref={pageRef}>
      <div className="stepBar">
        <button className="stepBack" onClick={onBack} aria-label="Back to My Trips">
          <ArrowLeftIcon />
        </button>
        <Header />
        <button className="stepSkip tripEdit" onClick={onEdit}>
          <PencilIcon />
          Edit
        </button>
      </div>

      <h1 className="stepTitle">{tripTitle(trip)}</h1>
      <p className="stepText">{tripSize(trip)}</p>

      {trip.days.map((day, index) => {
        const entries = day.journeys
          .map((entry) => ({ id: entry.id, journey: journeys.find((journey) => journey.id === entry.journeyId) }))
          .filter(({ journey }) => journey)
        return (
          <section className="planDay" key={day.id}>
            <h2 className="planDayHead">
              <span className="planDayNumber">Day {index + 1}</span>
              <span className="planDayName">{titles[index]}</span>
            </h2>
            {entries.map(({ id, journey }) => (
              <div className="planEntry" key={id}>
                <button className="planEntryOpen" onClick={() => onOpenJourney(journey)}>
                  <JourneyRow journey={journey} />
                  <ChevronRightIcon className="planEntryGo" />
                </button>
              </div>
            ))}
            {entries.length === 0 && <p className="planDayEmpty">No journeys yet</p>}
          </section>
        )
      })}
      {trip.days.length === 0 && <p className="planNoDays">There are no days in this trip yet. Edit it to add some.</p>}
    </div>
  )
}

export default TripPage
