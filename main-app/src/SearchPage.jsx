import { useRef } from 'react'

import { MatchCard } from './MatchCard.jsx'
import Header from './Header.jsx'
import SearchField, { SearchCount } from './SearchField.jsx'
import { ArrowLeftIcon } from './Icons.jsx'
import { searchJourneys } from './journeySearch.js'
import { useKeptScroll } from './useKeptScroll.js'

// Search, from the magnifying glass on Home. Type a journey's name, where it
// is, or the name of a stop on it, and the journeys that match show as you
// type, as the same cards as Journeys for You, without the match. A journey
// found by one of its stops says which stop on its card. With nothing typed,
// it's every journey.
//
// `query` is kept by App, along with how far down you were (`keptScroll`), so
// both are as you left them when you come back from a journey.
function SearchPage({ journeys, query, onQueryChange, saved, keptScroll, onSelect, onToggleSaved, onBack }) {
  const pageRef = useRef(null)
  useKeptScroll(pageRef, keptScroll, 'search')

  const results = searchJourneys(journeys, query)

  return (
    <div className="stepPage searchPage" ref={pageRef}>
      {/* The header, the title and the search box stay at the top as the
          results scroll up under them. */}
      <div className="searchTop">
        <div className="stepBar">
          <button className="stepBack" onClick={onBack} aria-label="Back">
            <ArrowLeftIcon />
          </button>
          <Header />
        </div>

        <h1 className="stepTitle">Search journeys</h1>
        <p className="stepText">By name, by place, or by a stop along the way.</p>

        {/* Ready to type in straight away, unless you're coming back to a
            search already typed. */}
        <SearchField query={query} onQueryChange={onQueryChange} autoFocus={!query.trim()} />
      </div>

      <SearchCount query={query} found={results.length} />

      {results.length > 0 ? (
        <div className="matchCards">
          {results.map(({ journey, stops }, index) => (
            <MatchCard
              key={journey.id}
              journey={journey}
              found={stops.map((stop) => stop.name)}
              index={index}
              isSaved={saved.includes(journey.id)}
              onSelect={onSelect}
              onToggleSaved={onToggleSaved}
            />
          ))}
        </div>
      ) : (
        <p className="searchNone">Try the name of a journey, a place, or a stop on one.</p>
      )}
    </div>
  )
}

export default SearchPage
