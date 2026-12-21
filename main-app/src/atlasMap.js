import { MAP_ID } from './config.js'
import { cameraFor, fromWorld, makeFlyer, nearestX, toWorld } from './mapCamera.js'
import { canMapRoute } from './mapPins.js'
import { drawRoute } from './routeDrawing.js'
import { isDark } from './theme.js'

// The Atlas's map (AtlasPage.jsx): the world, with every journey on it at its
// peak, as its photo in a circle. Journeys too close together to tap apart are
// one circle with how many there are, which opens out as you get closer, or
// when it's tapped. The one that's picked is ringed in orange with View Route
// beside it, which puts its stops and its route on the map instead of the
// journeys.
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

// Circles closer than this, in pixels, are put together (they're 44 across).
const TOO_CLOSE = 46
// How much closer you have to get, in zooms, before they're worked out again
// on the way.
const REGROUP_AFTER = 0.35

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

// Where a journey goes on the map: its peak, or its start, if the peak's
// somewhere without a spot of its own (inside a place with a marked route:
// VenueWay.jsx).
const spotOf = (journey) => journey.peak.mapPoint ?? journey.departure.mapPoint

// Journeys' places in the flat world (mapCamera.js), grouped for a zoom:
// [{ x, y, journeys }].
function groupJourneys(journeys, zoom) {
  const near = TOO_CLOSE / 2 ** zoom
  let groups = journeys.map((journey) => ({ ...toWorld(spotOf(journey)), journeys: [journey] }))
  // The closest two at a time, each pair in the middle of the journeys it has,
  // until there's room between them all.
  for (;;) {
    let closest = { apart: near, pair: null }
    groups.forEach((a, index) => {
      groups.slice(index + 1).forEach((b) => {
        const apart = Math.hypot(nearestX(b.x, a.x) - a.x, b.y - a.y)
        if (apart < closest.apart) {
          closest = { apart, pair: [a, b] }
        }
      })
    })
    if (!closest.pair) {
      return groups
    }
    const [a, b] = closest.pair
    const both = [...a.journeys, ...b.journeys]
    const share = b.journeys.length / both.length
    groups = groups.filter((group) => group !== a && group !== b)
    groups.push({
      x: a.x + (nearestX(b.x, a.x) - a.x) * share,
      y: a.y + (b.y - a.y) * share,
      journeys: both,
    })
  }
}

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

  let journeys = []
  let picked = null
  // The route that's showing, and where the map was before it.
  let route = null
  let beforeRoute = null
  // How much of the map the page covers, all round.
  let clear = NOTHING_OVER_IT
  // What the page wants to know: onPick(journey), onViewRoute(), onTapMap() and
  // onFar(whether it's closer in than the whole world).
  let tell = {}
  let far = Boolean(camera) && camera.zoom > homeCamera().zoom + 0.5

  // --- The journeys' circles ---

  let groups = []
  let groupedAt = null
  // Every circle made so far, by the journeys in it, and the ones on the map.
  const made = new Map()
  let showing = new Set()

  function makeCircle(group) {
    const circle = document.createElement('div')
    const many = group.journeys.length > 1
    if (many) {
      circle.className = 'atlasGroup'
      circle.textContent = group.journeys.length
    } else {
      const [journey] = group.journeys
      circle.className = 'atlasPin'
      const photo = document.createElement('img')
      photo.src = journey.photo
      photo.alt = ''
      photo.draggable = false
      photo.style.objectPosition = journey.photoPosition ?? ''
      circle.append(photo)
    }
    const marker = new AdvancedMarkerElement({
      position: many ? fromWorld(group) : spotOf(group.journeys[0]),
      content: circle,
      title: many ? `${group.journeys.length} journeys: zoom in` : group.journeys[0].name,
      gmpClickable: true,
    })
    marker.addEventListener('gmp-click', () => {
      if (many) {
        openGroup(group)
      } else {
        tell.onPick?.(group.journeys[0])
      }
    })
    return { marker, circle, journey: many ? null : group.journeys[0] }
  }

  // In close enough to tell its journeys apart, and always some way closer.
  function openGroup(group) {
    const room = {
      top: clear.top + GROUP_ROOM,
      right: GROUP_ROOM,
      // Nothing's picked any more, so there's nothing over the bottom.
      bottom: GROUP_ROOM + 20,
      left: GROUP_ROOM,
    }
    const camera = cameraFor(
      group.journeys.map(spotOf),
      size(),
      room,
      CLOSEST_ZOOM,
    )
    tell.onTapMap?.()
    flyTo({ ...camera, zoom: Math.max(camera.zoom, map.getZoom() + 1) })
  }

  // The circles there should be, for where the map is: only those on it or
  // near it, so a photo isn't fetched until it's about to be seen.
  function placeCircles(again = false) {
    const zoom = map.getZoom()
    const center = map.getCenter()
    if (!center || zoom === undefined) {
      return
    }
    if (again || groupedAt === null || Math.abs(zoom - groupedAt) > REGROUP_AFTER) {
      // The one picked is always by itself, so it's still there from far away.
      groups = groupJourneys(
        journeys.filter((journey) => journey !== picked),
        zoom,
      )
      if (picked) {
        groups.push({ ...toWorld(spotOf(picked)), journeys: [picked] })
      }
      groupedAt = zoom
    }

    const middle = toWorld(center.toJSON())
    const { width, height } = size()
    const scale = 2 ** zoom
    const wanted = new Map()
    if (!route) {
      for (const group of groups) {
        const across = Math.abs(nearestX(group.x, middle.x) - middle.x) * scale
        const along = Math.abs(group.y - middle.y) * scale
        if (across < width && along < height * 0.8) {
          wanted.set(group.journeys.map((journey) => journey.id).sort().join(' '), group)
        }
      }
    }
    for (const key of showing) {
      if (!wanted.has(key)) {
        made.get(key).marker.map = null
      }
    }
    for (const [key, group] of wanted) {
      if (!made.has(key)) {
        made.set(key, makeCircle(group))
      }
      const { marker, circle, journey } = made.get(key)
      const isPicked = Boolean(picked) && journey === picked
      circle.classList.toggle('isPicked', isPicked)
      marker.zIndex = isPicked ? 900 : group.journeys.length
      if (!showing.has(key)) {
        marker.map = null
        marker.map = map
      }
    }
    showing = new Set(wanted.keys())

    // Not for a journey whose route isn't ours to draw.
    const hasRoute = Boolean(picked) && canMapRoute(picked)
    viewRoute.position = hasRoute ? spotOf(picked) : null
    viewRoute.map = hasRoute && !route ? map : null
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
    placeCircles()
    const nowFar = map.getZoom() > homeCamera().zoom + 0.5
    if (nowFar !== far) {
      far = nowFar
      tell.onFar?.(far)
    }
  })
  // Exactly right once it's still.
  map.addListener('idle', () => placeCircles(map.getZoom() !== groupedAt))
  map.addListener('click', () => {
    if (!route) {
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
      tell = handlers
    },

    setJourneys(shown) {
      if (shown !== journeys) {
        journeys = shown
        placeCircles(true)
      }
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
      placeCircles(true)
    },

    seeWorld() {
      flyTo(homeCamera())
    },

    // The page is being left.
    rest() {
      flyer.land()
      tell = {}
    },

    // It's on the page again. Google takes its markers off a map that leaves
    // the page, and doesn't put them back.
    wake() {
      showing = new Set()
      viewRoute.map = null
      placeCircles(true)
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
