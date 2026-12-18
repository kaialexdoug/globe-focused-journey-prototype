import { useState } from 'react'

import Header from './Header.jsx'
import JourneyRow from './JourneyRow.jsx'
import SearchField, { SearchCount } from './SearchField.jsx'
import { ArrowLeftIcon, CheckIcon, PlusIcon } from './Icons.jsx'
import { searchJourneys } from './journeySearch.js'

const TABS = [
  { key: 'saved', name: 'Saved Journeys' },
  { key: 'search', name: 'Search' },
]

// Add Journey, on a day in Trip Planner: tap the journeys you want, from the
// ones you've saved, or from a search of all of them (the same search as
// Home's), and Add Journey at the bottom puts them on the day, in the order
// they were tapped. The ones picked stay picked from one tab to the other, and
// whatever's searched for next. `there` is the ids of the ones on the day
// already, which can't be picked again.
function AddJourneyPage({ dayName, there, savedJourneys, journeys, onAdd, onBack }) {
  const [tab, setTab] = useState('saved')
  const [query, setQuery] = useState('')
  const [picked, setPicked] = useState([])

  function toggle(id) {
    setPicked(picked.includes(id) ? picked.filter((each) => each !== id) : [...picked, id])
  }

  const results =
    tab === 'saved' ? savedJourneys.map((journey) => ({ journey, stops: [] })) : searchJourneys(journeys, query)

  return (
    <div className="stepPage tripMaker">
      <div className="addJourneyTop">
        <div className="stepBar">
          <button className="stepBack" onClick={onBack} aria-label="Back to Trip Planner">
            <ArrowLeftIcon />
          </button>
          <Header />
        </div>
        <h1 className="stepTitle">Add a journey</h1>
        <p className="stepText">{dayName}</p>

        <div className="myTabs" role="tablist" aria-label="Where to pick from">
          {TABS.map(({ key, name }) => (
            <button
              key={key}
              className={tab === key ? 'myTab isCurrent' : 'myTab'}
              role="tab"
              id={`addTab-${key}`}
              aria-selected={tab === key}
              aria-controls="addTabPanel"
              onClick={() => setTab(key)}
            >
              <span className="myTabName" data-name={name}>
                {name}
              </span>
            </button>
          ))}
        </div>
        {tab === 'search' && <SearchField query={query} onQueryChange={setQuery} autoFocus={!query} />}
      </div>

      {/* Keyed by tab, so each starts from the top. */}
      <div className="scroller" role="tabpanel" id="addTabPanel" aria-labelledby={`addTab-${tab}`} key={tab}>
        {tab === 'search' && <SearchCount query={query} found={results.length} />}
        {results.length === 0 && (
          <p className="searchNone">
            {tab === 'search'
              ? 'Try the name of a journey, a place, or a stop on one.'
              : 'You haven’t saved any journeys yet. Search has every journey there is.'}
          </p>
        )}
        <div className="pickRows">
          {results.map(({ journey, stops }) => {
            const isThere = there.includes(journey.id)
            const isPicked = picked.includes(journey.id)
            return (
              <button
                key={journey.id}
                className={isPicked ? 'pickRow isPicked' : 'pickRow'}
                aria-pressed={isPicked}
                disabled={isThere}
                onClick={() => toggle(journey.id)}
              >
                <JourneyRow
                  journey={journey}
                  note={isThere ? 'On this day already' : stops.length > 0 ? `Stops at ${stops[0].name}` : null}
                />
                <span className="pickTick">{(isPicked || isThere) && <CheckIcon />}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="tripMakerEnd">
        <button className="introBtn" disabled={picked.length === 0} onClick={() => onAdd(picked)}>
          <PlusIcon />
          {picked.length > 1 ? `Add ${picked.length} Journeys` : 'Add Journey'}
        </button>
      </div>
    </div>
  )
}

export default AddJourneyPage
