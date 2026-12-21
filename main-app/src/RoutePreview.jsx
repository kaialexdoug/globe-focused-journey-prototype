import { ClockIcon, RouteIcon, WalkIcon } from './Icons.jsx'
import {
  durationText,
  hoursText,
  journeyHours,
  metersText,
  stayRangeText,
  rideTotals,
  walkingTotals,
  RIDE_WORDS,
  TRAVEL_WORDS,
  wayTo,
} from './journeyTimes.js'
import RouteMap from './RouteMap.jsx'
import VenueWay from './VenueWay.jsx'
import { useUnits } from './units.js'

// The whole journey before you start, in the Route tab on a journey's page
// (JourneyPage.jsx), so you know how much walking is ahead: each stop in
// order, in a card of its own, after the Route tab's mockup: a landscape
// photo on the left, and beside it its number and part of the journey
// (02 · DISCOVERY), its name, what it is in a sentence (`summary`, left out
// if it hasn't one), and the time to spend there. Its right side fades into
// its part's colour, from the card colour palette (--stage-* in index.css).
// Between the cards, on the
// line joining them, how far it is to the next, how you get there, how long
// it takes, and how hard it is. The first stop is where you start, with the
// area under its name. Any detours are in the card of the stop they branch
// off. At
// the bottom, the walking altogether, and the whole journey's time, then the
// route on a map (RouteMap.jsx), if every stop has its exact spot.
//
// The map counts as a map load, so it's only there once the Route tab's been
// opened, and only loads once it's scrolled close to (RouteMap.jsx).
//
// It needs the walk to every stop (`distanceMeters` and `effort` on each
// stop's card), which every journey has (hasRoutePreview in journeyTimes.js).
// One without it gets just where to start instead (JourneyPage.jsx).
//
// Inside a place with a marked route of its own (`venue` on the journey), only
// how long it takes is shown between stops, and the place's own map is linked
// at the end in place of ours (VenueWay.jsx).

// A journey's five parts, in order, and what each is called on its card.
const PARTS = ['departure', 'discovery', 'build', 'peak', 'afterglow']
const PART_NAMES = {
  departure: 'Departure',
  discovery: 'Discovery',
  build: 'Build',
  peak: 'Peak',
  afterglow: 'Afterglow',
}

// Which part of the journey a stop is: the part whose stop it is, or else
// the one at its place in the route.
function partOf(journey, stop, index) {
  return PARTS.find((part) => journey[part] === stop) ?? PARTS[index] ?? 'build'
}

// How hard the walk to a stop is.
const EFFORT_LABELS = { easy: 'Easy', moderate: 'Moderate', hard: 'Hard' }

// The rest of the way, besides walking: "by car", or "by car and train".
function rideWords(modes) {
  return `by ${modes.map((mode) => RIDE_WORDS[mode]).join(' and ')}`
}

// What that time is: "of driving", or "on the train". A bus's has the walk
// from where it stops in it too, so it isn't all on the bus.
const RIDE_TIME_WORDS = { driving: 'of driving', transit: 'on the train', bus: 'on the way', bicycling: 'on the bike' }
function rideTimeWords(modes) {
  return modes.length === 1 ? RIDE_TIME_WORDS[modes[0]] : 'on the way'
}

function RouteDetails({ journey }) {
  const units = useUnits()
  const walking = walkingTotals(journey)
  const ride = rideTotals(journey)
  const hours = hoursText(journeyHours(journey))
  return (
    <>
      <ol className="routeStops">
        {journey.route.map((stop, index) => {
          const next = journey.route[index + 1]
          const part = partOf(journey, stop, index)
          return (
            <li key={stop.id} className="routeStop">
              <div className="routeStopCard" style={{ '--stage-colour': `var(--stage-${part})` }}>
                <div className="routeStopMain">
                  <Thumbnail stop={stop} />
                  <div>
                    <p className="routePart">
                      {String(index + 1).padStart(2, '0')} · {PART_NAMES[part]}
                    </p>
                    <h3 className="routeName">{stop.name}</h3>
                    {index === 0 && <p className="routeStartArea">{journey.startArea}</p>}
                    {stop.summary && <p className="routeSummary">{stop.summary}</p>}
                    <p className="routeStay">
                      <ClockIcon />
                      <span className="visuallyHidden">Stay about </span>
                      {stayRangeText(stop)}
                    </p>
                  </div>
                </div>
                {stop.detours?.map((detour) => (
                  <RouteDetour key={detour.id} detour={detour} />
                ))}
              </div>
              {next && <RouteLeg to={next} />}
            </li>
          )
        })}
      </ol>

      <div className="startCard routeTotals">
        <p className="startCardLabel">Altogether</p>
        <div className="startCardRow">
          <WalkIcon />
          <div>
            <p className="routeTotal">{metersText(walking.meters, units)} of walking</p>
            <p className="routeTotalNote">About {durationText(walking.minutes)} on foot</p>
          </div>
        </div>
        {/* On a journey that isn't all on foot, the rest of the way. */}
        {ride && (
          <div className="startCardRow">
            <RouteIcon />
            <div>
              <p className="routeTotal">
                {metersText(ride.meters, units)} {rideWords(ride.modes)}
              </p>
              <p className="routeTotalNote">
                About {durationText(ride.minutes)} {rideTimeWords(ride.modes)}
              </p>
            </div>
          </div>
        )}
        <div className="startCardRow">
          <ClockIcon />
          <div>
            <p className="routeTotal">{hours} in all</p>
            <p className="routeTotalNote">
              {ride ? 'Getting around' : 'The walking'} and the time at each stop. Detours are extra.
            </p>
          </div>
        </div>
      </div>

      {journey.venue ? <VenueWay venue={journey.venue} text={journey.venue.way} /> : <RouteMap journey={journey} />}
    </>
  )
}

// The walk (or ride) on to the next stop, `to`: how far, how long, and how hard.
function RouteLeg({ to }) {
  const units = useUnits()
  const level = to.effort.level
  return (
    <div className="routeLeg">
      <p className="routeLegWay">
        {to.travelMode === 'walking' ? <WalkIcon /> : <RouteIcon />}
        {!to.followSigns && `${metersText(to.distanceMeters, units)} · `}
        {durationText(to.travelMinutes)} {TRAVEL_WORDS[wayTo(to)]}
      </p>
      <p className="routeLegEffort">
        <span className={`routeEffort is-${level}`}>{EFFORT_LABELS[level]}</span>
        {to.effort.note}
      </p>
    </div>
  )
}

// A detour off a stop: what it is, how much further it makes the walk, and
// the time to spend there.
function RouteDetour({ detour }) {
  const units = useUnits()
  const extra =
    typeof detour.extraMeters === 'number'
      ? `+${metersText(detour.extraMeters, units)} of walking`
      : `${metersText(detour.distanceMeters, units)} away`
  return (
    <div className="routeDetour">
      <div className="routeStopHead">
        <div>
          <p className="routePart">Optional detour</p>
          <p className="routeDetourName">{detour.name}</p>
          <p className="routeDetourFacts">
            {extra} · stay about {stayRangeText(detour)}
          </p>
        </div>
        <Thumbnail stop={detour} small />
      </div>
    </div>
  )
}

// A photo of a stop, beside its name (small, for a detour). It's just a
// glimpse of the place, so it's left out for screen readers, which read the
// name.
function Thumbnail({ stop, small = false }) {
  return (
    <img
      className={small ? 'routeThumb isSmall' : 'routeThumb'}
      src={stop.photo}
      alt=""
      style={{ objectPosition: stop.photoPosition }}
      loading="lazy"
    />
  )
}

export default RouteDetails
