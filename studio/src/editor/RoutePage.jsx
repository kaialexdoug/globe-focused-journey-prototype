import { useEffect, useRef, useState } from 'react'
import { MAP_ID } from '../../../main-app/src/config.js'
import { loadGoogleMaps } from '../../../main-app/src/googleMaps.js'
import { fromData, stopsOf } from '../../../main-app/src/journeyFormat.js'
import { durationText, hoursText, journeyHours, metersText, rideTotals, RIDE_WORDS, walkingTotals, wayTo } from '../../../main-app/src/journeyTimes.js'
import { useEditing } from '../blocks/editing.js'
import { Choice, DistanceField, NumberField, TextField } from '../blocks/fields.jsx'
import { placeOfStop } from '../model/checks.js'
import { EFFORTS, PART_NAMES, WAYS } from '../model/choices.js'
import { forPreview } from '../model/forPreview.js'
import { routeBetween } from '../store/routes.js'

// The whole route on one page: its totals, a map of every step, and a
// timeline with the way to each and the time there, all to change in place.
export default function RoutePage() {
  const { data, merge, goTo } = useEditing()
  const [status, setStatus] = useState(null)
  const stops = stopsOf(data)
  const journey = fromData(forPreview(data))
  const walk = walkingTotals(journey)
  const ride = rideTotals(journey)

  // Each step after the first, with the one it's from.
  const main = stops.filter(({ part }) => part !== 'detour')
  const beforeOf = (at) => (at.part === 'detour' ? data.build : main[main.indexOf(at) - 1]?.stop)
  const unmeasured = stops.filter(
    (at) =>
      beforeOf(at)?.mapPoint &&
      at.stop.mapPoint &&
      !at.stop.followSigns &&
      (!Number.isFinite(at.stop.distanceMeters) || !Number.isFinite(at.stop.travelMinutes)),
  )

  async function workOutAll() {
    let done = 0
    const missed = []
    for (const at of unmeasured) {
      setStatus(`Working out ${done + 1} of ${unmeasured.length}…`)
      try {
        merge(at.path, await routeBetween(beforeOf(at).mapPoint, at.stop.mapPoint, at.stop.travelMode))
        done += 1
      } catch {
        missed.push(at.stop.name || PART_NAMES[at.part])
      }
    }
    setStatus(
      missed.length > 0 ? `Worked out ${done}. Type these in: ${missed.join(', ')}.` : `Worked out ${done === 1 ? 'the way there' : `all ${done}`}.`,
    )
  }

  return (
    <>
      <div className="totals">
        <Total name="Whole journey" value={hoursText(journeyHours(journey)).replace('~', 'About ')} />
        <Total name="Walking" value={`${metersText(walk.meters, 'metric')}, ${durationText(walk.minutes)}`} />
        {ride && <Total name={`By ${ride.modes.map((mode) => RIDE_WORDS[mode]).join(' and ')}`} value={`${metersText(ride.meters, 'metric')}, ${durationText(ride.minutes)}`} />}
        <Total name="Detours" value={String(data.build.detours?.length ?? 0)} />
      </div>

      <RouteMap stops={stops} />

      <div className="routeTools">
        <button type="button" className="plainButton" onClick={workOutAll} disabled={unmeasured.length === 0 || status?.startsWith('Working')}>
          {unmeasured.length > 0 ? `Work out ${unmeasured.length} ${unmeasured.length === 1 ? 'way' : 'ways'} there` : 'Every way there is measured'}
        </button>
        <p className="fieldHint" role="status">
          {status ?? (unmeasured.length > 0 ? 'Asks Google for the ones that are empty.' : '')}
        </p>
      </div>

      <ol className="timeline">
        {stops.map((at) => (
          <li key={at.stop.id} className={at.part === 'detour' ? 'timelineRow isDetour' : 'timelineRow'}>
            {at.part !== 'departure' && <Leg at={at} from={beforeOf(at)} onChange={(changes) => merge(at.path, changes)} />}
            <div className="timelineStop">
              <span className="timelinePart">{PART_NAMES[at.part]}</span>
              <button type="button" className="timelineName" onClick={() => goTo(placeOfStop(at))}>
                {at.stop.name || 'Not named yet'}
              </button>
              <Stay stop={at.stop} onChange={(changes) => merge(at.path, changes)} />
            </div>
          </li>
        ))}
      </ol>
    </>
  )
}

function Total({ name, value }) {
  return (
    <div className="total">
      <p className="totalName">{name}</p>
      <p className="totalValue">{value}</p>
    </div>
  )
}

