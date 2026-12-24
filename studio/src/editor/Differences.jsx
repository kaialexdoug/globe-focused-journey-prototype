import { useMemo } from 'react'
import { compare } from '../model/compare.js'
import { photoUrl, usePhotosReady } from '../store/pictures.js'

// What's different between two versions of a journey, side by side.
export default function Differences({ before, after, wasLabel, isLabel, none }) {
  usePhotosReady()
  const found = useMemo(() => compare(before, after), [before, after])
  if (found.length === 0) {
    return <p className="fieldHint">{none}</p>
  }
  return (
    <div className="differences">
      <p className="fieldHint">{found.length === 1 ? 'One change' : `${found.length} changes`}</p>
      <div className="differencesHead" aria-hidden="true">
        <span>{wasLabel}</span>
        <span>{isLabel}</span>
      </div>
      <ul>
        {found.map(({ where, field, was, is, wasPhoto, isPhoto }, index) => (
          <li key={index}>
            <p className="differenceName">
              {where} · {field}
            </p>
            <div className="differenceSides">
              <Side className="was" words={was} photo={wasPhoto} />
              <Side className="is" words={is} photo={isPhoto} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Side({ className, words, photo }) {
  const url = photo?.ref && photoUrl(photo.ref, photo.edit)
  return (
    <div className={words ? className : `${className} isNothing`}>
      {url && <img src={url} alt="" />}
      <p>{words || 'Nothing'}</p>
    </div>
  )
}
