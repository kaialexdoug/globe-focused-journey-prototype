import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { NEW_FEED_PREFS } from '../../../main-app/src/feedPrefs.js'
import GetReadyPage from '../../../main-app/src/GetReadyPage.jsx'
import HomePage from '../../../main-app/src/HomePage.jsx'
import { fromData, PARTS } from '../../../main-app/src/journeyFormat.js'
import { stepText } from '../../../main-app/src/journeyOrder.js'
import JourneyPage from '../../../main-app/src/JourneyPage.jsx'
import { hoursText, journeyHours } from '../../../main-app/src/journeyTimes.js'
import MemoryPage from '../../../main-app/src/MemoryPage.jsx'
import { ArrivedPage, DetoursPage, DirectionsPage } from '../../../main-app/src/StopPages.jsx'
import { showTheme } from '../../../main-app/src/theme.js'
import { UnitsContext } from '../../../main-app/src/units.js'
import { suggestionsFor } from '../../../main-app/src/whileHere.js'
import { PhotoSpotPage, SuggestionsPage } from '../../../main-app/src/WhileHere.jsx'
import Careful from '../Careful.jsx'
import { forPreview } from '../model/forPreview.js'

// The journey being worked on, in the app's own screens. The editor sends it
// across (LiveView.jsx) each time it changes, and says which screen to show:
// { screen, step }, where the step is a part of the journey, or a detour's id.
// Its buttons work, and it tells the editor where they've gone.

const photoKey = (ref, edit) => (edit && Object.keys(edit).length > 0 ? `${ref}#${JSON.stringify(edit)}` : ref)

// The journey as the app has it. Whatever hasn't changed since the last time
// is the very same as it was, so the screens don't look up the weather, say,
// again for every letter typed.
function journeyFrom(data, urls, last) {
  const journey = fromData(forPreview(data), (ref, edit) => urls[photoKey(ref, edit)] ?? ref)
  journey.time = hoursText(journeyHours(journey))
  journey.match = { ...journey.match, hours: journeyHours(journey) }
  delete journey.route
  if (last) {
    const lastDetours = new Map((last.build.detours ?? []).map((detour) => [detour.id, detour]))
    const same = (a, b) => JSON.stringify(a) === JSON.stringify(b)
    if (journey.build.detours) {
      journey.build.detours = journey.build.detours.map((detour) =>
        same(detour, lastDetours.get(detour.id)) ? lastDetours.get(detour.id) : detour,
      )
    }
    for (const [key, value] of Object.entries(journey)) {
      if (typeof value === 'object' && same(value, last[key])) {
        journey[key] = last[key]
      }
    }
    // A step's spot is what most lookups go by, even if the step's changed.
    for (const part of PARTS) {
      if (same(journey[part].mapPoint, last[part].mapPoint)) {
        journey[part].mapPoint = last[part].mapPoint
      }
    }
  }
  journey.route = PARTS.map((part) => journey[part])
  return journey
}

export default function Preview() {
  const [sent, setSent] = useState(null)
  const [view, setView] = useState({ screen: 'home', step: 'departure' })
  // Kept here, as each screen starts afresh.
  const [saved, setSaved] = useState(false)
  const [spotId, setSpotId] = useState(null)
  const lastRef = useRef(null)

  useEffect(() => {
    function hear(event) {
      if (event.origin !== window.location.origin || event.source !== window.parent) {
        return
      }
      if (event.data?.type === 'journey') {
        const { data, urls, dark, units } = event.data
        try {
          lastRef.current = journeyFrom(data, urls, lastRef.current)
          setSent({ journey: lastRef.current, units })
        } catch (error) {
          console.error(error)
        }
        showTheme(dark ? 'dark' : 'light')
      } else if (event.data?.type === 'show') {
        setView(event.data.view)
      }
    }
    window.addEventListener('message', hear)
    window.parent.postMessage({ type: 'ready' }, window.location.origin)
    return () => window.removeEventListener('message', hear)
  }, [])

  const go = useCallback((screen, step) => {
    setView((before) => {
      const next = { screen, step: step ?? before.step }
      window.parent.postMessage({ type: 'at', view: next }, window.location.origin)
      return next
    })
  }, [])

  if (!sent) {
    return <div className="phone" />
  }
  const { journey, units } = sent
  return (
    <UnitsContext value={units}>
      <div className="phone">
        <div className="screen" key={`${view.screen}:${view.step}`}>
          {/* Something half filled in can stop a screen being drawn. */}
          <Careful
            watch={journey}
            sorry={
              <p className="previewNote">This screen can’t be shown yet. Carry on filling it in, and it’ll come back.</p>
            }
          >
            <Screen
              journey={journey}
              view={view}
              go={go}
              saved={saved}
              onToggleSaved={() => setSaved(!saved)}
              spotId={spotId}
              onSpot={setSpotId}
            />
          </Careful>
        </div>
      </div>
    </UnitsContext>
  )
}

