import { useState } from 'react'
import { Choice } from '../blocks/fields.jsx'
import Dialog from '../Dialog.jsx'
import { CAN_PUT_IN, downloadJourney, putInApp, takeOutOfApp } from '../store/publish.js'
import Differences from './Differences.jsx'

// Where the journey is on its way, and sending it on: into the app (on the
// computer the app's made on), or as a file to someone else's Studio. It has
// to have nothing left to fix, and be Approved, before it can go in the app,
// and it can always be taken out again.
export default function PublishDialog({ entry, data, problems, hasUnsaved, canGoIn, statuses, onStatus, onSave, onChecks, onClose }) {
  const [busy, setBusy] = useState(null)
  const [problem, setProblem] = useState(null)
  const [showing, setShowing] = useState(false)
  const { draft, app, standing } = entry
  const blockers = problems.filter(({ level }) => level === 'blocker').length
  const isApproved = draft?.status === 'approved'
  // Put there from here, so it can be taken out (the app's own can't).
  const cameFromHere = Boolean(app?.studio)

  async function run(what, action) {
    setBusy(what)
    setProblem(null)
    try {
      await action()
    } catch (error) {
      setProblem(error.message)
    } finally {
      setBusy(null)
    }
  }

  let waiting = null
  if (hasUnsaved || !draft) {
    waiting = 'Save it first.'
  } else if (!canGoIn) {
    waiting = `There ${blockers === 1 ? 'is 1 thing' : `are ${blockers} things`} to fix first.`
  } else if (!isApproved) {
    waiting = 'It has to be Approved first.'
  } else if (standing === 'app') {
    waiting = 'The app already has it just like this.'
  }

  return (
    <Dialog titleId="publishTitle" onClose={onClose} size={showing ? 'isHuge' : 'isBig'}>
      <div className="dialogBox isTall">
        <h2 className="dialogTitle" id="publishTitle">
          Share {data.name.trim() || 'this journey'}
        </h2>

        <div className="publish">
          <section>
            <h3>Where it is</h3>
            {draft ? (
              <Choice options={statuses} value={draft.status} onChange={(status) => run('status', () => onStatus(status))} />
            ) : (
              <p className="fieldHint">It’s the app’s own, with nothing changed. Save a change to start a draft of it.</p>
            )}
            {isApproved && <p className="fieldHint">Changing it after this puts it back to In review.</p>}
          </section>

          <section>
            <h3>In the app</h3>
            {CAN_PUT_IN ? (
              <>
                <p className="fieldHint">
                  Puts it in the app’s files on this computer, photos too. It’s live once those are committed and pushed.
                </p>
                <div className="publishButtons">
                  <button type="button" className="dialogMain" disabled={Boolean(waiting || busy)} onClick={() => run('in', () => putInApp(entry.id))}>
                    {busy === 'in' ? 'Putting it in…' : app ? 'Update the app' : 'Put it in the app'}
                  </button>
                  {cameFromHere && (
                    <button type="button" className="dialogPlain" disabled={Boolean(busy)} onClick={() => run('out', () => takeOutOfApp(entry.id))}>
                      {busy === 'out' ? 'Taking it out…' : 'Take it out'}
                    </button>
                  )}
                  {app && (
                    <button type="button" className="linkButton" aria-expanded={showing} onClick={() => setShowing(!showing)}>
                      {showing ? 'Hide what’s changed' : 'See what’s changed'}
                    </button>
                  )}
                </div>
                {waiting && (
                  <p className="publishWaiting">
                    {waiting}{' '}
                    {(hasUnsaved || !draft) && hasUnsaved && (
                      <button type="button" className="linkButton" onClick={() => run('save', onSave)}>
                        Save now
                      </button>
                    )}
                    {!hasUnsaved && draft && !canGoIn && (
                      <button type="button" className="linkButton" onClick={onChecks}>
                        See the checks
                      </button>
                    )}
                  </p>
                )}
              </>
            ) : (
              <p className="fieldHint">
                Journeys go in the app from the Studio on the computer the app’s made on. Download the file, and send it to
                whoever has that.
              </p>
            )}
            {showing && app && (
              <Differences before={app} after={data} wasLabel="In the app" isLabel="Here" none="It’s just the same as in the app." />
            )}
          </section>

          <section>
            <h3>As a file</h3>
            <p className="fieldHint">Everything in it, photos too, to open in someone else’s Studio (New journey, then Open a file).</p>
            <div className="publishButtons">
              <button type="button" className="dialogPlain" disabled={Boolean(busy)} onClick={() => run('file', () => downloadJourney(data))}>
                {busy === 'file' ? 'Making the file…' : 'Download the file'}
              </button>
            </div>
          </section>
        </div>

        {problem && (
          <p className="heroBoxProblem" role="alert">
            {problem}
          </p>
        )}
        <div className="dialogButtons">
          <button type="button" className="dialogPlain" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </Dialog>
  )
}
