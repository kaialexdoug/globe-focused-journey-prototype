import { useState } from 'react'
import { TextField } from './blocks/fields.jsx'
import Dialog from './Dialog.jsx'
import { changePassword, logIn, logOut, startLogin, useLogin } from './store/login.js'

// Logging in, when the Studio has a database (store/login.js). It's its own
// screen, or with `isOver`, a box over whatever's open, for when you've been
// logged out partway through: what you were doing is still there behind it.
export default function LogIn({ isOver = false }) {
  const { person, problem: reaching } = useLogin()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [problem, setProblem] = useState(null)

  async function run(action) {
    setBusy(true)
    setProblem(null)
    try {
      await action()
    } catch (error) {
      setProblem(error.message)
    } finally {
      setBusy(false)
    }
  }

  let inside
  if (person) {
    // They have a login, but database/README.md's last step wasn't done.
    inside = (
      <>
        <h1 className="logInTitle" id="logInTitle">
          Almost there
        </h1>
        <p className="dialogText">
          You’re logged in as {person.email}, but that login isn’t on the Unfold team yet. Whoever looks after the database
          can add it.
        </p>
        <div className="logInButtons">
          <button type="button" className="dialogMain" disabled={busy} onClick={() => run(startLogin)}>
            Check again
          </button>
          <button type="button" className="linkButton" disabled={busy} onClick={() =>
              run(async () => {
                await logOut()
                setEmail('')
              })
            }>
            Use another login
          </button>
        </div>
      </>
    )
  } else {
    inside = (
      <form
        onSubmit={(event) => {
          event.preventDefault()
          run(async () => {
            await logIn(email, password)
            setPassword('')
          })
        }}
      >
        <h1 className="logInTitle" id="logInTitle">
          {isOver ? 'Log in again' : 'Log in'}
        </h1>
        <p className="dialogText">
          {isOver ? 'You’ve been logged out. What you were doing is still here.' : 'For the Unfold team, to make and edit journeys.'}
        </p>
        <TextField label="Email" type="email" autoComplete="username" value={email} onChange={setEmail} />
        <TextField label="Password" type="password" autoComplete="current-password" value={password} onChange={setPassword} />
        <div className="logInButtons">
          <button type="submit" className="dialogMain" disabled={busy || !email.trim() || !password}>
            {busy ? 'Logging in…' : 'Log in'}
          </button>
        </div>
      </form>
    )
  }

  const words = problem ?? (person ? null : reaching)
  const box = (
    <>
      {inside}
      {words && (
        <p className="heroBoxProblem" role="alert">
          {words}{' '}
          {!problem && (
            <button type="button" className="linkButton" disabled={busy} onClick={() => run(startLogin)}>
              Try again
            </button>
          )}
        </p>
      )}
    </>
  )

  return isOver ? (
    <Dialog titleId="logInTitle" onClose={() => {}}>
      <div className="dialogBox logIn">{box}</div>
    </Dialog>
  ) : (
    <main className="logIn isPage">{box}</main>
  )
}

const SHORTEST = 8

// Your own password, for whoever was given one to start with.
export function PasswordDialog({ onClose }) {
  const [password, setPassword] = useState('')
  const [again, setAgain] = useState('')
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState(false)
  const [problem, setProblem] = useState(null)

  async function change(event) {
    event.preventDefault()
    if (password !== again) {
      setProblem('Those two aren’t the same.')
      return
    }
    setBusy(true)
    setProblem(null)
    try {
      await changePassword(password)
      setDone(true)
    } catch (error) {
      setProblem(error.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <Dialog titleId="passwordTitle" onClose={onClose}>
      <form className="dialogBox logIn" onSubmit={change}>
        <h2 className="dialogTitle" id="passwordTitle">
          {done ? 'Your password’s changed' : 'Change your password'}
        </h2>
        {!done && (
          <>
            <TextField label="New password" type="password" autoComplete="new-password" value={password} onChange={setPassword} hint={`At least ${SHORTEST} characters.`} />
            <TextField label="The same again" type="password" autoComplete="new-password" value={again} onChange={setAgain} />
          </>
        )}
        {problem && (
          <p className="heroBoxProblem" role="alert">
            {problem}
          </p>
        )}
        <div className="dialogButtons">
          <button type="button" className="dialogPlain" onClick={onClose}>
            {done ? 'Close' : 'Cancel'}
          </button>
          {!done && (
            <button type="submit" className="dialogMain" disabled={busy || password.length < SHORTEST || !again}>
              Change it
            </button>
          )}
        </div>
      </form>
    </Dialog>
  )
}
