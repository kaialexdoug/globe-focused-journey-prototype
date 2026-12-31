import { useEffect, useLayoutEffect, useRef, useState } from 'react'

import { GuideWave } from './YourGuide.jsx'
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  BinocularsIcon,
  ClockIcon,
  CloseIcon,
  CulinaryIcon,
  HiddenGemIcon,
  LotusIcon,
  NavigateIcon,
  RestroomIcon,
  SparkleIcon,
  WalkIcon,
} from './Icons.jsx'
import { checkCode, tally, whereYouAre } from './guide.js'
import { canSkip, planGo, planPlace, planSkip } from './guideChanges.js'
import { findTimedRoute, googleMapsUrl, mapLibraries } from './googleMaps.js'
import { durationText, metersText } from './journeyTimes.js'
import { inUnits } from './measureText.js'
import { metersBetween } from './distance.js'
import { useUnits } from './units.js'
import { QUICK_ASKS } from './useGuide.js'

// Your Guide, open: a sheet of dark glass over the bottom half of the stop, so
// the journey's still there behind it, and just as it was when it's closed.
// It has quick buttons and somewhere to type, then what it says, with real
// places to go to. Anything that would change the journey is shown first, on a
// page of its own (Review), and only happens if you say so.

const QUICK_ICONS = {
  hungry: CulinaryIcon,
  restroom: RestroomIcon,
  quiet: LotusIcon,
  tellMore: SparkleIcon,
  explore: BinocularsIcon,
  shorter: ClockIcon,
  unexpected: HiddenGemIcon,
}

// How long to wait for Google's way to a place, before going by the map.
const ROUTE_WAIT = 6000
// Further than this, you're not at the journey yet, so it's from the stop.
const NEARBY_METERS = 5000

// Why there's no answer from the guide itself. Null needs no words.
const PROBLEMS = {
  offline: 'I can’t get through right now.',
  failed: 'Something went wrong at my end.',
  off: 'Your Guide is having a rest today.',
  busy: 'Your Guide has had a busy day, and is back tomorrow.',
  used: 'You’ve asked everything you can today. There’s more tomorrow.',
  journey: 'I don’t know this journey yet.',
  repeat: 'Something went wrong at my end.',
  code: 'Your access code has stopped working.',
  free_over: null,
}

function HoursText({ status, today }) {
  if (status === 'open') return <span className="guideOpen">Open now{today && ` · ${today}`}</span>
  if (status === 'soon') return <span className="guideSoon">Closes soon{today && ` · ${today}`}</span>
  return <span>Hours not confirmed</span>
}

