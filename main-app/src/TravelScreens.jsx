import { useEffect, useId, useRef, useState } from 'react'

import { countryCode, countryOfPin, countryWith, searchCountries } from './countries.js'
import { findPlaces, spotText } from './feedPlace.js'
import Header from './Header.jsx'
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckIcon,
  ChevronRightIcon,
  CityIcon,
  GlobeIcon,
  MapIcon,
  PinIcon,
  PlusIcon,
} from './Icons.jsx'
import PlaceMapScreen from './PlaceMapScreen.jsx'
import PromptBox from './PromptBox.jsx'
import { hasCountry, MOST, newPlace, placesIn, samePlace, travelCount } from './travels.js'

// The pages that come up over My Atlas's map (MyAtlas.jsx): adding somewhere
// you've been, a city's or place's own details, and the list of everywhere.
// The map stays underneath, just as it was.

function TravelScreen({ title, text, onBack, children }) {
  const titleId = useId()
  const backRef = useRef(null)

  useEffect(() => {
    // For a keyboard or a screen reader, unless there's a box to type in.
    if (!backRef.current.closest('.travelScreen').contains(document.activeElement)) {
      backRef.current.focus({ preventScroll: true })
    }
  }, [])

  return (
    <section className="stepPage travelScreen" role="dialog" aria-modal="true" aria-labelledby={titleId}>
      <div className="stepBar">
        <button className="stepBack" ref={backRef} onClick={onBack} aria-label="Back">
          <ArrowLeftIcon />
        </button>
        <Header />
      </div>
      <h1 className="stepTitle" id={titleId}>
        {title}
      </h1>
      {text && <p className="stepText">{text}</p>}
      {children}
    </section>
  )
}

const KIND_ICONS = { country: GlobeIcon, city: CityIcon, place: PinIcon }

function TravelLine({ kind, name, note, isThere, onPick }) {
  const Icon = KIND_ICONS[kind]
  return (
    <button className="travelLine" onClick={onPick}>
      <Icon className="travelLineIcon" />
      <span className="travelLineWords">
        <span className="travelLineName">{name}</span>
        {note && <span className="travelLineNote">{note}</span>}
      </span>
      {isThere ? <CheckIcon className="travelLineThere" /> : <PlusIcon />}
    </button>
  )
}

