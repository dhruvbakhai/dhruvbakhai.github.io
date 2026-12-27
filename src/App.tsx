import { contact } from './content'
import { Contact } from './sections/Contact'
import { Experience } from './sections/Experience'
import { Hero } from './sections/Hero'
import { Projects } from './sections/Projects'
import { Skills } from './sections/Skills'
import { Workflow } from './sections/Workflow'

export function App() {
  return (
    <>
      <header>
        <a className="name" href="#top">Dhruv Bakhai</a>
        <nav aria-label="Sections">
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#workflow">AI workflow</a>
          <a href="#skills">Skills</a>
        </nav>
        <a className="button" href={`mailto:${contact.email}`}>Email me</a>
      </header>
      <main>
        <Hero />
        <Experience />
        <Projects />
        <Workflow />
        <Skills />
        <Contact />
      </main>
    </>
  )
}
