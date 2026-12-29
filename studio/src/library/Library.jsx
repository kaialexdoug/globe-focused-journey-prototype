import { useMemo, useState } from 'react'
import { stopsOf } from '../../../main-app/src/journeyFormat.js'
import { matchWords, searchWords } from '../../../main-app/src/journeySearch.js'
import { hoursText, journeyHours } from '../../../main-app/src/journeyTimes.js'
import { fromData } from '../../../main-app/src/journeyFormat.js'
import AreYouSureDialog from '../AreYouSureDialog.jsx'
import { CopyIcon, PencilIcon, PlusIcon, SearchIcon, TrashIcon } from '../Icons.jsx'
import { check } from '../model/checks.js'
import { MOODS, STATUSES, WITH } from '../model/choices.js'
import { copyOf } from '../model/blank.js'
import { forPreview } from '../model/forPreview.js'
import { createDraft, deleteDraft, uniqueName, useStudio } from '../store/journeys.js'
import { HAS_DATABASE } from '../store/login.js'
import { photoUrl, usePhotosReady } from '../store/pictures.js'
import NewJourneyDialog from './NewJourneyDialog.jsx'
import Notices from './Notices.jsx'

// The Studio's home: every journey, the app's and the ones being made here,
// to search, narrow down, open, copy or delete.

// What's worked out about each journey, once for each version of its data.
const facts = new WeakMap()
function factsOf(data) {
  if (!facts.has(data)) {
    const found = check(data)
    const hours = journeyHours(fromData(forPreview(data)))
    facts.set(data, {
      hours,
      time: hoursText(hours),
      blockers: found.filter(({ level }) => level === 'blocker').length,
      warnings: found.filter(({ level }) => level === 'warning').length,
      stops: stopsOf(data),
      country: (data.location ?? '').split(' · ')[1]?.split(', ').at(-1) ?? '',
    })
  }
  return facts.get(data)
}

// A mood or company a journey's really for, going by its matching.
const SUITS = 75

const LENGTHS = {
  short: { label: 'Under 2 hours', fits: (hours) => hours < 2 },
  half: { label: '2 to 4 hours', fits: (hours) => hours >= 2 && hours <= 4 },
  long: { label: 'Over 4 hours', fits: (hours) => hours > 4 },
}
const STANDINGS = {
  working: { label: 'Being worked on', fits: ({ standing }) => standing === 'new' || standing === 'changed' },
  app: { label: 'In the app', fits: ({ app }) => Boolean(app) },
  ...Object.fromEntries(
    STATUSES.map(({ value, label }) => [
      value,
      { label, fits: ({ standing, draft }) => standing !== 'app' && draft?.status === value },
    ]),
  ),
}
const CHECKS = {
  blockers: { label: 'Something to fix', fits: ({ blockers }) => blockers > 0 },
  warnings: { label: 'Something to look at', fits: ({ warnings }) => warnings > 0 },
  clear: { label: 'All clear', fits: ({ blockers, warnings }) => blockers + warnings === 0 },
}

const NO_FILTERS = { country: '', mood: '', who: '', length: '', standing: '', checks: '' }
const inCapitals = (name) => (name === 'USA' ? name : name.toLowerCase().replace(/(^|\s)\S/g, (letter) => letter.toUpperCase()))