// Add: countries come up as you type, as they're all on the phone. Cities and
// places are looked up with Google when you search (feedPlace.js), and go on to
// their details, to look over first. If it can't find one, you can put a pin
// on a map.
// `inCountry` is the country it was opened from, which the search starts in, and
// `kept` what onPlace was given of the search, to come back to it.
export function AddTravelScreen({ travels, countries, inCountry, kept, onCountry, onPlace, onBack }) {
  const [typed, setTyped] = useState(kept?.typed ?? '')
  // null, 'looking', { found }, or { problem }.
  const [search, setSearch] = useState(kept?.search ?? null)
  const [pinning, setPinning] = useState(false)
  const inputRef = useRef(null)
  const wanted = typed.trim()
  const matches = inCountry ? [] : searchCountries(countries, typed)

  async function find(event) {
    event.preventDefault()
    if (!wanted || search === 'looking') {
      return
    }
    inputRef.current.blur()
    setSearch('looking')
    try {
      const found = (await findPlaces(inCountry ? `${wanted}, ${inCountry.name}` : wanted))
        .map((each) => ({
          ...each,
          country: (countryWith(countries, countryCode(each.country)) ?? countryOfPin(countries, each.point))?.code ?? null,
        }))
        // Countries are in the ones above, if they're on the list.
        .filter((each) => each.kind !== 'country')
      // What was typed, if it's gone on to something else since.
      setSearch((now) => {
        if (now !== 'looking') {
          return now
        }
        return found.length > 0 ? { found } : { problem: `Couldn’t find a city or place called “${wanted}”. Try adding the country.` }
      })
    } catch (error) {
      console.warn('Couldn’t look up the place:', error)
      setSearch((now) =>
        now === 'looking' ? { problem: 'Couldn’t look that up just now. Try again, or pick a spot on the map.' } : now,
      )
    }
  }

  const goOn = (place) => onPlace(place, { typed, search })

  function pinned(point) {
    goOn(
      newPlace({
        kind: 'place',
        name: wanted.slice(0, MOST.name),
        country: countryOfPin(countries, point)?.code ?? null,
        point,
      }),
    )
  }

  const message = search === 'looking' ? 'Looking it up…' : search?.problem

  return (
    <TravelScreen
      title={inCountry ? `Add a place in ${inCountry.name}` : 'Add to My Atlas'}
      text={inCountry ? 'A city you’ve been to, or somewhere in particular.' : 'A country, a city, or somewhere in particular.'}
      onBack={onBack}
    >
      <form className="placeSearch travelSearch" role="search" onSubmit={find}>
        <input
          ref={inputRef}
          type="text"
          value={typed}
          onChange={(event) => {
            setTyped(event.target.value)
            setSearch(null)
          }}
          placeholder={inCountry ? 'City or place' : 'Country, city or place'}
          aria-label={inCountry ? 'City or place' : 'Country, city or place'}
          autoComplete="off"
          enterKeyHint="search"
          autoFocus
        />
        <button type="submit" disabled={!wanted || search === 'looking'} aria-label="Find this city or place">
          <ArrowRightIcon />
        </button>
      </form>

      <div className="travelLines">
        {matches.map(({ code, name }) => (
          <TravelLine
            key={code}
            kind="country"
            name={name}
            note={hasCountry(travels, code) ? 'Visited' : 'Country'}
            isThere={hasCountry(travels, code)}
            onPick={() => onCountry(code)}
          />
        ))}
        {search?.found?.map((each, index) => {
          const there = samePlace(travels, each)
          return (
            <TravelLine
              key={`${index} ${each.detail}`}
              kind={each.kind}
              name={each.name}
              note={there ? 'On your map already' : each.detail}
              isThere={there !== null}
              onPick={() => goOn(there ?? newPlace({ ...each, name: each.name.slice(0, MOST.name) }))}
            />
          )
        })}
      </div>

      {wanted && !search && (
        <button className="travelFind" onClick={find}>
          Find a city or place called “{wanted}”
          <ArrowRightIcon />
        </button>
      )}
      <p className="travelMessage" role="status">
        {message}
      </p>
      <button className="travelPinIt" onClick={() => setPinning(true)}>
        <MapIcon />
        Pick a spot on the map
      </button>

      {pinning && (
        <PlaceMapScreen start={null} text="Tap the map where you’ve been." onDone={pinned} onBack={() => setPinning(false)} />
      )}
    </TravelScreen>
  )
}

const KINDS = [
  { key: 'city', name: 'City' },
  { key: 'place', name: 'Place' },
]

