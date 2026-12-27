import { Header } from './Header'
import { Ai } from './sections/Ai'
import { Certifications } from './sections/Certifications'
import { Contact } from './sections/Contact'
import { Education } from './sections/Education'
import { Experience } from './sections/Experience'
import { Hero } from './sections/Hero'
import { Projects } from './sections/Projects'
import { Skills } from './sections/Skills'

export function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Experience />
        <Ai />
        <Projects />
        <Skills />
        <Certifications />
        <Education />
        <Contact />
      </main>
    </>
  )
}
