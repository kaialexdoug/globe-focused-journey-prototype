import { useEffect, useRef, useState } from 'react'
import { CheckIcon, ImageIcon } from '../Icons.jsx'
import { isLink } from '../model/data.js'
import { filesDropped, picturesIn } from '../store/photoFolder.js'

// Adding the folder of photos an AI chat gave with its journey (2 Jan 2027):
// the folder, the zip file it came as, or just some pictures, chosen or
// dropped. Once the answer's been pasted too (`places`, or null until then),
// it lists everywhere that needs a photo and which one it got by its name,
// with a link to the photo's page for any that's missing. Adding more keeps
// the ones there are, so missing ones can be added one by one.

export default function PhotoFolder({ places, photos, match, onPhotos, disabled }) {
  const [problem, setProblem] = useState(null)
  const [busy, setBusy] = useState(false)
  const folderRef = useRef(null)
  const filesRef = useRef(null)

  async function add(getFiles) {
    setBusy(true)
    setProblem(null)
    try {
      const added = await picturesIn(await getFiles)
      const names = new Set(added.map(({ name }) => name))
      onPhotos([...photos.filter(({ name }) => !names.has(name)), ...added])
    } catch (error) {
      setProblem(error.message)
    } finally {
      setBusy(false)
    }
  }

  const choose = (event) => {
    const files = [...event.target.files]
    event.target.value = ''
    if (files.length > 0) {
      add(files)
    }
  }

  const broken = photos.filter((each) => each.problem)
  return (
    <div className="photoFolder">
      <button
        type="button"
        className="photoDrop"
        disabled={disabled || busy}
        onClick={() => folderRef.current.click()}
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => {
          event.preventDefault()
          add(filesDropped(event.dataTransfer))
        }}
      >
        <ImageIcon />
        {busy ? 'Opening it…' : photos.length > 0 ? 'Choose another folder, or drop more here' : 'Choose the folder, or drop it or the zip file here'}
      </button>
      <button type="button" className="linkButton" disabled={disabled || busy} onClick={() => filesRef.current.click()}>
        Choose the zip file or pictures instead
      </button>
      <input ref={folderRef} type="file" webkitdirectory="" multiple hidden onChange={choose} aria-label="The folder of photos" />
      <input ref={filesRef} type="file" accept="image/*,.zip,application/zip" multiple hidden onChange={choose} aria-label="A zip file or pictures" />
      {problem && (
        <p className="heroBoxProblem" role="alert">
          {problem}
        </p>
      )}

      {photos.length > 0 && !places && (
        <p className="fieldHint">
          {photos.length === 1 ? '1 photo' : `${photos.length} photos`}. Paste the answer to see where {photos.length === 1 ? 'it goes' : 'each goes'}.
        </p>
      )}
      {places && (
        <>
          <p className="fieldLabel" role="status">
            {match.found.size} of {places.length} photos found
          </p>
          <ul className="photoPlaces">
            {places.map(({ key, what, name, source }) => {
              const photo = match.found.get(key)
              return (
                <li key={key} className={photo ? 'photoPlace isFound' : 'photoPlace'}>
                  {photo ? <Thumbnail file={photo.file} /> : <span className="photoPlaceEmpty"><ImageIcon /></span>}
                  <span className="photoPlaceWords">
                    <span className="photoPlaceName">{name ? `${what} · ${name}` : what}</span>
                    <span className="fieldHint">{photo ? photo.name : `Missing. A picture named “${key}.jpg” goes here.`}</span>
                  </span>
                  {photo && <CheckIcon />}
                  {!photo && isLink(source) && (
                    <a className="linkButton" href={source} target="_blank" rel="noreferrer">
                      Get it
                    </a>
                  )}
                </li>
              )
            })}
          </ul>
          {match.left.length > 0 && (
            <p className="fieldHint">Not used, as their names don’t say where they go: {match.left.map(({ name }) => name).join(', ')}.</p>
          )}
        </>
      )}
      {broken.map(({ name, problem: why }) => (
        <p key={name} className="fieldWarning">
          {name}: {why}
        </p>
      ))}
    </div>
  )
}

function Thumbnail({ file }) {
  const imageRef = useRef(null)
  useEffect(() => {
    const url = URL.createObjectURL(file)
    imageRef.current.src = url
    return () => URL.revokeObjectURL(url)
  }, [file])
  return <img ref={imageRef} className="photoPlacePicture" alt="" />
}
