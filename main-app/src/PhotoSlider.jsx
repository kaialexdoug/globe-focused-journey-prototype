import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

import { journeyPhotos } from './journeyPhotos.js'

// A journey's photos to swipe through, left and right (journeyPhotos.js:
// its own photo, then each stop's). On Home's cards (the developer's idea,
// 9 Dec 2026, so there's more than one photo to see while keeping the feed's
// magazine look), and across the top of See Your Journey, where they also
// turn by themselves (`autoTurn`, 10 Dec 2026).
//
// Near the top, a row of dots, one for each photo, slides along so that the
// photo you're on is always the big white dot in the middle. The others are
// grey, fainter the further they are from it, on a faint grey strip that
// fades away at its edges. As you swipe, the photo follows your finger and
// the dots follow the photo: the next dot grows into the big white one as it
// reaches the middle. A few seconds after the last swipe, the dots fade to
// very faint, so they don't sit on the photo, and come back with the next.
//
// Swiping stops at each end rather than going round. Up and down is left
// alone: a swipe that starts mostly sideways moves the photos, and one that
// starts mostly up or down is the page's (Home's feed). On a computer, drag
// with the mouse, or use the left and right arrow keys. Tapping still does
// what it did (opens the journey, on Home), but letting go of a swipe
// doesn't. Anything inside it (`children`: See Your Journey's back and save,
// and its name) sits on the photos, and swipes with them too.
//
// With `autoTurn` (in ms), it goes on to the next photo by itself after that
// long, and after the last, slides back to the first. The count starts again
// after every swipe, and waits while a finger's down. These turns leave the
// dots faint, so they don't flash up each time. Not for anyone whose phone
// asks for less motion.
//
// Which photo each journey's on is kept while the app's open: Home's cards
// (`remember`) keep it, and See Your Journey starts from it, so a journey
// opens on the photo its card was showing. Only the photo showing is fetched
// until it's on screen; then its neighbours are too (with `autoTurn`, all of
// them, as they'll all go by), and once fetched they stay.

// How long the dots stay clear after a swipe.
const AWAKE_FOR = 3000
// The gap between dots' centres, in px.
const DOT_GAP = 14
// The grey of the dots that aren't the one you're on (the one you're on is white).
const DOT_GREY = [176, 180, 188]

// Which photo each journey's on, by journey id.
const shownPhoto = new Map()

// A dot `offset` photos from the one you're on (fractions while swiping):
// where it sits, how big, how white and how faint.
function dotLook(offset) {
  const away = Math.abs(offset)
  // 0 on the photo you're on, 1 a whole photo or more from it.
  const near = Math.min(away, 1)
  const [red, green, blue] = DOT_GREY.map((grey) => Math.round(255 + (grey - 255) * near))
  return {
    transform: `translate(calc(-50% + ${offset * DOT_GAP}px), -50%) scale(${1 - 0.28 * near})`,
    backgroundColor: `rgb(${red}, ${green}, ${blue})`,
    opacity: away <= 1 ? 1 - 0.15 * away : Math.max(0, 0.85 - (away - 1) * 0.22),
  }
}

// Whether the dots are clear: `wake` makes them clear for AWAKE_FOR, `hold`
// keeps them clear (while a finger's down) until the next `wake`.
function useAwake() {
  const [awake, setAwake] = useState(true)
  const timer = useRef(null)
  const wake = useCallback(() => {
    setAwake(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setAwake(false), AWAKE_FOR)
  }, [])
  const hold = useCallback(() => {
    setAwake(true)
    clearTimeout(timer.current)
  }, [])
  useEffect(() => () => clearTimeout(timer.current), [])
  return [awake, wake, hold]
}

