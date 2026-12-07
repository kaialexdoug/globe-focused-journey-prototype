import { useState } from 'react'
import { loadGoogleMaps, TRAVEL_MODES as GOOGLE_TRAVEL_MODES } from '../../main-app/src/googleMaps.js'
import { durationText, metersText, stayText, TRAVEL_WORDS } from '../../main-app/src/journeyTimes.js'
import { EFFORT_LEVELS, STOP_TRAVEL_MODES } from './journeyStore.js'

// The Step Editor's GETTING THERE and TIME THERE sections (StopEditor.jsx),
// with the same fields as the app's stops, and a line showing how the app
// will put them.

// GETTING THERE: how you get to this step from the one before
// (`travelMode`), how far (`distanceMeters`) and how long (`travelMinutes`)
// that is, and how hard (`effort`: a level and a short note), as in the
// app's route preview. Work it out asks Google's Routes API for the route
// between the two steps' spots, and fills in the distance and minutes; they
// can be typed in too, which trains in Japan need, as Google has no train
// routes there. It's only asked when the button's pressed, as each time is
// billed.
//
// The first step (`previous` null) has nothing before it, so it's just how
// you get to the start, which the app uses for directions there.
export function GettingThere({ stop, previous, onChange }) {
  const [unit, setUnit] = useDistanceUnit()
  // What's happening with Work it out: null, or { kind: 'busy' | 'done' |
  // 'problem', text }.
  const [status, setStatus] = useState(null)
  const fieldId = (field) => `edit-${stop.id}-${field}`
  const mode = stop.travelMode ?? ''
  const effort = stop.effort ?? { level: '', note: '' }
  const modeWords = STOP_TRAVEL_MODES.find((each) => each.value === mode)?.label.toLowerCase()

  const modeSelect = (
    <select
      id={fieldId('travelMode')}
      className="stopInput"
      value={mode}
      onChange={(event) => {
        onChange({ travelMode: event.target.value })
        setStatus(null)
      }}
    >
      <option value="" disabled>
        Choose how
      </option>
      {STOP_TRAVEL_MODES.map((each) => (
        <option key={each.value} value={each.value}>
          {each.label}
        </option>
      ))}
    </select>
  )

  if (!previous) {
    return (
      <section className="stopSection" aria-labelledby={fieldId('travelHeading')}>
        <h4 className="stopSectionTitle" id={fieldId('travelHeading')}>
          Getting to the start
        </h4>
        <label className="stopFieldLabel" htmlFor={fieldId('travelMode')}>
          How you get here
        </label>
        {modeSelect}
        <p className="infoHint">
          This is the first step, so there’s no way from the step before. The app uses this for directions to the start.
        </p>
      </section>
    )
  }

  // Why Work it out can't be pressed yet, if it can't.
  const notYet = !mode
    ? 'Choose how you get here, then Work it out fills in the distance and time.'
    : !stop.mapPoint || !previous.mapPoint
      ? 'Set this step’s location, and the one before’s, to work it out.'
      : null

  async function workItOut() {
    setStatus({ kind: 'busy', text: 'Working it out…' })
    try {
      await loadGoogleMaps()
      const { Route } = await window.google.maps.importLibrary('routes')
      const { routes } = await Route.computeRoutes({
        origin: previous.mapPoint,
        destination: stop.mapPoint,
        travelMode: GOOGLE_TRAVEL_MODES[mode],
        // Only these: asking for more costs more.
        fields: ['distanceMeters', 'durationMillis'],
      })
      const route = routes?.[0]
      if (!route) {
        setStatus({
          kind: 'problem',
          text:
            mode === 'transit'
              ? 'Google has no transit route between these two spots (it has no train routes in Japan). Type the distance and minutes in.'
              : `Google has no ${modeWords} route between these two spots. Type the distance and minutes in.`,
        })
        return
      }
      onChange({
        distanceMeters: Math.round(route.distanceMeters),
        travelMinutes: Math.max(1, Math.round(route.durationMillis / 60000)),
      })
      setStatus({
        kind: 'done',
        text: `From Google’s ${modeWords} route. Work it out again if you move either step or change how you get here.`,
      })
    } catch {
      setStatus({ kind: 'problem', text: 'Couldn’t work it out just now. Type the distance and minutes in.' })
    }
  }

  const units = unit === 'mi' ? 'imperial' : 'metric'
  const level = EFFORT_LEVELS.find((each) => each.value === effort.level)
  const canPreview = mode && Number.isFinite(stop.distanceMeters) && Number.isFinite(stop.travelMinutes)

  return (
    <section className="stopSection" aria-labelledby={fieldId('travelHeading')}>
      <h4 className="stopSectionTitle" id={fieldId('travelHeading')}>
        Getting there
      </h4>
      <p className="infoHint isAbove">From the step before: {previous.title.trim() || 'Untitled step'}.</p>

      <label className="stopFieldLabel" htmlFor={fieldId('travelMode')}>
        How you get here
      </label>
      {modeSelect}

      <div className="stopPair">
        <div>
          <label className="stopFieldLabel" htmlFor={fieldId('distance')}>
            Distance
          </label>
          <div className="stopWithUnit">
            <DistanceInput
              id={fieldId('distance')}
              meters={stop.distanceMeters ?? null}
              unit={unit}
              onChange={(distanceMeters) => onChange({ distanceMeters })}
            />
            <select
              className="stopInput stopUnit"
              value={unit}
              onChange={(event) => setUnit(event.target.value)}
              aria-label="Distance in"
            >
              <option value="km">km</option>
              <option value="mi">miles</option>
            </select>
          </div>
        </div>
        <div>
          <label className="stopFieldLabel" htmlFor={fieldId('minutes')}>
            Time
          </label>
          <div className="stopWithUnit">
            <MinutesInput
              id={fieldId('minutes')}
              minutes={stop.travelMinutes ?? null}
              onChange={(travelMinutes) => onChange({ travelMinutes })}
            />
            <span className="stopUnitWord">min</span>
          </div>
        </div>
      </div>

      <div className="stopWorkOutRow">
        <button
          type="button"
          className="stopWorkOut"
          onClick={workItOut}
          disabled={Boolean(notYet) || status?.kind === 'busy'}
        >
          Work it out
        </button>
        <p
          className={status?.kind === 'problem' ? 'locationStatus isProblem' : 'locationStatus'}
          role="status"
          aria-live="polite"
        >
          {status?.text ?? notYet}
        </p>
      </div>

      <label className="stopFieldLabel" htmlFor={fieldId('effort')}>
        Effort
      </label>
      <select
        id={fieldId('effort')}
        className="stopInput"
        value={effort.level}
        onChange={(event) => onChange({ effort: { ...effort, level: event.target.value } })}
      >
        <option value="" disabled>
          Choose how hard
        </option>
        {EFFORT_LEVELS.map((each) => (
          <option key={each.value} value={each.value}>
            {each.label}
          </option>
        ))}
      </select>
      <input
        id={fieldId('effortNote')}
        className="stopInput stopEffortNote"
        value={effort.note}
        onChange={(event) => onChange({ effort: { ...effort, note: event.target.value } })}
        placeholder="A short note, like “Flat, along quiet streets”"
        maxLength={90}
        autoComplete="off"
        aria-label="Effort note"
      />

      {canPreview && (
        <p className="stopPreview">
          <span className="stopPreviewLabel">In the app’s route preview</span>
          {metersText(stop.distanceMeters, units)} · {durationText(stop.travelMinutes)} {TRAVEL_WORDS[mode]}
          {level && (
            <>
              <br />
              <span className={`stopEffort is-${level.value}`}>{level.label}</span>
              {effort.note.trim()}
            </>
          )}
        </p>
      )}
    </section>
  )
}

