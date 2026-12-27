import { Component, lazy, type ReactNode, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { type StopId, stops } from '../content'
import { honk } from '../horn'
import type { Drive } from '../scene/City'

// The 3D code is large, so it loads after the words are on the screen.
const City = lazy(() => import('../scene/City'))

// If the browser can't show 3D, the page still works: the stops become plain links.
class CityGuard extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    if (!this.state.failed) return this.props.children
    return (
      <div className="city no-city">
        <p>This browser can’t show the 3D city. The stops still work:</p>
        {stops.map((stop) => <a key={stop.id} href={`#${stop.id}`}>{stop.name}</a>)}
      </div>
    )
  }
}

const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function Hero() {
  const [active, setActive] = useState<StopId>('workflow')
  const drive = useRef<Drive>({ t: 0.33, speed: 0, held: 0, goal: null, cruising: !calm })
  const hero = useRef<HTMLElement>(null)
  const stop = stops.find((s) => s.id === active)!

  const hold = useCallback((held: Drive['held']) => {
    drive.current.held = held
    drive.current.goal = null
    drive.current.cruising = false
  }, [])

  function goTo(id: StopId) {
    drive.current.goal = stops.find((s) => s.id === id)!.at
    drive.current.cruising = false
    setActive(id)
  }

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const way = event.key === 'ArrowLeft' ? 1 : event.key === 'ArrowRight' ? -1 : 0
      const cityVisible = hero.current!.getBoundingClientRect().bottom > 200
      if (!way || !cityVisible || event.altKey || event.metaKey || event.ctrlKey) return
      event.preventDefault()
      hold(event.type === 'keydown' ? way : 0)
    }
    const letGo = () => {
      if (drive.current.held) hold(0)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('keyup', onKey)
    window.addEventListener('blur', letGo)
    window.addEventListener('pointerup', letGo)
    window.addEventListener('pointercancel', letGo)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('keyup', onKey)
      window.removeEventListener('blur', letGo)
      window.removeEventListener('pointerup', letGo)
      window.removeEventListener('pointercancel', letGo)
    }
  }, [hold])

  return (
    <section className="hero" id="top" ref={hero}>
      <div className="intro">
        <h1>I’m Dhruv. I build the frontend, and enough backend to ship it.</h1>
        <p>Software engineer in Ahmedabad, 4+ years in. React, Next.js, Vue and Nuxt, with Node.js behind them.</p>
      </div>

      <CityGuard>
        <Suspense fallback={<div className="city" />}>
          <City drive={drive} active={active} onStop={setActive} onGo={goTo} />
        </Suspense>
      </CityGuard>

      <div className="dashboard">
        <div className="pedals">
          <button aria-label="Hold to drive left" onPointerDown={() => hold(1)}>
            <Arrow />
          </button>
          <button aria-label="Hold to drive right" onPointerDown={() => hold(-1)}>
            <Arrow right />
          </button>
          <button className="horn" onClick={honk}>Horn</button>
        </div>
        <p aria-live="polite">
          <b>{stop.name}</b>
          <span>{stop.line}</span>
        </p>
        <a className="button" href={`#${stop.id}`}>Get off here</a>
      </div>
    </section>
  )
}

function Arrow({ right = false }) {
  return (
    <svg viewBox="0 0 24 24" width="24" aria-hidden="true" style={right ? { transform: 'scaleX(-1)' } : undefined}>
      <path d="M20 12H5m6-7-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
