import { useEffect, useState } from 'react'
import Dialog from '../Dialog.jsx'
import { compare } from '../model/compare.js'
import { without } from '../model/data.js'
import { versionsOf } from '../store/journeys.js'
import Differences from './Differences.jsx'

// Every time it's been saved, newest first, and what's in the app if it's in
// there. Pick one to see what's changed since, side by side, and go back to it
// if you like: that's a change like any other, so it can be undone.
export default function HistoryDialog({ entry, data, onRestore, onClose }) {
  const [versions, setVersions] = useState(null)
  const [picked, setPicked] = useState(null)

  useEffect(() => {
    versionsOf(entry.id).then((found) => {
      const app = entry.app ? [{ id: 'app', name: 'In the app', data: entry.app }] : []
      const all = [...found, ...app]
      setVersions(all)
      setPicked(all[0]?.id ?? null)
    })
  }, [entry])

  const version = versions?.find(({ id }) => id === picked)
  const isSame = Boolean(version) && compare(version.data, data).length === 0
  return (
    <Dialog titleId="historyTitle" onClose={onClose} size="isHuge">
      <div className="dialogBox isTall">
        <h2 className="dialogTitle" id="historyTitle">
          History
        </h2>
        {versions?.length === 0 && <p className="dialogText">Nothing’s been saved yet. Each time you save, it’s kept here to go back to.</p>}
        {versions?.length > 0 && (
          <div className="history">
            <ul className="historyList">
              {versions.map((each) => (
                <li key={each.id}>
                  <button
                    type="button"
                    className={each.id === picked ? 'historyItem isCurrent' : 'historyItem'}
                    aria-pressed={each.id === picked}
                    onClick={() => setPicked(each.id)}
                  >
                    <span>{each.savedAt ? when(each.savedAt) : each.name}</span>
                    {each.savedAt && each.name && <span className="fieldHint">{each.name}</span>}
                  </button>
                </li>
              ))}
            </ul>
            <div className="historyChanges">
              {version && (
                <Differences
                  before={version.data}
                  after={data}
                  wasLabel={version.savedAt ? 'Then' : 'In the app'}
                  isLabel="Now"
                  none="Nothing’s different from how it is now."
                />
              )}
            </div>
          </div>
        )}
        <div className="dialogButtons">
          <button type="button" className="dialogPlain" onClick={onClose}>
            Close
          </button>
          {version && (
            <button
              type="button"
              className="dialogMain"
              disabled={isSame}
              onClick={() => onRestore(without(version.data, 'studio'))}
            >
              Go back to this one
            </button>
          )}
        </div>
      </div>
    </Dialog>
  )
}

function when(savedAt) {
  const date = new Date(savedAt)
  const time = date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
  const isToday = date.toDateString() === new Date().toDateString()
  return isToday ? `Today at ${time}` : `${date.toLocaleDateString([], { month: 'short', day: 'numeric' })} at ${time}`
}
