import { useEffect, useMemo, useRef, useState } from 'react'
import { PARTS, photosOf } from '../../../main-app/src/journeyFormat.js'
import { Choice, Row, Slider, TextArea, TextField } from '../blocks/fields.jsx'
import Dialog from '../Dialog.jsx'
import { ImageIcon, LockIcon, SearchIcon } from '../Icons.jsx'
import { today } from '../model/blank.js'
import { ADJUSTMENTS } from '../model/choices.js'
import { SHAPES, shapeCrop } from '../model/crop.js'
import { getAt, isBlank, isLink, without } from '../model/data.js'
import { photoOf, withPhoto } from '../model/photo.js'
import { APP_PHOTOS, recordOf } from '../store/appPhotos.js'
import { drawOnto, loadImage } from '../store/drawPhoto.js'
import { useStudio } from '../store/journeys.js'
import { addedPictures, addPicture, isComing, keepPictureInfo, originalUrl, pictureRecord, usePhotosReady } from '../store/pictures.js'
import CropBox from './CropBox.jsx'

// A photo, opened up: choose another, crop it and change its light and colour,
// say which part matters most, and where it came from. Nothing changes in the
// journey until Done, and the original picture is always kept, so any change
// can be taken off again later.
//
// An approved photo is locked: it can be looked at, but not changed until it's
// unlocked, so nothing replaces it by accident.

const TABS = [
  { key: 'choose', name: 'Choose' },
  { key: 'adjust', name: 'Adjust' },
  { key: 'about', name: 'About it' },
]

export default function PhotoDialog({ data, target, onDone, onClose }) {
  const { path, name, isCover, isSpot } = target
  const item = getAt(data, path)
  const [photo, setPhoto] = useState(() => photoOf(item, isSpot))
  const [tab, setTab] = useState(photo.ref ? 'adjust' : 'choose')
  const [comparing, setComparing] = useState(false)
  const [record, setRecord] = useState(null)
  usePhotosReady()
  const isLocked = Boolean(photo.info?.approved)
  const stop = path.length > 0 && !isSpot ? item : null

  // What's on file about one of the app's own photos.
  useEffect(() => {
    let current = true
    if (photo.ref?.startsWith('assets/')) {
      recordOf(photo.ref).then((found) => current && setRecord(found && { ref: photo.ref, ...found }))
    }
    return () => {
      current = false
    }
  }, [photo.ref])
  const known = record?.ref === photo.ref ? record : null

  const change = (changes) => setPhoto((before) => ({ ...before, ...changes }))
  const setInfo = (changes) => change({ info: { ...photo.info, ...changes } })
  const setEdit = (changes) => {
    const next = { ...photo.edit, ...changes }
    const kept = Object.fromEntries(Object.entries(next).filter(([, value]) => value))
    change({ edit: Object.keys(kept).length > 0 ? kept : undefined })
  }

  function choose({ ref, alt = '', info }) {
    setPhoto({ ref, alt, info: info ? without(info, 'approved', 'approvedFor') : undefined })
    setTab('adjust')
  }

  function done() {
    if (photo.info) {
      keepPictureInfo(photo.ref, without(photo.info, 'approved', 'approvedFor')).catch(console.error)
    }
    onDone(path, withPhoto(item, photo, isSpot))
  }

  return (
    <Dialog titleId="photoTitle" onClose={onClose} size="isHuge">
      <div className="photoDialog">
        <div className="photoStage">
          {photo.ref && originalUrl(photo.ref) ? (
            <Stage photo={photo} comparing={comparing} onEdit={setEdit} onPosition={(position) => change({ position })} canChange={!isLocked && tab === 'adjust'} isSpot={isSpot} />
          ) : (
            <p className="photoStageEmpty">
              <ImageIcon />
              {isComing(photo.ref) ? 'Getting the photo…' : `Choose a photo of ${name}`}
            </p>
          )}
        </div>
        <div className="photoSide">
          <h2 className="photoTitle" id="photoTitle">
            Photo of {name}
          </h2>
          {isLocked ? (
            <div className="photoLocked">
              <LockIcon />
              <p>Approved {photo.info.approved}. It can’t be changed while it’s locked.</p>
              <button type="button" className="plainButton" onClick={() => setInfo({ approved: undefined, approvedFor: undefined })}>
                Unlock
              </button>
            </div>
          ) : (
            <div className="tabs" role="tablist">
              {TABS.map(({ key, name: label }) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={tab === key}
                  className={tab === key ? 'tab isCurrent' : 'tab'}
                  disabled={!photo.ref && key !== 'choose'}
                  onClick={() => setTab(key)}
                >
                  {label}
                </button>
              ))}
            </div>
          )}

          <div className="photoPanel">
            {!isLocked && tab === 'choose' && <ChoosePhoto data={data} current={photo.ref} onChoose={choose} />}
            {!isLocked && tab === 'adjust' && photo.ref && (
              <AdjustPhoto photo={photo} onEdit={setEdit} onReset={() => change({ edit: undefined, position: undefined })} onCompare={setComparing} isCover={isCover} isSpot={isSpot} />
            )}
            {(isLocked || tab === 'about') && (
              <AboutPhoto
                photo={photo}
                known={known}
                isSpot={isSpot}
                canChange={!isLocked}
                onAlt={(alt) => change({ alt })}
                onInfo={setInfo}
                onApprove={() =>
                  setInfo({ approved: today(), ...(stop?.mapPoint ? { approvedFor: stop.mapPoint } : {}) })
                }
              />
            )}
          </div>

          <div className="dialogButtons">
            <button type="button" className="dialogPlain" onClick={onClose}>
              Cancel
            </button>
            <button type="button" className="dialogMain" onClick={done} disabled={!photo.ref}>
              Done
            </button>
          </div>
        </div>
      </div>
    </Dialog>
  )
}

