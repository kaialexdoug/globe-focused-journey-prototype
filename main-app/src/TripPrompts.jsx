import { useState } from 'react'

import PromptBox from './PromptBox.jsx'
import { CheckIcon, ChevronRightIcon, PlusIcon } from './Icons.jsx'
import { dayTitles, tripSize, tripTitle } from './trips.js'

// The boxes that come up over the screen about a trip.

// Add to Trip, on a saved journey: which trip, then which day of it. Or a new
// trip, which goes on to Trip Planner with the journey on its first day, or a
// new day on the end of the trip (a `dayId` of null). A day that has the
// journey already says so, and can't be picked.
export function AddToTripPrompt({ journey, trips, onPickDay, onNewTrip, onClose }) {
  const [trip, setTrip] = useState(null)

  if (!trip) {
    return (
      <PromptBox title="Add to which trip?" text={journey.name} onDismiss={onClose}>
        <div className="promptList">
          {trips.map((each) => (
            <button className="promptLine" key={each.id} onClick={() => setTrip(each)}>
              <span className="promptLineWords">
                <span className="promptLineName">{tripTitle(each)}</span>
                <span className="promptLineNote">{tripSize(each)}</span>
              </span>
              <ChevronRightIcon />
            </button>
          ))}
          <button className="promptLine isNew" onClick={onNewTrip}>
            <PlusIcon />
            New Trip
          </button>
        </div>
        <button className="backBtn" onClick={onClose}>
          Cancel
        </button>
      </PromptBox>
    )
  }

  const titles = dayTitles(trip.days)
  return (
    <PromptBox title="Which day?" text={tripTitle(trip)} onDismiss={onClose}>
      <div className="promptList">
        {trip.days.map((day, index) => {
          const isThere = day.journeys.some((entry) => entry.journeyId === journey.id)
          return (
            <button className="promptLine" key={day.id} disabled={isThere} onClick={() => onPickDay(trip, day.id)}>
              <span className="promptLineWords">
                <span className="promptLineName">
                  Day {index + 1} · {titles[index]}
                </span>
                {isThere && <span className="promptLineNote">On this day already</span>}
              </span>
              {isThere && <CheckIcon />}
            </button>
          )
        })}
        <button className="promptLine isNew" onClick={() => onPickDay(trip, null)}>
          <PlusIcon />
          New Day
        </button>
      </div>
      <button className="backBtn" onClick={() => setTrip(null)}>
        Back
      </button>
    </PromptBox>
  )
}

export function DeleteTripPrompt({ trip, onDelete, onKeep }) {
  return (
    <PromptBox
      title="Delete this trip?"
      text={`Are you sure you want to delete ${tripTitle(trip)}? This can’t be undone. The journeys in it aren’t deleted.`}
      onDismiss={onKeep}
    >
      <button className="introBtn" onClick={onKeep} autoFocus>
        Keep Trip
      </button>
      <button className="backBtn deleteLink" onClick={onDelete}>
        Delete Trip
      </button>
    </PromptBox>
  )
}

// Deleting a day in Trip Planner, if there are journeys on it.
export function DeleteDayPrompt({ name, onDelete, onKeep }) {
  return (
    <PromptBox
      title="Delete this day?"
      text={`${name} and the journeys on it will be taken off the trip.`}
      onDismiss={onKeep}
    >
      <button className="introBtn" onClick={onKeep} autoFocus>
        Keep Day
      </button>
      <button className="backBtn deleteLink" onClick={onDelete}>
        Delete Day
      </button>
    </PromptBox>
  )
}

// Leaving Trip Planner with changes that aren't saved. Tapping outside stays.
export function SaveTripPrompt({ onSave, onDontSave, onStay }) {
  return (
    <PromptBox title="Save your trip?" text="It has changes that aren’t saved yet." onDismiss={onStay}>
      <button className="introBtn" onClick={onSave} autoFocus>
        Save Trip
      </button>
      <button className="backBtn" onClick={onDontSave}>
        Don’t Save
      </button>
    </PromptBox>
  )
}