// A city or a place: its name, which it is, when you went, any notes, and where
// its pin is. It's only kept when you save it. `isNew` is before it's been
// added.
export function PlaceScreen({ place: start, isNew, countries, onSave, onRemove, onBack }) {
  const [place, setPlace] = useState(start)
  const [pinning, setPinning] = useState(false)
  const [removing, setRemoving] = useState(false)
  const ids = { name: useId(), when: useId(), note: useId(), kind: useId() }
  const set = (changed) => setPlace({ ...place, ...changed })
  const country = countryWith(countries, place.country)

  function save(event) {
    event.preventDefault()
    if (place.name.trim()) {
      onSave(place)
    }
  }

  return (
    <TravelScreen title={isNew ? 'Add this place' : 'Edit place'} onBack={onBack}>
      <form className="travelForm" onSubmit={save}>
        <label className="travelLabel" htmlFor={ids.name}>
          Name
        </label>
        <input
          className="surveyInput"
          id={ids.name}
          type="text"
          value={place.name}
          maxLength={MOST.name}
          placeholder="What you call it"
          autoComplete="off"
          onChange={(event) => set({ name: event.target.value })}
        />

        <p className="travelLabel" id={ids.kind}>
          What it is
        </p>
        <div className="surveyChoices" role="radiogroup" aria-labelledby={ids.kind}>
          {KINDS.map(({ key, name }) => (
            <button
              key={key}
              type="button"
              className={place.kind === key ? 'surveyChoice isChosen' : 'surveyChoice'}
              role="radio"
              aria-checked={place.kind === key}
              onClick={() => set({ kind: key })}
            >
              {name}
            </button>
          ))}
        </div>

        <label className="travelLabel" htmlFor={ids.when}>
          When you went <span>(optional)</span>
        </label>
        <input
          className="surveyInput"
          id={ids.when}
          type="text"
          value={place.when}
          maxLength={MOST.when}
          placeholder="Spring 2019"
          autoComplete="off"
          onChange={(event) => set({ when: event.target.value })}
        />

        <label className="travelLabel" htmlFor={ids.note}>
          Notes <span>(optional)</span>
        </label>
        <textarea
          className="surveyInput travelNote"
          id={ids.note}
          value={place.note}
          maxLength={MOST.note}
          placeholder="Anything you’d like to remember"
          onChange={(event) => set({ note: event.target.value })}
        />

        <div className="travelWhere">
          <PinIcon />
          <p>{country?.name ?? spotText(place.point)}</p>
          <button type="button" onClick={() => setPinning(true)}>
            Move pin
          </button>
        </div>

        <button className="introBtn" type="submit" disabled={!place.name.trim()}>
          {isNew ? 'Add to My Atlas' : 'Save'}
        </button>
        {!isNew && (
          <button className="backBtn deleteLink travelRemove" type="button" onClick={() => setRemoving(true)}>
            Remove from My Atlas
          </button>
        )}
      </form>

      {pinning && (
        <PlaceMapScreen
          start={place.point}
          text="Tap the map where it is."
          onDone={(point) => {
            set({ point, country: countryOfPin(countries, point)?.code ?? null })
            setPinning(false)
          }}
          onBack={() => setPinning(false)}
        />
      )}
      {removing && (
        <PromptBox
          title="Remove this place?"
          text={`${start.name} and anything you’ve written about it will be removed from My Atlas. This can’t be undone.`}
          onDismiss={() => setRemoving(false)}
        >
          <button className="introBtn" onClick={() => setRemoving(false)} autoFocus>
            Keep It
          </button>
          <button className="backBtn deleteLink" onClick={onRemove}>
            Remove
          </button>
        </PromptBox>
      )}
    </TravelScreen>
  )
}

// Everywhere you've been: each country, with its cities and places under it.
// Tapping a country shows it on the map, and a place its details.
export function TravelListScreen({ travels, countries, onCountry, onPlace, onAdd, onBack }) {
  const visited = countries.filter(({ code }) => hasCountry(travels, code))
  const elsewhere = travels.places.filter((place) => !visited.some(({ code }) => code === place.country))

  const placeLines = (places) =>
    [...places]
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((place) => {
        const Icon = KIND_ICONS[place.kind] ?? PinIcon
        return (
          <li key={place.id}>
            <button className="travelListPlace" onClick={() => onPlace(place)}>
              <Icon />
              <span className="travelLineWords">
                <span className="travelLineName">{place.name}</span>
                {place.when && <span className="travelLineNote">{place.when}</span>}
              </span>
              <ChevronRightIcon />
            </button>
          </li>
        )
      })

  return (
    <TravelScreen title="Where you’ve been" text={travelCount(travels)} onBack={onBack}>
      {visited.map(({ code, name }) => {
        const places = placesIn(travels, code)
        return (
          <section className="travelListCountry" key={code} aria-label={name}>
            <button className="travelListName" onClick={() => onCountry(code)}>
              {name}
              <ChevronRightIcon />
            </button>
            {places.length > 0 && <ul>{placeLines(places)}</ul>}
          </section>
        )
      })}
      {elsewhere.length > 0 && (
        <section className="travelListCountry" aria-label="Elsewhere">
          <p className="travelListName">Elsewhere</p>
          <ul>{placeLines(elsewhere)}</ul>
        </section>
      )}
      <button className="introBtn isGhost" onClick={onAdd}>
        <PlusIcon />
        Add Another
      </button>
      <p className="travelPrivate">Your travels are kept on this device. Nobody else can see them.</p>
    </TravelScreen>
  )
}
