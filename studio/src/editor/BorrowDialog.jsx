import { useState } from 'react'
import { stopsOf } from '../../../main-app/src/journeyFormat.js'
import Dialog from '../Dialog.jsx'
import { SearchIcon } from '../Icons.jsx'
import { PART_NAMES } from '../model/choices.js'
import { useStudio } from '../store/journeys.js'
import { photoUrl, usePhotosReady } from '../store/pictures.js'

const MOST_SHOWN = 40

// Any step from any other journey, to use in this one: found by its own name,
// its journey's or where it is.
export default function BorrowDialog({ here, replacing, onChoose, onClose }) {
  const { list } = useStudio()
  const [query, setQuery] = useState('')
  usePhotosReady()
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const steps = list
    .filter((entry) => entry.id !== here)
    .flatMap(({ data }) => stopsOf(data).map(({ stop, part }) => ({ stop, part, data })))
    .filter(({ stop, data }) => {
      const text = `${stop.name} ${data.name} ${data.location}`.toLowerCase()
      return stop.name && words.every((word) => text.includes(word))
    })

  return (
    <Dialog titleId="borrowTitle" onClose={onClose} size="isBig">
      <div className="dialogBox isTall">
        <h2 className="dialogTitle" id="borrowTitle">
          Use a step from another journey
        </h2>
        <p className="dialogText">
          A copy of it, with its photo, story and suggestions{replacing ? `, instead of ${replacing}` : ''}.
        </p>
        <label className="locationSearch">
          <SearchIcon />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="A place, a journey or a town" aria-label="Search every step" autoFocus />
        </label>
        <ul className="borrowList">
          {steps.slice(0, MOST_SHOWN).map(({ stop, part, data }) => (
            <li key={`${data.id}-${stop.id}`}>
              <button type="button" onClick={() => onChoose(stop, data.suggestions)}>
                {stop.photo ? <img src={photoUrl(stop.photo, stop.photoEdit)} alt="" loading="lazy" /> : <span className="boardNoPhoto" />}
                <span>
                  <span className="borrowName">{stop.name}</span>
                  <span className="fieldHint">
                    {PART_NAMES[part]} in {data.name}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
        {steps.length > MOST_SHOWN && <p className="fieldHint">{steps.length - MOST_SHOWN} more. Search to narrow it down.</p>}
        {steps.length === 0 && <p className="fieldHint">None match that.</p>}
        <div className="dialogButtons">
          <button type="button" className="dialogPlain" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </Dialog>
  )
}
