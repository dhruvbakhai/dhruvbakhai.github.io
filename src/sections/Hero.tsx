import { contact } from '../content'
import { Silk } from '../Silk'

export function Hero() {
  return (
    <section className="hero" id="top">
      <Silk />
      <div className="hero-text">
        <h1>Dhruv Bakhai</h1>
        <div className="hero-line">
          <p className="role">Full stack developer</p>
          <p>
            I build web products end to end, from the database and APIs to the interface. 4+ years of experience, based
            in Ahmedabad, India.
          </p>
          <div className="links">
            <a className="button" href="#projects">See my projects</a>
            <a className="button plain" href={contact.github}>GitHub</a>
            <a className="button plain" href={contact.linkedin}>LinkedIn</a>
          </div>
        </div>
      </div>
    </section>
  )
}
