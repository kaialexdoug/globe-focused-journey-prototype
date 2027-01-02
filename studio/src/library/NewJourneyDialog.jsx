import { useMemo, useRef, useState } from 'react'
import { Chips, Choice, Row, Select, TextArea, TextField } from '../blocks/fields.jsx'
import Dialog from '../Dialog.jsx'
import { CopyIcon, FileIcon, PencilIcon, SparkleIcon } from '../Icons.jsx'
import { aiPrompt } from '../model/aiPrompt.js'
import { blankJourney, copyOf } from '../model/blank.js'
import { DIFFICULTIES, MOODS, WITH } from '../model/choices.js'
import { readJourney, readText } from '../model/incoming.js'
import { matchPhotos } from '../model/matchPhotos.js'
import { createDraft, getEntry, saveDraft, uniqueName, useStudio } from '../store/journeys.js'
import { withPhotosAdded } from '../store/photoFolder.js'
import { openJourney } from '../store/publish.js'
import PhotoFolder from './PhotoFolder.jsx'

// The four ways to start a journey. Whichever it is, it opens in the editor as
// a draft, and never goes anywhere near the app by itself.
const WAYS_TO_START = [
  { key: 'blank', name: 'Start blank', about: 'Every block empty, to fill in yourself.', Icon: PencilIcon },
  { key: 'copy', name: 'Start from a copy', about: 'Everything from one you have, to change.', Icon: CopyIcon },
  { key: 'ai', name: 'Write with AI', about: 'Say what you want, and check over the answer.', Icon: SparkleIcon },
  { key: 'file', name: 'Open a file', about: 'One downloaded from someone else’s Studio.', Icon: FileIcon },
]

export default function NewJourneyDialog({ onMade, onClose }) {
  const [way, setWay] = useState(null)
  const [problem, setProblem] = useState(null)
  const [busy, setBusy] = useState(false)

  // Runs `make`, which gives back the new journey's id, and opens it.
  async function start(make) {
    setBusy(true)
    setProblem(null)
    try {
      const id = await make()
      if (id) {
        onMade(id)
      }
    } catch (error) {
      setProblem(error.message)
    } finally {
      setBusy(false)
    }
  }

  const shared = { start, busy, onBack: () => { setWay(null); setProblem(null) } }
  return (
    <Dialog titleId="newJourneyTitle" onClose={onClose} size="isBig">
      <div className="dialogBox isTall">
        <h2 className="dialogTitle" id="newJourneyTitle">
          {way ? WAYS_TO_START.find(({ key }) => key === way).name : 'New journey'}
        </h2>
        {!way && (
          <>
            <div className="startWays">
              {WAYS_TO_START.map(({ key, name, about, Icon }) => (
                <button key={key} type="button" className="startWay" onClick={() => setWay(key)}>
                  <Icon />
                  <span className="startWayName">{name}</span>
                  <span className="fieldHint">{about}</span>
                </button>
              ))}
            </div>
            <div className="dialogButtons">
              <button type="button" className="dialogPlain" onClick={onClose}>
                Cancel
              </button>
            </div>
          </>
        )}
        {way === 'blank' && <Blank {...shared} />}
        {way === 'copy' && <Copy {...shared} />}
        {way === 'ai' && <WithAi {...shared} />}
        {way === 'file' && <FromFile {...shared} />}
        {problem && (
          <p className="heroBoxProblem" role="alert">
            {problem}
          </p>
        )}
      </div>
    </Dialog>
  )
}

function Buttons({ onBack, label, disabled }) {
  return (
    <div className="dialogButtons">
      <button type="button" className="dialogPlain" onClick={onBack}>
        Back
      </button>
      <button type="submit" className="dialogMain" disabled={disabled}>
        {label}
      </button>
    </div>
  )
}

function Blank({ start, busy, onBack }) {
  const [name, setName] = useState('')
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        start(async () => (await createDraft(blankJourney(uniqueName(name)), 'studio')).id)
      }}
    >
      <TextField label="Name" value={name} onChange={setName} placeholder="Untitled journey" isTitle hint="You can change it later." />
      <Buttons onBack={onBack} label="Start" disabled={busy} />
    </form>
  )
}

