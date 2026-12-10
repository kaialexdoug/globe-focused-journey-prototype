import { useEffect, useState } from 'react'

import { journeyPlaceName } from './journeyPlaces.js'
import { hoursToday, placeNow, weekdayName } from './openingHours.js'

// Hours & closures on Get Ready (GetReadyPage.jsx), for journeys with a chart
// of their places' hours (`openingHours`, openingHours.js): each place with
// just today's hours where the journey is, and a label saying how it stands
// now, in its colour: OPEN (green), CLOSING SOON (yellow, 2 hours or less to
// closing, or to last entry), CLOSING VERY SOON (orange, under 30 minutes),
// CLOSED (red, with when it opens next), or CHECK HOURS (gray, when they
// aren't known). Just the hours, to be quick to skim: no notes. It looks
// again every half a minute while it's showing.
// The Details tab keeps the full write-up, with the seasons and closures.

const STATUS = {
  open: { label: 'Open', className: 'isOpen' },
  soon: { label: 'Closing soon', className: 'isSoon' },
  verySoon: { label: 'Closing very soon', className: 'isVerySoon' },
  closed: { label: 'Closed', className: 'isClosed' },
  unknown: { label: 'Check hours', className: 'isUnknown' },
}

function TodaysHours({ journey }) {
  const [at, setAt] = useState(() => new Date())
  useEffect(() => {
    const timer = setInterval(() => setAt(new Date()), 30000)
    return () => clearInterval(timer)
  }, [])

  const now = placeNow(journey.timeZone, at)
  const phone = placeNow(undefined, at)
  const sameTime = now.day === phone.day && now.minutes === phone.minutes

  return (
    <>
      <p className="hoursDay">
        Today, {weekdayName(now)}
        {!sameTime && ` · local times in ${journeyPlaceName(journey)}`}
      </p>
      <ul className="hoursList">
        {Object.entries(journey.openingHours).map(([name, place]) => {
          const { status, today, lastEntry, next } = hoursToday(place, now)
          const { label, className } = STATUS[status]
          return (
            <li key={name} className="hoursRow">
              <div className="hoursText">
                <p className="hoursName">{name}</p>
                <p className="hoursToday">
                  {today}
                  {lastEntry && ` · last entry ${lastEntry}`}
                </p>
                {next && <p className="hoursNext">{next}</p>}
              </div>
              <span className={`hoursStatus ${className}`}>{label}</span>
            </li>
          )
        })}
      </ul>
    </>
  )
}

export default TodaysHours
