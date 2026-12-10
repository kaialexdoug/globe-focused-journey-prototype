import { useId, useState } from 'react'

import {
  ChevronRightIcon,
  CloudIcon,
  ColdIcon,
  DrizzleIcon,
  FogIcon,
  HotIcon,
  MoonCloudIcon,
  MoonIcon,
  RainIcon,
  SnowIcon,
  StormIcon,
  SunIcon,
  SunriseIcon,
  SunsetIcon,
  WeatherIcon,
  WindIcon,
} from './Icons.jsx'
import { clockText, conditionWords, degreesText, sameTimeAsPhone, temperatureText, weatherKind } from './weather.js'

// The weather, in a box of its own (10 Dec 2026, after the developer's Get
// Ready mockup), as Get Ready shows it (GetReadyPage.jsx), and a stop's
// directions screen and the Details tab in a smaller size (StopWeather.jsx):
// CURRENT CONDITIONS FOR…, then the summary of the weather while the journey
// takes (forecastSummary in weather.js) with its symbol, and the temperature
// now between them; sunrise and sunset; and HOURLY WEATHER, which opens the
// next 24 hours an hour at a time (the first few in view, and the rest a
// swipe away). The box fades from the page's white into the summary's
// colour, on the right, like the route cards. Just the weather once it's in:
// each page says in its own words when it's still coming, or couldn't be had.

// The picture for each kind of weather (weatherKind in weather.js).
const KIND_ICONS = {
  clear: SunIcon,
  clearNight: MoonIcon,
  partly: WeatherIcon,
  partlyNight: MoonCloudIcon,
  cloudy: CloudIcon,
  fog: FogIcon,
  rain: RainIcon,
  snow: SnowIcon,
  storm: StormIcon,
  wind: WindIcon,
}

export function WeatherPicture({ weather, className }) {
  const Picture = KIND_ICONS[weatherKind(weather)]
  return <Picture className={className} />
}

// The summary's icon and colour, for each kind of weather it can be about
// (forecastSummary in weather.js), as Dad and the developer picked them:
// blue for thunderstorms, rain and drizzle; light blue for snow, freezing
// rain and cold; red-orange for heat; gray for wind, fog and cloud; and the
// app's usual orange, on a peach fade, for a clear or partly cloudy sky.
const SUMMARY_LOOKS = {
  storm: { Icon: StormIcon, tone: 'isBlue' },
  snow: { Icon: SnowIcon, tone: 'isIce' },
  freezingRain: { Icon: RainIcon, tone: 'isIce' },
  rain: { Icon: RainIcon, tone: 'isBlue' },
  drizzle: { Icon: DrizzleIcon, tone: 'isBlue' },
  hot: { Icon: HotIcon, tone: 'isHeat' },
  cold: { Icon: ColdIcon, tone: 'isIce' },
  wind: { Icon: WindIcon, tone: 'isGray' },
  fog: { Icon: FogIcon, tone: 'isGray' },
  clear: { Icon: SunIcon, tone: 'isFair' },
  clearNight: { Icon: MoonIcon, tone: 'isFair' },
  partly: { Icon: WeatherIcon, tone: 'isFair' },
  partlyNight: { Icon: MoonCloudIcon, tone: 'isFair' },
  cloudy: { Icon: CloudIcon, tone: 'isGray' },
}

// `heading` is what the box is about ("Current conditions for Waseda"),
// `place` is where the times are local to, if that isn't the phone's time
// ("Waseda"), and `summary` is from forecastSummary. With `hoursShown` (the
// Details tab, 10 Dec 2026, the developer's request), the next 24 hours are
// always there, under a plain HOURLY WEATHER, with nothing to open.
function WeatherReport({ conditions, summary, heading, place, units, hoursShown = false }) {
  const [opened, setOpened] = useState(false)
  const showHours = hoursShown || opened
  const hoursId = useId()
  const { Icon: SummaryIcon, tone } = SUMMARY_LOOKS[summary.type]
  return (
    <>
      <section className={`weatherBox ${tone}`} aria-label={heading}>
        <p className="weatherBoxLabel">{heading}</p>

        {/* The summary's symbol, the temperature now (and what it's like),
            then the summary. */}
        <div className="weatherBoxNow">
          <SummaryIcon className="weatherBoxIcon" />
          <div className="weatherBoxTemp">
            <p className="weatherBoxDegrees">{temperatureText(conditions.now.celsius, units)}</p>
            <p className="weatherBoxWords">{conditionWords(conditions.now.code)}</p>
          </div>
          <div>
            <p className="weatherBoxTitle">{summary.title}</p>
            <p className="weatherBoxText">{summary.text}</p>
          </div>
        </div>

        <div className="weatherBoxSun">
          <p className="weatherBoxSunItem">
            <SunriseIcon className="weatherBoxSunIcon" />
            Sunrise <strong>{clockText(conditions.sunrise)}</strong>
          </p>
          <p className="weatherBoxSunItem">
            <SunsetIcon className="weatherBoxSunIcon" />
            Sunset <strong>{clockText(conditions.sunset)}</strong>
          </p>
        </div>

        {hoursShown ? (
          <p className="weatherBoxToggle isStatic" id={hoursId}>
            Hourly weather
          </p>
        ) : (
          <button
            className={showHours ? 'weatherBoxToggle isOpen' : 'weatherBoxToggle'}
            onClick={() => setOpened((wasOpened) => !wasOpened)}
            aria-expanded={showHours}
            aria-controls={hoursId}
          >
            Hourly weather
            <ChevronRightIcon className="weatherBoxChevron" />
          </button>
        )}
        {/* Now, then every hour for the next day: folded away until it's
            opened (out of reach, inert, while it is), then the first few in
            view, and the rest a swipe away. */}
        <div
          className={showHours ? 'routeFold isOpen' : 'routeFold'}
          id={hoursShown ? undefined : hoursId}
          inert={!showHours}
        >
          <div className="routeFoldInner">
            <ol className="readyHours" aria-label="The next 24 hours">
              {conditions.hours.map((hour, index) => {
                const weather = index === 0 ? conditions.now : hour
                return (
                  <li key={hour.time} className="readyHour">
                    <span className="readyHourTime">{index === 0 ? 'Now' : clockText(hour.time)}</span>
                    <WeatherPicture weather={weather} className="readyHourIcon" />
                    <span className="visuallyHidden">{conditionWords(weather.code)}, </span>
                    <span className="readyHourTemp">{degreesText(weather.celsius, units)}</span>
                  </li>
                )
              })}
            </ol>
          </div>
        </div>
      </section>
      {!sameTimeAsPhone(conditions) && <p className="readyNote">Times are local to {place}.</p>}
      <p className="readyCredit">Weather from Open-Meteo.com</p>
    </>
  )
}

export default WeatherReport
