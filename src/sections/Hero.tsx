import { contact, facts } from '../content'
import { Ribbon } from '../Ribbon'
import { AnswerCard } from './AnswerCard'

export function Hero() {
  return (
    <section className="hero" id="top">
      <Ribbon />
      <div className="hero-text">
        <p className="badge">Open to AI full stack roles in Ahmedabad</p>
        <h1>Dhruv Bakhai, <span>AI full stack developer</span></h1>
        <p className="summary">
          I work on web products end to end, and on the AI inside them: a chatbot that answers from
          the product guide, an assistant that queries fleet data, and a parser that reads documents.
        </p>
        <div className="links">
          <a className="button" href="#ai">See my AI work</a>
          <a className="button plain" href="#projects">Projects</a>
          <a className="button plain" href={contact.github}>GitHub</a>
          <a className="button plain" href={contact.linkedin}>LinkedIn</a>
        </div>
      </div>
      <AnswerCard />
      <dl className="facts">
        {facts.map((fact) => <div key={fact.name}><dt>{fact.name}</dt><dd>{fact.value}</dd></div>)}
      </dl>
    </section>
  )
}
