import { useRef } from 'react'

import { CloseIcon, SearchIcon } from './Icons.jsx'

// The box you search journeys with: on Search, from Home, and on Trip
// Planner's Add Journey. The results show as you type, so Search on the
// phone's keyboard only puts the keyboard away.
function SearchField({ query, onQueryChange, autoFocus = false }) {
  const inputRef = useRef(null)

  return (
    <form
      className="searchField"
      role="search"
      onSubmit={(event) => {
        event.preventDefault()
        inputRef.current.blur()
      }}
    >
      <SearchIcon />
      <input
        ref={inputRef}
        type="search"
        enterKeyHint="search"
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
        placeholder="Journey, place or stop"
        aria-label="Search journeys"
        autoComplete="off"
        autoFocus={autoFocus}
      />
      {query && (
        <button
          type="button"
          className="searchClear"
          onClick={() => {
            onQueryChange('')
            inputRef.current.focus()
          }}
          aria-label="Clear search"
        >
          <CloseIcon />
        </button>
      )}
    </form>
  )
}

// "12 journeys", "All 61 journeys" with nothing typed, or that none match,
// above the results.
export function SearchCount({ query, found }) {
  const typed = query.trim()
  let count
  if (!typed) {
    count = `All ${found} journeys`
  } else if (found === 0) {
    count = `No journeys match “${typed}”`
  } else {
    count = found === 1 ? '1 journey' : `${found} journeys`
  }
  return (
    <p className="searchCount" aria-live="polite">
      {count}
    </p>
  )
}

export default SearchField
