import { makeLayer } from './atlasLayer.js'
import { makeTravels } from './atlasTravels.js'
import { MAP_ID } from './config.js'
import { cameraFor, makeFlyer, toWorld } from './mapCamera.js'
import { canMapRoute } from './mapPins.js'
import { drawRoute } from './routeDrawing.js'
import { isDark } from './theme.js'

// The Atlas's map (AtlasPage.jsx): the world, with every journey on it at its
// peak, as its photo in a circle. Journeys too close together to tap apart are
// one circle with how many there are, which opens out as you get closer, or
// when it's tapped. The one that's picked is ringed in orange with View Route
// beside it, which puts its stops and its route on the map instead of the
// journeys. That's on Discover, its first tab. On My Atlas, the same map has
// where you've been on it instead (atlasTravels.js).
//
// There's just one, kept for as long as the app's open and moved onto the page
// each time it's opened, so it's where you left it, and all the visits count
// as one Google map load. (Changing between light and dark makes a new one, as
// Google only sets that once.)

// What it opens on: from Japan across the Pacific to the Bahamas, as wide as
// the phone, which has most of the journeys on it. The rest are a swipe away.
const HOME_EDGES = [
  { lat: 45, lng: 126 },
  { lat: -20, lng: -66 },
]
const NOTHING_OVER_IT = { top: 0, right: 0, bottom: 0, left: 0 }

// The top and bottom of the map. It goes round and round sideways.
const TOP = 85
const BOTTOM = -85
const WORLD_HEIGHT = toWorld({ lat: BOTTOM, lng: 0 }).y - toWorld({ lat: TOP, lng: 0 }).y

// How close it goes: to a journey that's picked (the country around it, or no
// change if you're closer already), and to a group or a route.
const PICKED_ZOOM = 5
// Room for View Route beside it, so the two of them are in the middle
// together, and it isn't off the edge of a small phone.
const VIEW_ROUTE_ROOM = 130
const CLOSEST_ZOOM = 15.5

// The room left around a group's journeys, or a route's stops and their names,
// on top of what's covered.
const GROUP_ROOM = 46
const ROUTE_ROOM = { top: 30, right: 34, bottom: 34, left: 34 }
// And around a country, or a place, on My Atlas.
const LOOK_ROOM = 30

// Where a journey goes on the map: its peak, or its start, if the peak's
// somewhere without a spot of its own (inside a place with a marked route:
// VenueWay.jsx).
const spotOf = (journey) => journey.peak.mapPoint ?? journey.departure.mapPoint

