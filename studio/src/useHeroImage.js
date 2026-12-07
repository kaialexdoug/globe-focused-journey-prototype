import { useEffect, useState } from 'react'
import { loadHeroImage } from './journeyStore.js'

// The address to show a hero image at (`info.heroImage`, journeyStore.js), or
// null while it's loading or if there isn't one. One of the app's photos
// already has its address; a picture attached in the studio is loaded from
// where it's kept, and its address let go of again when it's no longer shown.
export function useHeroImage(heroImage) {
  const id = heroImage?.id ?? null
  const [loaded, setLoaded] = useState({ id: null, url: null })

  useEffect(() => {
    if (!id) {
      return undefined
    }
    let current = true
    let url = null
    loadHeroImage(id).then((file) => {
      if (current && file) {
        url = URL.createObjectURL(file)
        setLoaded({ id, url })
      }
    })
    return () => {
      current = false
      if (url) {
        URL.revokeObjectURL(url)
      }
    }
  }, [id])

  if (heroImage?.url) {
    return heroImage.url
  }
  return id && loaded.id === id ? loaded.url : null
}
