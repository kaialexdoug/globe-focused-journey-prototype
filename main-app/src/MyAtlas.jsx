import { useEffect, useMemo, useRef, useState } from 'react'

import { countryNear, countryWith, loadCountries, spotsOf } from './countries.js'
import { CheckIcon, ChevronRightIcon, CloseIcon, GlobeIcon, LayersIcon, PencilIcon, PlusIcon, SolidPinIcon } from './Icons.jsx'
import PromptBox from './PromptBox.jsx'
import { AddTravelScreen, PlaceScreen, TravelListScreen } from './TravelScreens.jsx'
import {
  hasCountry,
  placesIn,
  travelCount,
  withCountry,
  withoutCountry,
  withoutPlace,
  withPlace,
} from './travels.js'

// How close the map goes to a country.
const COUNTRY_ZOOM = 6.5

// The layers My Atlas has, or will. Finished journeys come with the next part of
// My Atlas, so that one can't be picked yet.
const LAYERS = [
  { key: 'travels', name: 'Lifetime Travels', note: 'Countries, cities and places you’ve been' },
  { key: 'journeys', name: 'Unfold Journeys', note: 'The ones you’ve finished. Coming soon.', isComing: true },
]

function LayersButton() {
  const [isOpen, setIsOpen] = useState(false)
  const layer = 'travels'

  useEffect(() => {
    if (!isOpen) {
      return
    }
    function handleKey(event) {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isOpen])

  return (
    <>
      {isOpen && <div className="layersScrim" onClick={() => setIsOpen(false)}></div>}
      <button
        className="atlasWorld atlasLayers"
        aria-label="What the map shows"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
      >
        <LayersIcon />
      </button>
      {isOpen && (
        <div className="layersMenu" role="radiogroup" aria-label="What the map shows">
          {LAYERS.map(({ key, name, note, isComing }) => (
            <button
              key={key}
              className="layersLine"
              role="radio"
              aria-checked={key === layer}
              disabled={isComing}
              onClick={() => setIsOpen(false)}
            >
              <span className="layersTick">{key === layer && <CheckIcon />}</span>
              <span className="layersWords">
                <span className="layersName">{name}</span>
                <span className="layersNote">{note}</span>
              </span>
            </button>
          ))}
        </div>
      )}
    </>
  )
}

// My Atlas, the Atlas's second tab (Dad's, 31 Dec 2026): where you've been, on
// the same map. The countries you've visited are shaded, with a dot for each
// city and place (atlasTravels.js). Tap a country to mark it, or Add anything by
// name. The bar along the bottom opens the whole list.
//
// It's the first of four parts: finished journeys, accounts, and photos come
// after. `map` is the Atlas's (atlasMap.js), `topRef` what's over the top of
// it, and `screen` the page that's up over it, if any, which AtlasPage keeps so
// that nothing underneath can be tapped.
function MyAtlas({ map, travels, onChange, topRef, isFar, screen, onScreen }) {
  const [countries, setCountries] = useState(null)
  const [failed, setFailed] = useState(false)
  const [tries, setTries] = useState(0)
  // What's picked on the map: { code } or { placeId }, with `spots` if the map
  // should go there, or null.
  const [picked, setPicked] = useState(null)
  const [removing, setRemoving] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => {
    let here = true
    loadCountries()
      .then((loaded) => here && setCountries(loaded))
      .catch((error) => {
        console.warn('Countries not loaded:', error)
        if (here) {
          setFailed(true)
        }
      })
    return () => {
      here = false
    }
  }, [tries])

  const visited = useMemo(
    () => (countries ?? []).filter(({ code }) => hasCountry(travels, code)),
    [countries, travels],
  )
  const country = (picked?.code && countries && countryWith(countries, picked.code)) || null
  const place = (picked?.placeId && travels.places.find(({ id }) => id === picked.placeId)) || null
  const placeCountry = place && countries && countryWith(countries, place.country)

  useEffect(() => {
    map.setTravels(visited, travels.places)
  }, [map, visited, travels.places])

  useEffect(() => {
    map.pickTravel(country, place)
  }, [map, country, place])

  useEffect(() => {
    map.listen({
      onPickPlace: (tapped) => setPicked(tapped && { placeId: tapped.id, spots: [tapped.point] }),
      onTapSpot: (point, zoom) => {
        const tapped = countries && countryNear(countries, point, zoom)
        setPicked((before) => (tapped && tapped.code !== before?.code ? { code: tapped.code } : null))
      },
    })
  }, [map, countries])

  // Once the panel's in, to know how much of the map it covers, and there's
  // nothing over the map.
  useEffect(() => {
    if (picked?.spots && !screen) {
      const bottom = bottomRef.current
      map.lookAt(
        picked.spots,
        {
          top: topRef.current.offsetHeight,
          right: 0,
          bottom: bottom ? bottom.offsetParent.clientHeight - bottom.offsetTop : 0,
          left: 0,
        },
        picked.code ? COUNTRY_ZOOM : undefined,
      )
    }
  }, [map, picked, screen, topRef])

  // Leaving for Discover, or another page.
  useEffect(() => () => map.pickTravel(null, null), [map])

  // Each page remembers the one it was opened from, if it wasn't the map.
  const goBack = () => onScreen(screen.back ?? null)

  function seeCountry(code) {
    onScreen(null)
    setPicked({ code, spots: spotsOf(countryWith(countries, code)) })
  }

  function addCountry(code) {
    onChange(withCountry(travels, code))
    seeCountry(code)
  }

  function savePlace(saved) {
    onChange(withPlace(travels, saved))
    onScreen(null)
    setPicked({ placeId: saved.id, spots: [saved.point] })
  }

  function removePlace(id) {
    onChange(withoutPlace(travels, id))
    setPicked(null)
    goBack()
  }

  function removeCountry() {
    onChange(withoutCountry(travels, country.code))
    setRemoving(false)
    setPicked(null)
  }

  if (screen?.name === 'add') {
    return (
      <AddTravelScreen
        travels={travels}
        countries={countries}
        inCountry={screen.inCountry}
        kept={screen.kept}
        onCountry={addCountry}
        onPlace={(chosen, kept) => onScreen({ name: 'place', place: chosen, back: { ...screen, kept } })}
        onBack={goBack}
      />
    )
  }
  if (screen?.name === 'place') {
    return (
      <PlaceScreen
        place={screen.place}
        isNew={!travels.places.some(({ id }) => id === screen.place.id)}
        countries={countries}
        onSave={savePlace}
        onRemove={() => removePlace(screen.place.id)}
        onBack={goBack}
      />
    )
  }
  if (screen?.name === 'list') {
    return (
      <TravelListScreen
        travels={travels}
        countries={countries}
        onCountry={seeCountry}
        onPlace={(chosen) => onScreen({ name: 'place', place: chosen, back: screen })}
        onAdd={() => onScreen({ name: 'add', back: screen })}
        onBack={goBack}
      />
    )
  }

  const count = travelCount(travels)
  const isVisited = country !== null && hasCountry(travels, country.code)
  const places = country ? placesIn(travels, country.code) : []

  let bottom
  if (country) {
    bottom = (
      <section className="travelPanel" key={country.code} ref={bottomRef} aria-label={country.name}>
        <p className={isVisited ? 'travelPanelKind isVisited' : 'travelPanelKind'}>
          {isVisited && <CheckIcon />}
          {isVisited ? 'Visited' : 'Not marked yet'}
        </p>
        <h2 className="atlasPanelTitle">{country.name}</h2>
        {places.length > 0 && (
          <div className="travelChips">
            {places.map(({ id, name, point }) => (
              <button key={id} onClick={() => setPicked({ placeId: id, spots: [point] })}>
                {name}
              </button>
            ))}
          </div>
        )}
        <div className="travelPanelButtons">
          <button
            className="introBtn isGhost"
            onClick={() => onScreen({ name: 'add', inCountry: country })}
          >
            <PlusIcon />
            Add a Place
          </button>
          {isVisited ? (
            <button
              className="backBtn deleteLink"
              onClick={() => (places.length > 0 ? setRemoving(true) : removeCountry())}
            >
              Remove
            </button>
          ) : (
            <button className="introBtn" onClick={() => onChange(withCountry(travels, country.code))}>
              I’ve Been Here
            </button>
          )}
        </div>
        <button className="atlasPanelClose" aria-label="Close" onClick={() => setPicked(null)}>
          <CloseIcon />
        </button>
      </section>
    )
  } else if (place) {
    bottom = (
      <section className="travelPanel" key={place.id} ref={bottomRef} aria-label={place.name}>
        {placeCountry && (
          <p className="atlasPanelPlace">
            <SolidPinIcon />
            {placeCountry.name}
          </p>
        )}
        <h2 className="atlasPanelTitle">{place.name}</h2>
        {place.when && <p className="travelWhen">{place.when}</p>}
        {place.note && <p className="travelPanelNote">{place.note}</p>}
        <div className="travelPanelButtons">
          <button className="introBtn isGhost" onClick={() => onScreen({ name: 'place', place })}>
            <PencilIcon />
            Edit
          </button>
        </div>
        <button className="atlasPanelClose" aria-label="Close" onClick={() => setPicked(null)}>
          <CloseIcon />
        </button>
      </section>
    )
  } else if (failed) {
    bottom = (
      <div className="travelBar" ref={bottomRef}>
        <p>The countries couldn’t load. Check your connection.</p>
        <button
          className="travelAdd"
          onClick={() => {
            setFailed(false)
            setTries(tries + 1)
          }}
        >
          Try Again
        </button>
      </div>
    )
  } else {
    bottom = (
      <div className="travelBar" ref={bottomRef}>
        {count ? (
          <button className="travelCount" disabled={!countries} onClick={() => onScreen({ name: 'list' })}>
            {count}
            <ChevronRightIcon />
          </button>
        ) : (
          <p>Where have you been? Tap a country, or add a place.</p>
        )}
        <button className="travelAdd" disabled={!countries} onClick={() => onScreen({ name: 'add' })}>
          <PlusIcon />
          Add
        </button>
      </div>
    )
  }

  return (
    <>
      <div className="atlasButtons isColumn">
        <LayersButton />
        {isFar && (
          <button
            className="atlasWorld"
            aria-label="See the whole world"
            onClick={() => {
              setPicked(null)
              map.seeWorld()
            }}
          >
            <GlobeIcon />
          </button>
        )}
      </div>

      {bottom}

      {removing && country && (
        <PromptBox
          title={`Remove ${country.name}?`}
          text={`${places.length === 1 ? 'The place' : `The ${places.length} places`} you’ve added there will be removed too. This can’t be undone.`}
          onDismiss={() => setRemoving(false)}
        >
          <button className="introBtn" onClick={() => setRemoving(false)} autoFocus>
            Keep It
          </button>
          <button className="backBtn deleteLink" onClick={removeCountry}>
            Remove
          </button>
        </PromptBox>
      )}
    </>
  )
}

export default MyAtlas
