// Drawing a photo with its changes: how much of it to keep (`crop`, as parts
// of its width and height from 0 to 1), then its light and colour, each from
// -100 to 100 with 0 as it was. Nothing here touches the original.

import { ADJUSTMENTS } from '../model/choices.js'

// Big enough for the app, whose photos are up to about 1600 pixels.
const LONGEST_SIDE = 1600

export async function loadImage(from) {
  // One from another site (the database's) is fetched first, as the browser
  // won't let a picture straight from there be changed.
  const isElsewhere = typeof from === 'string' && /^https?:/.test(from) && !from.startsWith(window.location.origin)
  const source = isElsewhere ? await (await fetch(from)).blob() : from
  const image = new Image()
  const url = typeof source === 'string' ? source : URL.createObjectURL(source)
  image.src = url
  try {
    await image.decode()
  } finally {
    if (url !== source) {
      URL.revokeObjectURL(url)
    }
  }
  return image
}

export async function sizeOf(file) {
  const { naturalWidth: width, naturalHeight: height } = await loadImage(file)
  return { width, height }
}

// Draws an image that's already loaded onto a canvas, with its changes.
export function drawOnto(canvas, image, edit = {}, longestSide = LONGEST_SIDE) {
  const { x = 0, y = 0, width = 1, height = 1 } = edit.crop ?? {}
  const from = {
    x: x * image.naturalWidth,
    y: y * image.naturalHeight,
    width: width * image.naturalWidth,
    height: height * image.naturalHeight,
  }
  const scale = Math.min(1, longestSide / Math.max(from.width, from.height))
  canvas.width = Math.max(1, Math.round(from.width * scale))
  canvas.height = Math.max(1, Math.round(from.height * scale))
  const context = canvas.getContext('2d', { willReadFrequently: true })
  context.imageSmoothingQuality = 'high'
  context.drawImage(image, from.x, from.y, from.width, from.height, 0, 0, canvas.width, canvas.height)
  if (ADJUSTMENTS.some(({ key }) => edit[key])) {
    const pixels = context.getImageData(0, 0, canvas.width, canvas.height)
    adjust(pixels.data, edit)
    context.putImageData(pixels, 0, 0)
  }
}

// Done pixel by pixel, rather than with the canvas's own filters, as Safari
// doesn't have those.
export function adjust(data, { brightness = 0, contrast = 0, saturation = 0, warmth = 0 }) {
  const lift = brightness * 0.6
  const spread = 1 + contrast / 150
  const colour = 1 + saturation / 100
  const warm = warmth * 0.35
  for (let at = 0; at < data.length; at += 4) {
    let red = (data[at] + lift - 128) * spread + 128 + warm
    let green = (data[at + 1] + lift - 128) * spread + 128
    let blue = (data[at + 2] + lift - 128) * spread + 128 - warm
    const grey = red * 0.2126 + green * 0.7152 + blue * 0.0722
    red = grey + (red - grey) * colour
    green = grey + (green - grey) * colour
    blue = grey + (blue - grey) * colour
    // The array keeps each between 0 and 255 by itself.
    data[at] = red
    data[at + 1] = green
    data[at + 2] = blue
  }
}

// The changed photo as a file.
export async function drawPhoto(source, edit, longestSide) {
  const canvas = document.createElement('canvas')
  drawOnto(canvas, await loadImage(source), edit, longestSide)
  return new Promise((resolve, reject) => {
    canvas.toBlob((file) => (file ? resolve(file) : reject(new Error('No picture came out'))), 'image/jpeg', 0.88)
  })
}
