import { PARTS, stopsOf } from '../../../main-app/src/journeyFormat.js'
import { stayRangeText } from '../../../main-app/src/journeyTimes.js'
import { PAGES } from '../blocks/registry.js'
import { ArrowDownIcon, ArrowUpIcon, LockIcon, RouteIcon } from '../Icons.jsx'
import { placeOfStop } from '../model/checks.js'
import { PART_ABOUT, PART_NAMES } from '../model/choices.js'
import { photoUrl, usePhotosReady } from '../store/pictures.js'

// The journey at a glance, down the left: its cover, its five steps with
// their photos, in order, any detours branching off, and its ending. Click
// one to work on it. The arrows on a step swap it with the one beside it.
export default function Storyboard({ data, page, problems, onOpen, onSwap }) {
  usePhotosReady()
  const worstAt = (key) => {
    const here = problems.filter(({ part }) => part === key)
    if (here.some(({ level }) => level === 'blocker')) {
      return 'blocker'
    }
    return here.some(({ level }) => level === 'warning') ? 'warning' : null
  }
  const plain = (key, words) => (
    <button type="button" className={page === key ? 'boardPlain isCurrent' : 'boardPlain'} onClick={() => onOpen(key)} aria-current={page === key || undefined}>
      {key === 'route' && <RouteIcon />}
      <span>{words}</span>
      <Dot level={worstAt(key)} />
    </button>
  )
  const cover = data.photo ? photoUrl(data.photo, data.photoEdit) : null

  return (
    <nav className="board" aria-label="Storyboard">
      <button
        type="button"
        className={page === 'cover' ? 'boardCover isCurrent' : 'boardCover'}
        onClick={() => onOpen('cover')}
        aria-current={page === 'cover' || undefined}
      >
        {cover ? <img src={cover} alt="" style={{ objectPosition: data.photoPosition }} /> : <span className="boardNoPhoto">No cover yet</span>}
        <span className="boardCoverName">{data.name || 'Untitled journey'}</span>
        <Dot level={worstAt('cover')} />
      </button>
      {plain('plan', PAGES.plan.name)}
      {plain('route', PAGES.route.name)}

      <ol className="boardSteps">
        {stopsOf(data).map((at) => {
          const { stop, part } = at
          const key = placeOfStop(at)
          const photo = stop.photo ? photoUrl(stop.photo, stop.photoEdit) : null
          const index = PARTS.indexOf(part)
          const time = Array.isArray(stop.stayMinutes) && stop.stayMinutes.every(Number.isFinite) ? stayRangeText(stop) : 'No time yet'
          return (
            <li key={key} className={part === 'detour' ? 'boardStep isDetour' : `boardStep is-${part}`}>
              <button
                type="button"
                className={page === key ? 'boardOpen isCurrent' : 'boardOpen'}
                onClick={() => onOpen(key)}
                aria-current={page === key || undefined}
                title={PART_ABOUT[part]}
              >
                {photo ? (
                  <img src={photo} alt="" style={{ objectPosition: stop.photoPosition }} loading="lazy" />
                ) : (
                  <span className="boardNoPhoto" />
                )}
                <span className="boardWords">
                  <span className="boardPart">{PART_NAMES[part]}</span>
                  <span className="boardName">{stop.name || 'Not named yet'}</span>
                  <span className="boardTime">
                    {time}
                    {stop.photoInfo?.approved && <LockIcon />}
                  </span>
                </span>
                <Dot level={worstAt(key)} />
              </button>
              {part !== 'detour' && (
                <span className="boardMove">
                  <button
                    type="button"
                    disabled={index === 0}
                    onClick={() => onSwap(part, PARTS[index - 1])}
                    aria-label={`Move ${stop.name || part} earlier`}
                    title="Earlier"
                  >
                    <ArrowUpIcon />
                  </button>
                  <button
                    type="button"
                    disabled={index === PARTS.length - 1}
                    onClick={() => onSwap(part, PARTS[index + 1])}
                    aria-label={`Move ${stop.name || part} later`}
                    title="Later"
                  >
                    <ArrowDownIcon />
                  </button>
                </span>
              )}
            </li>
          )
        })}
      </ol>
      {plain('ending', PAGES.ending.name)}
      {plain('setup', PAGES.setup.name)}
    </nav>
  )
}

const WORDS = { blocker: 'Needs something', warning: 'Worth a look' }

function Dot({ level }) {
  return level && <span className={`boardDot is-${level}`} role="img" aria-label={WORDS[level]} title={WORDS[level]} />
}
