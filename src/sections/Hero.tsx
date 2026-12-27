import { contact, facts } from '../content'
import { Ribbon } from '../Ribbon'
import { StackCard } from './StackCard'

export function Hero() {
  return (
    <section className="hero" id="top">
      <Ribbon />
      <div className="hero-text">
        <p className="badge">Open to full stack roles in Ahmedabad</p>
        <h1>Dhruv Bakhai, <span>full stack developer</span></h1>
        <p className="summary">
          I build web products end to end, from the interface to the APIs and the database. I also work on AI agent
          workflows that take a ticket to a reviewed pull request.
        </p>
        <div className="links">
          <a className="button" href="#projects">See my projects</a>
          <a className="button plain" href={contact.github}>GitHub</a>
          <a className="button plain" href={contact.linkedin}>LinkedIn</a>
        </div>
      </div>
      <StackCard />
      <dl className="facts">
        {facts.map((fact) => <div key={fact.name}><dt>{fact.name}</dt><dd>{fact.value}</dd></div>)}
      </dl>
    </section>
  )
}
