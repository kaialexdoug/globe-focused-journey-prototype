// A journey's photos, to swipe through (PhotoSlider.jsx, on Home's cards and
// at the top of See Your Journey): its own photo first, then each stop's, in
// the order you'd walk them, once each. A stop whose photo is the journey's
// own (the same file, or `photoStop`, a copy of it: see aiJourneys/index.js)
// is left out, as is a second stop with the same photo. Detours and nearby
// spots aren't included.
export function journeyPhotos(journey) {
  const photos = [{ src: journey.photo, alt: journey.photoAlt, position: journey.photoPosition }]
  const seen = new Set([journey.photo])
  for (const stop of journey.route) {
    if (!stop.photo || seen.has(stop.photo) || stop.id === journey.photoStop) {
      continue
    }
    seen.add(stop.photo)
    photos.push({ src: stop.photo, alt: stop.photoAlt, position: stop.photoPosition })
  }
  return photos
}
