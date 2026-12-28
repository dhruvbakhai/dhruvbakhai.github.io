import { useEffect, useState } from 'react'
import { contact } from './content'

const sections = [
  { id: 'ai', name: 'AI work' },
  { id: 'experience', name: 'Experience' },
  { id: 'projects', name: 'Projects' },
  { id: 'skills', name: 'Skills' },
  { id: 'certifications', name: 'Certifications' },
]

// A link such as /?ref=simform tells the visit counter which company it was sent to.
const sentTo = new URLSearchParams(window.location.search).get('ref') ?? ''

export function Header() {
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState('')

  // The current section is the one that crosses the middle of the screen.
  useEffect(() => {
    const watcher = new IntersectionObserver((entries) => {
      const seen = entries.find((entry) => entry.isIntersecting)
      if (seen) setCurrent(seen.target.id)
    }, { rootMargin: '-45% 0px -54% 0px' })
    document.querySelectorAll('main > [id]').forEach((section) => watcher.observe(section))
    return () => watcher.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header data-open={open}>
      <a
        className="button plain cv" href={contact.cv} target="_blank" rel="noreferrer"
        data-goatcounter-click="View CV" data-goatcounter-title="View CV" data-goatcounter-referrer={sentTo}
      >
        <svg viewBox="0 0 20 20" width="18" aria-hidden="true">
          <path d="M5 2h7l4 4v12H5zM12 2v4h4M8 11h5M8 14h5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" />
        </svg>
        View CV
      </a>
      <nav id="menu" aria-label="Sections">
        {sections.map(({ id, name }) => (
          <a key={id} href={`#${id}`} aria-current={current === id || undefined} onClick={() => setOpen(false)}>{name}</a>
        ))}
      </nav>
      <a className="button" href="#contact" onClick={() => setOpen(false)}>Contact me</a>
      <button className="menu-button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
        {open ? 'Close' : 'Menu'}
      </button>
    </header>
  )
}
