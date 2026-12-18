// Keeping up the place Home's Nearby looks from (feedPrefs.js): changing it,
// naming it, and finding where you are. Both Home (HomePage.jsx) and its
// preferences (FeedPreferences.jsx) use it, as where you are is looked up once
// as the app opens, then each time the preferences do.

import { useCallback, useEffect, useRef, useState } from 'react'

import { hasMoved, nameSpot } from './feedPlace.js'
import { findWhereYouAre, locationAllowed, onAccessAnswer } from './locationAccess.js'

let lookedSinceOpening = false

// The place as it is now, for when an answer comes back later. Kept out here,
// as by then you may have gone from one page to the other.
let placeNow = null

// `onChange` changes the preferences: it gets what's changed, or a function
// that's given them as they are and gives back what to change (or null).
// `lookEachTime` is whether to look up where you are each time the page opens,
// not just once as the app does.
//
// Gives back `status`, how finding where you are is going (null, 'looking',
// 'refused' or 'unknown'), and what to change the place with.
export function useFeedPlace({ mode, place }, onChange, lookEachTime) {
  const [status, setStatus] = useState(null)
  const finding = useRef(false)

  useEffect(() => {
    placeNow = place
  }, [place])

  // A new place: it's used straight away, and named as soon as Google says
  // what it's called, unless it's been changed again by then.
  const pickPlace = useCallback(
    async (kind, point, named) => {
      onChange({ place: { kind, point, area: null, detail: null, ...named } })
      if (!named) {
        const found = await nameSpot(point)
        onChange((now) => {
          const isStillThere =
            now.place.kind === kind && now.place.point?.lat === point.lat && now.place.point?.lng === point.lng
          return isStillThere ? { place: { ...now.place, ...found } } : null
        })
      }
    },
    [onChange],
  )

  // Looks up where you are. `picking` is from Current Location, which asks the
  // phone if it has to, and changes the place to there. Otherwise it's a page
  // opening, with the place there already, and nothing changes unless you've
  // moved. Gives back whether it was found.
  const findYou = useCallback(
    async (picking) => {
      if (finding.current) {
        return false
      }
      finding.current = true
      const looking = findWhereYouAre()
      if (picking || !placeNow?.point) {
        setStatus('looking')
      }
      try {
        const point = await looking
        setStatus(null)
        const isCurrent = placeNow.kind === 'current'
        if (isCurrent ? hasMoved(placeNow, point) : picking) {
          pickPlace('current', point)
        }
        return true
      } catch (error) {
        setStatus(error.message === 'refused' ? 'refused' : 'unknown')
        return false
      } finally {
        finding.current = false
      }
    },
    [pickPlace],
  )

  // With Nearby looking from where you are, that's looked up if it's allowed.
  // If the phone's still asking, it waits for the answer.
  const followsYou = mode === 'nearby' && place.kind === 'current'
  useEffect(() => {
    if (!followsYou || (!lookEachTime && lookedSinceOpening)) {
      return
    }
    function look() {
      if (locationAllowed()) {
        lookedSinceOpening = true
        findYou(false)
      }
    }
    // A moment later, so it isn't part of drawing the page.
    const timer = setTimeout(look)
    const stopWaiting = locationAllowed() ? null : onAccessAnswer(look)
    return () => {
      clearTimeout(timer)
      stopWaiting?.()
    }
  }, [followsYou, lookEachTime, findYou])

  return { status, setStatus, pickPlace, findYou }
}
