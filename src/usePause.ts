import { useEffect, useRef } from 'react'

// Marks an element while it is off the screen, so the styles can pause its endless animation.
export function usePause<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    const watcher = new IntersectionObserver(([entry]) => {
      entry.target.toggleAttribute('data-away', !entry.isIntersecting)
    })
    watcher.observe(ref.current!)
    return () => watcher.disconnect()
  }, [])

  return ref
}
