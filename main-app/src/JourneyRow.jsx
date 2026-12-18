import { ClockIcon } from './Icons.jsx'

// The small pieces a journey's shown with on My Journeys and in a trip.

// "~2½ hrs • Easy", with the clock in front.
export function TimeAndPace({ journey }) {
  return (
    <span className="timeAndPace">
      <ClockIcon />
      {journey.time.replace('hours', 'hrs')}
      <span className="timeAndPaceDot" aria-hidden="true">
        •
      </span>
      {journey.difficulty}
    </span>
  )
}

// What's in a journey's row in a trip, and on Add Journey: its photo, small,
// with its name, and its time and pace, beside it. A `note` goes in place of
// the time and pace: the stop a search found it by, say.
function JourneyRow({ journey, note = null }) {
  return (
    <span className="journeyRow">
      <img
        src={journey.photo}
        // Its name's right beside it.
        alt=""
        style={{ objectPosition: journey.photoPosition }}
        loading="lazy"
        draggable={false}
      />
      <span className="journeyRowWords">
        <span className="journeyRowTitle">{journey.name}</span>
        {note ? <span className="journeyRowNote">{note}</span> : <TimeAndPace journey={journey} />}
      </span>
    </span>
  )
}

export default JourneyRow