function Copy({ start, busy, onBack }) {
  const { list } = useStudio()
  const [from, setFrom] = useState('')
  const [name, setName] = useState('')
  const journeys = [...list].sort((a, b) => a.data.name.localeCompare(b.data.name))
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        start(async () => {
          const { data } = getEntry(from)
          return (await createDraft(copyOf(data, uniqueName(name || `${data.name} copy`)), 'copy')).id
        })
      }}
    >
      <Select
        label="A copy of"
        options={journeys.map(({ id, data }) => ({ value: id, label: data.name }))}
        value={from}
        onChange={setFrom}
        placeholder="Choose a journey"
      />
      <TextField label="Name" value={name} onChange={setName} placeholder={from ? `${getEntry(from).data.name} copy` : ''} isTitle />
      <Buttons onBack={onBack} label="Make the copy" disabled={busy || !from} />
    </form>
  )
}

const NO_ANSWERS = {
  place: '',
  start: '',
  moods: [],
  withWho: [],
  difficulty: 'Easy',
  hours: '2 to 3 hours',
  transport: 'Walking',
  peak: '',
  notes: '',
}

// The pasted answer as a journey, or null until it's one.
function readAnswer(answer) {
  try {
    return readJourney(readText(answer), { fresh: true })
  } catch {
    return null
  }
}

// Two steps: what's wanted, which becomes the words to give an AI chat, and
// then its answer, pasted back, with the folder of photos it came with.
function WithAi({ start, busy, onBack }) {
  const [answers, setAnswers] = useState(NO_ANSWERS)
  const [prompt, setPrompt] = useState(null)
  const [copied, setCopied] = useState(false)
  const [answer, setAnswer] = useState('')
  const [photos, setPhotos] = useState([])
  const [adding, setAdding] = useState(null)
  const places = useMemo(() => readAnswer(answer)?.pictures ?? null, [answer])
  const match = useMemo(() => matchPhotos(places ?? [], photos.filter(({ problem }) => !problem)), [places, photos])
  const set = (key) => (value) => setAnswers({ ...answers, [key]: value })

  function write(event) {
    event.preventDefault()
    start(async () => {
      const { default: rules } = await import('../../../JOURNEY_GENERATOR.md?raw').catch(() => {
        throw new Error('The Journey Generator’s rules couldn’t be read. Reload the page and try again.')
      })
      setPrompt(aiPrompt(answers, rules))
      setCopied(false)
    })
  }

  const copy = () =>
    start(async () => {
      await navigator.clipboard.writeText(prompt).catch(() => {
        throw new Error('The browser wouldn’t copy it. Allow copying for this page and try again.')
      })
      setCopied(true)
    })

  if (!prompt) {
    return (
      <form onSubmit={write}>
        <Row>
          <TextField label="Where" value={answers.place} onChange={set('place')} placeholder="Kamakura, Japan" />
          <TextField label="Starting near" value={answers.start} onChange={set('start')} placeholder="Kita-Kamakura Station" />
        </Row>
        <Chips label="Mood" options={MOODS} values={answers.moods} onChange={set('moods')} />
        <Chips label="Who it’s for" options={WITH} values={answers.withWho} onChange={set('withWho')} />
        <Row>
          <Choice label="How active" options={DIFFICULTIES} value={answers.difficulty} onChange={set('difficulty')} />
          <TextField label="How long" value={answers.hours} onChange={set('hours')} suggest={['1 to 2 hours', '2 to 3 hours', 'Half a day', 'A whole day']} />
        </Row>
        <Row>
          <TextField label="Getting around" value={answers.transport} onChange={set('transport')} suggest={['Walking', 'Walking and trains', 'Walking and driving']} />
          <TextField label="The peak, if you know it" value={answers.peak} onChange={set('peak')} placeholder="Optional" />
        </Row>
        <TextArea label="Anything else" value={answers.notes} onChange={set('notes')} placeholder="Snow on the ground, a warm lunch, nothing with stairs…" />
        <Buttons onBack={onBack} label="Next" disabled={busy || !answers.place.trim()} />
      </form>
    )
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        start(async () => {
          const { data, pictures } = readJourney(readText(answer), { fresh: true })
          try {
            const withPhotos = await withPhotosAdded(data, pictures, match.found, (done) =>
              setAdding(`Adding photo ${done + 1} of ${match.found.size}…`),
            )
            return (await createDraft({ ...withPhotos, aiMade: true, name: uniqueName(data.name) }, 'ai')).id
          } finally {
            setAdding(null)
          }
        })
      }}
    >
      <ol className="aiSteps">
        <li>
          <p>Copy the request. It has your answers, the Journey Generator’s rules and the format the Studio reads.</p>
          <button type="button" className="plainButton" onClick={copy}>
            <CopyIcon />
            {copied ? 'Copied' : 'Copy the request'}
          </button>
        </li>
        <li>
          <p>
            Paste it into Claude or ChatGPT, with web search on. It writes the journey, and gives you its photos in a zip
            file to download.
          </p>
          <p className="fieldHint">Some chats can’t make the zip file. Then you’ll get a link to each photo in step 4.</p>
        </li>
        <li>
          <p>Copy its whole answer and paste it here.</p>
          <TextArea value={answer} onChange={setAnswer} rows={5} ariaLabel="The answer" placeholder="{ … }" />
        </li>
        <li>
          <p>Add the folder of photos, or the zip file as it is. Their names say where each one goes.</p>
          <PhotoFolder places={places} photos={photos} match={match} onPhotos={setPhotos} disabled={busy} />
        </li>
      </ol>
      <p className="fieldHint aiStepsEnd">It opens as a draft, with checks on anything that’s missing.</p>
      <Buttons onBack={() => setPrompt(null)} label={adding ?? 'Open it'} disabled={busy || !answer.trim()} />
    </form>
  )
}

