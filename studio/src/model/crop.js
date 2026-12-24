// How much of a photo to keep. A crop is parts of the picture's width and
// height, from 0 to 1: { x, y, width, height, shape }.

export const SHAPES = [
  { value: 'whole', label: 'Whole photo' },
  { value: 'free', label: 'Any shape' },
  { value: '9:16', label: '9:16', ratio: 9 / 16 },
  { value: '3:4', label: '3:4', ratio: 3 / 4 },
  { value: '1:1', label: 'Square', ratio: 1 },
  { value: '3:2', label: '3:2', ratio: 3 / 2 },
]

const SMALLEST = 0.12
export const between = (value, low, high) => Math.min(high, Math.max(low, value))
export const tidyCrop = (crop) => ({
  ...crop,
  ...Object.fromEntries(['x', 'y', 'width', 'height'].map((key) => [key, Math.round(crop[key] * 10000) / 10000])),
})

// The biggest crop of a shape that fits, around the middle (or around what
// has to stay in view, if that's been said).
export function shapeCrop(shape, size, position) {
  if (shape === 'whole') {
    return undefined
  }
  const { ratio } = SHAPES.find(({ value }) => value === shape)
  if (!ratio) {
    return { x: 0.05, y: 0.05, width: 0.9, height: 0.9 }
  }
  // The shape, in parts of this picture rather than in pixels.
  const wanted = ratio / (size.width / size.height)
  const width = Math.min(1, wanted)
  const height = Math.min(1, 1 / wanted)
  const { x, y } = focusOf(position)
  return tidyCrop({ x: between(x - width / 2, 0, 1 - width), y: between(y - height / 2, 0, 1 - height), width, height, shape })
}

// What has to stay in view, as it's written for the app ("10% center",
// "left bottom"), and as parts of the picture.
const WORDS = { left: 0, top: 0, center: 0.5, right: 1, bottom: 1 }

export function focusOf(position) {
  const [x = 'center', y = 'center'] = (position ?? '').split(/\s+/).filter(Boolean)
  const part = (word) => WORDS[word] ?? (Number.parseFloat(word) || 0) / 100
  return { x: part(x), y: part(y) }
}

// The box with one corner moved, the opposite one staying where it is, and
// its shape kept if it has one.
export function sized(was, corner, x, y, wanted) {
  const fixed = { x: was.x + (corner.x ? 0 : was.width), y: was.y + (corner.y ? 0 : was.height) }
  const roomX = corner.x ? 1 - fixed.x : fixed.x
  const roomY = corner.y ? 1 - fixed.y : fixed.y
  let width = between(was.width + (corner.x ? x : -x), SMALLEST, roomX)
  let height = between(was.height + (corner.y ? y : -y), SMALLEST, roomY)
  if (wanted) {
    width = Math.min(width, roomY * wanted)
    height = width / wanted
  }
  return { x: corner.x ? fixed.x : fixed.x - width, y: corner.y ? fixed.y : fixed.y - height, width, height }
}
