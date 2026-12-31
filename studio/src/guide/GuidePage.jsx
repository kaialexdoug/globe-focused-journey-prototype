import { useCallback, useEffect, useState } from 'react'
import { NumberField, Row, Select, TextField, Toggle } from '../blocks/fields.jsx'
import { ABOUT_EACH, codeStanding, costOf, dayName, eventsIn, intentsIn, money, totalsOf } from '../model/guide.js'
import { NoGuideYet } from '../store/database.js'
import { getDatabase } from '../store/login.js'

// Your Guide, the app's AI guide, for the team (31 Dec 2026): whether it's on,
// how much it can be asked, access codes, and how it's been used. The guide
// itself is in main-app and supabase/, and its part of the database is
// database/guide.sql.

const count = (number) => number.toLocaleString('en-US')

export default function GuidePage() {
  const [guide, setGuide] = useState(null)
  const [problem, setProblem] = useState(null)

  const load = useCallback(
    () =>
      getDatabase()
        .guide()
        .then(
          (found) => {
            setGuide(found)
            setProblem(null)
          },
          (error) => setProblem(error),
        ),
    [],
  )
  useEffect(() => {
    load()
  }, [load])

  return (
    <main className="guide">
      <h1 className="libraryTitle">Your Guide</h1>
      <p className="guideAbout">The AI guide people can ask at each step of a journey. What’s changed here is for everyone, straight away.</p>
      {problem instanceof NoGuideYet ? (
        <div className="notice">
          <p>
            Your Guide isn’t set up in the database yet. Whoever looks after it can do that: the steps are in
            supabase/README.md in the project.
          </p>
          <button type="button" className="dialogPlain" onClick={load}>
            Check again
          </button>
        </div>
      ) : problem ? (
        <div className="notice" role="alert">
          <p>{problem.message}</p>
          <button type="button" className="dialogPlain" onClick={load}>
            Try again
          </button>
        </div>
      ) : null}
      {!guide && !problem && <p className="guideAbout">Looking…</p>}
      {guide && (
        <>
          {/* Starts again when the limits change, so the boxes are never out of date. */}
          <Limits key={LIMITS.map(({ key }) => guide.settings[key]).join()} settings={guide.settings} onChanged={load} />
          <Codes codes={guide.codes} onChanged={load} />
          <Use guide={guide} />
        </>
      )}
    </main>
  )
}

// Does something, and keeps whether it's busy and what went wrong.
function useAction() {
  const [isBusy, setIsBusy] = useState(false)
  const [problem, setProblem] = useState(null)
  async function run(action) {
    setIsBusy(true)
    setProblem(null)
    try {
      await action()
    } catch (error) {
      setProblem(error.message)
    } finally {
      setIsBusy(false)
    }
  }
  const said = problem && (
    <p className="heroBoxProblem" role="alert">
      {problem}
    </p>
  )
  return { isBusy, run, said }
}

const LIMITS = [
  { key: 'free_questions', label: 'Free questions', hint: 'For each phone without a code, ever.' },
  { key: 'free_a_day', label: 'Free ones a day', hint: 'For everyone without a code, together.' },
  { key: 'all_a_day', label: 'All questions a day', hint: 'For everyone at all. This is what keeps the bill down.' },
]

function Limits({ settings, onChanged }) {
  const [limits, setLimits] = useState(settings)
  const { isBusy, run, said } = useAction()
  const isChanged = LIMITS.some(({ key }) => limits[key] !== settings[key])
  const isWhole = LIMITS.every(({ key }) => limits[key] !== null)
  const change = (changes) =>
    run(async () => {
      await getDatabase().changeGuide(changes)
      await onChanged()
    })
  return (
    <section className="guidePart">
      <h2>On or off, and how much</h2>
      <Toggle
        label={settings.is_on ? 'It’s on' : 'It’s off'}
        about={settings.is_on ? 'Turn it off to stop every question at once, for everyone.' : 'Nobody can ask it anything until it’s turned on.'}
        value={settings.is_on}
        onChange={(isOn) => !isBusy && change({ is_on: isOn })}
      />
      <form
        className="guideForm"
        onSubmit={(event) => {
          event.preventDefault()
          change(Object.fromEntries(LIMITS.map(({ key }) => [key, limits[key]])))
        }}
      >
        <Row>
          {LIMITS.map(({ key, label, hint }) => (
            <NumberField key={key} label={label} hint={hint} value={limits[key]} onChange={(value) => setLimits({ ...limits, [key]: value })} />
          ))}
        </Row>
        {limits.all_a_day !== null && (
          <p className="fieldHint">
            A question costs around a tenth of a cent, so a day with all {count(limits.all_a_day)} would be about{' '}
            {money(limits.all_a_day * ABOUT_EACH)}.
          </p>
        )}
        <button type="submit" className="dialogPlain" disabled={!isChanged || !isWhole || isBusy}>
          Save the limits
        </button>
      </form>
      {said}
    </section>
  )
}

const LENGTHS = [
  { value: '7', label: '7 days' },
  { value: '30', label: '30 days' },
  { value: '90', label: '90 days' },
  { value: '365', label: 'A year' },
  { value: 'always', label: 'Until it’s turned off' },
]
const NEW_CODE = { name: '', aDay: 40, length: '30' }

