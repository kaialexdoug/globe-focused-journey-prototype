import { changed } from './data.js'

// A photo's kept in two ways in a journey's data: most are fields beside each
// other (`photo`, `photoAlt`, `photoPosition`, and the Studio's own
// `photoEdit` and `photoInfo`), and a Photo Op Spot's is an object of its own.
// photoOf and withPhoto turn either into one plain shape and back:
// { ref, alt, position, edit, info }.

const present = (value) => (value && Object.keys(value).length > 0 ? value : undefined)

export function photoOf(item = {}, isSpot = false) {
  if (isSpot) {
    const { src, alt, edit, author, license, licenseUrl, source, approved, place, byAi } = item
    return { ref: src, alt, edit, info: present({ creator: author, license, licenseUrl, source, approved, place, byAi }) }
  }
  return {
    ref: item.photo,
    alt: item.photoAlt,
    position: item.photoPosition,
    edit: item.photoEdit,
    info: item.photoInfo,
  }
}

export function withPhoto(item = {}, { ref, alt, position, edit, info }, isSpot = false) {
  if (isSpot) {
    return changed(item, {
      src: ref,
      alt,
      edit: present(edit),
      author: info?.creator ?? '',
      license: info?.license ?? '',
      licenseUrl: info?.licenseUrl ?? '',
      source: info?.source ?? '',
      approved: info?.approved,
      place: info?.place || undefined,
      byAi: info?.byAi,
    })
  }
  return changed(item, {
    photo: ref,
    photoAlt: alt,
    photoPosition: position || undefined,
    photoEdit: present(edit),
    photoInfo: present(info),
  })
}