export default function PhotoSlider({ journey, className, first = false, remember = false, autoTurn, children }) {
  const photos = useMemo(() => journeyPhotos(journey), [journey])
  const last = photos.length - 1
  const [index, setIndex] = useState(() => Math.min(shownPhoto.get(journey.id) ?? 0, last))
  // While swiping, how far the photos have moved, as a share of the width
  // (left is negative); null otherwise.
  const [drag, setDrag] = useState(null)
  const dragging = drag !== null
  // Whether it's on screen (on Home, whether its card is the one showing).
  const [onScreen, setOnScreen] = useState(false)
  // Sliding back from the last photo to the first, by itself: more slowly.
  const [rewinding, setRewinding] = useState(false)
  // The photos fetched so far, first to last.
  const [fetched, setFetched] = useState([index, index])
  const [awake, wake, hold] = useAwake()
  const boxRef = useRef(null)
  // The finger (or mouse button) that's down: where it started, whether it's
  // moving sideways yet, and where it's been lately, for its speed.
  const pointer = useRef(null)
  // When the last swipe ended, so the click that can follow it is ignored.
  const swipedAt = useRef(-Infinity)

  // The photo showing, and on screen its neighbours (or all of them), kept
  // once fetched so swiping back never finds a gap.
  const reach = onScreen || dragging ? (autoTurn ? last : 1) : 0
  const wanted = [Math.max(0, index - reach), Math.min(last, index + reach)]
  if (wanted[0] < fetched[0] || wanted[1] > fetched[1]) {
    setFetched([Math.min(wanted[0], fetched[0]), Math.max(wanted[1], fetched[1])])
  }

  useEffect(() => {
    if (remember) {
      shownPhoto.set(journey.id, index)
    }
  }, [remember, journey.id, index])

  const turn = useCallback(
    (by) => {
      setRewinding(false)
      setIndex((at) => Math.max(0, Math.min(last, at + by)))
      wake()
    },
    [last, wake],
  )

  // Coming onto the screen: clear dots, and the neighbours fetched.
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        const shown = entry.intersectionRatio >= 0.75
        setOnScreen(shown)
        if (shown) {
          wake()
        }
      },
      { threshold: [0, 0.75] },
    )
    observer.observe(boxRef.current)
    return () => observer.disconnect()
  }, [wake])

  // Turning by itself, while it's on screen and nobody's swiping.
  useEffect(() => {
    if (!autoTurn || last === 0 || dragging || !onScreen) {
      return
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }
    let timer
    function next() {
      // A finger's on it: wait a moment more.
      if (pointer.current) {
        timer = setTimeout(next, 1000)
        return
      }
      setRewinding(index === last)
      setIndex(index === last ? 0 : index + 1)
    }
    timer = setTimeout(next, autoTurn)
    return () => clearTimeout(timer)
  }, [autoTurn, last, dragging, onScreen, index])

  // The arrow keys, while it's on screen, unless something else (See Your
  // Journey's tabs) has used them.
  useEffect(() => {
    if (!onScreen || last === 0) {
      return
    }
    function onKey(event) {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) {
        return
      }
      if (event.target.closest?.('input, textarea, select')) {
        return
      }
      if (event.key === 'ArrowLeft') {
        turn(-1)
      } else if (event.key === 'ArrowRight') {
        turn(1)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onScreen, last, turn])

  function onPointerDown(event) {
    if (last === 0 || (event.pointerType === 'mouse' && event.button !== 0)) {
      return
    }
    pointer.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      width: boxRef.current.clientWidth,
      sideways: false,
      trail: [{ x: event.clientX, at: event.timeStamp }],
    }
  }

  function onPointerMove(event) {
    const down = pointer.current
    if (!down || event.pointerId !== down.id) {
      return
    }
    const across = event.clientX - down.x
    if (!down.sideways) {
      const along = event.clientY - down.y
      if (Math.abs(across) < 8 && Math.abs(along) < 8) {
        return
      }
      if (Math.abs(along) >= Math.abs(across)) {
        // Up or down: the page's, not the photos'.
        pointer.current = null
        return
      }
      down.sideways = true
      boxRef.current.setPointerCapture?.(event.pointerId)
      setRewinding(false)
      hold()
    }
    down.trail.push({ x: event.clientX, at: event.timeStamp })
    while (down.trail.length > 2 && event.timeStamp - down.trail[0].at > 100) {
      down.trail.shift()
    }
    // Past the first or last photo, it gives a little, and no more.
    const pastTheEnd = (index === 0 && across > 0) || (index === last && across < 0)
    setDrag((pastTheEnd ? across / 3 : across) / down.width)
  }

  function onPointerUp(event) {
    const down = pointer.current
    if (!down || event.pointerId !== down.id) {
      return
    }
    pointer.current = null
    if (!down.sideways) {
      return
    }
    // A fifth of the way across, or a quick flick, goes to the next photo.
    const across = event.clientX - down.x
    const from = down.trail[0]
    const speed = (event.clientX - from.x) / Math.max(1, event.timeStamp - from.at)
    let by = 0
    if (across < -down.width / 5 || (speed < -0.3 && across < -10)) {
      by = 1
    } else if (across > down.width / 5 || (speed > 0.3 && across > 10)) {
      by = -1
    }
    setDrag(null)
    swipedAt.current = event.timeStamp
    turn(by)
  }

  function onPointerCancel(event) {
    const down = pointer.current
    if (!down || event.pointerId !== down.id) {
      return
    }
    pointer.current = null
    if (down.sideways) {
      setDrag(null)
      wake()
    }
  }

  function onClickCapture(event) {
    if (event.timeStamp - swipedAt.current < 400) {
      event.stopPropagation()
    }
  }

  // Where the photos are, in photos (fractions while swiping).
  const at = index - (drag ?? 0)
  const motion = dragging ? ' isDragging' : rewinding ? ' isRewinding' : ''

  return (
    <div
      className={`photoSlider ${className}`}
      ref={boxRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerCancel}
      onClickCapture={onClickCapture}
    >
      <div className={`sliderTrack${motion}`} style={{ transform: `translateX(${-at * 100}%)` }}>
        {photos.map((photo, number) => {
          const here = number === index
          return (
            <div className="sliderSlide" key={photo.src}>
              {number >= Math.min(wanted[0], fetched[0]) && number <= Math.max(wanted[1], fetched[1]) && (
                <img
                  src={photo.src}
                  alt={here ? photo.alt : ''}
                  aria-hidden={here ? undefined : 'true'}
                  style={{ objectPosition: photo.position }}
                  draggable={false}
                  // Fetched as you get near it, so opening the app doesn't download them all.
                  loading={(first && here) || !here ? 'eager' : 'lazy'}
                />
              )}
            </div>
          )
        })}
      </div>
      {children}
      {last > 0 && (
        <div className={awake ? 'sliderDots' : 'sliderDots isAsleep'} aria-hidden="true">
          <div className={`sliderDotsRow${motion}`}>
            {photos.map((photo, number) => (
              <span key={photo.src} className="sliderDot" style={dotLook(number - at)} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
