import { useEffect, useLayoutEffect, useRef, useState } from 'react'

import { moveDay, moveEntry, nudgeDay, nudgeEntry } from './trips.js'

// Dragging days and journeys about in Trip Planner, once Move's been tapped.
// A copy of what you're dragging (the ghost, `.dragGhost`) follows your finger
// over the whole phone, while its place in the list moves to where it'd land,
// and the rest slide out of the way. Near the top or bottom of the page, the
// page scrolls.
//
// `moving` is what can be moved, "days" or "journeys", or null for neither.
// `onChange` gets a function that changes the trip (trips.js).
//
// In the list, each day has `data-day`, and each journey `data-entry`, with
// their ids. Where they are is measured without their sliding and shaking,
// which would throw it off.

// How close to the top or bottom starts the page scrolling, and how fast it
// goes at the very edge (pixels a frame).
const EDGE = 70
const EDGE_SPEED = 11

const SLIDE = { duration: 220, easing: 'cubic-bezier(0.2, 0.8, 0.3, 1)' }
const lessMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// How far down `root` something is.
function topWithin(element, root) {
  let top = 0
  for (let each = element; each && each !== root; each = each.offsetParent) {
    top += each.offsetTop
  }
  return top
}

// How many of `elements` have their middle above `y`: the place something
// with its own middle at `y` goes among them.
function placeAmong(elements, root, y) {
  return elements.filter((element) => topWithin(element, root) + element.offsetHeight / 2 < y).length
}

