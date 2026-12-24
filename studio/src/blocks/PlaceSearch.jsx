import { useState } from 'react'
import { loadGoogleMaps } from '../../../main-app/src/googleMaps.js'
import { SearchIcon } from '../Icons.jsx'

// A search box that fills in the fields under it from Google's answer, without
// a map: for the town a journey's in. (A step has a map: MapPicker.jsx.)
export default function PlaceSearch({ placeholder, onFound }) {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState(null)

  async function search(event) {
    event.preventDefault()
    const wanted = query.trim()
    if (!wanted) {
      return
    }
    setStatus('Searching…')
    try {
      await loadGoogleMaps()
      const { Geocoder } = await window.google.maps.importLibrary('geocoding')
      const { results } = await new Geocoder().geocode({ address: wanted, language: 'en' })
      const found = townFrom(results)
      if (!found) {
        setStatus('Couldn’t tell which town that is. Fill it in below.')
        return
      }
      onFound(found)
      setStatus(null)
      setQuery('')
    } catch (error) {
      setStatus(
        error?.code === 'ZERO_RESULTS'
          ? `Couldn’t find “${wanted}”. Try adding the country.`
          : 'Couldn’t search just now. Fill it in below.',
      )
    }
  }

  return (
    <div className="field">
      <form className="locationSearch" onSubmit={search} role="search">
        <SearchIcon />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={placeholder}
          aria-label={placeholder}
          autoComplete="off"
        />
        <button type="submit" className="locationSearchButton" disabled={!query.trim()}>
          Fill in
        </button>
      </form>
      {status && (
        <p className="locationStatus" role="status">
          {status}
        </p>
      )}
    </div>
  )
}

const TOWNS = [
  'sublocality_level_1',
  'locality',
  'postal_town',
  'administrative_area_level_3',
  'administrative_area_level_2',
]

function townFrom([result]) {
  const find = (...types) =>
    types
      .map((type) => result.address_components.find((part) => part.types.includes(type)))
      .find((part) => part && !/^\d/.test(part.long_name))
  const town = find(...TOWNS)?.long_name
  const region = find('administrative_area_level_1')?.long_name
  const nation = find('country')
  if (!town || !nation) {
    return null
  }
  const country = nation.short_name === 'US' ? 'USA' : nation.long_name
  const city = find('locality', 'postal_town')?.long_name ?? town
  return { town, region: region === town ? '' : region, country, city, startArea: [town, region, country].filter(Boolean).join(', ') }
}
