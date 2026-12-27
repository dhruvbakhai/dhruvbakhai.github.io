import { contact } from '../content'
import { Ribbon } from '../Ribbon'

export function Hero() {
  return (
    <section className="hero" id="top">
      <Ribbon />
      <div className="hero-text">
        <h1>Dhruv Bakhai <span>Full stack developer</span></h1>
        <p className="summary">
          I build web products end to end: the interface, the APIs behind it, and the database under both. 4+ years of
          experience, based in Ahmedabad.
        </p>
        <div className="links">
          <a className="button" href="#projects">See my projects</a>
          <a className="button plain" href={contact.github}>GitHub</a>
          <a className="button plain" href={contact.linkedin}>LinkedIn</a>
        </div>
      </div>
    </section>
  )
}
