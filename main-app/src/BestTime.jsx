import { LeafIcon, SunIcon } from './Icons.jsx'
import StopWeather from './StopWeather.jsx'
import { inUnits } from './measureText.js'
import { useUnits } from './units.js'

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
// spot (`mapPoint`). Any distances in the words are in the units picked in
// Settings (measureText.js).

function BestTime({ journey }) {
  const { bestTime } = journey
  const units = useUnits()
  return (
    <>
      {journey.departure.mapPoint && <StopWeather journey={journey} stop={journey.departure} whole />}
      <ul className="bestTimeList">
        <li className="bestTimeCard">
          <LeafIcon className="bestTimeIcon" />
          <div>
            <p className="bestTimeLabel">Recommended season</p>
            <p className="bestTimeValue">{inUnits(bestTime.season, units)}</p>
            {bestTime.seasonNote && <p className="bestTimeNote">{inUnits(bestTime.seasonNote, units)}</p>}
          </div>
        </li>
        <li className="bestTimeCard">
          <SunIcon className="bestTimeIcon" />
          <div>
            <p className="bestTimeLabel">Recommended time of day</p>
            <p className="bestTimeValue">{inUnits(bestTime.timeOfDay, units)}</p>
            {bestTime.timeNote && <p className="bestTimeNote">{inUnits(bestTime.timeNote, units)}</p>}
          </div>
        </li>
      </ul>
    </>
  )
}

export default BestTime