function Codes({ codes, onChanged }) {
  const [wanted, setWanted] = useState(NEW_CODE)
  const [made, setMade] = useState(null)
  const [isCopied, setIsCopied] = useState(false)
  const { isBusy, run, said } = useAction()

  const make = () =>
    run(async () => {
      const days = wanted.length === 'always' ? null : Number(wanted.length)
      setMade(await getDatabase().makeGuideCode({ name: wanted.name.trim(), aDay: wanted.aDay, days }))
      setIsCopied(false)
      setWanted(NEW_CODE)
      await onChanged()
    })
  const copy = () =>
    run(async () => {
      await navigator.clipboard.writeText(made.code).catch(() => {
        throw new Error('It couldn’t be copied. Select the code and copy it yourself.')
      })
      setIsCopied(true)
    })
  const turn = ({ id, is_on: isOn }) =>
    run(async () => {
      await getDatabase().switchGuideCode(id, !isOn)
      await onChanged()
    })

  return (
    <section className="guidePart">
      <h2>Access codes</h2>
      <p className="fieldHint">
        For letting someone ask more than the free ones. They type it in the app, under “Have a code?” at the bottom of the guide.
      </p>
      {made ? (
        <div className="notice" role="status">
          <p>
            {made.name}’s code is <strong className="guideCode">{made.code}</strong>
            <br />
            Copy it now. It can’t be shown again.
          </p>
          <span className="guideButtons">
            <button type="button" className="dialogMain" onClick={copy} disabled={isBusy}>
              {isCopied ? 'Copied' : 'Copy'}
            </button>
            <button type="button" className="dialogPlain" onClick={() => setMade(null)}>
              Done
            </button>
          </span>
        </div>
      ) : (
        <form
          className="guideForm"
          onSubmit={(event) => {
            event.preventDefault()
            make()
          }}
        >
          <Row>
            <TextField label="Who it’s for" value={wanted.name} onChange={(name) => setWanted({ ...wanted, name })} placeholder="Dad" />
            <NumberField label="Questions a day" value={wanted.aDay} onChange={(aDay) => setWanted({ ...wanted, aDay })} />
            <Select label="Works for" options={LENGTHS} value={wanted.length} onChange={(length) => setWanted({ ...wanted, length })} />
          </Row>
          <button type="submit" className="dialogMain" disabled={!wanted.name.trim() || !wanted.aDay || isBusy}>
            Make a code
          </button>
        </form>
      )}
      {said}
      {codes.length > 0 && (
        <table className="guideTable">
          <thead>
            <tr>
              <th scope="col">For</th>
              <th scope="col">Ends in</th>
              <th scope="col">A day</th>
              <th scope="col">Asked</th>
              <th scope="col">Now</th>
              <td />
            </tr>
          </thead>
          <tbody>
            {codes.map((code) => {
              const { isWorking, text } = codeStanding(code)
              return (
                <tr key={code.id} className={isWorking ? undefined : 'isOver'}>
                  <th scope="row">{code.name}</th>
                  <td>{code.ending}</td>
                  <td>{count(code.questions_a_day)}</td>
                  <td>{count(code.asked)}</td>
                  <td>{text}</td>
                  <td>
                    {(isWorking || !code.is_on) && (
                      <button type="button" className="linkButton" disabled={isBusy} onClick={() => turn(code)} aria-label={`Turn ${code.is_on ? 'off' : 'on'} ${code.name}’s code`}>
                        {code.is_on ? 'Turn off' : 'Turn on'}
                      </button>
                    )}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      )}
    </section>
  )
}

function Use({ guide }) {
  const { answered, failed, unsure, cost, seconds } = totalsOf(guide)
  if (guide.days.length === 0 && Object.keys(guide.events).length === 0) {
    return (
      <section className="guidePart">
        <h2>The last 30 days</h2>
        <p className="fieldHint">Nobody’s asked it anything yet.</p>
      </section>
    )
  }
  return (
    <section className="guidePart">
      <h2>The last 30 days</h2>
      <p>
        <strong>{answered === 1 ? '1 question' : `${count(answered)} questions`}</strong> answered, for about <strong>{money(cost)}</strong>.
        {seconds !== null && ` An answer took ${seconds.toFixed(1)} seconds on average.`}
        {unsure > 0 && ` It said it wasn’t sure ${unsure === 1 ? 'once' : `${count(unsure)} times`}.`}
        {failed > 0 && ` ${failed === 1 ? '1 question' : `${count(failed)} questions`} couldn’t be answered.`}
      </p>
      <p className="fieldHint">The cost is worked out from Claude’s prices. The real bill is on platform.claude.com, under Usage.</p>
      <div className="guideLists">
        <Counts title="What they asked for" items={intentsIn(guide)} />
        <Counts title="What they did" items={eventsIn(guide)} />
      </div>
      {guide.days.length > 0 && (
        <details>
          <summary>Day by day</summary>
          <table className="guideTable">
            <thead>
              <tr>
                <th scope="col">Day</th>
                <th scope="col">Answered</th>
                <th scope="col">Couldn’t be</th>
                <th scope="col">Cost</th>
              </tr>
            </thead>
            <tbody>
              {guide.days.map((day) => (
                <tr key={day.day}>
                  <th scope="row">{dayName(day.day)}</th>
                  <td>{count(day.answered)}</td>
                  <td>{count(day.failed)}</td>
                  <td>{money(costOf(day))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </details>
      )}
    </section>
  )
}

function Counts({ title, items }) {
  if (items.length === 0) {
    return null
  }
  return (
    <div>
      <h3>{title}</h3>
      <dl className="guideCounts">
        {items.map(({ key, name, count: times }) => (
          <div key={key}>
            <dt>{name}</dt>
            <dd>{count(times)}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
