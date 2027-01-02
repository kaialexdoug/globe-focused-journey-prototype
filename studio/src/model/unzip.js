// Opening a zip file, for a folder of photos an AI chat made (2 Jan 2027).
// The list of what's in it is at its end, and each file is either as it was or
// squeezed in the one way browsers can undo by themselves, so this needs
// nothing added to the Studio.

const LIST_END = 0x06054b50
const LISTED = 0x02014b50
const AS_IT_WAS = 0
const SQUEEZED = 8

const NOT_READ = 'That zip file couldn’t be opened. Unzip it on your computer, and choose the folder instead.'

// The files in it that `isWanted` says yes to, by name, and that are no bigger
// than `mostBytes`: [{ name, bytes }].
export async function unzip(zip, isWanted, mostBytes = Infinity) {
  const buffer = await zip.arrayBuffer()
  const view = new DataView(buffer)
  try {
    const found = []
    for (const entry of listIn(view, buffer)) {
      if (isWanted(entry.name) && entry.size <= mostBytes) {
        found.push({ name: entry.name, bytes: await bytesOf(entry, view, buffer) })
      }
    }
    return found
  } catch (error) {
    throw new Error(NOT_READ, { cause: error })
  }
}

function listIn(view, buffer) {
  // The end can have a note of up to 65,535 letters after it.
  let end = view.byteLength - 22
  const last = Math.max(0, end - 65535)
  while (end >= last && view.getUint32(end, true) !== LIST_END) {
    end -= 1
  }
  if (end < last) {
    throw new Error('It has no list of what’s in it')
  }
  const entries = []
  let at = view.getUint32(end + 16, true)
  for (let left = view.getUint16(end + 10, true); left > 0; left -= 1) {
    if (view.getUint32(at, true) !== LISTED) {
      throw new Error('Its list is broken')
    }
    const nameLength = view.getUint16(at + 28, true)
    entries.push({
      locked: (view.getUint16(at + 8, true) & 1) === 1,
      way: view.getUint16(at + 10, true),
      squeezedSize: view.getUint32(at + 20, true),
      size: view.getUint32(at + 24, true),
      start: view.getUint32(at + 42, true),
      name: new TextDecoder().decode(new Uint8Array(buffer, at + 46, nameLength)),
    })
    at += 46 + nameLength + view.getUint16(at + 30, true) + view.getUint16(at + 32, true)
  }
  return entries
}

async function bytesOf({ locked, way, squeezedSize, size, start }, view, buffer) {
  if (locked || ![AS_IT_WAS, SQUEEZED].includes(way)) {
    throw new Error('It’s locked, or squeezed another way')
  }
  const from = start + 30 + view.getUint16(start + 26, true) + view.getUint16(start + 28, true)
  const kept = new Uint8Array(buffer, from, squeezedSize)
  if (way === AS_IT_WAS) {
    return kept
  }
  const bytes = new Uint8Array(size)
  let filled = 0
  for await (const piece of piecesOf(new Blob([kept]).stream().pipeThrough(new DecompressionStream('deflate-raw')))) {
    // More than it said there'd be doesn't fit, which stops it here.
    bytes.set(piece, filled)
    filled += piece.length
  }
  if (filled !== size) {
    throw new Error('Part of it is missing')
  }
  return bytes
}

// Safari can't go through a stream by itself.
async function* piecesOf(stream) {
  const reader = stream.getReader()
  for (let next = await reader.read(); !next.done; next = await reader.read()) {
    yield next.value
  }
}