function makeAtlasMap(box, libraries, camera) {
  const { AdvancedMarkerElement, Map: GoogleMap } = libraries

  const holder = document.createElement('div')
  holder.className = 'atlasCanvas'
  box.append(holder)
  const size = () => ({ width: holder.clientWidth, height: holder.clientHeight })
  // As far out as it goes: the world as tall as the map, with no grey above or
  // below it. (Google's own limit, `strictBounds`, only does whole zooms.)
  const furthestOut = () => Math.log2(size().height / WORLD_HEIGHT)
  const homeCamera = () => {
    const camera = cameraFor(HOME_EDGES, size(), NOTHING_OVER_IT, 4)
    return { ...camera, zoom: Math.max(camera.zoom, furthestOut()) }
  }

  const map = new GoogleMap(holder, {
    ...(camera ?? homeCamera()),
    mapId: MAP_ID,
    colorScheme: isDark() ? 'DARK' : 'LIGHT',
    disableDefaultUI: true,
    // One finger moves it, as there's no page to scroll past it.
    gestureHandling: 'greedy',
    clickableIcons: false,
    isFractionalZoomEnabled: true,
    minZoom: furthestOut(),
    restriction: { latLngBounds: { north: TOP, south: BOTTOM, west: -180, east: 180 }, strictBounds: false },
  })
  // With the phone turned on its side, say. Off the page, it has no size.
  new ResizeObserver(() => {
    if (holder.clientHeight > 0) {
      map.setOptions({ minZoom: furthestOut() })
    }
  }).observe(holder)

  const flyer = makeFlyer(map)
  // Whether you've moved it since it last flew somewhere, and then it stays
  // where you put it.
  let touched = false
  for (const type of ['pointerdown', 'wheel']) {
    holder.addEventListener(
      type,
      () => {
        touched = true
        flyer.stop()
      },
      { capture: true, passive: true },
    )
  }
  function flyTo(camera, time) {
    touched = false
    flyer.flyTo(camera, time)
  }
  const cameraNow = () => ({ center: map.getCenter().toJSON(), zoom: map.getZoom() })

  let picked = null
  // The route that's showing, and where the map was before it.
  let route = null
  let beforeRoute = null
  // How much of the map the page covers, all round.
  let clear = NOTHING_OVER_IT
  // Whether it's on My Atlas, rather than Discover.
  let isMine = false
  // What the page wants to know: onPick(journey), onViewRoute(), onTapMap() and
  // onFar(whether it's closer in than the whole world). And on My Atlas,
  // onPickPlace(place, or null) and onTapSpot(where, how close in it is).
  let tell = {}
  let far = Boolean(camera) && camera.zoom > homeCamera().zoom + 0.5

  // --- The journeys' circles, and where you've been ---

  const circles = makeLayer({
    map,
    AdvancedMarkerElement,
    size,
    idOf: (journey) => journey.id,
    spotOf,
    lookOf(together) {
      const circle = document.createElement('div')
      if (together.length > 1) {
        circle.className = 'atlasGroup'
        circle.textContent = together.length
      } else {
        const [journey] = together
        circle.className = 'atlasPin'
        const photo = document.createElement('img')
        photo.src = journey.photo
        photo.alt = ''
        photo.draggable = false
        photo.style.objectPosition = journey.photoPosition ?? ''
        circle.append(photo)
      }
      return circle
    },
    titleOf: (together) => (together.length > 1 ? `${together.length} journeys: zoom in` : together[0].name),
    onTap(together) {
      if (together.length > 1) {
        tell.onTapMap?.()
        openGroup(together.map(spotOf))
      } else {
        tell.onPick?.(together[0])
      }
    },
  })

  const travels = makeTravels({
    map,
    libraries,
    size,
    onTap(together) {
      if (together.length > 1) {
        tell.onPickPlace?.(null)
        openGroup(together.map((place) => place.point))
      } else {
        tell.onPickPlace?.(together[0])
      }
    },
  })

  // In close enough to tell a group's spots apart, and always some way closer.
  function openGroup(spots) {
    const room = {
      top: clear.top + GROUP_ROOM,
      right: GROUP_ROOM,
      // Nothing's picked any more, so there's nothing over the bottom.
      bottom: GROUP_ROOM + 20,
      left: GROUP_ROOM,
    }
    const camera = cameraFor(spots, size(), room, CLOSEST_ZOOM)
    flyTo({ ...camera, zoom: Math.max(camera.zoom, map.getZoom() + 1) })
  }

  // View Route, for the journey that's picked, unless its route isn't ours to
  // draw.
  function placeViewRoute() {
    const hasRoute = picked !== null && canMapRoute(picked)
    viewRoute.position = hasRoute ? spotOf(picked) : null
    viewRoute.map = hasRoute && !route && !isMine ? map : null
  }

  // View Route, beside the journey that's picked. What's in it is the page's.
  const routeSpot = document.createElement('div')
  routeSpot.className = 'atlasViewRoute'
  const viewRoute = new AdvancedMarkerElement({
    content: routeSpot,
    title: 'View Route',
    gmpClickable: true,
    zIndex: 1000,
  })
  viewRoute.addEventListener('gmp-click', () => tell.onViewRoute?.())

  map.addListener('bounds_changed', () => {
    circles.place()
    travels.place()
    const nowFar = map.getZoom() > homeCamera().zoom + 0.5
    if (nowFar !== far) {
      far = nowFar
      tell.onFar?.(far)
    }
  })
  map.addListener('idle', () => {
    circles.settle()
    travels.settle()
  })
  map.addListener('click', ({ latLng }) => {
    if (isMine && latLng) {
      tell.onTapSpot?.({ lat: latLng.lat(), lng: latLng.lng() }, map.getZoom())
    } else if (!isMine && !route) {
      tell.onTapMap?.()
    }
  })

  // --- The route ---

  // What AtlasPage.jsx has over the map while a route's showing.
  const whatsOver = () =>
    holder.closest('.atlasPage')?.querySelectorAll('.atlasTop, .atlasHideRoute, .atlasPanel') ?? []

  function showRoute(journey) {
    route = drawRoute(map, libraries, holder, journey, whatsOver)
    const drawn = route
    const room = {
      top: clear.top + ROUTE_ROOM.top,
      right: ROUTE_ROOM.right,
      bottom: clear.bottom + ROUTE_ROOM.bottom,
      left: ROUTE_ROOM.left,
    }
    flyTo(cameraFor(route.points, size(), room, CLOSEST_ZOOM), 1300)
    const flewAt = performance.now()
    route.found.then((points) => {
      // Once the lines are in, it's fitted to them too, after it's arrived,
      // unless it's been moved or the route's been put away.
      const wait = Math.max(0, 1350 - (performance.now() - flewAt))
      setTimeout(() => {
        if (route === drawn && !touched && holder.isConnected) {
          flyTo(cameraFor(points, size(), room, CLOSEST_ZOOM), 500)
        }
      }, wait)
    })
  }

  return {
    holder,
    dark: isDark(),
    routeSpot,
    camera: cameraNow,
    isFar: () => far,

    listen(handlers) {
      tell = { ...tell, ...handlers }
    },

    // Which tab it's for: My Atlas, or Discover.
    setMine(mine) {
      isMine = mine
      circles.show(!mine && !route)
      travels.show(mine)
      placeViewRoute()
    },

    setJourneys: circles.setItems,
    setTravels: travels.set,
    pickTravel: travels.pick,

    // Flies to some spots, on My Atlas, no closer than `closest`, but without
    // backing away from one place. `covered` is how much of the map the page is
    // over.
    lookAt(spots, covered, closest = PICKED_ZOOM) {
      const nearest = spots.length > 1 ? closest : Math.max(map.getZoom(), closest)
      const room = { top: covered.top + LOOK_ROOM, right: LOOK_ROOM, bottom: covered.bottom + LOOK_ROOM, left: LOOK_ROOM }
      const camera = cameraFor(spots, size(), room, nearest)
      clear = covered
      flyTo({ ...camera, zoom: Math.max(camera.zoom, furthestOut()) })
    },

    // The journey that's picked, or null, and whether its route's showing.
    // `covered` is how much of the map the page is over. Coming back to the
    // Atlas with nothing changed, it stays where it was.
    show(journey, withRoute, covered) {
      clear = covered
      if (journey === picked && withRoute === Boolean(route)) {
        return
      }
      const hadRoute = route !== null
      const repicked = journey !== picked
      if (route) {
        route.remove()
        route = null
      }
      picked = journey
      if (withRoute) {
        beforeRoute = hadRoute ? beforeRoute : cameraNow()
        showRoute(journey)
      } else if (hadRoute) {
        // Back to where you were when you tapped View Route.
        flyTo(beforeRoute)
      } else if (journey && repicked) {
        const room = { ...clear, right: VIEW_ROUTE_ROOM }
        flyTo(cameraFor([spotOf(journey)], size(), room, Math.max(map.getZoom(), PICKED_ZOOM)))
      }
      circles.show(!isMine && !route)
      circles.pick(journey)
      placeViewRoute()
    },

    seeWorld() {
      flyTo(homeCamera())
    },

    // The page is being left.
    rest() {
      flyer.land()
      tell = {}
    },

    // It's on the page again (and its markers need putting back: atlasLayer.js).
    wake() {
      circles.wake()
      travels.wake()
      viewRoute.map = null
      placeViewRoute()
      route?.putBack()
    },
  }
}

let kept = null

// The Atlas's map, in `box`: the same one as before if there is one.
// `libraries` is Google's (mapLibraries in googleMaps.js).
export function atlasMapIn(box, libraries) {
  if (kept && kept.dark === isDark()) {
    box.append(kept.holder)
    kept.wake()
  } else {
    kept = makeAtlasMap(box, libraries, kept?.camera())
  }
  return kept
}
