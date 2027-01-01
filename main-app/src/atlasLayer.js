import { groupSpots } from './atlasGroups.js'
import { fromWorld, nearestX, toWorld } from './mapCamera.js'

// Things with a spot each on the Atlas's map (atlasMap.js), drawn as circles:
// the journeys on Discover, and the places you've been on My Atlas. Those too
// close together to tap apart are one circle, which opens out as you get
// closer.

// Circles closer than this, in pixels, are put together (the journeys' are 44
// across).
const TOO_CLOSE = 46
// How much closer you have to get, in zooms, before they're worked out again
// on the way.
const REGROUP_AFTER = 0.35

// `size` gives how big the map is, and for an item, `idOf` is its id and
// `spotOf` where it goes. The rest are about the ones in a circle together, or
// the one on its own: `lookOf` makes it, `titleOf` says what it is, and `onTap`
// is for when it's tapped.
export function makeLayer({ map, AdvancedMarkerElement, size, idOf, spotOf, lookOf, titleOf, onTap }) {
  let items = []
  let picked = null
  let shown = true
  let groups = []
  let groupedAt = null
  // Every circle made so far, by what's in it, and the ones on the map.
  const made = new Map()
  let showing = new Set()

  const positionOf = (group) => (group.items.length > 1 ? fromWorld(group) : spotOf(group.items[0]))

  function makeCircle(group) {
    const look = lookOf(group.items)
    const marker = new AdvancedMarkerElement({
      position: positionOf(group),
      content: look,
      title: titleOf(group.items),
      gmpClickable: true,
    })
    const circle = { marker, look, group }
    marker.addEventListener('gmp-click', () => onTap(circle.group.items))
    return circle
  }

  // The same things in it, but one might have been changed since.
  function bringUpToDate(circle, group) {
    const { marker, group: before } = circle
    circle.group = group
    if (group.items.length > 1) {
      marker.position = positionOf(group)
    } else if (group.items[0] !== before.items[0]) {
      circle.look = lookOf(group.items)
      marker.content = circle.look
      marker.position = positionOf(group)
      marker.title = titleOf(group.items)
    }
  }

  function regroup(zoom) {
    // The one picked is always by itself, so it's still there from far away.
    groups = groupSpots(
      items.filter((item) => item !== picked),
      spotOf,
      TOO_CLOSE / 2 ** zoom,
    )
    if (picked) {
      groups.push({ ...toWorld(spotOf(picked)), items: [picked] })
    }
    for (const group of groups) {
      group.key = group.items.map(idOf).sort().join(' ')
    }
    groupedAt = zoom
  }

  // The circles there should be, for where the map is: only those on it or
  // near it, so a photo isn't fetched until it's about to be seen. `again` is
  // for when what's on it has changed.
  function place(again = false) {
    const zoom = map.getZoom()
    const center = map.getCenter()
    if (!center || zoom === undefined) {
      return
    }
    if (shown && (again || groupedAt === null || Math.abs(zoom - groupedAt) > REGROUP_AFTER)) {
      regroup(zoom)
    }

    const wanted = new Map()
    if (shown) {
      const middle = toWorld(center.toJSON())
      const { width, height } = size()
      const scale = 2 ** zoom
      for (const group of groups) {
        const across = Math.abs(nearestX(group.x, middle.x) - middle.x) * scale
        const along = Math.abs(group.y - middle.y) * scale
        if (across < width && along < height * 0.8) {
          wanted.set(group.key, group)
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
      const circle = made.get(key)
      if (circle.group !== group) {
        bringUpToDate(circle, group)
      }
      const isPicked = picked !== null && group.items[0] === picked
      circle.look.classList.toggle('isPicked', isPicked)
      circle.marker.zIndex = isPicked ? 900 : group.items.length
      if (!showing.has(key)) {
        circle.marker.map = null
        circle.marker.map = map
      }
    }
    showing = new Set(wanted.keys())
  }

  return {
    place,
    // Exactly right once the map's still.
    settle: () => place(map.getZoom() !== groupedAt),

    setItems(next) {
      if (next !== items) {
        items = next
        place(true)
      }
    },

    // The one that's picked, or null.
    pick(item) {
      picked = item
      place(true)
    },

    show(isShown) {
      if (isShown !== shown) {
        shown = isShown
        place(true)
      }
    },

    // The map's back on the page. Google takes its markers off one that leaves
    // it, and doesn't put them back.
    wake() {
      showing = new Set()
      place(true)
    },
  }
}
