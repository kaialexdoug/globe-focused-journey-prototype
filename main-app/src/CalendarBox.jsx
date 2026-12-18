import { useEffect, useRef, useState } from 'react'

import { dayFromKey, dayKey, dayName } from './days.js'
import { ChevronRightIcon, CloseIcon } from './Icons.jsx'

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

// How far ahead the calendar goes.
const MONTHS_AHEAD = 12

// The calendar for When are you going?, in a box over everything: a month at a
// time, starting with this one. Days gone by are greyed out and can't be
// picked, and today says "Now". `date` is the day picked already, or null for
// now; `onChoose` gets the day picked, or null for today. Tapping outside the
// box, the ✕ or Escape closes it without changing anything.
function CalendarBox({ today, date, onChoose, onDismiss }) {
  const boxRef = useRef(null)
  const [shown, setShown] = useState(() => {
    const first = dayFromKey(date ?? today)
    return { year: first.getFullYear(), month: first.getMonth() }
  })

  useEffect(() => {
    boxRef.current.focus()
    function handleKey(event) {
      if (event.key === 'Escape') {
        onDismiss()
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onDismiss])

  const thisMonth = dayFromKey(today)
  const monthsOn = (shown.year - thisMonth.getFullYear()) * 12 + shown.month - thisMonth.getMonth()
  const blanks = new Date(shown.year, shown.month, 1).getDay()
  const dayCount = new Date(shown.year, shown.month + 1, 0).getDate()
  const days = Array.from({ length: dayCount }, (_, index) => dayKey(new Date(shown.year, shown.month, index + 1)))
  const picked = date ?? today

  function showMonth(step) {
    const next = new Date(shown.year, shown.month + step, 1)
    setShown({ year: next.getFullYear(), month: next.getMonth() })
  }

  return (
    <div className="modalScrim" onClick={onDismiss}>
      <div
        ref={boxRef}
        className="calendarBox"
        role="dialog"
        aria-modal="true"
        aria-labelledby="calendarTitle"
        tabIndex={-1}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="calendarTop">
          <h2 id="calendarTitle" className="calendarTitle">
            When are you going?
          </h2>
          <button className="calendarClose" onClick={onDismiss} aria-label="Close">
            <CloseIcon />
          </button>
        </div>

        <div className="calendarMonth">
          <button
            className="calendarStep"
            onClick={() => showMonth(-1)}
            disabled={monthsOn <= 0}
            aria-label="Month before"
          >
            <ChevronRightIcon className="isBack" />
          </button>
          <p aria-live="polite">
            {new Date(shown.year, shown.month, 1).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </p>
          <button
            className="calendarStep"
            onClick={() => showMonth(1)}
            disabled={monthsOn >= MONTHS_AHEAD}
            aria-label="Month after"
          >
            <ChevronRightIcon />
          </button>
        </div>

        <div className="calendarDays">
          {WEEKDAYS.map((weekday) => (
            <abbr key={weekday} className="calendarWeekday" title={weekday}>
              {weekday[0]}
            </abbr>
          ))}
          {days.map((key, index) => {
            const isToday = key === today
            const classes = ['calendarDay', isToday && 'isToday', key === picked && 'isPicked'].filter(Boolean)
            return (
              <button
                key={key}
                className={classes.join(' ')}
                // The 1st under its weekday; the rest follow on.
                style={index === 0 ? { gridColumnStart: blanks + 1 } : undefined}
                disabled={key < today}
                aria-pressed={key === picked}
                aria-label={isToday ? `Now, ${dayName(key)}` : dayName(key)}
                onClick={() => onChoose(isToday ? null : key)}
              >
                {index + 1}
                {isToday && <span className="calendarNow">Now</span>}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default CalendarBox
