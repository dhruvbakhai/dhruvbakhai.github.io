import { contact, facts } from '../content'
import { Count } from '../Count'
import { Heading } from '../Heading'
import { Ribbon } from '../Ribbon'
import { usePause } from '../usePause'
import { StackCard } from './StackCard'

export function Hero() {
  const badgeRef = usePause<HTMLParagraphElement>()

  return (
    <section className="hero" id="top">
      <Ribbon />
      <div className="hero-text">
        <p className="badge" ref={badgeRef}>Immediate joiner, in Ahmedabad or remote</p>
        <Heading level="h1" text="Dhruv Bakhai," accent="AI full stack developer" />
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
        {facts.map((fact, i) => <div key={fact.name} style={{ '--i': i }}><dt>{fact.name}</dt><dd><Count value={fact.value} after={fact.after} /></dd></div>)}
      </dl>
    </section>
  )
}
