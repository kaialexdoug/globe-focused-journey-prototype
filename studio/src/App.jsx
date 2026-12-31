import { useCallback, useEffect, useRef, useState } from 'react'
import Editor from './editor/Editor.jsx'
import GuidePage from './guide/GuidePage.jsx'
import { ExitIcon } from './Icons.jsx'
import Library from './library/Library.jsx'
import LogIn, { PasswordDialog } from './LogIn.jsx'
import { closeStudio, getEntry, loadStudio, refreshStudio, useStudio } from './store/journeys.js'
import { HAS_DATABASE, logOut, startLogin, useLogin } from './store/login.js'
import StudioBrand from './StudioBrand.jsx'
import './App.css'
import './blocks/blocks.css'
import './library/library.css'
import './editor/editor.css'
import './guide/guide.css'

// Which screen to show comes from the address: the Journey Library on its
// own, a journey's editor with "#/journey/" and its id on the end, or the page
// for the app's guide with "#/guide" (only with a database). So
// refreshing keeps you where you were, and Back and Forward work. (After a
// "#" rather than as its own path, since GitHub Pages only has the one page.)
const GUIDE = '#/guide'

function readScreen() {
  const match = window.location.hash.match(/^#\/journey\/(.+)$/)
  return {
    journeyId: match ? decodeURIComponent(match[1]) : null,
    isGuide: HAS_DATABASE && window.location.hash === GUIDE,
  }
}

// Unfold Studio, where the Unfold team makes and edits journeys. It's made for
// a laptop.
export default function App() {
  const { ready, problem } = useStudio()
  const { ready: knowsWho, person } = useLogin()
  // Without a database there's nobody to log in.
  const isIn = !HAS_DATABASE || Boolean(person?.name)
  const [{ journeyId, isGuide }, setScreen] = useState(readScreen)
  // While the editor's open: whether it has unsaved changes, and how to ask
  // about them (from Editor.jsx).
  const guardRef = useRef(null)
  // The address of the screen being shown, to come back to if Back has to ask
  // about unsaved changes first.
  const shownHashRef = useRef(window.location.hash)

  useEffect(() => {
    if (HAS_DATABASE) {
      startLogin()
    }
  }, [])

  useEffect(() => {
    if (isIn) {
      loadStudio()
    }
  }, [isIn])

  // What the rest of the team's done, each time you come to the Library, or
  // back to it from another tab, or, in the desktop app (desktop/), another
  // program. Not while a journey's open, so nothing changes under you: if
  // someone else saves it too, Save says so.
  useEffect(() => {
    if (journeyId || !isIn) {
      return undefined
    }
    const look = () => document.visibilityState === 'visible' && refreshStudio()
    look()
    document.addEventListener('visibilitychange', look)
    window.addEventListener('focus', look)
    return () => {
      document.removeEventListener('visibilitychange', look)
      window.removeEventListener('focus', look)
    }
  }, [journeyId, isIn])

  const registerGuard = useCallback((guard) => {
    guardRef.current = guard
  }, [])

  const show = useCallback(() => {
    shownHashRef.current = window.location.hash
    setScreen(readScreen())
  }, [])

  useEffect(() => {
    const onBackOrForward = () => {
      const guard = guardRef.current
      if (guard?.hasUnsaved()) {
        // Back to the editor, and ask first, the same as its Exit.
        window.history.pushState(null, '', `${window.location.pathname}${shownHashRef.current}`)
        guard.askToExit()
        return
      }
      show()
    }
    window.addEventListener('popstate', onBackOrForward)
    return () => window.removeEventListener('popstate', onBackOrForward)
  }, [show])

  function goTo(hash) {
    window.history.pushState(null, '', `${window.location.pathname}${hash}`)
    show()
    window.scrollTo(0, 0)
  }

  if (!ready) {
    return (
      <div className="studio">
        <header className="studioHeader">
          <StudioBrand />
        </header>
        {knowsWho && !isIn ? (
          <LogIn />
        ) : problem ? (
          <div className="studioOpening">
            <p>The Studio couldn’t open. {problem}</p>
            <button type="button" className="dialogMain" onClick={loadStudio}>
              Try again
            </button>
          </div>
        ) : (
          <p className="studioOpening">Opening the Studio…</p>
        )}
      </div>
    )
  }

  // An id that isn't there any more, like a draft from another browser, shows
  // the Library.
  const entry = journeyId ? getEntry(journeyId) : null

  // The editor exactly fills the window, so each of its columns scrolls on its
  // own, and it has its own bar across the top. The Library scrolls as one page.
  if (entry) {
    return (
      <div className="studio isEditing">
        <Editor key={entry.id} entry={entry} onExit={() => goTo('')} registerGuard={registerGuard} />
        {!isIn && <LogIn isOver />}
      </div>
    )
  }

  return (
    <div className="studio">
      <header className="studioHeader">
        <StudioBrand />
        {isGuide && (
          <button type="button" className="studioExit" onClick={() => goTo('')}>
            <ExitIcon />
            Journey Library
          </button>
        )}
        {person?.name && <Person name={person.name} onGuide={isGuide ? null : () => goTo(GUIDE)} />}
      </header>
      {isGuide ? (
        // Afresh once you're logged in again.
        <GuidePage key={String(isIn)} />
      ) : (
        <Library onOpen={(id) => goTo(`#/journey/${encodeURIComponent(id)}`)} />
      )}
      {!isIn && <LogIn isOver />}
    </div>
  )
}

// Who's logged in, at the other end of the bar, and the way to the guide's
// page. Not while a journey's open, so there's never anything unsaved to lose
// by logging out.
function Person({ name, onGuide }) {
  const [changing, setChanging] = useState(false)
  return (
    <div className="studioPerson">
      {onGuide && (
        <button type="button" className="linkButton" onClick={onGuide}>
          Your Guide
        </button>
      )}
      <span>{name}</span>
      <button type="button" className="linkButton" onClick={() => setChanging(true)}>
        Change password
      </button>
      <button
        type="button"
        className="linkButton"
        onClick={async () => {
          await logOut()
          closeStudio()
        }}
      >
        Log out
      </button>
      {changing && <PasswordDialog onClose={() => setChanging(false)} />}
    </div>
  )
}
