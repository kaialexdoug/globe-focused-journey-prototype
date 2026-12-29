import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { stopsOf } from '../../../main-app/src/journeyFormat.js'
import { EditingContext } from '../blocks/editing.js'
import { BLOCKS, blocksFor, PAGES, STEP_PAGE } from '../blocks/registry.js'
import Careful from '../Careful.jsx'
import ExitDialog from '../ExitDialog.jsx'
import { CheckIcon, ExitIcon, HistoryIcon, PhoneIcon, PlusIcon, RedoIcon, SaveIcon, SendIcon, UndoIcon } from '../Icons.jsx'
import { check, hasBlockers, placeOfStop } from '../model/checks.js'
import { PART_ABOUT, PART_NAMES, STATUSES } from '../model/choices.js'
import { changed, fingerprint, getAt, setAt } from '../model/data.js'
import { borrowStep, swapSteps } from '../model/steps.js'
import { SavedSince } from '../store/database.js'
import { saveDraft, setStatus, uniqueName } from '../store/journeys.js'
import { takeNote } from '../store/publish.js'
import StudioBrand from '../StudioBrand.jsx'
import BlockCard from './BlockCard.jsx'
import BorrowDialog from './BorrowDialog.jsx'
import ChecksPanel from './ChecksPanel.jsx'
import ClashDialog from './ClashDialog.jsx'
import HistoryDialog from './HistoryDialog.jsx'
import LiveView from './LiveView.jsx'
import PhotoDialog from './PhotoDialog.jsx'
import PublishDialog from './PublishDialog.jsx'
import RoutePage from './RoutePage.jsx'
import Storyboard from './Storyboard.jsx'
import { useHistory } from './useHistory.js'

