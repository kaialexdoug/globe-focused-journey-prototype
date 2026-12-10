import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'

import RouteMap from './RouteMap.jsx'

// PREVIEW ROUTE on Get Ready (GetReadyPage.jsx): the map of the journey's
// stops from the Route tab (RouteMap.jsx), filling the screen, with the
// journey's name over it and DONE at the bottom, back to Get Ready. Escape
// does the same. Like a prompt (PromptBox.jsx), it goes over the whole
// phone, navbar and all.
function RouteMapScreen({ journey, onDone }) {
  const doneRef = useRef(null)

  useEffect(() => {
    // Straight to DONE, so a keyboard or screen reader starts on the screen.
    doneRef.current?.focus()
    function handleKey(event) {
      if (event.key === 'Escape') {
        onDone()
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onDone])

  const screen = (
    <div className="mapScreen" role="dialog" aria-modal="true" aria-labelledby="mapScreenTitle">
      <div className="mapScreenTop">
        <p className="mapScreenLabel">Route preview</p>
        <h2 id="mapScreenTitle" className="mapScreenTitle">
          {journey.name}
        </h2>
      </div>
      <RouteMap journey={journey} full />
      <div className="mapScreenBar">
        <button ref={doneRef} className="introBtn" onClick={onDone}>
          Done
        </button>
      </div>
    </div>
  )

  const phone = document.querySelector('.phone')
  return phone ? createPortal(screen, phone) : screen
}

export default RouteMapScreen