export default function Library({ onOpen }) {
  const { list, problem } = useStudio()
  const [query, setQuery] = useState('')
  const [filters, setFilters] = useState(NO_FILTERS)
  const [creating, setCreating] = useState(false)
  const [deleting, setDeleting] = useState(null)
  const [failed, setFailed] = useState(null)
  usePhotosReady()

  const all = useMemo(() => list.map((entry) => ({ entry, facts: factsOf(entry.data) })), [list])
  const countries = [...new Set(all.map((each) => each.facts.country).filter(Boolean))].sort()
  const words = searchWords(query)
  const results = all
    .map((each) => ({ ...each, match: matchWords(words, each.entry.data.name, each.facts.stops.map(({ stop }) => stop)) }))
    .filter(({ entry, facts: known, match }) => {
      const { match: suits } = entry.data
      return (
        match &&
        (!filters.country || known.country === filters.country) &&
        (!filters.mood || (suits?.moods?.[filters.mood] ?? 0) >= SUITS) &&
        (!filters.who || (suits?.with?.[filters.who] ?? 0) >= SUITS) &&
        (!filters.length || LENGTHS[filters.length].fits(known.hours)) &&
        (!filters.standing || STANDINGS[filters.standing].fits(entry)) &&
        (!filters.checks || CHECKS[filters.checks].fits(known))
      )
    })

  const narrowed = words.length > 0 || Object.values(filters).some(Boolean)
  const total = `${list.length} ${list.length === 1 ? 'journey' : 'journeys'}`
  const clear = () => {
    setQuery('')
    setFilters(NO_FILTERS)
  }
  const filter = (key, name, options) => (
    <select
      className={filters[key] ? 'filter isSet' : 'filter'}
      value={filters[key]}
      onChange={(event) => setFilters({ ...filters, [key]: event.target.value })}
      aria-label={name}
    >
      <option value="">{name}</option>
      {options.map(([value, label]) => (
        <option key={value} value={value}>
          {label}
        </option>
      ))}
    </select>
  )
  const named = (choices) => Object.entries(choices).map(([value, { label }]) => [value, label])
  const same = (names) => names.map((name) => [name, name])

  async function copy(entry) {
    setFailed(null)
    try {
      const draft = await createDraft(copyOf(entry.data, uniqueName(`${entry.data.name} copy`)), 'copy')
      onOpen(draft.id)
    } catch (error) {
      setFailed(`It couldn’t be copied. ${error.message}`)
    }
  }

  return (
    <main className="library">
      <div className="libraryHead">
        <h1 className="libraryTitle">Journey Library</h1>
        <p className="libraryCount">{narrowed ? `${results.length} of ${total}` : total}</p>
        <button type="button" className="libraryCreate" onClick={() => setCreating(true)}>
          <PlusIcon />
          New journey
        </button>
      </div>
      {problem && (
        <p className="heroBoxProblem" role="alert">
          Drafts can’t be opened or saved in this browser: {problem}
        </p>
      )}
      <Notices />
      {failed && (
        <p className="heroBoxProblem" role="alert">
          {failed}
        </p>
      )}

      <label className="librarySearch">
        <SearchIcon />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search by journey or step name"
          aria-label="Search journeys by journey or step name"
          autoFocus
        />
      </label>
      <div className="filters">
        {filter('standing', 'Any status', named(STANDINGS))}
        {filter('country', 'Anywhere', countries.map((name) => [name, inCapitals(name)]))}
        {filter('mood', 'Any mood', same(MOODS))}
        {filter('who', 'Anyone', same(WITH))}
        {filter('length', 'Any length', named(LENGTHS))}
        {filter('checks', 'Any checks', named(CHECKS))}
        {narrowed && (
          <button type="button" className="linkButton" onClick={clear}>
            Clear
          </button>
        )}
      </div>

      {results.length > 0 ? (
        <ul className="libraryList">
          {results.map(({ entry, facts: known, match }) => (
            <JourneyRow
              key={entry.id}
              entry={entry}
              known={known}
              pointedOut={match.stopIds}
              onEdit={() => onOpen(entry.id)}
              onCopy={() => copy(entry)}
              onDelete={() => setDeleting(entry)}
            />
          ))}
        </ul>
      ) : (
        <div className="libraryEmpty">
          <p className="libraryEmptyTitle">No journeys match</p>
          <p>Try another name, or fewer filters.</p>
          <button type="button" className="libraryClear" onClick={clear}>
            Clear search and filters
          </button>
        </div>
      )}

      {creating && <NewJourneyDialog onMade={onOpen} onClose={() => setCreating(false)} />}
      {deleting && (
        <AreYouSureDialog
          title={deleting.app ? 'Let go of your changes?' : 'Delete this journey?'}
          confirmLabel={deleting.app ? 'Let go of them' : 'Delete journey'}
          onConfirm={async () => {
            setFailed(null)
            try {
              await deleteDraft(deleting.id)
            } catch (error) {
              setFailed(`It couldn’t be deleted. ${error.message}`)
            }
            setDeleting(null)
          }}
          onCancel={() => setDeleting(null)}
        >
          {deleting.app
            ? `“${deleting.data.name}” goes back to how it is in the app. ${HAS_DATABASE ? 'The draft and its history will be gone for good, for the whole team.' : 'Your draft and its history will be gone for good.'}`
            : `“${deleting.data.name}” and its history will be deleted for good${HAS_DATABASE ? ', for the whole team' : ''}. This can’t be undone.`}
        </AreYouSureDialog>
      )}
    </main>
  )
}

function JourneyRow({ entry, known, pointedOut, onEdit, onCopy, onDelete }) {
  const { data, draft, standing } = entry
  const place = (data.location ?? '').replace(' · ', ', ')
  const details = [place && place.split(', ').map(inCapitals).join(', '), known.time.replace('~', 'About '), data.difficulty].filter(Boolean)
  const photo = data.photo ? photoUrl(data.photo, data.photoEdit) : null
  const status = STATUSES.find(({ value }) => value === draft?.status)

  return (
    <li className="libraryRow">
      {photo ? (
        <img className="libraryPhoto" src={photo} alt="" style={{ objectPosition: data.photoPosition }} loading="lazy" />
      ) : (
        <div className="libraryPhoto isEmpty">No photo yet</div>
      )}
      <div className="libraryWords">
        <h2 className="libraryName">{data.name || 'Untitled journey'}</h2>
        {data.blurb && <p className="libraryBlurb">{data.blurb}</p>}
        <p className="libraryFacts">{details.join(' · ')}</p>
        <ol className="libraryStops" aria-label="Steps">
          {known.stops
            .filter(({ stop }) => stop.name)
            .map(({ stop, part }) => (
              <li
                key={stop.id}
                className={['libraryStop', `is-${part}`, pointedOut.includes(stop.id) && 'isFound'].filter(Boolean).join(' ')}
              >
                {stop.name}
              </li>
            ))}
        </ol>
      </div>
      <div className="librarySide">
        <span className={`standing is-${standing}`}>
          {standing === 'app' ? 'In the app' : standing === 'missing' ? 'Not copied in' : `${status?.label ?? 'Draft'}${standing === 'new' ? '' : ', changed'}`}
        </span>
        {known.blockers + known.warnings > 0 && (
          <span className={known.blockers > 0 ? 'dot is-blocker' : 'dot is-warning'}>
            {known.blockers > 0 ? `${known.blockers} to fix` : `${known.warnings} to look at`}
          </span>
        )}
        <div className="libraryButtons">
          {draft && (
            <button type="button" className="iconButton isRemove" onClick={onDelete} aria-label={`Delete the draft of ${data.name}`} title={entry.app ? 'Let go of changes' : 'Delete'}>
              <TrashIcon />
            </button>
          )}
          <button type="button" className="iconButton" onClick={onCopy} aria-label={`Make a copy of ${data.name}`} title="Make a copy">
            <CopyIcon />
          </button>
          <button type="button" className="libraryEdit" onClick={onEdit} aria-label={`Edit ${data.name}`}>
            <PencilIcon />
            Edit
          </button>
        </div>
      </div>
    </li>
  )
}
