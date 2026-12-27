import { contact } from '../content'
import { Ribbon } from '../Ribbon'

export function Hero() {
  return (
    <section className="hero" id="top">
      <Ribbon />
      <div className="hero-text">
        <h1>Dhruv Bakhai <span>Full stack developer</span></h1>
        <p className="summary">
          I build web products end to end, from the interface to the APIs and the database. I also work on AI agent
          workflows. 4+&nbsp;years of experience, based in Ahmedabad.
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