// The picture itself, big. While adjusting, the crop is a box to drag on the
// whole picture. A click sets what has to stay in view, wherever the app
// shows only part of it.
function Stage({ photo, comparing, onEdit, onPosition, canChange, isSpot }) {
  const canvasRef = useRef(null)
  const [image, setImage] = useState(null)
  const url = originalUrl(photo.ref)

  useEffect(() => {
    let current = true
    loadImage(url).then((loaded) => current && setImage(loaded))
    return () => {
      current = false
    }
  }, [url])

  // The whole picture, with its light and colour. The crop's drawn over it.
  useEffect(() => {
    if (image) {
      drawOnto(canvasRef.current, image, comparing ? {} : without(photo.edit, 'crop'), 1100)
    }
  }, [image, photo.edit, comparing])

  if (!image) {
    return <p className="photoStageEmpty">Opening the photo…</p>
  }
  return (
    <div className="photoStageBox" style={{ '--shape': image.naturalWidth / image.naturalHeight }}>
      <canvas ref={canvasRef} />
      {!comparing && (
        <CropBox
          image={image}
          crop={photo.edit?.crop}
          position={photo.position}
          onCrop={(crop) => onEdit({ crop })}
          onPosition={isSpot ? null : onPosition}
          canChange={canChange}
        />
      )}
    </div>
  )
}

function AdjustPhoto({ photo, onEdit, onReset, onCompare, isCover, isSpot }) {
  const { edit = {}, position } = photo
  const [size, setSize] = useState(null)
  const url = originalUrl(photo.ref)
  useEffect(() => {
    let current = true
    loadImage(url).then(
      (image) => current && setSize({ width: image.naturalWidth, height: image.naturalHeight }),
    )
    return () => {
      current = false
    }
  }, [url])
  const isChanged = Object.keys(edit).length > 0 || position
  const isSmall = size && Math.min(size.width * (edit.crop?.width ?? 1), size.height * (edit.crop?.height ?? 1)) < 700
  return (
    <>
      <Choice
        label="Crop"
        options={SHAPES.map(({ value, label }) => ({ value, label }))}
        value={edit.crop ? (edit.crop.shape ?? 'free') : 'whole'}
        onChange={(shape) => onEdit({ crop: size && shapeCrop(shape, size, position) })}
        hint={
          isSpot
            ? 'Drag the box to choose what’s kept.'
            : 'Drag the box to choose what’s kept, and click the photo on what has to stay in view.'
        }
      />
      {isCover && <p className="fieldHint">The cover fills a tall phone screen, so 9:16 shows exactly what’s kept.</p>}
      <div className="adjustments">
        {ADJUSTMENTS.map(({ key, label }) => (
          <Slider key={key} label={label} value={edit[key] ?? 0} onChange={(value) => onEdit({ [key]: value })} min={-100} max={100} step={2} />
        ))}
      </div>
      <div className="adjustButtons">
        <button
          type="button"
          className="plainButton"
          onPointerDown={() => onCompare(true)}
          onPointerUp={() => onCompare(false)}
          onPointerLeave={() => onCompare(false)}
          onKeyDown={(event) => event.key === ' ' && onCompare(true)}
          onKeyUp={() => onCompare(false)}
          disabled={!isChanged}
        >
          Hold to see the original
        </button>
        <button type="button" className="linkButton" onClick={onReset} disabled={!isChanged}>
          Back to the original
        </button>
      </div>
      {isSmall && <p className="fieldWarning">This is a small picture, so it may look soft on a phone.</p>}
      {!isSpot && <InTheApp photo={photo} isCover={isCover} />}
    </>
  )
}

