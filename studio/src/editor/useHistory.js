import { useCallback, useRef, useState } from 'react'

// How many steps back Undo goes.
const MOST_STEPS = 200
// Typing in one field without stopping for this long is all one step.
const PAUSE_MS = 900

// A journey's data as it's being changed, with Undo and Redo. `change(next,
// what)` gets the data and gives back the new one. `what` names what's being
// changed, so typing a sentence is one step to undo rather than one a letter.
export function useHistory(start) {
  const [state, setState] = useState({ past: [], now: start, future: [] })
  const lastRef = useRef({ what: null, at: 0 })

  const change = useCallback((next, what = null) => {
    const time = Date.now()
    const carriesOn = what !== null && what === lastRef.current.what && time - lastRef.current.at < PAUSE_MS
    lastRef.current = { what, at: time }
    setState(({ past, now, future }) => {
      const after = next(now)
      if (after === now) {
        return { past, now, future }
      }
      return { past: carriesOn && past.length > 0 ? past : [...past.slice(-MOST_STEPS + 1), now], now: after, future: [] }
    })
  }, [])

  const undo = useCallback(() => {
    lastRef.current = { what: null, at: 0 }
    setState(({ past, now, future }) =>
      past.length > 0 ? { past: past.slice(0, -1), now: past.at(-1), future: [now, ...future] } : { past, now, future },
    )
  }, [])

  const redo = useCallback(() => {
    lastRef.current = { what: null, at: 0 }
    setState(({ past, now, future }) =>
      future.length > 0 ? { past: [...past, now], now: future[0], future: future.slice(1) } : { past, now, future },
    )
  }, [])

  return { data: state.now, change, undo, redo, canUndo: state.past.length > 0, canRedo: state.future.length > 0 }
}