export function useDragToMove({ moving, days, onChange }) {
  const listRef = useRef(null)
  const ghostRef = useRef(null)
  // What's being dragged, and where your finger is, on it and on the screen.
  const dragRef = useRef(null)
  const frameRef = useRef(0)
  // The same, for drawing: { id, width }. It stays a moment longer, while the
  // ghost drops into place.
  const [dragged, setDragged] = useState(null)

  // The ghost, under your finger.
  function placeGhost() {
    const { x, y, dx, dy } = dragRef.current
    const ghost = ghostRef.current
    const phone = ghost.offsetParent
    const edge = phone.getBoundingClientRect()
    const left = x - dx - edge.left - phone.clientLeft
    const top = y - dy - edge.top - phone.clientTop
    ghost.style.translate = `${left}px ${top}px`
  }

  // Where it'd land, with the ghost where it is.
  function settle() {
    const { id, y, dy, height } = dragRef.current
    const list = listRef.current
    const middle = y - dy + height / 2 - list.getBoundingClientRect().top
    const dayCards = [...list.querySelectorAll('[data-day]')]
    if (moving === 'days') {
      const others = dayCards.filter((card) => card.dataset.day !== id)
      const index = placeAmong(others, list, middle)
      onChange((trip) => moveDay(trip, id, index))
    } else {
      // The last day that starts above it, or else the first.
      const day = dayCards.filter((card) => topWithin(card, list) <= middle).at(-1) ?? dayCards[0]
      const others = [...day.querySelectorAll('[data-entry]')].filter((row) => row.dataset.entry !== id)
      const index = placeAmong(others, list, middle)
      onChange((trip) => moveEntry(trip, id, day.dataset.day, index))
    }
  }

  function scrollAtEdges() {
    const drag = dragRef.current
    if (!drag) {
      return
    }
    const scroller = listRef.current.closest('.scroller')
    const { top, bottom } = scroller.getBoundingClientRect()
    const over = Math.max(0, drag.y - (bottom - EDGE)) - Math.max(0, top + EDGE - drag.y)
    if (over !== 0) {
      const before = scroller.scrollTop
      scroller.scrollTop += Math.max(-1, Math.min(1, over / EDGE)) * EDGE_SPEED
      if (scroller.scrollTop !== before) {
        settle()
      }
    }
    frameRef.current = requestAnimationFrame(scrollAtEdges)
  }

  function pickUp(event, id) {
    if (event.button !== 0 || dragRef.current) {
      return
    }
    // No selecting words, or dragging the photo.
    event.preventDefault()
    const item = event.currentTarget
    // Its middle's the same however far over it's shaken.
    const box = item.getBoundingClientRect()
    const left = box.left + box.width / 2 - item.offsetWidth / 2
    const top = box.top + box.height / 2 - item.offsetHeight / 2
    dragRef.current = {
      id,
      pointer: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      dx: event.clientX - left,
      dy: event.clientY - top,
      height: item.offsetHeight,
    }
    // The list hears the rest of the drag, as the row itself goes when it
    // changes day.
    listRef.current.setPointerCapture(event.pointerId)
    setDragged({ id, width: item.offsetWidth })
    frameRef.current = requestAnimationFrame(scrollAtEdges)
  }

  function follow(event) {
    const drag = dragRef.current
    if (drag?.pointer === event.pointerId && ghostRef.current) {
      drag.x = event.clientX
      drag.y = event.clientY
      placeGhost()
      settle()
    }
  }

  // Let go: the ghost drops into the place left for it.
  function drop(event) {
    const drag = dragRef.current
    if (drag?.pointer !== event.pointerId) {
      return
    }
    dragRef.current = null
    cancelAnimationFrame(frameRef.current)
    const done = () => {
      if (!dragRef.current) {
        setDragged(null)
      }
    }
    const ghost = ghostRef.current
    const landed = listRef.current.querySelector(`[data-day="${drag.id}"], [data-entry="${drag.id}"]`)
    if (!ghost || !landed || lessMotion()) {
      done()
      return
    }
    const from = ghost.getBoundingClientRect()
    const to = landed.getBoundingClientRect()
    const [left, top] = ghost.style.translate.split(' ').map(parseFloat)
    const landsAt = `${left + to.left + to.width / 2 - from.left - from.width / 2}px ${
      top + to.top + to.height / 2 - from.top - from.height / 2
    }px`
    ghost.animate([{ translate: ghost.style.translate }, { translate: landsAt }], {
      duration: 160,
      easing: 'ease-out',
      fill: 'forwards',
    }).onfinish = done
  }

  useLayoutEffect(() => {
    if (dragged && dragRef.current) {
      placeGhost()
    }
  }, [dragged])

  useEffect(() => () => cancelAnimationFrame(frameRef.current), [])

  // The rest slide to their new places. Where each was is kept from the last
  // time: a day's place in the list, and a journey's on its day, as it goes
  // along with the day.
  const placesRef = useRef(new Map())
  const focusRef = useRef(null)
  useLayoutEffect(() => {
    const before = placesRef.current
    const now = new Map()
    placesRef.current = now
    if (!moving) {
      return
    }
    const slides = !lessMotion()
    const list = listRef.current
    for (const item of list.querySelectorAll('[data-day], [data-entry]')) {
      const { day, entry } = item.dataset
      const home = entry ? item.closest('[data-day]') : list
      const id = entry ?? day
      const homeId = entry ? home.dataset.day : null
      const top = topWithin(item, home)
      now.set(id, { top, homeId })
      const was = before.get(id)
      if (slides && was && was.homeId === homeId && was.top !== top && id !== dragRef.current?.id) {
        item.animate([{ translate: `0 ${was.top - top}px` }, { translate: '0 0' }], SLIDE)
      }
    }
    // Moved with the arrow keys, it keeps the focus.
    if (focusRef.current) {
      const id = focusRef.current
      focusRef.current = null
      const item = list.querySelector(`[data-day="${id}"], [data-entry="${id}"]`)
      item?.focus()
      item?.scrollIntoView({ block: 'nearest' })
    }
  }, [moving, days])

  function handleKey(event, id) {
    const by = { ArrowUp: -1, ArrowDown: 1 }[event.key]
    if (by) {
      event.preventDefault()
      focusRef.current = id
      onChange((trip) => (moving === 'days' ? nudgeDay(trip, id, by) : nudgeEntry(trip, id, by)))
    }
  }

  return {
    listRef,
    ghostRef,
    dragged,
    // On the list itself.
    listEvents: { onPointerMove: follow, onPointerUp: drop, onPointerCancel: drop },
    // On each thing that can be moved, while it can be.
    handle: (id, name) => ({
      tabIndex: 0,
      role: 'button',
      'aria-label': `Move ${name}: drag it, or use the up and down arrow keys`,
      onPointerDown: (event) => pickUp(event, id),
      onKeyDown: (event) => handleKey(event, id),
    }),
  }
}
