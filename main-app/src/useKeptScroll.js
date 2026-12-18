import { useLayoutEffect } from 'react'

// Keeps how far down a page you were, so it's where you left it when you come
// back from a journey or another page. `kept` is App's ref of them, by page
// (`key`), as the pages themselves are gone while you're on another; taking a
// page's out of it starts that page from the top. `ref` is the page, or
// anything in what scrolls: the whole screen, or a page's own `.scroller`.
export function useKeptScroll(ref, kept, key) {
  // Before it's drawn, so the top of the page doesn't flash up on the way.
  useLayoutEffect(() => {
    const scroller = ref.current.closest('.scroller, .screen')
    const positions = kept.current
    scroller.scrollTop = positions[key] ?? 0

    function keep() {
      positions[key] = scroller.scrollTop
    }
    scroller.addEventListener('scroll', keep, { passive: true })
    return () => scroller.removeEventListener('scroll', keep)
  }, [ref, kept, key])
}
