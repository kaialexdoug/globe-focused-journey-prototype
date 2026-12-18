import { useEffect } from 'react'

// How far the mouse has to go before it's a drag and not a click.
const DRAG_FROM = 5

// Lets a row that scrolls sideways be dragged along with the mouse. Fingers
// and trackpads scroll it already, but on a computer with a mouse there'd be
// no way to, as its scrollbar is hidden. Letting go after a drag doesn't count
// as a click, so it doesn't open what's under it.
export function useMouseScroll(ref) {
  useEffect(() => {
    const row = ref.current
    let down = null
    let dragged = false

    function press(event) {
      dragged = false
      if (event.pointerType === 'mouse' && event.button === 0) {
        down = { x: event.clientX, left: row.scrollLeft }
      }
    }

    function move(event) {
      if (!down) {
        return
      }
      const across = event.clientX - down.x
      if (!dragged && Math.abs(across) >= DRAG_FROM) {
        dragged = true
        row.setPointerCapture(event.pointerId)
        // It'd pull the row back to the edge of a photo, against the mouse.
        row.style.scrollSnapType = 'none'
        row.style.cursor = 'grabbing'
      }
      if (dragged) {
        row.scrollLeft = down.left - across
      }
    }

    function letGo() {
      down = null
      row.style.cursor = ''
    }

    // Without a drag, leaving the row with the button down lets go of it.
    function leave() {
      if (!dragged) {
        letGo()
      }
    }

    function click(event) {
      if (dragged) {
        dragged = false
        event.stopPropagation()
      }
    }

    row.addEventListener('pointerdown', press)
    row.addEventListener('pointermove', move)
    row.addEventListener('pointerup', letGo)
    row.addEventListener('pointercancel', letGo)
    row.addEventListener('pointerleave', leave)
    row.addEventListener('click', click, true)
    return () => {
      row.removeEventListener('pointerdown', press)
      row.removeEventListener('pointermove', move)
      row.removeEventListener('pointerup', letGo)
      row.removeEventListener('pointercancel', letGo)
      row.removeEventListener('pointerleave', leave)
      row.removeEventListener('click', click, true)
    }
  }, [ref])
}
