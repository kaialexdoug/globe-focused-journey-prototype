import { useEffect, useMemo, useRef, useState } from 'react'
import { photosOf, stopsOf } from '../../../main-app/src/journeyFormat.js'
import { placeOfStop } from '../model/checks.js'
import { photoKey, photoUrl, usePhotosReady } from '../store/pictures.js'

// The live view: the app's own screens, in a phone, showing the journey as it
// is now. They're a page of their own (preview.html, src/preview/), so the
// app's look and the Studio's never get in each other's way. The journey's
// sent across each time it changes, and the buttons in it work: it says which
// screen it's gone to (`at`), so the two stay together.

const JOURNEY_SCREENS = [
  { value: 'home', label: 'Home' },
  { value: 'overview', label: 'Overview' },
  { value: 'route', label: 'Route' },
  { value: 'details', label: 'Details' },
  { value: 'ready', label: 'Get Ready' },
  { value: 'memory', label: 'Memory' },
]
const STEP_SCREENS = [
  { value: 'directions', label: 'On the way' },
  { value: 'arrived', label: 'Arrived' },
  { value: 'suggestions', label: 'Suggestions' },
  { value: 'spot', label: 'Photo spot' },
  { value: 'detours', label: 'Detours' },
]

const PHONE = { width: 390, height: 844 }

export default function LiveView({ data, view, onView, onStep }) {
  const frameRef = useRef(null)
  const spaceRef = useRef(null)
  const [ready, setReady] = useState(false)
  const [dark, setDark] = useState(false)
  const [imperial, setImperial] = useState(false)
  const [scale, setScale] = useState(0.8)
  const photosReady = usePhotosReady()
  const latest = useRef(onView)
  useEffect(() => {
    latest.current = onView
  })

  // What it says: that it's ready, and where it's gone.
  useEffect(() => {
    function hear(event) {
      if (event.origin !== window.location.origin || event.source !== frameRef.current?.contentWindow) {
        return
      }
      if (event.data?.type === 'ready') {
        setReady(true)
      } else if (event.data?.type === 'at') {
        latest.current(event.data.view)
      }
    }
    window.addEventListener('message', hear)
    return () => window.removeEventListener('message', hear)
  }, [])

  const urls = useMemo(
    () => Object.fromEntries(photosOf(data).map(({ ref, edit }) => [photoKey(ref, edit), photoUrl(ref, edit)])),
    // Looked at again when a changed photo's been drawn.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [data, photosReady],
  )

  // A moment after the last change, so it isn't drawn again for every letter.
  useEffect(() => {
    if (!ready) {
      return undefined
    }
    const timer = setTimeout(() => {
      frameRef.current?.contentWindow.postMessage(
        { type: 'journey', data, urls, dark, units: imperial ? 'imperial' : 'metric' },
        window.location.origin,
      )
    }, 120)
    return () => clearTimeout(timer)
  }, [ready, data, urls, dark, imperial])

  useEffect(() => {
    if (ready) {
      frameRef.current?.contentWindow.postMessage({ type: 'show', view }, window.location.origin)
    }
  }, [ready, view])

  // The phone, as big as there's room for.
  useEffect(() => {
    const watcher = new ResizeObserver(([{ contentRect }]) => {
      setScale(Math.min(1, contentRect.width / (PHONE.width + 16), contentRect.height / (PHONE.height + 16)))
    })
    watcher.observe(spaceRef.current)
    return () => watcher.disconnect()
  }, [])

  const stop = stopsOf(data).find((at) => placeOfStop(at) === view.step)
  const spots = (data.suggestions ?? []).filter((each) => each.stopId === stop?.stop.id)
  // A step's screens, while one's being worked on or looked at.
  const showSteps = stop && (onStep || STEP_SCREENS.some(({ value }) => value === view.screen))
  const steps = STEP_SCREENS.filter(({ value }) => {
    if (value === 'detours') {
      return view.step === 'build' && data.build.detours?.length > 0
    }
    if (value === 'suggestions') {
      return spots.some((each) => each.lead) && spots.some((each) => !each.lead)
    }
    if (value === 'spot') {
      return spots.some((each) => each.category === 'photoSpot' && !each.lead)
    }
    return true
  })
  const tab = ({ value, label }) => (
    <button
      key={value}
      type="button"
      className={view.screen === value ? 'viewTab isCurrent' : 'viewTab'}
      aria-pressed={view.screen === value}
      onClick={() => onView({ ...view, screen: value })}
    >
      {label}
    </button>
  )

  return (
    <aside className="live" aria-label="Live view">
      <div className="liveTabs">{JOURNEY_SCREENS.map(tab)}</div>
      {showSteps && <div className="liveTabs">{steps.map(tab)}</div>}
      <div className="liveSpace" ref={spaceRef}>
        <div className="livePhone" style={{ width: PHONE.width * scale + 12, height: PHONE.height * scale + 12 }}>
          <iframe
            ref={frameRef}
            title="The journey in the app"
            src={`${import.meta.env.BASE_URL}preview.html`}
            style={{ width: PHONE.width, height: PHONE.height, transform: `scale(${scale})` }}
          />
        </div>
      </div>
      <div className="liveOptions">
        <button type="button" className={dark ? 'viewTab isCurrent' : 'viewTab'} aria-pressed={dark} onClick={() => setDark(!dark)}>
          Dark
        </button>
        <button type="button" className={imperial ? 'viewTab isCurrent' : 'viewTab'} aria-pressed={imperial} onClick={() => setImperial(!imperial)}>
          Miles
        </button>
      </div>
    </aside>
  )
}
