import { stopsOf } from '../../../main-app/src/journeyFormat.js'
import { PAGES } from '../blocks/registry.js'
import { placeOfStop } from '../model/checks.js'
import { PART_NAMES } from '../model/choices.js'

// Everything the checks found (model/checks.js), at the top of the page
// that's open. A click on one goes to the block it's about.
const GROUPS = [
  { level: 'blocker', title: 'To fix before it goes in the app' },
  { level: 'warning', title: 'Worth a look' },
  { level: 'note', title: 'Small things' },
]

export default function ChecksPanel({ problems, data, onGo, onClose }) {
  const nameOf = (part) => {
    if (PAGES[part]) {
      return PAGES[part].name
    }
    const at = stopsOf(data).find((each) => placeOfStop(each) === part)
    return at?.stop.name || PART_NAMES[at?.part] || 'A step'
  }
  return (
    <section className="checks" aria-label="Checks">
      <div className="checksTop">
        <h2>Checks</h2>
        <button type="button" className="linkButton" onClick={onClose}>
          Close
        </button>
      </div>
      {problems.length === 0 && <p className="fieldHint">Nothing to fix. It has everything the app needs.</p>}
      {GROUPS.map(({ level, title }) => {
        const found = problems.filter((each) => each.level === level)
        return (
          found.length > 0 && (
            <div key={level}>
              <h3 className={`checksGroup is-${level}`}>
                {title} ({found.length})
              </h3>
              <ul>
                {found.map((each, index) => (
                  <li key={`${each.rule}-${index}`}>
                    <button type="button" onClick={() => onGo(each)}>
                      <span className="checksWhere">{nameOf(each.part)}</span>
                      {each.text}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )
        )
      })}
    </section>
  )
}
