import { useState } from 'react'
import { BLOCKS } from '../blocks/registry.js'
import { ChevronIcon, TrashIcon } from '../Icons.jsx'

// One building block: its name, what it's for, whether anything's wrong with
// it, and its fields, which fold away. One that a journey can do without can
// be removed.
export default function BlockCard({ blockKey, problems, isMarked, onWork, onRemove, children }) {
  const { name, about } = BLOCKS[blockKey]
  const [isOpen, setIsOpen] = useState(true)
  const blockers = problems.filter(({ level }) => level === 'blocker').length
  const worst = blockers > 0 ? 'blocker' : problems.some(({ level }) => level === 'warning') ? 'warning' : null
  const headingId = `block-${blockKey}`

  return (
    <section
      className={['block', isOpen && 'isOpen', isMarked && 'isMarked'].filter(Boolean).join(' ')}
      aria-labelledby={headingId}
      data-block={blockKey}
      onFocusCapture={onWork}
      onPointerDown={onWork}
    >
      <header className="blockTop">
        <button type="button" className="blockToggle" onClick={() => setIsOpen(!isOpen)} aria-expanded={isOpen}>
          <ChevronIcon />
          <h3 id={headingId}>{name}</h3>
          <span className="blockAbout">{about}</span>
        </button>
        {worst && (
          <span className={`dot is-${worst}`} title={problems.map(({ text }) => text).join('\n')}>
            {worst === 'blocker' ? 'Needs something' : 'Worth a look'}
          </span>
        )}
        {onRemove && (
          <button type="button" className="blockRemove" onClick={onRemove} aria-label={`Remove ${name}`} title="Remove this block">
            <TrashIcon />
          </button>
        )}
      </header>
      {isOpen && (
        <div className="blockBody">
          {problems.length > 0 && (
            <ul className="blockProblems">
              {problems.map(({ rule, level, text }, index) => (
                <li key={`${rule}-${index}`} className={`is-${level}`}>
                  {text}
                </li>
              ))}
            </ul>
          )}
          {children}
        </div>
      )}
    </section>
  )
}
