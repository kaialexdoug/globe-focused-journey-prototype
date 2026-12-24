import { useRef } from 'react'
import { between, focusOf, SHAPES, sized, tidyCrop } from '../model/crop.js'

// The box over a photo that says how much of it to keep: drag it to move it,
// or its corners to change its size (model/crop.js).

const CORNERS = [
  { key: 'nw', x: 0, y: 0 },
  { key: 'ne', x: 1, y: 0 },
  { key: 'sw', x: 0, y: 1 },
  { key: 'se', x: 1, y: 1 },
]

export default function CropBox({ image, crop, position, onCrop, onPosition, canChange }) {
  const areaRef = useRef(null)
  const dragRef = useRef(null)
  const box = crop ?? { x: 0, y: 0, width: 1, height: 1 }
  const focus = focusOf(position)
  const ratio = SHAPES.find(({ value }) => value === crop?.shape)?.ratio
  const wanted = ratio && ratio / (image.naturalWidth / image.naturalHeight)

  const at = (event) => {
    const area = areaRef.current.getBoundingClientRect()
    return { x: (event.clientX - area.left) / area.width, y: (event.clientY - area.top) / area.height }
  }

  function start(event, corner = null) {
    if (!canChange) {
      return
    }
    event.preventDefault()
    event.stopPropagation()
    areaRef.current.setPointerCapture(event.pointerId)
    dragRef.current = { from: at(event), box, corner, moved: false }
  }

  function drag(event) {
    const current = dragRef.current
    if (!current) {
      return
    }
    const now = at(event)
    const x = now.x - current.from.x
    const y = now.y - current.from.y
    if (!current.moved && Math.hypot(x, y) < 0.008) {
      return
    }
    current.moved = true
    const { box: was, corner } = current
    if (corner) {
      onCrop(tidyCrop({ ...sized(was, corner, x, y, wanted), ...(crop?.shape ? { shape: crop.shape } : {}) }))
    } else if (crop) {
      onCrop(tidyCrop({ ...crop, x: between(was.x + x, 0, 1 - was.width), y: between(was.y + y, 0, 1 - was.height) }))
    }
  }

  // Let go without dragging, it's a click on what has to stay in view: where
  // that is in the part that's kept, as that's the picture the app has.
  function finish(event) {
    const current = dragRef.current
    dragRef.current = null
    if (current && !current.moved && !current.corner && onPosition) {
      const { x, y } = at(event)
      const part = (value, from, size) => Math.round(between((value - from) / size, 0, 1) * 100)
      onPosition(`${part(x, box.x, box.width)}% ${part(y, box.y, box.height)}%`)
    }
  }

  const percent = (value) => `${value * 100}%`
  return (
    <div
      ref={areaRef}
      className={canChange ? 'cropArea canChange' : 'cropArea'}
      onPointerDown={(event) => start(event)}
      onPointerMove={drag}
      onPointerUp={finish}
      onPointerCancel={() => {
        dragRef.current = null
      }}
    >
      {crop && (
        <div
          className="cropBox"
          style={{ left: percent(box.x), top: percent(box.y), width: percent(box.width), height: percent(box.height) }}
        >
          {canChange &&
            CORNERS.map((corner) => (
              <span
                key={corner.key}
                className={`cropCorner is-${corner.key}`}
                onPointerDown={(event) => start(event, corner)}
              />
            ))}
        </div>
      )}
      {onPosition && (position || canChange) && (
        <span
          className={position ? 'cropFocus' : 'cropFocus isUsual'}
          style={{ left: percent(box.x + focus.x * box.width), top: percent(box.y + focus.y * box.height) }}
        />
      )}
    </div>
  )
}
