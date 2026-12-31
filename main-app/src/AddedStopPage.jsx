import { useState } from 'react'

import EmbedMap from './EmbedMap.jsx'
import { SectionHeader } from './Header.jsx'
import { ArrowLeftIcon, ArrowRightIcon, NavigateIcon } from './Icons.jsx'
import LiveMap from './LiveMap.jsx'
import { EndJourney } from './StopPages.jsx'
import { googleMapsUrl } from './googleMaps.js'

// A place Your Guide found, added to this run of the journey (guideChanges.js):
// the way there, then, once you're there, the way back to the journey. It has
// no photo or story, as it isn't one of Unfold's own.
function AddedStopPage({ stop, arrived, nextStop, onImHere, onContinue, onBack, onStopJourney }) {
  const [liveFailed, setLiveFailed] = useState(false)
  const { place } = stop.added
  const mapsLink = (
    <a className="mapsOverlay" href={googleMapsUrl(stop)} target="_blank" rel="noopener noreferrer">
      <NavigateIcon />
      Open in Google Maps
    </a>
  )

  return (
    <div className="detoursPage addedStopPage">
      <div className="stepBar noLogo">
        <button className="stepBack hasLabel" onClick={onBack}>
          <ArrowLeftIcon />
          Back
        </button>
        {!arrived && (
          <button className="stepSkip" onClick={onContinue} aria-label="Skip this stop">
            Skip
            <ArrowRightIcon />
          </button>
        )}
      </div>
      <div className="pageBody">
        <SectionHeader text={arrived ? 'You’re Here' : 'Added Stop'} />
        <h1 className="photoScreenName addedStopName">{place.name}</h1>
        {place.localName && <p className="addedStopLocal">{place.localName}</p>}
        {arrived ? (
          <p className="detoursIntro">
            {nextStop
              ? `Take your time. Your journey picks up again at ${nextStop.name}.`
              : 'Take your time. This is the last stop of your journey.'}
          </p>
        ) : (
          <>
            {place.status !== 'open' && place.kind !== 'restroom' && (
              <p className="detoursIntro">
                {place.status === 'soon' ? 'It closes soon' : 'Its hours aren’t confirmed'}, so check before a long walk.
              </p>
            )}
            {liveFailed ? (
              <EmbedMap stop={stop}>{mapsLink}</EmbedMap>
            ) : (
              <LiveMap stop={stop} onFail={() => setLiveFailed(true)}>
                {mapsLink}
              </LiveMap>
            )}
          </>
        )}
        <button className="introBtn" onClick={arrived ? onContinue : onImHere}>
          {arrived ? (nextStop ? 'Continue' : 'Finish Journey') : 'I’m Here'}
          <ArrowRightIcon />
        </button>
        {arrived && nextStop && (
          <p className="nextStopLine">
            Next stop: <strong>{nextStop.name}</strong>
          </p>
        )}
        <EndJourney onStopJourney={onStopJourney} />
      </div>
    </div>
  )
}

export default AddedStopPage
