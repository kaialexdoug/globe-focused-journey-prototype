// The app's own photos: every picture its journeys use, by its reference in a
// journey's data ('assets/journey/…', see main-app/src/journeyFormat.js).

import { photoUrls as urls } from '../../../main-app/src/photoFiles.js'

const refs = new Map([...urls].map(([ref, url]) => [url, ref]))

export const appPhotoUrl = (ref) => urls.get(ref) ?? null

// A photo's reference, from the address the app has it at. One that isn't
// there (which shouldn't happen) stays as it is, so it still shows.
export const refOfUrl = (url) => refs.get(url) ?? url

export const APP_PHOTOS = [...urls.keys()]

// What's known about where a photo came from, from the record kept as each
// one was downloaded (main-app/photo-originals/manifest.json). It's a big
// file, so it's only fetched the first time it's asked for.
let records = null

export async function recordOf(ref) {
  records ??= import('../../../main-app/photo-originals/manifest.json').then(
    ({ default: { images } }) => new Map(images.map((image) => [image.processed.replace(/^src\//, ''), image])),
  )
  const image = (await records).get(ref)
  return image
    ? {
        creator: image.creator,
        license: image.license,
        source: image.source_url,
        place: image.location_verified,
      }
    : null
}
