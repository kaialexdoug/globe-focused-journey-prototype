import MapPicker, { Coordinates } from './MapPicker.jsx'

// The Location field in Journey Information (JourneyInfo.jsx): a search box,
// then a Google map (MapPicker.jsx). Search for a place, or click anywhere on
// the map (or drag the pin), and the pin goes there: the exact spot is kept
// (`point`, for the weather and how far away the journey is), with its
// coordinates shown under the map, and Google's Geocoding API looks up the
// city, state or province and country there for the label (`location`), like
// "Miami, Florida, USA". The label can then be changed by hand, if it's too
// specific or not specific enough. One of the app's journeys shows its first
// stop on the map, and can't be changed here (`canChange` false).
export default function LocationField({ location, point, onChange, canChange }) {
  return (
    <div className="locationField">
      <MapPicker
        point={point}
        canChange={canChange}
        onPick={onChange}
        describe={(results) => {
          const label = labelFrom(results)
          return label ? { location: label } : null
        }}
        placeholder="Search for a place, like Chiang Mai or Calle Ocho, Miami"
        mapLabel="Map: click to place the journey’s location"
        pinTitle="The journey’s location"
        fallback="type the label in below"
      />

      <label className="locationSubLabel" htmlFor="infoLocation">
        Label
      </label>
      <input
        id="infoLocation"
        className="infoInput"
        value={location}
        onChange={(event) => onChange({ location: event.target.value })}
        placeholder="City, State, Country"
        maxLength={120}
        autoComplete="off"
        disabled={!canChange}
      />
      {canChange && (
        <p className="infoHint">Filled in from the map. Change it if it’s too specific or not specific enough.</p>
      )}

      <Coordinates point={point} none="None yet: pick a spot on the map" />
    </div>
  )
}

// "Miami, Florida, USA" from Google's answer: the city (or the nearest thing
// to one), the state or province, and the country, each once.
function labelFrom(results) {
  const find = (types) => {
    for (const type of types) {
      for (const result of results) {
        const part = result.address_components.find((component) => component.types.includes(type))
        if (part) return part
      }
    }
    return null
  }
  const city = find([
    'locality',
    'postal_town',
    'administrative_area_level_3',
    'sublocality_level_1',
    'administrative_area_level_2',
  ])
  const region = find(['administrative_area_level_1'])
  const country = find(['country'])
  // "USA", as in the app's journeys, rather than "United States".
  const countryName = country?.short_name === 'US' ? 'USA' : country?.long_name
  const parts = [city?.long_name, region?.long_name, countryName].filter(Boolean)
  return [...new Set(parts)].join(', ')
}
