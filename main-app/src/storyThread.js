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
// Journeys can't be changed yet, so every one is walked in its standard
// order and the Thread is always there. Once they can, a stop in a changed
// journey leaves it out (`standardOrder: false`), and will need a plain
// line pointing on to its actual next stop instead of the closing
// directions. The narration that comes back is the stop's own array when
// nothing's left out, so it only changes when the stop does.

export function narrationFor(stop, { standardOrder = true } = {}) {
  return standardOrder ? stop.narration : stop.narration.filter((paragraph) => !paragraph.thread)
}