// TIME THERE: the suggested time to spend at the step, shortest and longest
// (`stayMinutes`), like "About 20–30 min" in the app.
export function TimeThere({ stop, onChange }) {
  const [shortest, longest] = stop.stayMinutes ?? [null, null]
  const fieldId = (field) => `edit-${stop.id}-${field}`
  const times = [shortest, longest].filter((minutes) => Number.isFinite(minutes))
  const shown = times.length > 0 && { stayMinutes: [Math.min(...times), Math.max(...times)] }

  return (
    <section className="stopSection" aria-labelledby={fieldId('stayHeading')}>
      <h4 className="stopSectionTitle" id={fieldId('stayHeading')}>
        Time there
      </h4>
      <p className="stopFieldLabel" id={fieldId('stayLabel')}>
        Time to spend here
      </p>
      <div className="stopStay" role="group" aria-labelledby={fieldId('stayLabel')}>
        <MinutesInput
          id={fieldId('stayShortest')}
          minutes={shortest ?? null}
          onChange={(minutes) => onChange({ stayMinutes: [minutes, longest ?? null] })}
          label="Shortest, in minutes"
        />
        <span className="stopUnitWord">to</span>
        <MinutesInput
          id={fieldId('stayLongest')}
          minutes={longest ?? null}
          onChange={(minutes) => onChange({ stayMinutes: [shortest ?? null, minutes] })}
          label="Longest, in minutes"
        />
        <span className="stopUnitWord">min</span>
      </div>
      {shown ? (
        <p className="stopPreview">
          <span className="stopPreviewLabel">In the app</span>
          {stayText(shown)}
        </p>
      ) : (
        <p className="infoHint">Just a guide, shortest and longest, like 20 to 30. With only one, it’s that long.</p>
      )}
    </section>
  )
}