function FromFile({ start, busy, onBack }) {
  const fileRef = useRef(null)
  const [found, setFound] = useState(null)

  const read = (file) =>
    file &&
    start(async () => {
      let parsed
      try {
        parsed = JSON.parse(await file.text())
      } catch {
        throw new Error('That isn’t a journey file. It ends in .unfold.json.')
      }
      const { data } = await openJourney(parsed)
      if (getEntry(data.id)?.draft) {
        setFound({ data, parsed })
        return null
      }
      return (await createDraft(data, 'file')).id
    })

  if (found) {
    const { data, parsed } = found
    return (
      <>
        <p className="dialogText">
          You already have a draft of “{getEntry(data.id).data.name}”. Update it with this one, or keep both? Updating keeps
          what you have in its History.
        </p>
        <div className="dialogButtons">
          <button
            type="button"
            className="dialogPlain"
            disabled={busy}
            onClick={() =>
              start(async () => {
                const { data: fresh } = await openJourney(parsed, { fresh: true })
                return (await createDraft({ ...fresh, name: uniqueName(fresh.name) }, 'file')).id
              })
            }
          >
            Keep both
          </button>
          <button
            type="button"
            className="dialogMain"
            disabled={busy}
            onClick={() => start(async () => (await saveDraft(data, 'From a file')).id)}
          >
            Update mine
          </button>
        </div>
      </>
    )
  }
  return (
    <>
      <button
        type="button"
        className="photoDrop"
        disabled={busy}
        onClick={() => fileRef.current.click()}
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => {
          event.preventDefault()
          read(event.dataTransfer.files[0])
        }}
      >
        <FileIcon />
        {busy ? 'Opening it…' : 'Choose a journey file, or drop one here'}
      </button>
      <input ref={fileRef} type="file" accept=".json,application/json" hidden onChange={(event) => read(event.target.files[0])} />
      <div className="dialogButtons">
        <button type="button" className="dialogPlain" onClick={onBack}>
          Back
        </button>
      </div>
    </>
  )
}
