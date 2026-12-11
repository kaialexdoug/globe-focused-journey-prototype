// The Thread: the part of a stop's narration that ties it to the stops
// around it, when a journey is walked in its standard order (10 Dec 2026).
//
// A stop's narration is written to stand on its own, so it still reads right
// if the stops are walked in another order. What only makes sense in the
// standard order (looking back at earlier stops, looking ahead to the next,
// the way on, and the ending) goes in a last section: an ordinary heading
// and paragraph, looking and read aloud like the rest, then the closing
// line, each marked `thread: true`. So far only four journeys are split
// this way: The Edge of Old Edo, Where the City Began, Up the Mountain, Down
// to the Lake, and The Falls in the City.
//
// On those four, CHOOSE NEXT STOP (on a stop's arrived screen, 11 Dec 2026)
// can go to a stop other than the recommended one. From then on, for the
// rest of that run, every stop leaves the Thread out (`standardOrder:
// false`, journeyOrder.js), and the plain "Next stop: …" line under CONTINUE
// points on instead of the closing directions. The narration that comes back is the stop's own array when
// nothing's left out, so it only changes when the stop does.

export function narrationFor(stop, { standardOrder = true } = {}) {
  return standardOrder ? stop.narration : stop.narration.filter((paragraph) => !paragraph.thread)
}
