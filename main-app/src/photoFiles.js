// The app's own photos, by their reference in a journey's data
// ('assets/journey/…', see journeyFormat.js), as Unfold Studio and journeys
// from the database have them. The app's own journeys import theirs, so this
// is only loaded when there's a journey from the database to show.

const FILES = import.meta.glob('./assets/{journey,studio}/**/*.{jpg,jpeg,png,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
})

export const photoUrls = new Map(Object.entries(FILES).map(([path, url]) => [path.slice(2), url]))