function Leg({ at: { stop }, from, onChange }) {
  const { effort = { level: 'easy', note: '' } } = stop
  return (
    <div className="leg">
      <Choice options={WAYS} value={wayTo(stop)} onChange={(value) => onChange(WAYS.find((way) => way.value === value).fields)} />
      <div className="legNumbers">
        <DistanceField meters={stop.distanceMeters} onChange={(distanceMeters) => onChange({ distanceMeters })} ariaLabel={`Distance from ${from?.name}`} />
        <NumberField value={stop.travelMinutes} onChange={(travelMinutes) => onChange({ travelMinutes })} unit="min" ariaLabel={`Minutes from ${from?.name}`} />
        <Choice options={EFFORTS} value={effort.level} onChange={(level) => onChange({ effort: { ...effort, level } })} />
      </div>
      <TextField value={effort.note} onChange={(note) => onChange({ effort: { ...effort, note } })} placeholder="Flat, along quiet streets" ariaLabel="About the way there" />
    </div>
  )
}

function Stay({ stop, onChange }) {
  const [from = null, to = null] = stop.stayMinutes ?? []
  const keep = (a, b) => onChange({ stayMinutes: a === null && b === null ? null : [a ?? b, b ?? a] })
  return (
    <div className="timelineStay">
      <NumberField value={from} onChange={(value) => keep(value, to)} ariaLabel="Shortest time there" />
      <span>to</span>
      <NumberField value={to} onChange={(value) => keep(from, value)} unit="min" ariaLabel="Longest time there" />
    </div>
  )
}

// Every step on one map, joined up in order with straight lines (the app
// draws the real ways between them). It's made once, and its pins move as the
// journey changes, so it only ever counts as one map.
function RouteMap({ stops }) {
  const boxRef = useRef(null)
  const mapRef = useRef(null)
  const [state, setState] = useState('loading')
  const placed = stops.filter(({ stop }) => stop.mapPoint)
  const key = JSON.stringify(placed.map(({ stop, part }) => [stop.mapPoint, part, stop.name]))

  useEffect(() => {
    let cancelled = false
    // Google calls this itself, by name, if the map's key isn't for this
    // address.
    window.gm_authFailure = () => setState('failed')
    async function start() {
      await loadGoogleMaps()
      const [{ Map, Polyline }, { AdvancedMarkerElement, PinElement }, { LatLngBounds }] = await Promise.all(
        ['maps', 'marker', 'core'].map((name) => window.google.maps.importLibrary(name)),
      )
      if (cancelled) {
        return
      }
      const map = new Map(boxRef.current, {
        center: { lat: 20, lng: 0 },
        zoom: 2,
        mapId: MAP_ID,
        disableDefaultUI: true,
        zoomControl: true,
        clickableIcons: false,
        gestureHandling: 'cooperative',
      })
      mapRef.current = { map, Polyline, AdvancedMarkerElement, PinElement, LatLngBounds, drawn: [] }
      setState('ready')
    }
    start().catch(() => !cancelled && setState('failed'))
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    if (state !== 'ready') {
      return
    }
    try {
      draw(mapRef.current, JSON.parse(key))
    } catch (error) {
      console.error('Couldn’t draw the route:', error)
    }
  }, [key, state])

  if (state === 'failed') {
    return <p className="locationMapFailed">The map couldn’t load. Everything under it still works.</p>
  }
  return <div className="routeMapBox" ref={boxRef} aria-label="Map of the route" />
}

// Puts every step on the map, in place of whatever was drawn before.
function draw(on, points) {
  const { map, Polyline, AdvancedMarkerElement, PinElement, LatLngBounds, drawn } = on
  drawn.forEach((each) => (each instanceof Polyline ? each.setMap(null) : (each.map = null)))
  const view = new LatLngBounds()
  const line = (path, isDetour) =>
    new Polyline({
      map,
      path,
      strokeColor: isDetour ? '#b9793f' : '#13393a',
      strokeOpacity: 0,
      icons: [{ icon: { path: 'M 0,-1 0,1', strokeOpacity: isDetour ? 0.6 : 0.9, scale: 2.4 }, offset: '0', repeat: '10px' }],
    })
  const build = points.find(([, part]) => part === 'build')?.[0]
  let number = 0
  const next = points.map(([position, part, title]) => {
    view.extend(position)
    const isDetour = part === 'detour'
    number += isDetour ? 0 : 1
    const pin = new PinElement({
      glyphText: isDetour ? '·' : String(number),
      background: isDetour ? '#f9c3a5' : '#13393a',
      borderColor: isDetour ? '#b9793f' : '#13393a',
      glyphColor: isDetour ? '#13393a' : 'white',
      scale: isDetour ? 0.8 : 1,
    })
    const marker = new AdvancedMarkerElement({ map, position, title: title || PART_NAMES[part] })
    marker.append(pin)
    return marker
  })
  const main = points.filter(([, part]) => part !== 'detour').map(([position]) => position)
  next.push(line(main, false))
  for (const [position, part] of points) {
    if (part === 'detour' && build) {
      next.push(line([build, position], true))
    }
  }
  on.drawn = next
  if (points.length > 1) {
    map.fitBounds(view, 48)
  } else if (points.length === 1) {
    map.setCenter(points[0][0])
    map.setZoom(14)
  }
}
