import { createContext, useContext } from 'react'

// What every block needs to change the journey (from Editor.jsx):
// - `data`: the whole journey;
// - `merge(path, changes)`: change some fields of whatever's at a path, and a
//   field set to undefined is taken out;
// - `set(path, value)`: put something else there altogether;
// - `rewrite(next, what)`: anything bigger, as a function from the data to
//   the new data;
// - `openPhoto(photo)`: the photo box (PhotoDialog.jsx).
export const EditingContext = createContext(null)

export const useEditing = () => useContext(EditingContext)
