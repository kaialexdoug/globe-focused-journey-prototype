import { useRef, useState } from 'react'
import { ImageIcon } from './Icons.jsx'
import { saveHeroImage } from './journeyStore.js'
import { useHeroImage } from './useHeroImage.js'

// The biggest picture file it takes, in megabytes: plenty for a phone or
// camera photo.
const MAX_MB = 25

// The Hero image field in Journey Information (JourneyInfo.jsx): a large box
// with a picture symbol and ATTACH IMAGE. Clicking it (or dropping a picture
// file on it) attaches a picture, which then fills the box. Clicking the
// picture again replaces it, and Remove takes it off. `value` is the journey's
// `info.heroImage` (journeyStore.js), and `onChange` gets the new one (or null).
// One of the app's journeys shows its own photo, which can't be changed here
// (`canChange` false).
export default function HeroImageField({ id, value, onChange, canChange }) {
  const inputRef = useRef(null)
  const [dragging, setDragging] = useState(false)
  const [attaching, setAttaching] = useState(false)
  const [problem, setProblem] = useState(null)
  const url = useHeroImage(value)

  async function attach(file) {
    setProblem(null)
    if (!file) {
      return
    }
    if (!file.type.startsWith('image/')) {
      setProblem('That isn’t a picture. Choose a JPG, PNG or WebP file.')
      return
    }
    if (file.size > MAX_MB * 1024 * 1024) {
      setProblem(`That picture is over ${MAX_MB} MB. Choose a smaller one.`)
      return
    }
    setAttaching(true)
    try {
      onChange(await saveHeroImage(file))
    } catch {
      setProblem('The picture couldn’t be kept in this browser. Try again, or try a smaller one.')
    } finally {
      setAttaching(false)
    }
  }

  function drop(event) {
    event.preventDefault()
    setDragging(false)
    if (canChange) {
      attach(event.dataTransfer.files[0])
    }
  }

  const boxClass = ['heroBox', url ? 'hasImage' : '', dragging ? 'isDragging' : ''].filter(Boolean).join(' ')

  return (
    <>
      <button
        type="button"
        id={id}
        className={boxClass}
        onClick={() => inputRef.current.click()}
        onDragOver={(event) => {
          event.preventDefault()
          if (canChange) setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={drop}
        disabled={!canChange || attaching}
        aria-label={url ? 'Change the hero image' : 'Attach a hero image'}
      >
        {url ? (
          <>
            <img className="heroBoxImage" src={url} alt={value?.name ? `Hero image: ${value.name}` : 'Hero image'} />
            {canChange && <span className="heroBoxChange">Change image</span>}
          </>
        ) : value?.id ? (
          // Attached, but still loading from where it's kept.
          <span className="heroBoxLoading">Loading the picture…</span>
        ) : (
          <span className="heroBoxEmpty">
            <ImageIcon />
            <span className="heroBoxLabel">{attaching ? 'Attaching…' : 'Attach image'}</span>
            {canChange && <span className="heroBoxHint">Click to choose a picture, or drop one here</span>}
          </span>
        )}
      </button>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        hidden
        onChange={(event) => {
          attach(event.target.files[0])
          // So choosing the same file again still counts.
          event.target.value = ''
        }}
      />
      {canChange && value && (
        <div className="heroBoxActions">
          {value.name && <span className="heroBoxName">{value.name}</span>}
          <button type="button" className="heroBoxRemove" onClick={() => onChange(null)}>
            Remove
          </button>
        </div>
      )}
      {problem && (
        <p className="heroBoxProblem" role="alert">
          {problem}
        </p>
      )}
    </>
  )
}
