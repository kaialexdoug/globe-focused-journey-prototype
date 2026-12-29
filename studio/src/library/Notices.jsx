import { useEffect, useState } from 'react'
import { bringOver, draftsHere } from '../store/bringOver.js'
import { copyMissingIn, getEntry, useStudio } from '../store/journeys.js'
import { HAS_DATABASE } from '../store/login.js'

// At the top of the Library, when the Studio has a database: anything that
// still has to go into it. That's the app's own journeys, before the app gets
// them from there, and drafts made in this browser before there was one.
export default function Notices() {
  const { missing, usesDatabase } = useStudio()
  const [drafts, setDrafts] = useState([])
  const [busy, setBusy] = useState(null)
  const [problem, setProblem] = useState(null)

  useEffect(() => {
    draftsHere().then(setDrafts)
  }, [])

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

  if (!HAS_DATABASE || (missing.length === 0 && drafts.length === 0 && !problem)) {
    return null
  }
  const one = missing.length === 1
  return (
    <div className="notices">
      {missing.length > 0 && (
        <div className="notice">
          <p>
            {usesDatabase
              ? `${one ? `“${getEntry(missing[0]).data.name}” came` : `${missing.length} journeys came`} with the app and ${one ? 'isn’t' : 'aren’t'} in the database yet, so the app doesn’t show ${one ? 'it' : 'them'}.`
              : `The app still has its own ${missing.length} journeys. Copy them into the database, and from then on it gets them from there, along with anything published here.`}
          </p>
          <button type="button" className="dialogMain" disabled={Boolean(busy)} onClick={() => run('copy', copyMissingIn)}>
            {busy === 'copy' ? 'Copying…' : one ? 'Copy it in' : 'Copy them in'}
          </button>
        </div>
      )}
      {drafts.length > 0 && (
        <div className="notice">
          <p>
            {drafts.length === 1 ? `Your draft of “${drafts[0].data.name}” is` : `${drafts.length} of your drafts are`} only in
            this browser, from before the team shared them.
          </p>
          <button
            type="button"
            className="dialogPlain"
            disabled={Boolean(busy)}
            onClick={() =>
              run('drafts', async () => {
                for (const draft of drafts) {
                  await bringOver(draft)
                  setDrafts((was) => was.filter(({ id }) => id !== draft.id))
                }
              })
            }
          >
            {busy === 'drafts' ? 'Bringing them over…' : drafts.length === 1 ? 'Share it' : 'Share them'}
          </button>
        </div>
      )}
      {problem && (
        <p className="heroBoxProblem" role="alert">
          {problem}
        </p>
      )}
    </div>
  )
}
