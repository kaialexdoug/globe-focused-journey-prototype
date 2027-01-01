import { makeLayer } from './atlasLayer.js'

// Lifetime Travels on the Atlas's map (atlasMap.js), for My Atlas
// (MyAtlas.jsx): the countries you've been to shaded in, and a dot for each
// city and place. The country that's picked is darker, or if you haven't been
// there, a light blue.

// How strong the shading is for how close in the map is: lighter up close, where
// there are towns and streets to read under it.
const strengthAt = (zoom) => {
  if (zoom < 6) {
    return 1
  }
  return zoom < 8 ? 0.72 : 0.4
}

// `onTap` is for the places in a dot that's tapped.
export function makeTravels({ map, libraries, size, onTap }) {
  const { AdvancedMarkerElement, Polygon } = libraries
  const styles = getComputedStyle(document.documentElement)
  const orange = styles.getPropertyValue('--unfold-orange').trim() || '#f56a07'
  const blue = styles.getPropertyValue('--accent-ink').trim() || '#014254'

  let shown = false
  let visited = []
  let picked = null
  let strength = 1
  // The shape of every country shaded so far, by its code, and how each of the
  // ones on the map looks, so it's only changed if it has to be.
  const shapes = new Map()
  const looks = new Map()

  // No lines round them: some countries are in pieces that meet, or are cut at
  // the edge of the map, and the map has the borders on it already.
  function lookOf(country) {
    const isPicked = country === picked
    if (visited.includes(country)) {
      return { fillColor: orange, fillOpacity: (isPicked ? 0.66 : 0.52) * strength }
    }
    return isPicked ? { fillColor: blue, fillOpacity: 0.28 * strength } : null
  }

  function shade() {
    const wanted = new Map()
    if (shown) {
      for (const country of picked && !visited.includes(picked) ? [...visited, picked] : visited) {
        wanted.set(country.code, country)
      }
    }
    for (const code of looks.keys()) {
      if (!wanted.has(code)) {
        shapes.get(code).setMap(null)
        looks.delete(code)
      }
    }
    for (const [code, country] of wanted) {
      const look = lookOf(country)
      const key = `${look.fillColor} ${look.fillOpacity}`
      if (!shapes.has(code)) {
        // Taps go through it, to the map.
        shapes.set(code, new Polygon({ paths: country.rings, strokeWeight: 0, clickable: false }))
      }
      if (looks.get(code) !== key) {
        shapes.get(code).setOptions({ ...look, map })
        looks.set(code, key)
      }
    }
  }

  const places = makeLayer({
    map,
    AdvancedMarkerElement,
    size,
    idOf: (place) => place.id,
    spotOf: (place) => place.point,
    lookOf: (together) => {
      const look = document.createElement('div')
      if (together.length > 1) {
        look.className = 'atlasGroup isTravels'
        look.textContent = together.length
      } else {
        look.className = together[0].kind === 'city' ? 'travelDot isCity' : 'travelDot'
      }
      return look
    },
    titleOf: (together) => (together.length > 1 ? `${together.length} places: zoom in` : together[0].name),
    onTap,
  })
  places.show(false)

  return {
    place: places.place,
    settle() {
      places.settle()
      const now = strengthAt(map.getZoom())
      if (now !== strength) {
        strength = now
        shade()
      }
    },
    wake: places.wake,

    // `countries` are the ones visited (countries.js), and `spots` the cities
    // and places (travels.js).
    set(countries, spots) {
      visited = countries
      places.setItems(spots)
      shade()
    },

    // The country or the place that's picked, or neither.
    pick(country, place) {
      picked = country
      places.pick(place)
      shade()
    },

    show(isShown) {
      shown = isShown
      places.show(isShown)
      shade()
    },
  }
}
