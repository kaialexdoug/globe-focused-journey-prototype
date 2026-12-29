import { useState } from 'react'
import { ImageIcon, LockIcon } from '../Icons.jsx'
import { photoOf, withPhoto } from '../model/photo.js'
import { addPicture, isComing, originalUrl, photoUrl, usePhotosReady } from '../store/pictures.js'
import { useEditing } from './editing.js'

// A photo in a block: what it looks like in the app, with its changes. A
// click opens it (PhotoDialog.jsx), to change or replace it, and a picture
// file can be dropped straight on it.

export default function PhotoField({ path, item, name, isCover = false, isSpot = false, isSmall = false }) {
  const { openPhoto, set } = useEditing()
  const [dragging, setDragging] = useState(false)
  const [problem, setProblem] = useState(null)
  usePhotosReady()
  const photo = photoOf(item, isSpot)
  const url = photo.ref ? photoUrl(photo.ref, photo.edit) : null
  const isLocked = Boolean(photo.info?.approved)
  const open = () => openPhoto({ path, name, isCover, isSpot })

  async function drop(event) {
    event.preventDefault()
    setDragging(false)
    setProblem(null)
    const [file] = event.dataTransfer.files
    if (!file) {
      return
    }
    if (isLocked) {
      setProblem('This photo’s approved. Open it and unlock it first.')
      return
    }
    try {
      const picture = await addPicture(file)
      set(path, withPhoto(item, { ref: `picture:${picture.id}`, alt: '', info: picture.info }, isSpot))
    } catch (error) {
      setProblem(error.message)
    }
  }

  const className = ['photoField', isCover && 'isCover', isSmall && 'isSmall', dragging && 'isDragging', !url && 'isEmpty']
    .filter(Boolean)
    .join(' ')

  return (
    <div className="field">
      <button
        type="button"
        className={className}
        onClick={open}
        onDragOver={(event) => {
          event.preventDefault()
          setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={drop}
        aria-label={url ? `Change the photo of ${name}` : `Choose a photo of ${name}`}
      >
        {url ? (
          <>
            <img src={url} alt="" style={{ objectPosition: photo.position }} />
            <span className="photoFieldChange">Open photo</span>
            {isLocked && (
              <span className="photoFieldLock">
                <LockIcon />
                Approved
              </span>
            )}
          </>
        ) : (
          <span className="photoFieldEmpty">
            <ImageIcon />
            {isComing(photo.ref)
              ? 'Getting the photo…'
              : photo.ref && !originalUrl(photo.ref)
                ? 'This photo isn’t here. Choose it again.'
                : 'Choose a photo, or drop one here'}
          </span>
        )}
      </button>
      {url && <p className="photoFieldAlt">{photo.alt || 'Not described yet'}</p>}
      {problem && (
        <p className="heroBoxProblem" role="alert">
          {problem}
        </p>
      )}
    </div>
  )
}
