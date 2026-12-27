import { contact } from './content'
import { About } from './sections/About'
import { Contact } from './sections/Contact'
import { Hero } from './sections/Hero'
import { Projects } from './sections/Projects'
import { Work } from './sections/Work'
import { Workflow } from './sections/Workflow'

export function App() {
  return (
    <>
      <header>
        <a className="name" href="#top">Dhruv Bakhai</a>
        <nav aria-label="Sections">
          <a href="#work">Work</a>
          <a href="#workflow">AI workflow</a>
          <a href="#projects">My projects</a>
          <a href="#about">About</a>
        </nav>
        <a className="button" href={`mailto:${contact.email}`}>Email me</a>
      </header>
      <main>
        <Hero />
        <Work />
        <Workflow />
        <Projects />
        <About />
        <Contact />
      </main>
    </>
  )
}
