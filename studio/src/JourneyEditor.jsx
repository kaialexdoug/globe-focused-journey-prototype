import { useEffect, useRef, useState } from 'react'
import ExitDialog from './ExitDialog.jsx'
import { ExitIcon, SaveIcon } from './Icons.jsx'
import JourneyInfo from './JourneyInfo.jsx'
import { DEFAULT_NAME, deleteHeroImage, infoOf, madeInStudio, saveJourney } from './journeyStore.js'
import StopEditor from './StopEditor.jsx'
import StopList from './StopList.jsx'
import StudioBrand from './StudioBrand.jsx'

// Where a journey gets edited.
//
// Along the top: Exit, the journey's name, and Save, with when it was last
// saved. Changes to the journey's information and its stops aren't kept until
// Save. Exit asks whether to save first, if there's anything to save, and so
// does going Back (`registerGuard` lets the rest of the studio ask). Closing
// or refreshing the tab with unsaved changes gets the browser's own "leave
// site?" warning.
//
// Under that, two tabs, Journey Information first:
// - Journey Information (JourneyInfo.jsx): the journey's title and general
//   information, such as where it is and how long it takes.
// - Journey Steps: three sections side by side, with a faint line between
//   each, and each one's name in a faint strip across its top. On the left, a
//   fifth of the width, the Steps List: click a stop to pick it. In the middle,
//   the Step Editor, with the picked stop's type and title to change. On the
//   right, a live view of it as it'll look in the app, which is empty for now.
//
// Only a journey made in the studio can be changed. The app's own journeys are
// its files, so for now it says so instead.
export default function JourneyEditor({ journey, onExit, onSaved, registerGuard }) {
  const canChange = madeInStudio(journey)
  // A journey made here keeps its steps in a list. One of the app's uses
  // `stops` for something else ("~5 stops"), and its steps aren't shown here.
  const startStops = canChange ? (journey.stops ?? []) : []
  const [name, setName] = useState(journey.name)
  const [stops, setStops] = useState(startStops)
  const [info, setInfo] = useState(() => infoOf(journey))
  // As it was last saved, to tell whether anything's changed since.
  const [saved, setSaved] = useState(() => ({
    name: journey.name,
    stops: startStops,
    info: infoOf(journey),
    at: journey.savedAt,
  }))
  // Which tab is showing: 'info' (Journey Information) or 'steps'.
  const [tab, setTab] = useState('info')
  // The stop picked in the Steps List, open in the Step Editor.
  const [selectedId, setSelectedId] = useState(null)
  // Which question Exit is asking: 'ask' or 'warn' (see ExitDialog.jsx).
  const [exitStep, setExitStep] = useState(null)

  const selectedStop = stops.find((stop) => stop.id === selectedId) ?? null

  // A hero image attached since the last Save, and now replaced or removed
  // (or left behind by leaving without saving), isn't needed by anything.
  function letGoOfUnsavedHero(keepId = null) {
    const heroId = info.heroImage?.id
    if (heroId && heroId !== saved.info.heroImage?.id && heroId !== keepId) {
      deleteHeroImage(heroId)
    }
  }

  function changeInfo(changes) {
    if ('heroImage' in changes) {
      letGoOfUnsavedHero(changes.heroImage?.id)
    }
    setInfo((before) => ({ ...before, ...changes }))
  }

  function changeStop(id, changes) {
    setStops(stops.map((stop) => (stop.id === id ? { ...stop, ...changes } : stop)))
  }

  const hasUnsaved =
    canChange &&
    (name !== saved.name ||
      JSON.stringify(stops) !== JSON.stringify(saved.stops) ||
      JSON.stringify(info) !== JSON.stringify(saved.info))

  // So going Back asks about unsaved changes, the same as Exit.
  const hasUnsavedRef = useRef(hasUnsaved)
  useEffect(() => {
    hasUnsavedRef.current = hasUnsaved
  })
  useEffect(() => {
    registerGuard({ hasUnsaved: () => hasUnsavedRef.current, askToExit: () => setExitStep('ask') })
    return () => registerGuard(null)
  }, [registerGuard])

  // Closing or refreshing the tab.
  useEffect(() => {
    if (!hasUnsaved) {
      return
    }
    const warn = (event) => {
      event.preventDefault()
      event.returnValue = ''
    }
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [hasUnsaved])

  function save() {
    const result = saveJourney(journey.id, { name, stops, info })
    setName(result.name)
    setStops(result.stops)
    setInfo(result.info)
    setSaved({ name: result.name, stops: result.stops, info: result.info, at: result.savedAt })
    onSaved()
  }

  function exit() {
    if (hasUnsaved) {
      setExitStep('ask')
    } else {
      onExit()
    }
  }

  return (
    <>
      <header className="studioHeader">
        <StudioBrand />
        <button className="studioExit" onClick={exit}>
          <ExitIcon />
          Exit
        </button>
        {/* After Exit, like the next step along: "Exit / Untitled journey".
            It's changed in the Journey Information tab. */}
        <div className="studioCrumb">
          <span className="studioJourneyName">{name.trim() || DEFAULT_NAME}</span>
        </div>

        <div className="editorSaveArea">
          {canChange ? (
            <>
              <p className="editorSavedAt" aria-live="polite">
                {hasUnsaved && <span className="editorUnsaved">Unsaved changes</span>}
                {lastSaved(saved.at)}
              </p>
              <button className="editorSave" onClick={save}>
                <SaveIcon />
                Save
              </button>
            </>
          ) : (
            <p className="editorSavedAt">From the app’s own files, so it can’t be changed here yet</p>
          )}
        </div>
      </header>

      <EditorTabs tab={tab} onChange={setTab} />

      {tab === 'info' ? (
        <main className="editorInfo" id="editorPanel-info" role="tabpanel" aria-labelledby="editorTab-info">
          <JourneyInfo
            journeyId={journey.id}
            name={name}
            onNameChange={setName}
            info={info}
            onInfoChange={changeInfo}
            canChange={canChange}
          />
        </main>
      ) : (
        <main className="editor" id="editorPanel-steps" role="tabpanel" aria-labelledby="editorTab-steps">
          <EditorSection title="Steps List">
            {canChange ? (
              <StopList stops={stops} onStopsChange={setStops} selectedId={selectedId} onSelect={setSelectedId} />
            ) : (
              <p className="editorNote">
                This journey’s steps are in the app’s own files, so they can’t be changed here yet.
              </p>
            )}
          </EditorSection>
          <EditorSection title="Step Editor">
            {canChange &&
              (selectedStop ? (
                <StopEditor
                  key={selectedStop.id}
                  stop={selectedStop}
                  near={nearPoint(stops, selectedStop.id, info)}
                  previous={stops[stops.findIndex((stop) => stop.id === selectedStop.id) - 1] ?? null}
                  onChange={(changes) => changeStop(selectedStop.id, changes)}
                />
              ) : (
                <p className="editorNote">
                  {stops.length > 0
                    ? 'Click a step in the Steps List to change it here.'
                    : 'Add a step in the Steps List, then click it to change it here.'}
                </p>
              ))}
          </EditorSection>
          <EditorSection title="Live View" />
        </main>
      )}

      {exitStep && (
        <ExitDialog
          step={exitStep}
          onSaveAndExit={() => {
            save()
            onExit()
          }}
          onExitWithoutSaving={() => setExitStep('warn')}
          onLoseChanges={() => {
            letGoOfUnsavedHero()
            onExit()
          }}
          onKeepEditing={() => setExitStep(null)}
        />
      )}
    </>
  )
}

// "Last saved at 3:42 PM" today, or "Last saved Nov 5 at 3:42 PM" before.
function lastSaved(when) {
  if (!when) {
    return 'Not saved yet'
  }
  const date = new Date(when)
  const time = date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
  if (date.toDateString() === new Date().toDateString()) {
    return `Last saved at ${time}`
  }
  return `Last saved ${date.toLocaleDateString([], { month: 'short', day: 'numeric' })} at ${time}`
}

const TABS = [
  { key: 'info', name: 'Journey Information' },
  { key: 'steps', name: 'Journey Steps' },
]

// The two tabs under the bar along the top, Journey Information first, with
// a green line under the one showing. The arrow keys go along them, as they
// do in any set of tabs.
function EditorTabs({ tab, onChange }) {
  const tabRefs = useRef({})

  function moveAlong(event) {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
    if (!step) {
      return
    }
    event.preventDefault()
    const current = TABS.findIndex((each) => each.key === tab)
    const next = TABS[(current + step + TABS.length) % TABS.length].key
    onChange(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <div className="editorTabs" role="tablist" aria-label="Edit this journey">
      {TABS.map(({ key, name }) => (
        <button
          key={key}
          ref={(element) => {
            tabRefs.current[key] = element
          }}
          className={tab === key ? 'editorTab isCurrent' : 'editorTab'}
          role="tab"
          id={`editorTab-${key}`}
          aria-selected={tab === key}
          aria-controls={`editorPanel-${key}`}
          tabIndex={tab === key ? 0 : -1}
          onClick={() => onChange(key)}
          onKeyDown={moveAlong}
        >
          {name}
        </button>
      ))}
    </div>
  )
}

// A section's name in its strip, with what's in it under that, which scrolls
// on its own if it's too long for the window.
function EditorSection({ title, children }) {
  return (
    <section className="editorSection" aria-label={title}>
      <h2 className="editorSectionTitle">{title}</h2>
      <div className="editorSectionBody">{children}</div>
    </section>
  )
}

// Where to start a step's map when it has no spot of its own yet: the nearest
// step before it that has one, or the journey's location, or failing those,
// any step that has one.
function nearPoint(stops, stopId, info) {
  const at = stops.findIndex((stop) => stop.id === stopId)
  for (let index = at - 1; index >= 0; index--) {
    if (stops[index].mapPoint) return stops[index].mapPoint
  }
  return info.point ?? stops.find((stop) => stop.mapPoint)?.mapPoint ?? null
}
