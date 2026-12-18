// Where a Google map looks, worked out here rather than by Google, so the
// Atlas (atlasMap.js) can fly there smoothly, the short way round the world,
// and keep what it's showing clear of what's on top of the map.
//
// It's done on the flat world Google's maps are drawn from: 256 pixels wide
// at zoom 0, and twice as wide with each zoom after.
export const WORLD_WIDTH = 256

const RADIANS = Math.PI / 180

export function toWorld({ lat, lng }) {
  const sine = Math.sin(lat * RADIANS)
  return {
    x: WORLD_WIDTH * (0.5 + lng / 360),
    y: WORLD_WIDTH * (0.5 - Math.log((1 + sine) / (1 - sine)) / (4 * Math.PI)),
  }
}

export function fromWorld({ x, y }) {
  return {
    lat: Math.atan(Math.sinh(Math.PI * (1 - (2 * y) / WORLD_WIDTH))) / RADIANS,
    lng: (x / WORLD_WIDTH - 0.5) * 360,
  }
}

// The same spot on the copy of the world that's closest to `to`, as the world
// goes round: from Japan, America's nearest over the Pacific.
export function nearestX(x, to) {
  return x + WORLD_WIDTH * Math.round((to - x) / WORLD_WIDTH)
}

// The camera ({ center, zoom }) that fits every spot into a map `size` big
// ({ width, height }), in the part of it that's clear: `clear` is how much is
// covered at its top, right, bottom and left. No closer than `maxZoom`.
export function cameraFor(spots, size, clear, maxZoom) {
  const points = spots.map(toWorld)
  const xs = points.map((point) => nearestX(point.x, points[0].x))
  const ys = points.map((point) => point.y)
  const [left, right, top, bottom] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]
  const zoom = Math.min(
    maxZoom,
    Math.log2(Math.max(40, size.width - clear.left - clear.right) / (right - left)),
    Math.log2(Math.max(40, size.height - clear.top - clear.bottom) / (bottom - top)),
  )
  const scale = 2 ** zoom
  return {
    zoom,
    center: fromWorld({
      x: (left + right) / 2 + (clear.right - clear.left) / 2 / scale,
      y: (top + bottom) / 2 + (clear.bottom - clear.top) / 2 / scale,
    }),
  }
}

const easeInOut = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2)

// Moves a map from where it is to another camera. `stop` leaves it wherever
// it's got to, for when someone takes hold of the map on the way, and `land`
// puts it straight where it was going.
export function makeFlyer(map) {
  let frame = 0
  // Where it's going, while it's on the way.
  let goingTo = null

  function stop() {
    cancelAnimationFrame(frame)
    goingTo = null
  }

  function land() {
    const camera = goingTo
    stop()
    if (camera) {
      map.moveCamera(camera)
    }
  }

  function flyTo(camera, time = 900) {
    stop()
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      map.moveCamera(camera)
      return
    }
    const from = toWorld(map.getCenter().toJSON())
    const end = toWorld(camera.center)
    const to = { x: nearestX(end.x, from.x), y: end.y }
    const zoomFrom = map.getZoom()
    const closer = camera.zoom - zoomFrom
    const startedAt = performance.now()
    goingTo = camera

    function step(now) {
      const t = Math.min(1, Math.max(0, (now - startedAt) / time))
      if (t === 1) {
        land()
        return
      }
      const done = easeInOut(t)
      // Closing in, the spot it's going to stays put on the screen, rather
      // than rushing past: so most of the way there is covered early on,
      // while it's still far out, and backing away, at the end.
      const across = Math.abs(closer) < 0.05 ? done : (1 - 2 ** (-closer * done)) / (1 - 2 ** -closer)
      map.moveCamera({
        zoom: zoomFrom + closer * done,
        center: fromWorld({ x: from.x + (to.x - from.x) * across, y: from.y + (to.y - from.y) * across }),
      })
      frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
  }

  return { flyTo, stop, land }
}
