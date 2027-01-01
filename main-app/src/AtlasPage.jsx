import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

import { atlasMapIn } from './atlasMap.js'
import { mapLibraries } from './googleMaps.js'
import Header from './Header.jsx'
import { ArrowRightIcon, CloseIcon, GlobeIcon, RouteIcon, SolidPinIcon } from './Icons.jsx'
import { TimeAndPace } from './JourneyRow.jsx'
import { townAndCountry } from './journeyStops'
import MyAtlas from './MyAtlas.jsx'
import PhotoSlider from './PhotoSlider.jsx'

// How long each photo stays before the next, in the panel.
const PHOTO_TIME = 4000

const TABS = [
  { key: 'discover', name: 'Discover' },
  { key: 'mine', name: 'My Atlas' },
]

// The Atlas tab (the developer's, 18 Dec 2026): a map of the world, filling
// the screen, with every journey on it (atlasMap.js). Tap one, and it's picked:
// View Route turns up beside it, and a panel about it along the bottom, with
// its photos and Unfold This Journey, which opens its page as on Home. View
// Route shows each stop and the way between them, with the panel still there,
// until Hide Route. Tapping the map, or the panel's ✕, puts it away.
//
// That's its first tab, Discover. The second, My Atlas, has where you've been on
// the same map (MyAtlas.jsx).
//
// `pickedId` and `withRoute` are kept by App, as are the `tab` and your `travels`, and the map keeps where it's
// looking, so it's all as you left it when you come back.
function AtlasPage({
  journeys,
  pickedId,
  withRoute,
  onChange,
  onOpenJourney,
  tab,
  onTab,
  travels,
  onChangeTravels,
}) {
  const boxRef = useRef(null)
  const topRef = useRef(null)
  const panelRef = useRef(null)
  const [map, setMap] = useState(null)
  const [failed, setFailed] = useState(false)
  const [tries, setTries] = useState(0)
  // Whether it's closer in than the whole world.
  const [isFar, setIsFar] = useState(false)
  // The page that's up over My Atlas's map, if any (MyAtlas.jsx).
  const [screen, setScreen] = useState(null)
  const isMine = tab === 'mine'

  const picked = journeys.find((journey) => journey.id === pickedId) ?? null
  const showsRoute = withRoute && picked !== null

  useEffect(() => {
    let here = true
    let opened = null

    function fail(error) {
      console.error('Atlas not shown:', error)
      if (here) {
        setFailed(true)
      }
    }

    mapLibraries()
      .then((libraries) => {
        // Google calls this if it turns the key down.
        window.gm_authFailure = () => fail(new Error('Google turned down the Maps key'))
        if (here) {
          opened = atlasMapIn(boxRef.current, libraries)
          setIsFar(opened.isFar())
          setMap(opened)
        }
      })
      .catch(fail)
    return () => {
      here = false
      opened?.rest()
    }
  }, [tries])

  useEffect(() => {
    map?.listen({
      onPick: (journey) => onChange({ pickedId: journey.id, withRoute: false }),
      onViewRoute: () => onChange({ pickedId, withRoute: true }),
      onTapMap: () => onChange({ pickedId: null, withRoute: false }),
      onFar: setIsFar,
    })
  }, [map, pickedId, onChange])

  useEffect(() => {
    map?.setJourneys(journeys)
  }, [map, journeys])

  useEffect(() => {
    map?.setMine(isMine)
  }, [map, isMine])

  // After the panel's in, to know how much of the map it covers.
  useEffect(() => {
    if (!map) {
      return
    }
    const height = boxRef.current.clientHeight
    map.show(picked, showsRoute, {
      top: topRef.current.offsetHeight,
      right: 0,
      bottom: panelRef.current ? height - panelRef.current.offsetTop : 0,
      left: 0,
    })
  }, [map, picked, showsRoute])

  // The map stays where it's looking, but nothing stays picked on it.
  function changeTab(next) {
    if (next !== tab) {
      onChange({ pickedId: null, withRoute: false })
      onTab(next)
    }
  }

  return (
    <div className="atlasPage">
      <h1 className="visuallyHidden">Atlas</h1>
      <div className="atlasMap" ref={boxRef} inert={screen !== null}></div>
      <div className="atlasTop" ref={topRef} inert={screen !== null}>
        <Header />
        <div className="atlasTabs" role="tablist" aria-label="Atlas">
          {TABS.map(({ key, name }) => (
            <button
              key={key}
              className={tab === key ? 'atlasTab isCurrent' : 'atlasTab'}
              role="tab"
              aria-selected={tab === key}
              onClick={() => changeTab(key)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      {failed && (
        <div className="atlasFailed" role="status">
          <p>The map couldn’t load. Check your connection, and try again.</p>
          <button
            className="introBtn isGhost"
            onClick={() => {
              setFailed(false)
              setTries(tries + 1)
            }}
          >
            Try Again
          </button>
        </div>
      )}

      {/* View Route is on the map itself, beside the journey. */}
      {map &&
        createPortal(
          <>
            <RouteIcon />
            View Route
          </>,
          map.routeSpot,
        )}

      {isMine && map && !failed && (
        <MyAtlas
          map={map}
          travels={travels}
          onChange={onChangeTravels}
          topRef={topRef}
          isFar={isFar}
          screen={screen}
          onScreen={setScreen}
        />
      )}

      {!isMine && map && !failed && (
        <div className="atlasButtons">
          {showsRoute ? (
            <button className="atlasHideRoute" onClick={() => onChange({ pickedId, withRoute: false })}>
              <CloseIcon />
              Hide Route
            </button>
          ) : (
            isFar && (
              <button
                className="atlasWorld"
                aria-label="See the whole world"
                onClick={() => {
                  onChange({ pickedId: null, withRoute: false })
                  map.seeWorld()
                }}
              >
                <GlobeIcon />
              </button>
            )
          )}
        </div>
      )}

      {picked ? (
        <section className="atlasPanel" key={picked.id} ref={panelRef} aria-label={picked.name}>
          <PhotoSlider className="atlasPanelPhoto" journey={picked} first remember autoTurn={PHOTO_TIME} />
          <div className="atlasPanelWords">
            <p className="atlasPanelPlace">
              <SolidPinIcon />
              {townAndCountry(picked.location)}
            </p>
            <h2 className="atlasPanelTitle">{picked.name}</h2>
            <p className="atlasPanelText">{picked.blurb}</p>
            <TimeAndPace journey={picked} />
          </div>
          <button
            className="atlasPanelClose"
            aria-label="Close"
            onClick={() => onChange({ pickedId: null, withRoute: false })}
          >
            <CloseIcon />
          </button>
          <button className="introBtn" onClick={() => onOpenJourney(picked)}>
            Unfold This Journey
            <ArrowRightIcon />
          </button>
        </section>
      ) : (
        !isMine &&
        map &&
        !failed && <p className="atlasHint">{journeys.length} journeys around the world. Tap one to see it.</p>
      )}
    </div>
  )
}

export default AtlasPage