// The place it recommends, with anything else under it as one line each.
// Tapping one of those brings it to the top.
function Places({ turn, stopName, onAdd, onTellMore, onKeepExploring, onDirections }) {
  const units = useUnits()
  const [chosenId, setChosenId] = useState(turn.places[0].id)
  const place = turn.places.find(({ id }) => id === chosenId)
  const others = turn.places.filter((each) => each !== place)
  const from = turn.fromYou ? 'from you' : `from ${stopName}`
  const straight = (meters) => `about ${metersText(meters, units)}`

  return (
    <div className="guidePlaces">
      <div className="guidePlace">
        <p className="guidePlaceName">{place.name}</p>
        {place.localName && <p className="guidePlaceLocal">{place.localName}</p>}
        {place.about && <p className="guidePlaceFacts">{inUnits(place.about, units)}</p>}
        <p className="guidePlaceFacts">
          {straight(place.meters)} {from}, in a straight line
        </p>
        {place.kind !== 'restroom' || place.today ? (
          <p className="guidePlaceFacts">
            <HoursText {...place} />
          </p>
        ) : null}
        <button className="guideMain" onClick={() => onAdd(place)}>
          Add to My Journey
        </button>
        <div className="guidePlaceMore">
          <button onClick={() => onTellMore(place)}>Tell Me More</button>
          <button onClick={onKeepExploring}>Keep Exploring</button>
        </div>
        <a
          className="guideMaps"
          href={googleMapsUrl({ mapPlace: `${place.point.lat},${place.point.lng}`, travelMode: 'walking' })}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onDirections}
        >
          <NavigateIcon />
          Open in Google Maps
        </a>
      </div>
      {others.length > 0 && (
        <ul className="guideOthers" aria-label="Or instead">
          {others.map((each) => (
            <li key={each.id}>
              <button onClick={() => setChosenId(each.id)}>
                <span>{each.name}</span>
                <span className="guideOtherFar">{straight(each.meters)}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
      <p className="guideCredit">
        {place.from === 'unfold' ? 'Picked by Unfold for this journey' : 'Place details © OpenStreetMap contributors'}
      </p>
    </div>
  )
}

// One question, and its answer.
function Turn({ turn, context, canShorten, onReview, onRetry, ...actions }) {
  const units = useUnits()
  if (turn.waiting) {
    return (
      <div className="guideTurn">
        <p className="guideAsked">{turn.asked}</p>
        <p className="guideWaiting">
          <GuideWave />
          Having a look around…
        </p>
      </div>
    )
  }
  if (turn.intent === 'shorter') {
    return (
      <div className="guideTurn">
        <p className="guideAsked">{turn.asked}</p>
        <p className="guideAnswer">
          {canShorten
            ? 'Of course. I’ve kept what matters most. Have a look before anything changes.'
            : 'There’s nothing I’d leave out from here. What’s left is the heart of it, so take it at your own pace.'}
        </p>
        {canShorten && (
          <button className="guideMain" onClick={() => onReview({ kind: 'skip' })}>
            See a Shorter Journey
          </button>
        )}
      </div>
    )
  }
  const problem = PROBLEMS[turn.problem]
  // Worked out again now, as you may have moved on since it was said.
  const { journey, at, walk } = context
  const change =
    turn.change &&
    (turn.change.kind === 'skip'
      ? planSkip(journey, at, walk, turn.change.parts)
      : planGo(journey, at, walk, turn.change.parts[0]))
  return (
    <div className="guideTurn">
      <p className="guideAsked">{turn.asked}</p>
      {problem && (
        <p className="guideAnswer">
          {problem}
          {turn.fromNotes && ' Here’s what Unfold already has for this stop.'}
        </p>
      )}
      {turn.answer && <p className="guideAnswer">{inUnits(turn.answer, units)}</p>}
      {!turn.sure && turn.answer && (
        <p className="guideUnsure">I couldn’t confirm all of this, so check before you count on it.</p>
      )}
      {(turn.problem === 'offline' || turn.problem === 'failed') && (
        <button className="guideQuiet" onClick={() => onRetry(turn)}>
          Try Again
        </button>
      )}
      {turn.places?.length > 0 && <Places turn={turn} stopName={context.stop.name} {...actions} />}
      {change && (
        <button className="guideMain" onClick={() => onReview(turn.change)}>
          See What Would Change
        </button>
      )}
    </div>
  )
}

// "45 min less", "about the same".
function differenceText(before, after, toText) {
  const change = after - before
  if (Math.round(Math.abs(change)) < 5 || toText(Math.abs(change)) === toText(0)) {
    return 'about the same'
  }
  return `${toText(Math.abs(change))} ${change < 0 ? 'less' : 'more'}`
}

function Stops({ stops }) {
  if (stops.length === 0) {
    return <p className="guideStopsNone">Your journey would finish here.</p>
  }
  return (
    <ol className="guideStops">
      {stops.map(({ name, isPeak, isNew, isGone }) => (
        <li key={name} className={isGone ? 'isGone' : isNew ? 'isNew' : undefined}>
          {isGone ? <s>{name}</s> : name}
          {isNew && <span>New</span>}
          {isPeak && <span>The Peak</span>}
          {isGone && <span>Left out</span>}
        </li>
      ))}
    </ol>
  )
}

// What a change would mean, before it's made. `options` are the stops that could
// be left out instead, for a shorter journey.
function Review({ plan, options, onOption, loading, onAccept, onDecline }) {
  const units = useUnits()
  const headingRef = useRef(null)
  useEffect(() => headingRef.current?.focus(), [])
  const minutes = (count) => durationText(Math.max(5, Math.round(count / 5) * 5))
  const meters = (count) => metersText(count, units)

  return (
    <div className="guideReview">
      <button className="guideBack" onClick={onDecline}>
        <ArrowLeftIcon />
        Back
      </button>
      <h2 className="guideTitle" tabIndex={-1} ref={headingRef}>
        {plan?.title ?? 'A stop along the way'}
      </h2>
      {loading || !plan ? (
        <p className="guideWaiting" role="status">
          <GuideWave />
          Working out the way…
        </p>
      ) : (
        <>
          <p className="guideAnswer">{plan.impact}</p>
          {options.length > 1 && (
            <div className="guideOptions" role="group" aria-label="What to leave out">
              {options.map(({ part, name, chosen }) => (
                <button key={part} aria-pressed={chosen} onClick={() => onOption(part)}>
                  Skip {name}
                </button>
              ))}
            </div>
          )}
          <div className="guideCompare">
            <section>
              <h3>Now</h3>
              <Stops stops={plan.before} />
            </section>
            <section>
              <h3>Instead</h3>
              <Stops stops={plan.after} />
            </section>
          </div>
          <dl className="guideNumbers">
            <div>
              <dt>
                <ClockIcon />
                Time left
              </dt>
              <dd>
                {plan.after.length === 0 ? 'None' : `About ${minutes(plan.minutes.after)}`}
                <span>{differenceText(plan.minutes.before, plan.minutes.after, minutes)}</span>
              </dd>
            </div>
            <div>
              <dt>
                <WalkIcon />
                Walking left
              </dt>
              <dd>
                About {meters(plan.meters.after)}
                <span>{differenceText(plan.meters.before, plan.meters.after, meters)}</span>
              </dd>
            </div>
          </dl>
          {plan.warnings.map((each) => (
            <p key={each} className="guideUnsure">
              {each}
            </p>
          ))}
          <button className="guideMain" onClick={onAccept}>
            {plan.action}
          </button>
          <button className="guideQuiet" onClick={onDecline}>
            Keep My Journey as It Is
          </button>
        </>
      )}
    </div>
  )
}

// Unfold Premium, which for now is an access code from the Unfold team.
function CodeForm({ onCode }) {
  const [code, setCode] = useState('')
  const [state, setState] = useState(null)

  async function submit(event) {
    event.preventDefault()
    setState('checking')
    try {
      const { ok } = await checkCode(code)
      if (ok) onCode(code)
      else setState('wrong')
    } catch {
      setState('offline')
    }
  }

  return (
    <form className="guideCode" onSubmit={submit}>
      <label htmlFor="guideCode">Premium access code</label>
      <div>
        <input
          id="guideCode"
          value={code}
          onChange={(event) => setCode(event.target.value)}
          placeholder="UNFOLD-…"
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          maxLength={40}
        />
        <button disabled={!code.trim() || state === 'checking'}>{state === 'checking' ? 'Checking' : 'Use Code'}</button>
      </div>
      <p role="status">
        {state === 'wrong' && 'That code doesn’t work. Check it, or ask whoever gave it to you.'}
        {state === 'offline' && 'It can’t be checked right now. Try again when you have signal.'}
      </p>
    </form>
  )
}

function GuideSheet({ guide, context, startWith, opener, onClose, onApply }) {
  const { journey, stop, at, walk } = context
  const { talks, allowance, hasCode, keepCode } = guide
  const turns = talks[`${journey.id} ${stop.id}`] ?? []
  const [message, setMessage] = useState('')
  // The change being looked at: { kind: 'skip', parts } | { kind: 'go', parts }
  // | { kind: 'place', place, from, way }.
  const [reviewing, setReviewing] = useState(null)
  const [codeOpen, setCodeOpen] = useState(false)
  const sheetRef = useRef(null)
  const lastTurnRef = useRef(null)
  const waiting = turns.some((turn) => turn.waiting)
  const outOfFree = allowance?.plan === 'free' && allowance.left <= 0 && !hasCode

  const ask = (question) => guide.ask(question, context)

  // Opened: the sheet's where the keyboard is, and back where it was after.
  // A question tapped on the card is asked straight away.
  const started = useRef(false)
  useLayoutEffect(() => {
    sheetRef.current.focus({ preventScroll: true })
    return () => {
      setTimeout(() => opener?.isConnected && opener.focus({ preventScroll: true }))
    }
  }, [opener])
  useEffect(() => {
    if (started.current) {
      return
    }
    started.current = true
    tally(journey.id, 'opened')
    if (startWith) {
      ask({ intent: startWith })
    }
  })

  useEffect(() => {
    function handleKey(event) {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose])

  // Up out of the way of a phone's keyboard, which covers the bottom of the
  // screen without the page getting any shorter.
  useEffect(() => {
    const view = window.visualViewport
    if (!view) {
      return
    }
    const fit = () => {
      const covered = Math.max(0, window.innerHeight - view.height - view.offsetTop)
      sheetRef.current?.style.setProperty('--guide-keyboard', `${covered}px`)
    }
    view.addEventListener('resize', fit)
    view.addEventListener('scroll', fit)
    return () => {
      view.removeEventListener('resize', fit)
      view.removeEventListener('scroll', fit)
    }
  }, [])

  // The newest question at the top, with its answer under it.
  const latest = turns.at(-1)
  useEffect(() => {
    if (latest && !reviewing) {
      lastTurnRef.current?.scrollIntoView({ block: 'start' })
    }
  }, [latest, reviewing])

  // A place's way is looked up with Google first, for its real distance. If
  // that can't be had, it's worked out from the map.
  async function reviewPlace(place) {
    setReviewing({ kind: 'place', place, loading: true })
    tally(journey.id, 'change_shown')
    const you = await whereYouAre()
    const from = you && metersBetween(you, place.point) <= NEARBY_METERS ? you : null
    let way = null
    try {
      const slow = new Promise((resolve) => setTimeout(() => resolve(null), ROUTE_WAIT))
      const looking = mapLibraries().then(({ Route }) =>
        findTimedRoute(Route, from ?? stop.mapPoint, { mapPoint: place.point, travelMode: 'walking' }),
      )
      way = await Promise.race([looking, slow])
    } catch {
      // Worked out from the map instead.
    }
    setReviewing((now) => (now?.place === place ? { kind: 'place', place, from, way } : now))
  }

  function review(change) {
    const parts = change.parts ?? canSkip(journey, at, walk).slice(0, 1)
    setReviewing({ kind: change.kind, parts })
    tally(journey.id, 'change_shown')
  }

  let plan = null
  let options = []
  if (reviewing?.kind === 'place') {
    plan = reviewing.loading ? null : planPlace(journey, at, walk, reviewing.place, reviewing)
  } else if (reviewing?.kind === 'skip') {
    plan = planSkip(journey, at, walk, reviewing.parts)
    options = canSkip(journey, at, walk).map((part) => ({
      part,
      name: journey[part].name,
      chosen: reviewing.parts.includes(part),
    }))
  } else if (reviewing?.kind === 'go') {
    plan = planGo(journey, at, walk, reviewing.parts[0])
  }

  function submit(event) {
    event.preventDefault()
    const text = message.trim()
    if (text && !waiting) {
      setMessage('')
      ask({ message: text })
    }
  }

  let allowanceText = 'A few questions are free'
  if (hasCode) allowanceText = 'Unfold Premium'
  if (allowance?.plan === 'free') {
    allowanceText = `${allowance.left} free ${allowance.left === 1 ? 'question' : 'questions'} left`
  }

  return (
    <div className="guideScrim" onClick={onClose}>
      <div
        className={turns.length > 0 || reviewing || codeOpen ? 'guideSheet isTall' : 'guideSheet'}
        role="dialog"
        aria-modal="true"
        aria-label="Your Unfold Guide"
        tabIndex={-1}
        ref={sheetRef}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="guideBar">
          <p>
            <GuideWave />
            Your Unfold Guide
          </p>
          <button onClick={onClose} aria-label="Close and go back to your journey">
            <CloseIcon />
          </button>
        </div>

        {reviewing ? (
          <div className="guideBody">
            <Review
              plan={plan}
              loading={reviewing.loading}
              options={options}
              onOption={(part) => setReviewing({ kind: 'skip', parts: [part] })}
              onAccept={() => {
                tally(journey.id, 'change_accepted')
                onApply(plan, reviewing.place)
              }}
              onDecline={() => {
                tally(journey.id, 'change_declined')
                setReviewing(null)
              }}
            />
          </div>
        ) : (
          <>
            <div className="guideBody">
              {turns.length === 0 && <h2 className="guideTitle">What do you need right now?</h2>}
              <div role="log" aria-label="Your questions and answers">
                {turns.map((turn) => (
                  <div key={turn.id} ref={turn === latest ? lastTurnRef : undefined}>
                    <Turn
                      turn={turn}
                      context={context}
                      canShorten={canSkip(journey, at, walk).length > 0}
                      onReview={review}
                      onRetry={({ intent, asked }) => ask(intent === 'message' ? { message: asked } : { intent })}
                      onAdd={reviewPlace}
                      onTellMore={(place) => ask({ message: `Tell me more about ${place.name}` })}
                      onKeepExploring={onClose}
                      onDirections={() => tally(journey.id, 'directions')}
                    />
                  </div>
                ))}
              </div>

              {outOfFree && (
                <div className="guidePremium">
                  <h3>There’s more with Unfold Premium</h3>
                  <p>
                    You’ve used your free questions. The buttons still show what Unfold has checked for each stop, and
                    your journey’s all here as always.
                  </p>
                </div>
              )}
              {(outOfFree || codeOpen) && (
                <CodeForm
                  onCode={(code) => {
                    keepCode(code)
                    setCodeOpen(false)
                  }}
                />
              )}

              <div className="guideQuick">
                {Object.entries(QUICK_ASKS).map(([intent, label]) => {
                  const QuickIcon = QUICK_ICONS[intent]
                  return (
                    <button key={intent} disabled={waiting} onClick={() => ask({ intent })}>
                      <QuickIcon />
                      {label}
                    </button>
                  )
                })}
              </div>

              <p className="guideSmall">
                {allowanceText}
                {!hasCode && !outOfFree && (
                  <button onClick={() => setCodeOpen(!codeOpen)} aria-expanded={codeOpen}>
                    Have a code?
                  </button>
                )}
              </p>
              <p className="guideSmall">
                Your Guide is an AI, so check anything that matters. Your question, and your location if it’s on, are
                sent to answer you, and Unfold doesn’t keep them.
              </p>
            </div>

            <form className="guideAsk" onSubmit={submit}>
              <input
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Ask about where you are"
                aria-label="Ask your guide"
                maxLength={300}
                enterKeyHint="send"
                disabled={outOfFree}
              />
              <button disabled={!message.trim() || waiting} aria-label="Ask">
                <ArrowRightIcon />
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}

export default GuideSheet
