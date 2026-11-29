import { LeafIcon, SunIcon } from './Icons.jsx'
import StopWeather from './StopWeather.jsx'

// Weather & Best Time to Go, in the Details tab on a journey's page
// (JourneyPage.jsx): SEE CURRENT WEATHER FORECAST, the same fold-out forecast
// as on a stop's directions screen (StopWeather.jsx), for where the journey
// starts and the whole of the journey, then the best season and the best time
// of day to go, each in a card of its own.
//
// It needs the journey's `bestTime`: { season, seasonNote, timeOfDay,
// timeNote }, where the season is the best time of year ("Mid–late fall"),
// the time of day the best time to set off ("During daylight hours"), and
// each note says why (the time of day's note is optional). The forecast is
// only looked up once it's opened, and only for a first stop with its exact
// spot (`mapPoint`).

function BestTime({ journey }) {
  const { bestTime } = journey
  return (
    <>
      {journey.departure.mapPoint && <StopWeather journey={journey} stop={journey.departure} whole />}
      <ul className="bestTimeList">
        <li className="bestTimeCard">
          <LeafIcon className="bestTimeIcon" />
          <div>
            <p className="bestTimeLabel">Recommended season</p>
            <p className="bestTimeValue">{bestTime.season}</p>
            {bestTime.seasonNote && <p className="bestTimeNote">{bestTime.seasonNote}</p>}
          </div>
        </li>
        <li className="bestTimeCard">
          <SunIcon className="bestTimeIcon" />
          <div>
            <p className="bestTimeLabel">Recommended time of day</p>
            <p className="bestTimeValue">{bestTime.timeOfDay}</p>
            {bestTime.timeNote && <p className="bestTimeNote">{bestTime.timeNote}</p>}
          </div>
        </li>
      </ul>
    </>
  )
}

export default BestTime