function Screen({ journey, view: { screen, step }, go, saved, onToggleSaved, spotId, onSpot }) {
  const positionRef = useRef({ index: 0 })

  const detour = journey.build.detours?.find(({ id }) => id === step)
  const part = PARTS.includes(step) ? step : detour ? 'build' : 'departure'
  const stop = detour ?? journey[part]
  const next = PARTS[PARTS.indexOf(part) + 1]
  const onward = () => (next ? go('directions', next) : go('memory'))
  const back = detour ? () => go('detours', 'build') : () => go('overview')
  const whileHere = useMemo(() => suggestionsFor(journey, stop), [journey, stop])

  // Your Guide's buttons show here as they do in the app, but there's nobody
  // to ask, so nothing's sent and nothing's paid for.
  const common = { journey, stop, onOpenGuide: () => {}, onBack: back, onSkip: onward, onStopJourney: () => go('overview') }

  switch (screen) {
    case 'home':
      return (
        <HomePage
          journeys={[journey]}
          prefs={NEW_FEED_PREFS}
          onChangePrefs={() => {}}
          saved={saved ? [journey.id] : []}
          onSelect={() => go('overview')}
          onToggleSaved={onToggleSaved}
          onSearch={() => {}}
          onOpenPrefs={() => {}}
          positionRef={positionRef}
        />
      )
    case 'overview':
    case 'route':
    case 'details':
      return (
        <JourneyPage
          journey={journey}
          startTab={screen}
          saved={saved}
          onToggleSaved={onToggleSaved}
          onClose={() => go('home')}
          onGetReady={() => go('ready')}
          onResume={() => go('ready')}
          onViewMemory={() => go('memory')}
          completed={false}
          underWay={null}
        />
      )
    case 'ready':
      return (
        <GetReadyPage
          journey={journey}
          onBack={() => go('overview')}
          onBegin={(at) => go(at === 'departure' ? 'directions' : 'arrived', 'departure')}
        />
      )
    case 'directions':
      return (
        <DirectionsPage
          {...common}
          onImHere={() => go('arrived', step)}
        />
      )
    case 'detours':
      return journey.build.detours ? (
        <DetoursPage
          from={journey.build}
          done={[]}
          onTakeDetour={({ id }) => go('directions', id)}
          onContinue={() => go('directions', 'peak')}
          onBack={() => go('arrived', 'build')}
          onSkip={() => go('directions', 'peak')}
          onStopJourney={() => go('overview')}
        />
      ) : (
        <p className="previewNote">There aren’t any detours.</p>
      )
    case 'suggestions':
    case 'spot': {
      if (!whileHere) {
        return <p className="previewNote">Nothing for this step yet.</p>
      }
      const spots = whileHere.rows.filter((each) => each.category === 'photoSpot')
      const spot = spots.find(({ id }) => id === spotId) ?? spots[0]
      const kicker = stepText(journey, stop, stop.arrivedHeading)
      if (screen === 'spot') {
        return spot ? (
          <PhotoSpotPage
            spot={spot}
            returnsTo={kicker}
            onResume={() => go('arrived')}
            onBack={() => go('suggestions')}
          />
        ) : (
          <p className="previewNote">There’s no Photo Op Spot here yet, or it has no photo.</p>
        )
      }
      return (
        <SuggestionsPage
          stop={stop}
          kicker={kicker}
          whileHere={whileHere}
          onOpenSpot={(id) => {
            onSpot(id)
            go('spot')
          }}
          onBack={() => go('arrived')}
        />
      )
    }
    case 'memory':
      return (
        <MemoryPage
          journey={journey}
          detoursTaken={(journey.build.detours ?? []).map(({ id }) => id)}
          doneLabel="Home"
          onDone={() => go('home')}
        />
      )
    default: {
      const detours = !detour && part === 'build' ? stop.detours : null
      return (
        <ArrivedPage
          {...common}
          detoursLeft={detours ?? []}
          onSeeDetours={detours ? () => go('detours') : undefined}
          continueLabel={next || detour ? 'Continue' : 'Finish Journey'}
          onContinue={onward}
          nextStop={next && !detour ? journey[next] : undefined}
          onChooseStop={journey.editable && next && !detour ? () => {} : undefined}
          whileHere={whileHere}
          onSeeSuggestions={() => go('suggestions')}
        />
      )
    }
  }
}