// Whole minutes: only digits can be typed. Empty is null.
function MinutesInput({ id, minutes, onChange, label }) {
  return (
    <input
      id={id}
      className="stopInput stopNumber"
      value={minutes ?? ''}
      onChange={(event) => {
        const digits = event.target.value.replace(/\D/g, '').slice(0, 4)
        onChange(digits ? Number(digits) : null)
      }}
      inputMode="numeric"
      autoComplete="off"
      aria-label={label}
    />
  )
}

// A distance, typed in km or miles and kept in metres. What's typed is kept as
// it is while typing ("1." on the way to "1.5"), and shown afresh when the
// distance changes some other way (Work it out) or the unit does.
function DistanceInput({ id, meters, unit, onChange }) {
  const [text, setText] = useState(() => distanceIn(meters, unit))
  const [shown, setShown] = useState({ meters, unit })
  if (shown.meters !== meters || shown.unit !== unit) {
    setShown({ meters, unit })
    setText(distanceIn(meters, unit))
  }
  const typed = text.trim().replace(',', '.')
  const invalid = typed !== '' && !(Number(typed) >= 0)

  return (
    <input
      id={id}
      className="stopInput stopNumber"
      value={text}
      onChange={(event) => {
        const value = event.target.value
        const number = Number(value.trim().replace(',', '.'))
        const newMeters =
          value.trim() !== '' && number >= 0 ? Math.round(number * (unit === 'mi' ? METERS_A_MILE : 1000)) : null
        setText(value)
        setShown({ meters: newMeters, unit })
        onChange(newMeters)
      }}
      inputMode="decimal"
      autoComplete="off"
      aria-invalid={invalid}
    />
  )
}

const METERS_A_MILE = 1609.344

// "4.88", in km or miles, to two decimal places at most.
function distanceIn(meters, unit) {
  if (!Number.isFinite(meters)) return ''
  return String(Math.round((meters / (unit === 'mi' ? METERS_A_MILE : 1000)) * 100) / 100)
}

// Whether distances are typed in km or miles, remembered in this browser.
const UNIT_KEY = 'unfold-studio.distanceUnit'
function useDistanceUnit() {
  const [unit, setUnit] = useState(() => (localStorage.getItem(UNIT_KEY) === 'mi' ? 'mi' : 'km'))
  return [
    unit,
    (next) => {
      setUnit(next)
      localStorage.setItem(UNIT_KEY, next)
    },
  ]
}
