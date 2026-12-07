import { useRef } from 'react'
import BoldText from '../../main-app/src/BoldText.jsx'
import { MAX_POINTS } from './journeyStore.js'

// One of Before You Go's lists in Journey Information (JourneyInfo.jsx): its
// points, each in a box of its own with B and Remove beside it, then Add a
// point, up to MAX_POINTS. B makes the selected words bold by putting
// **stars** round them (or takes them off again, if they're there already),
// and a point with bold in it shows how it'll look under its box. `points` is
// the list of what's typed, and `onChange` gets the new list.
export default function PointList({ idPrefix, title, points, onChange, canChange }) {
  const boxes = useRef([])

  function change(index, text) {
    onChange(points.map((point, each) => (each === index ? text : point)))
  }

  function add() {
    onChange([...points, ''])
    // Ready to type in, once it's there.
    requestAnimationFrame(() => boxes.current[points.length]?.focus())
  }

  function remove(index) {
    onChange(points.filter((_, each) => each !== index))
  }

  // **Stars** round the selected words, or off them if they're already there.
  // With nothing selected, a pair of them with the cursor in between.
  function bold(index) {
    const box = boxes.current[index]
    const text = points[index]
    const start = box.selectionStart
    const end = box.selectionEnd
    const before = text.slice(0, start)
    const chosen = text.slice(start, end)
    const after = text.slice(end)
    let next
    let selection
    if (before.endsWith('**') && after.startsWith('**')) {
      next = before.slice(0, -2) + chosen + after.slice(2)
      selection = [start - 2, end - 2]
    } else if (chosen.startsWith('**') && chosen.endsWith('**') && chosen.length >= 4) {
      next = before + chosen.slice(2, -2) + after
      selection = [start, end - 4]
    } else {
      next = `${before}**${chosen}**${after}`
      selection = [start + 2, end + 2]
    }
    change(index, next)
    requestAnimationFrame(() => {
      box.focus()
      box.setSelectionRange(...selection)
    })
  }

  return (
    <div className="pointList">
      <p className="pointListTitle">{title}</p>
      {points.length > 0 && (
        <ol className="pointItems">
          {points.map((point, index) => (
            <li key={index} className="pointItem">
              <div className="pointRow">
                <textarea
                  ref={(element) => {
                    boxes.current[index] = element
                  }}
                  id={`${idPrefix}-${index}`}
                  className="infoInput pointBox"
                  value={point}
                  onChange={(event) => change(index, event.target.value)}
                  rows={2}
                  maxLength={400}
                  placeholder="Type a bullet point"
                  aria-label={`${title}, point ${index + 1}`}
                  disabled={!canChange}
                />
                {canChange && (
                  <div className="pointButtons">
                    <button
                      type="button"
                      className="pointBold"
                      // Keeps the words selected in the box when it's pressed.
                      onMouseDown={(event) => event.preventDefault()}
                      onClick={() => bold(index)}
                      aria-label={`Bold the selected words in point ${index + 1}`}
                      title="Bold the selected words"
                    >
                      B
                    </button>
                    <button
                      type="button"
                      className="pointRemove"
                      onClick={() => remove(index)}
                      aria-label={`Remove point ${index + 1}`}
                      title="Remove this point"
                    >
                      ×
                    </button>
                  </div>
                )}
              </div>
              {/* How it'll look, once there's bold in it. */}
              {/\*\*.+?\*\*/.test(point) && (
                <p className="pointPreview">
                  <BoldText text={point} />
                </p>
              )}
            </li>
          ))}
        </ol>
      )}
      {canChange &&
        (points.length < MAX_POINTS ? (
          <button type="button" className="pointAdd" onClick={add}>
            + Add a bullet point
          </button>
        ) : (
          <p className="infoHint">That’s the most a list can have ({MAX_POINTS}).</p>
        ))}
      {!canChange && points.length === 0 && <p className="infoHint">Nothing here.</p>}
    </div>
  )
}
