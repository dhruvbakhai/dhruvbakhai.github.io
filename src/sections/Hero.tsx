import { contact, facts } from '../content'
import { Ribbon } from '../Ribbon'
import { StackCard } from './StackCard'

export function Hero() {
  return (
    <section className="hero" id="top">
      <Ribbon />
      <div className="hero-text">
        <p className="badge">Immediate joiner, in Ahmedabad or remote</p>
        <h1>Dhruv Bakhai, <span>AI full stack developer</span></h1>
        <p className="summary">
          I work on web products end to end with React, Next.js, Node.js and Python, and on the AI inside them: RAG
          chatbots, data assistants, document parsers and agent workflows.
        </p>
        <div className="links">
          <a className="button" href="#ai">See my AI work</a>
          <a className="button plain" href="#projects">Projects</a>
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
