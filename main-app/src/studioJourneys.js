// The journeys put into the app from Unfold Studio, each a file in
// studioJourneys/ (written by the Studio: see studio/saveToApp.js). They're
// picked up by themselves, like the suggestions are.
//
// One with the same id as a journey the app already has goes in its place, so
// changing a journey in the Studio never touches the file it came from. Take
// its file out of studioJourneys/, and the app's own is back. Any others are
// new, and come first, so they're easy to find while they're being tried out.

const MADE = Object.values(import.meta.glob('./studioJourneys/*.js', { eager: true, import: 'default' }))

export function withStudioJourneys(journeys) {
  const made = new Map(MADE.map((journey) => [journey.id, journey]))
  const known = new Set(journeys.map((journey) => journey.id))
  return [
    ...MADE.filter((journey) => !known.has(journey.id)),
    ...journeys.map((journey) => made.get(journey.id) ?? journey),
  ]
}