// How it's cropped in the places the app shows it.
function InTheApp({ photo, isCover }) {
  const boxRef = useRef(null)
  const url = originalUrl(photo.ref)
  useEffect(() => {
    let current = true
    loadImage(url).then((image) => {
      if (current && boxRef.current) {
        for (const canvas of boxRef.current.querySelectorAll('canvas')) {
          drawOnto(canvas, image, photo.edit, 420)
        }
      }
    })
    return () => {
      current = false
    }
  }, [url, photo.edit])
  const places = isCover
    ? [
        { name: 'Home', shape: '9 / 16' },
        { name: 'Cards', shape: '3 / 2' },
      ]
    : [
        { name: 'On the step', shape: '7 / 5' },
        { name: 'Home', shape: '9 / 16' },
        { name: 'Memory', shape: '1' },
      ]
  return (
    <div className="inPlaces" ref={boxRef}>
      {places.map(({ name, shape }) => (
        <figure key={name}>
          <canvas style={{ aspectRatio: shape, objectPosition: photo.position }} />
          <figcaption>{name}</figcaption>
        </figure>
      ))}
    </div>
  )
}

const LICENSES = ['Our own photo', 'Used with permission', 'CC BY-SA 4.0', 'CC BY 4.0', 'CC BY-SA 3.0', 'CC0', 'Public domain']

function AboutPhoto({ photo, known, isSpot, canChange, onAlt, onInfo, onApprove }) {
  const { info = {}, alt } = photo
  const file = pictureRecord(photo.ref)
  const field = (key) => (value) => onInfo({ [key]: value })
  return (
    <fieldset className="photoAbout" disabled={!canChange}>
      <TextArea
        label="Describe it"
        value={alt}
        onChange={onAlt}
        placeholder="The red pagoda, with Mount Fuji behind it"
        hint="For anyone who can’t see it."
      />
      <Row>
        <TextField label="Who took it" value={info.creator} onChange={field('creator')} placeholder={known?.creator} />
        <TextField label="License" value={info.license} onChange={field('license')} suggest={LICENSES} placeholder={known?.license} />
      </Row>
      <TextField label="Where it’s from" value={info.source} onChange={field('source')} placeholder={known?.source ?? 'https://…'} />
      {isLink(info.source) && (
        <a className="linkButton" href={info.source} target="_blank" rel="noreferrer">
          Open its page
        </a>
      )}
      {isSpot && <TextField label="Link to the license" value={info.licenseUrl} onChange={field('licenseUrl')} placeholder="https://…" />}
      <TextField label="How we know it’s this place" value={info.place} onChange={field('place')} placeholder={known?.place} />
      {known && isBlank(info.creator) && (
        <button
          type="button"
          className="linkButton"
          onClick={() => onInfo({ creator: known.creator, license: known.license, source: known.source, place: known.place })}
        >
          Use what’s on file: {known.creator}, {known.license}
        </button>
      )}
      {file && (
        <p className="fieldHint">
          {file.name}, {file.width} × {file.height},{file.file && ` ${(file.file.size / 1024 / 1024).toFixed(1)} MB,`} added {file.addedAt.slice(0, 10)}
        </p>
      )}
      {canChange && (
        <button type="button" className="plainButton" onClick={onApprove}>
          <LockIcon />
          Approve and lock
        </button>
      )}
    </fieldset>
  )
}

