import { nearestX, toWorld } from './mapCamera.js'

// Puts things on the Atlas's map that are too close together to tap apart into
// one group: [{ x, y, items }], in the flat world (mapCamera.js). `near` is how
// close is too close there, and `spotOf` gives an item's spot.
//
// It's the closest two at a time, each pair in the middle of everything it has,
// until there's room between them all. Each group remembers the closest one
// after it, so it's quick with hundreds (1 Jan 2027: it used to look at every
// pair again each time, which took seconds).
export function groupSpots(items, spotOf, near) {
  const closestAfter = (group, groups, from) => {
    group.apart = near
    group.closest = null
    for (let index = from; index < groups.length; index += 1) {
      compare(group, groups[index])
    }
  }
  function compare(group, other) {
    const apart = Math.hypot(nearestX(other.x, group.x) - group.x, other.y - group.y)
    if (apart < group.apart) {
      group.apart = apart
      group.closest = other
    }
  }

  let groups = items.map((item) => ({ ...toWorld(spotOf(item)), items: [item], apart: near, closest: null }))
  groups.forEach((group, index) => closestAfter(group, groups, index + 1))

  for (;;) {
    const a = groups.reduce((best, group) => (group.closest && (!best || group.apart < best.apart) ? group : best), null)
    if (!a) {
      return groups.map(({ x, y, items: all }) => ({ x, y, items: all }))
    }
    const b = a.closest
    const both = [...a.items, ...b.items]
    const share = b.items.length / both.length
    const joined = {
      x: a.x + (nearestX(b.x, a.x) - a.x) * share,
      y: a.y + (b.y - a.y) * share,
      items: both,
      apart: near,
      closest: null,
    }
    groups = groups.filter((group) => group !== a && group !== b)
    groups.push(joined)
    groups.forEach((group, index) => {
      if (group.closest === a || group.closest === b) {
        closestAfter(group, groups, index + 1)
      } else if (group !== joined) {
        compare(group, joined)
      }
    })
  }
}
