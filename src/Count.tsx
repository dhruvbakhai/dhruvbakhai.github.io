import { useEffect, useRef } from 'react'

// A number that rolls up to its value: 0, 1, 2, 3, 4, 4.5. It rolls again each time it comes into view.
export function Count({ value, after = '' }: { value: number; after?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const steps = Array.from({ length: Math.ceil(value) }, (_, i) => i)

  useEffect(() => {
    const watcher = new IntersectionObserver(([entry]) => {
      entry.target.toggleAttribute('data-seen', entry.isIntersecting)
    })
    watcher.observe(ref.current!)
    return () => watcher.disconnect()
  }, [])

  return (
    <span className="count" ref={ref} style={{ '--steps': steps.length }}>
      <span className="count-final">{value}{after}</span>
      <span className="count-steps" aria-hidden="true">
        {[...steps, value].map((step) => <span key={step}>{step}{after}</span>)}
      </span>
    </span>
  )
}
