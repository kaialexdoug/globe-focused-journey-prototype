import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

import { DotsIcon } from './Icons.jsx'

// How much room each line of the menu takes, to tell whether it fits.
const LINE_HEIGHT = 46
// The navbar, which the menu keeps clear of.
const NAVBAR_HEIGHT = 80

// "…" on a card, and the little menu it opens: under it, or above it if
// there's no room below. `items` are its lines ({ name, Icon, onPick, isRed }),
// and `label` says what it's for, as the dots don't. Tapping anywhere else, or
// Escape, closes it.
//
// The menu's put over the whole phone (like PromptBox), so the card it's on
// can't cut it off.
function DotsMenu({ label, items }) {
  const buttonRef = useRef(null)
  const menuRef = useRef(null)
  // Where it's open, from the edges of the phone, or null.
  const [place, setPlace] = useState(null)

  function open() {
    const phone = buttonRef.current.closest('.phone')
    const edge = phone.getBoundingClientRect()
    const button = buttonRef.current.getBoundingClientRect()
    const top = button.top - edge.top - phone.clientTop
    const bottom = top + button.height
    const right = edge.right - phone.clientLeft - button.right
    const fitsBelow = bottom + items.length * LINE_HEIGHT + 16 < phone.clientHeight - NAVBAR_HEIGHT
    setPlace(fitsBelow ? { right, top: bottom } : { right, bottom: phone.clientHeight - top })
  }

  function close() {
    setPlace(null)
    buttonRef.current.focus()
  }

  // The first line's ready for the keyboard.
  const isOpen = place !== null
  useEffect(() => {
    if (isOpen) {
      menuRef.current.querySelector('button').focus()
    }
  }, [isOpen])

  function handleKey(event) {
    if (event.key === 'Escape' || event.key === 'Tab') {
      event.preventDefault()
      close()
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      const lines = [...menuRef.current.querySelectorAll('button')]
      const by = event.key === 'ArrowDown' ? 1 : -1
      lines.at((lines.indexOf(document.activeElement) + by) % lines.length).focus()
    }
  }

  return (
    <>
      <button
        className="dotsButton"
        ref={buttonRef}
        onClick={open}
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={isOpen}
      >
        <DotsIcon />
      </button>
      {isOpen &&
        createPortal(
          <div
            className="dotsScrim"
            onClick={(event) => {
              event.stopPropagation()
              close()
            }}
          >
            <div className="dotsMenu" role="menu" aria-label={label} style={place} ref={menuRef} onKeyDown={handleKey}>
              {items.map(({ name, Icon, onPick, isRed }) => (
                <button
                  key={name}
                  className={isRed ? 'dotsLine isRed' : 'dotsLine'}
                  role="menuitem"
                  onClick={(event) => {
                    // Not the scrim's tap too, which gives the dots the focus.
                    event.stopPropagation()
                    setPlace(null)
                    onPick()
                  }}
                >
                  <Icon />
                  {name}
                </button>
              ))}
            </div>
          </div>,
          document.querySelector('.phone'),
        )}
    </>
  )
}

export default DotsMenu