// How many added photos to show at first: with a database, each has to be
// fetched before it can be.
const ADDED_AT_FIRST = 12

// Another photo: a file, one already in this journey, one added before, or
// any of the app's, found by the journey or step it's in.
function ChoosePhoto({ data, current, onChoose }) {
  const { list } = useStudio()
  const [query, setQuery] = useState('')
  const [problem, setProblem] = useState(null)
  const [busy, setBusy] = useState(false)
  const fileRef = useRef(null)
  const [showsAll, setShowsAll] = useState(false)
  usePhotosReady()
  const added = addedPictures()

  // Every photo in every journey, with what it's of.
  const library = useMemo(() => {
    const found = new Map()
    for (const entry of list) {
      for (const { ref, alt, info, name } of photosOf(entry.data)) {
        if (ref.startsWith('assets/') && !found.has(ref)) {
          found.set(ref, { ref, alt, info, words: `${name} ${entry.data.name} ${entry.data.location} ${alt ?? ''}`.toLowerCase() })
        }
      }
    }
    return found
  }, [list])

  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const results =
    words.length > 0
      ? [...library.values()].filter((each) => words.every((word) => each.words.includes(word))).slice(0, 60)
      : []
  const here = [...new Map(photosOf(data).map((each) => [each.ref, each])).values()].filter(({ ref }) => originalUrl(ref))
  // Photos the app has that no journey uses: other shots of the same places.
  const folder = PARTS.map((part) => data[part].photo).find((ref) => ref?.startsWith('assets/journey/'))?.split('/').slice(0, 3).join('/')
  const spare = folder && folder.split('/').length === 3 ? APP_PHOTOS.filter((ref) => ref.startsWith(`${folder}/`) && !library.has(ref)) : []

  async function add(file) {
    if (!file) {
      return
    }
    setBusy(true)
    setProblem(null)
    try {
      const picture = await addPicture(file)
      onChoose({ ref: `picture:${picture.id}`, info: picture.info })
    } catch (error) {
      setProblem(error.message)
    } finally {
      setBusy(false)
    }
  }

  const grid = (title, photos) =>
    photos.length > 0 && (
      <>
        <p className="fieldLabel">{title}</p>
        <div className="photoGrid">
          {photos.map((each) => (
            <button
              key={each.ref}
              type="button"
              className={each.ref === current ? 'photoPick isPicked' : 'photoPick'}
              onClick={() => onChoose(each)}
              title={each.alt}
              aria-label={each.alt || each.name || 'A photo'}
            >
              <img src={originalUrl(each.ref) ?? undefined} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      </>
    )

  return (
    <>
      <button
        type="button"
        className="photoDrop"
        onClick={() => fileRef.current.click()}
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => {
          event.preventDefault()
          add(event.dataTransfer.files[0])
        }}
        disabled={busy}
      >
        <ImageIcon />
        {busy ? 'Adding it…' : 'Choose a picture file, or drop one here'}
      </button>
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        hidden
        onChange={(event) => {
          add(event.target.files[0])
          event.target.value = ''
        }}
      />
      {problem && (
        <p className="heroBoxProblem" role="alert">
          {problem}
        </p>
      )}
      <label className="locationSearch">
        <SearchIcon />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search the app’s photos, like lantern or Kamakura"
          aria-label="Search the app’s photos"
        />
      </label>
      {words.length > 0 && (results.length > 0 ? grid(`${results.length} found`, results) : <p className="fieldHint">None found.</p>)}
      {grid('In this journey', here)}
      {grid('Other photos of it', spare.map((ref) => ({ ref })))}
      {grid(
        'Added here',
        added.slice(0, showsAll ? undefined : ADDED_AT_FIRST).map(({ id, info, name }) => ({ ref: `picture:${id}`, info, name })),
      )}
      {!showsAll && added.length > ADDED_AT_FIRST && (
        <button type="button" className="linkButton" onClick={() => setShowsAll(true)}>
          Show all {added.length}
        </button>
      )}
    </>
  )
}
