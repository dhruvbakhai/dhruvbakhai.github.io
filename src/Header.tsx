import { useEffect, useState } from 'react'

const sections = [
  { id: 'ai', name: 'AI work' },
  { id: 'experience', name: 'Experience' },
  { id: 'projects', name: 'Projects' },
  { id: 'skills', name: 'Skills' },
  { id: 'certifications', name: 'Certifications' },
]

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
      <a className="name" href="#top" onClick={() => setOpen(false)}>Dhruv Bakhai</a>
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