// Where a journey's made. Three columns:
// - left, the storyboard: its pages, from the cover to the ending;
// - middle, the page that's open, as a stack of blocks (blocks/registry.js),
//   each with its own fields. Ones a journey can do without can be added and
//   removed;
// - right, the live view: the app's own screens with this journey in them,
//   going to whichever screen shows the block being worked on.
//
// Every journey opens here, the app's own too. Nothing's kept until Save, and
// nothing reaches the app until it's put in (PublishDialog.jsx).
export default function Editor({ entry, onExit, registerGuard }) {
  const { data, change, canUndo, canRedo, ...steps } = useHistory(entry.data)
  // The last save: what was in it, when, whose, and which one, to tell if
  // someone else has saved it since.
  const [saved, setSaved] = useState(() => savedAs(entry.data, entry.draft))
  const [clash, setClash] = useState(null)
  const [page, setPage] = useState('cover')
  const [view, setView] = useState({ screen: 'home', step: 'departure' })
  // The block a check pointed to, outlined for a moment.
  const [marked, setMarked] = useState(null)
  const [photo, setPhoto] = useState(null)
  const [borrowing, setBorrowing] = useState(false)
  const [open, setOpen] = useState(null)
  const [exitStep, setExitStep] = useState(null)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState(() => {
    const done = takeNote(entry.id)
    return done && (done === 'in' ? 'It’s in the app now, on this computer.' : 'Taken out of the app.')
  })
  // On a small window there's only room for the steps or the phone.
  const [showsLive, setShowsLive] = useState(false)
  const middleRef = useRef(null)
  // What a message said may not be so any more once it's undone.
  const undo = () => {
    steps.undo()
    setMessage(null)
  }
  const redo = () => {
    steps.redo()
    setMessage(null)
  }

  const problems = useMemo(() => check(data), [data])
  const stops = stopsOf(data)
  const at = stops.find((each) => placeOfStop(each) === page) ?? null
  // A detour that's gone (undone, say) leaves its page behind.
  const shownPage = at || PAGES[page] ? page : 'build'
  const step = at ?? (PAGES[shownPage] ? null : stops.find(({ part }) => part === 'build'))
  const now = fingerprint(data)
  const hasUnsaved = now !== saved.text

  // --- Changing it ---

  const merge = useCallback(
    (path, changes) =>
      change(
        (before) =>
          path.length === 0 ? changed(before, changes) : setAt(before, path, changed(getAt(before, path), changes)),
        `${path.join('.')}:${Object.keys(changes)}`,
      ),
    [change],
  )
  const set = useCallback((path, value) => change((before) => setAt(before, path, value), path.join('.')), [change])
  const rewrite = useCallback((next) => change(next), [change])

  const goTo = useCallback((next, screen) => {
    setPage(next)
    setMarked(null)
    const usual = PAGES[next]?.screen ?? STEP_PAGE.screen
    setView((before) => ({ screen: screen ?? usual, step: PAGES[next] ? before.step : next }))
    middleRef.current?.scrollTo(0, 0)
  }, [])

  const editing = useMemo(
    () => ({ data, merge, set, rewrite, goTo, openPhoto: setPhoto }),
    [data, merge, set, rewrite, goTo],
  )

  // --- Saving and leaving ---

  // `over` saves over what someone else has saved since.
  async function save({ over = false } = {}) {
    if (saving) {
      return false
    }
    setSaving(true)
    try {
      const wanted = data.name.trim()
      const named = { ...data, name: uniqueName(wanted, data.id) }
      if (named.name !== data.name) {
        change(() => named)
      }
      setSaved(savedAs(named, await saveDraft(named, '', over ? null : saved.revision)))
      setMessage(null)
      setClash(null)
      return true
    } catch (error) {
      if (error instanceof SavedSince) {
        setOpen(null)
        setClash(error)
        return false
      }
      console.error(error)
      setMessage(`It couldn’t be saved: ${error.message || 'the browser said no.'}`)
      return false
    } finally {
      setSaving(false)
    }
  }

  const latest = useRef({})
  useEffect(() => {
    latest.current = { hasUnsaved, save, undo, redo }
  })
  useEffect(() => {
    registerGuard({ hasUnsaved: () => latest.current.hasUnsaved, askToExit: () => setExitStep('ask') })
    return () => registerGuard(null)
  }, [registerGuard])

  useEffect(() => {
    if (!hasUnsaved) {
      return undefined
    }
    const warn = (event) => {
      event.preventDefault()
      event.returnValue = ''
    }
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [hasUnsaved])

  // Ctrl+S saves. Ctrl+Z and Ctrl+Y go back and forward through the whole
  // journey's changes, in a field too, so they always mean the same thing.
  useEffect(() => {
    function press(event) {
      if (!(event.ctrlKey || event.metaKey) || document.querySelector('dialog[open]')) {
        return
      }
      const key = event.key.toLowerCase()
      const does = { s: () => latest.current.save(), z: event.shiftKey ? latest.current.redo : latest.current.undo, y: latest.current.redo }[key]
      if (does) {
        event.preventDefault()
        does()
      }
    }
    window.addEventListener('keydown', press)
    return () => window.removeEventListener('keydown', press)
  }, [])

  // From the checks: to the page and block it's about.
  function goToProblem({ part, block }) {
    goTo(part, BLOCKS[block]?.screen)
    setMarked(block)
    requestAnimationFrame(() =>
      requestAnimationFrame(() =>
        middleRef.current?.querySelector(`[data-block="${block}"]`)?.scrollIntoView({ block: 'start', behavior: 'smooth' }),
      ),
    )
  }

  // --- The page that's open ---

  const item = step ? step.stop : data
  const path = step ? step.path : []
  const part = step?.part
  const changeItem = (changes) => merge(path, changes)
  const { shown, addable } = blocksFor(step ? STEP_PAGE.blocks : PAGES[shownPage].blocks, item, part)
  const pageProblems = problems.filter((each) => each.part === (step ? placeOfStop(step) : shownPage))
  const before = step && beforeStep(stops, step)
  const near = step && nearPoint(stops, step)
  const blockers = problems.filter(({ level }) => level === 'blocker').length
  const warnings = problems.filter(({ level }) => level === 'warning').length

  const work = (key) => {
    const { screen } = BLOCKS[key]
    setView((was) => {
      const next = { screen, step: step ? placeOfStop(step) : was.step }
      return was.screen === next.screen && was.step === next.step ? was : next
    })
  }

  return (
    <EditingContext value={editing}>
      <header className="studioHeader">
        <StudioBrand />
        <button type="button" className="studioExit" onClick={() => (hasUnsaved ? setExitStep('ask') : onExit())}>
          <ExitIcon />
          Exit
        </button>
        <div className="studioCrumb">
          <span className="studioJourneyName">{data.name.trim() || 'Untitled journey'}</span>
          <Standing entry={entry} />
        </div>

        <div className="editorTools">
          <button type="button" className="toolButton" onClick={undo} disabled={!canUndo} aria-label="Undo" title="Undo (Ctrl+Z)">
            <UndoIcon />
          </button>
          <button type="button" className="toolButton" onClick={redo} disabled={!canRedo} aria-label="Redo" title="Redo (Ctrl+Y)">
            <RedoIcon />
          </button>
          <button type="button" className="toolButton hasWords" onClick={() => setOpen('history')}>
            <HistoryIcon />
            History
          </button>
          <button
            type="button"
            className={`toolButton hasWords ${blockers > 0 ? 'is-blocker' : warnings > 0 ? 'is-warning' : 'is-clear'}`}
            onClick={() => setOpen(open === 'checks' ? null : 'checks')}
            aria-expanded={open === 'checks'}
          >
            <CheckIcon />
            {blockers > 0 ? `${blockers} to fix` : warnings > 0 ? `${warnings} to look at` : 'All clear'}
          </button>
          <button
            type="button"
            className="toolButton hasWords previewButton"
            onClick={() => setShowsLive(!showsLive)}
            aria-pressed={showsLive}
          >
            <PhoneIcon />
            {showsLive ? 'Edit' : 'Preview'}
          </button>
        </div>

        <div className="editorSaveArea">
          <p className="editorSavedAt" aria-live="polite">
            {hasUnsaved ? <span className="editorUnsaved">Unsaved changes</span> : lastSaved(saved)}
          </p>
          <button type="button" className="editorSave" onClick={() => save()} disabled={!hasUnsaved || saving}>
            <SaveIcon />
            Save
          </button>
          <button type="button" className="toolButton hasWords" onClick={() => setOpen('publish')}>
            <SendIcon />
            Share
          </button>
        </div>
      </header>

      {message && (
        <p className="editorMessage" role="status">
          {message}
          <button type="button" className="linkButton" onClick={() => setMessage(null)}>
            OK
          </button>
        </p>
      )}

      <div className={showsLive ? 'editor showsLive' : 'editor'}>
        <Storyboard
          data={data}
          page={step ? placeOfStop(step) : shownPage}
          problems={problems}
          onOpen={(next) => goTo(next)}
          onSwap={(one, other) => {
            rewrite((was) => swapSteps(was, one, other))
            setMessage('Swapped. The ways between the steps have changed, so work those out again in Route and timing.')
          }}
        />

        <main className="middle" ref={middleRef}>
          {open === 'checks' && <ChecksPanel problems={problems} data={data} onGo={goToProblem} onClose={() => setOpen(null)} />}
          <div className="middleTop">
            <div>
              {step && <p className="middlePart">{PART_NAMES[part]}</p>}
              <h2 className="middleTitle">{step ? step.stop.name || 'Not named yet' : PAGES[shownPage].name}</h2>
              {step && <p className="middleAbout">{PART_ABOUT[part]}</p>}
            </div>
            {step && (
              <button type="button" className="plainButton" onClick={() => setBorrowing(true)}>
                Use a step from another journey
              </button>
            )}
          </div>

          {shownPage === 'route' && (
            <Careful watch={data} sorry={SORRY}>
              <RoutePage />
            </Careful>
          )}
          {shown.map((key) => {
            const { Fields, isThere, gone } = BLOCKS[key]
            return (
              <BlockCard
                key={`${step ? step.stop.id : shownPage}-${key}`}
                blockKey={key}
                problems={pageProblems.filter((each) => each.block === key)}
                isMarked={marked === key}
                onWork={() => work(key)}
                onRemove={isThere ? () => change((was) => (path.length === 0 ? changed(was, gone) : setAt(was, path, changed(getAt(was, path), gone)))) : null}
              >
                <Careful watch={data} sorry={SORRY}>
                  <Fields item={item} path={path} part={part} before={before} near={near} change={changeItem} />
                </Careful>
              </BlockCard>
            )
          })}

          {addable.length > 0 && (
            <div className="addBlocks">
              <p className="fieldLabel">Add a block</p>
              <div className="adders">
                {addable.map((key) => (
                  <button
                    key={key}
                    type="button"
                    className="addButton"
                    title={BLOCKS[key].about}
                    onClick={() => {
                      changeItem(BLOCKS[key].start(data))
                      work(key)
                    }}
                  >
                    <PlusIcon />
                    {BLOCKS[key].name}
                  </button>
                ))}
              </div>
            </div>
          )}
        </main>

        <LiveView data={data} view={view} onView={setView} onStep={Boolean(step)} />
      </div>

      {photo && (
        <PhotoDialog
          key={photo.path.join('.')}
          data={data}
          target={photo}
          onDone={(photoPath, next) => {
            change((was) => (photoPath.length === 0 ? next : setAt(was, photoPath, next)))
            setPhoto(null)
          }}
          onClose={() => setPhoto(null)}
        />
      )}
      {borrowing && step && (
        <BorrowDialog
          here={data.id}
          replacing={step.stop.name}
          onChoose={(from, suggestions) => {
            const isDetour = part === 'detour'
            const next = borrowStep(data, path, from, suggestions)
            change(() => next)
            setBorrowing(false)
            if (isDetour) {
              goTo(getAt(next, path).id)
            }
            setMessage('Its photo, story and suggestions came with it. Work out the way there again, and check the Thread fits.')
          }}
          onClose={() => setBorrowing(false)}
        />
      )}
      {open === 'history' && (
        <HistoryDialog
          entry={entry}
          data={data}
          onRestore={(old) => {
            change(() => old)
            setOpen(null)
            setMessage('Back to that version. It isn’t kept until you save, and Undo takes you back.')
          }}
          onClose={() => setOpen(null)}
        />
      )}
      {open === 'publish' && (
        <PublishDialog
          entry={entry}
          data={data}
          problems={problems}
          hasUnsaved={hasUnsaved}
          canGoIn={!hasBlockers(problems)}
          statuses={STATUSES}
          onStatus={(status) => setStatus(entry.id, status)}
          onSave={save}
          onChecks={() => setOpen('checks')}
          onClose={() => setOpen(null)}
        />
      )}
      {clash && (
        <ClashDialog
          by={clash.by}
          at={clash.at}
          busy={saving}
          onSaveOver={() => save({ over: true })}
          onSeeHistory={() => {
            setClash(null)
            setOpen('history')
          }}
          onClose={() => setClash(null)}
        />
      )}
      {exitStep && (
        <ExitDialog
          step={exitStep}
          onSaveAndExit={async () => {
            if (await save()) {
              onExit()
            } else {
              setExitStep(null)
            }
          }}
          onExitWithoutSaving={() => setExitStep('warn')}
          onLoseChanges={onExit}
          onKeepEditing={() => setExitStep(null)}
        />
      )}
    </EditingContext>
  )
}

const SORRY = <p className="fieldWarning">This couldn’t be shown. Undo goes back to before it happened.</p>

const STANDING = { app: 'In the app', changed: 'Changed from the app', new: 'Not in the app', missing: 'Not copied in' }

function Standing({ entry }) {
  const status = STATUSES.find(({ value }) => value === entry.draft?.status)
  const words = entry.standing === 'app' || !status ? STANDING[entry.standing] : `${status.label} · ${STANDING[entry.standing]}`
  return <span className={`standing is-${entry.standing}`}>{words}</span>
}

// The step this one's reached from: the one before it, or for a detour, the
// Build.
function beforeStep(stops, step) {
  if (step.part === 'detour') {
    return stops.find(({ part }) => part === 'build').stop
  }
  const main = stops.filter(({ part }) => part !== 'detour')
  return main[main.indexOf(step) - 1]?.stop ?? null
}

// Where to start a step's map when it has no spot yet: the nearest step
// before it that has one, or else any that has.
function nearPoint(stops, step) {
  const at = stops.indexOf(step)
  const earlier = stops.slice(0, at).reverse()
  return [...earlier, ...stops.slice(at)].find(({ stop }) => stop.mapPoint)?.stop.mapPoint ?? null
}

const savedAs = (data, draft) => ({
  text: fingerprint(data),
  at: draft?.savedAt ?? null,
  by: draft?.savedBy ?? null,
  revision: draft?.revision ?? 0,
})

// "Last saved at 3:42 PM" today, or "Last saved Nov 5 at 3:42 PM" before, and
// "by Kai" with a database.
function lastSaved({ at, by }) {
  if (!at) {
    return 'No changes'
  }
  const date = new Date(at)
  const who = by ? ` by ${by}` : ''
  const time = date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
  return date.toDateString() === new Date().toDateString()
    ? `Last saved${who} at ${time}`
    : `Last saved${who} ${date.toLocaleDateString([], { month: 'short', day: 'numeric' })} at ${time}`
}
