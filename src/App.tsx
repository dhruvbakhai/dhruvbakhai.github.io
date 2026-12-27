import { Certification } from './sections/Certification'
import { Contact } from './sections/Contact'
import { Education } from './sections/Education'
import { Experience } from './sections/Experience'
import { Hero } from './sections/Hero'
import { Projects } from './sections/Projects'
import { Skills } from './sections/Skills'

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
          <a href="#certification">Certification</a>
        </nav>
        <a className="button" href="#contact">Contact me</a>
      </header>
      <main>
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Certification />
        <Education />
        <Contact />
      </main>
    </>
  )
}
